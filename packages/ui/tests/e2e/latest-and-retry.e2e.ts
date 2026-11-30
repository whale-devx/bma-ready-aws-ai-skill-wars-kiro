// Mocks /api/assess with the approved fixture bodies. No network, no live Kiro.

import { readFileSync } from "node:fs";
import { expect, type Page, test } from "@playwright/test";

const fixtures = JSON.parse(
  readFileSync(new URL("../fixtures/assess-http.json", import.meta.url), "utf8"),
) as {
  responses: Array<{ name: string; httpStatus: number; body: { error?: { message: string } } }>;
};

const body = (name: string) => {
  const found = fixtures.responses.find((r) => r.name === name);
  if (!found) throw new Error(`no fixture ${name}`);
  return found;
};
const json = (name: string) => ({
  status: body(name).httpStatus,
  contentType: "application/json",
  body: JSON.stringify(body(name).body),
});

const LICENSE_TITLE = "การขอรับใบอนุญาตจัดตั้งสถานที่จำหน่ายอาหารหรือสถานที่สะสมอาหาร (รายใหม่)";
const NOTIFY_TITLE = "การขอรับหนังสือรับรองการแจ้งจัดตั้งสถานที่จำหน่ายอาหารหรือสถานที่สะสมอาหาร";

type Sent = { situation: string; answers?: Record<string, string>; declaredItems?: string[] };

/** Answers by the area in the request. 180 is slow, 220 is instant. */
async function mockAssess(page: Page, sent: Sent[], onTimeout?: () => boolean) {
  await page.route("**/api/assess", async (route) => {
    const req = route.request().postDataJSON() as Sent;
    sent.push(req);
    const area = req.answers?.area_sqm;
    if (area === undefined) return route.fulfill(json("needs_information_missing_area"));
    if (area === "180") {
      await new Promise((r) => setTimeout(r, 1500));
      return route.fulfill(json("partial_license_route")).catch(() => {}); // cancelled by the page
    }
    if (onTimeout?.()) return route.fulfill(json("timeout"));
    return route.fulfill(json("partial_notification_route"));
  });
}

async function reachClarify(page: Page) {
  await page.goto("/business");
  await page.getByLabel("อธิบายร้านที่ต้องการเปิด").fill("ร้านกาแฟในเขตราชเทวี");
  await page.getByRole("button", { name: "ตรวจความพร้อม" }).click();
  await expect(page.getByLabel("พื้นที่ร้าน")).toBeVisible();
}

test("a slow answer for area 180 never replaces the answer for 220", async ({ page }) => {
  const sent: Sent[] = [];
  await mockAssess(page, sent);
  await reachClarify(page);

  await page.getByLabel("พื้นที่ร้าน").fill("180");
  await page.getByRole("button", { name: "ตรวจอีกครั้ง" }).click();
  await page.getByRole("button", { name: "กลับไปแก้ข้อมูล" }).click();
  await page.getByLabel("พื้นที่ร้าน").fill("220");
  await page.getByRole("button", { name: "ตรวจอีกครั้ง" }).click();

  await expect(page.getByRole("heading", { name: NOTIFY_TITLE })).toBeVisible();
  await page.waitForTimeout(2000); // the 180 reply has now arrived
  await expect(page.getByRole("heading", { name: NOTIFY_TITLE })).toBeVisible();
  await expect(page.getByText(LICENSE_TITLE)).toHaveCount(0);
  expect(sent.map((s) => s.answers?.area_sqm)).toEqual([undefined, "180", "220"]);
});

test("after a timeout the retry button keeps values and clears document picks", async ({
  page,
}) => {
  const sent: Sent[] = [];
  let failNext = false;
  await mockAssess(page, sent, () => {
    const fail = failNext;
    failNext = false;
    return fail;
  });
  await reachClarify(page);
  await page.getByLabel("พื้นที่ร้าน").fill("220");
  await page.getByRole("button", { name: "ตรวจอีกครั้ง" }).click();
  await page.getByRole("button", { name: "ดูรายการที่ต้องเตรียม" }).click();

  // Pick a document, then the recheck times out.
  await page.getByLabel("มีแล้ว").check();
  failNext = true;
  await page.getByRole("button", { name: "ตรวจอีกครั้งหลังแก้ไข" }).click();
  expect(sent.at(-1)?.declaredItems).toEqual(["sample-item-id-card"]);

  await expect(
    page.getByRole("heading", { name: body("timeout").body.error?.message }),
  ).toBeVisible();
  await expect(page.getByLabel("ข้อความที่คุณเล่า")).toHaveValue("ร้านกาแฟในเขตราชเทวี");
  const before = sent.length;
  await page.getByRole("button", { name: "ลองอีกครั้ง" }).click();

  await expect(page.getByRole("heading", { name: NOTIFY_TITLE })).toBeVisible();
  expect(sent).toHaveLength(before + 1); // one click, one request
  const retried = sent.at(-1);
  expect(retried?.situation).toBe("ร้านกาแฟในเขตราชเทวี");
  expect(retried?.answers?.area_sqm).toBe("220");
  expect(retried?.declaredItems).toBeUndefined(); // picks were cleared

  await page.getByRole("button", { name: "ดูรายการที่ต้องเตรียม" }).click();
  await expect(page.getByLabel("มีแล้ว")).not.toBeChecked();
});
