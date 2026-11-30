import { expect, type Page, test } from "@playwright/test";

// Live Kiro: the server must run with BMA_LIVE_ASSESS=1. Each assessment takes about 30 s.
const LIVE = process.env.BMA_E2E_LIVE === "1";
const ASSESS_TIMEOUT = 120_000;
const SITUATION =
  "ฉันเป็นคนไทย จะเปิดร้านอาหารที่มีหน้าร้านถาวรที่เขตราชเทวี ในนามตัวเอง และจะไปยื่นเรื่องเองที่สำนักงานเขต";
const NOTIFICATION = "การขอรับหนังสือรับรองการแจ้ง";
const LICENSE = "การขอรับใบอนุญาต";

/**
 * A live Kiro call can exceed its deadline. The resident then sees the contract error and a
 * retry button. Press it once, as a resident would, and record that it happened.
 */
async function retryOnceIfFailed(page: Page) {
  const retry = page.getByRole("button", { name: "ลองอีกครั้ง" });
  if (!(await retry.isVisible())) return;
  test
    .info()
    .annotations.push({ type: "live-retry", description: "retryable error, pressed retry" });
  await retry.click();
}

/** Answers whatever follow-up the live model leaves open, then waits for a result screen. */
async function answerUntilResult(page: Page, area: string) {
  let retried = false;
  for (let round = 0; round < 4; round++) {
    const clarify = page.getByText("ขอข้อมูลเพิ่มอีกนิด");
    const result = page.getByRole("button", { name: "แก้ไขข้อมูลร้าน" });
    const retry = page.getByRole("button", { name: "ลองอีกครั้ง" });
    await expect(clarify.or(result).or(retry)).toBeVisible({ timeout: ASSESS_TIMEOUT });
    if (await result.isVisible()) return;
    if (await retry.isVisible()) {
      if (retried) throw new Error("live assessment failed twice in a row");
      retried = true;
      await retryOnceIfFailed(page);
      continue;
    }
    const premises = page.getByLabel("ร้านอาหารหรือคาเฟ่ที่มีหน้าร้านถาวร");
    if (await premises.isVisible()) await premises.check();
    const areaInput = page.getByLabel("พื้นที่ร้าน");
    if (await areaInput.isVisible()) await areaInput.fill(area);
    await page.getByRole("button", { name: "ตรวจอีกครั้ง" }).click();
  }
  throw new Error("no result after four rounds");
}

test.describe("live assessment journey", () => {
  test.skip(!LIVE, "set BMA_E2E_LIVE=1 and run the server with BMA_LIVE_ASSESS=1");
  test.setTimeout(6 * ASSESS_TIMEOUT);

  test("asks for the area, then 180 to 220 m² changes notification to licence", async ({
    page,
  }) => {
    await page.goto("/business");
    await page.getByLabel("อธิบายร้านที่ต้องการเปิด").fill(SITUATION);
    await page.getByRole("button", { name: "ตรวจความพร้อม" }).click();

    // No area in the text: the live result must ask for it.
    await expect(page.getByText("ขอข้อมูลเพิ่มอีกนิด")).toBeVisible({ timeout: ASSESS_TIMEOUT });
    await expect(page.getByLabel("พื้นที่ร้าน")).toBeVisible();
    await page.screenshot({ path: "test-results/evidence/01-asks-area.png", fullPage: true });

    await answerUntilResult(page, "180");
    await expect(page.getByText(NOTIFICATION).first()).toBeVisible();
    await expect(page.getByText("ข้อมูลครอบคลุมเพียงบางส่วน").first()).toBeVisible();
    await page.screenshot({ path: "test-results/evidence/02-area-180.png", fullPage: true });

    await page.getByRole("button", { name: "ดูรายการที่ต้องเตรียม" }).click();
    await expect(page.getByRole("button", { name: "ตรวจสอบที่มา" }).first()).toBeVisible();
    const items180 = await page.getByRole("button", { name: "ตรวจสอบที่มา" }).count();
    await page.getByRole("button", { name: "กลับไปภาพรวม" }).click();

    await page.getByRole("button", { name: "แก้ไขข้อมูลร้าน" }).click();
    await page.getByLabel("พื้นที่ร้าน").fill("220");
    await page.getByRole("button", { name: "ประเมินอีกครั้ง" }).click();
    const licence = page.getByText(LICENSE).first();
    const retry = page.getByRole("button", { name: "ลองอีกครั้ง" });
    await expect(licence.or(retry)).toBeVisible({ timeout: ASSESS_TIMEOUT });
    await retryOnceIfFailed(page);
    await expect(licence).toBeVisible({ timeout: ASSESS_TIMEOUT });
    await expect(page.getByText(NOTIFICATION)).toHaveCount(0);
    await page.screenshot({ path: "test-results/evidence/03-area-220.png", fullPage: true });

    await page.getByRole("button", { name: "ดูรายการที่ต้องเตรียม" }).click();
    await expect(page.getByRole("button", { name: "ตรวจสอบที่มา" }).first()).toBeVisible();
    expect(await page.getByRole("button", { name: "ตรวจสอบที่มา" }).count()).not.toBe(items180);
    await page.screenshot({ path: "test-results/evidence/04-checklist-220.png", fullPage: true });
  });
});

test.describe("failure responses keep the input (browser, scripted HTTP)", () => {
  for (const [status, code] of [
    [503, "assessment_unavailable"],
    [504, "timeout"],
  ] as const) {
    test(`${status} ${code} shows a safe message, keeps the text and retries with it`, async ({
      page,
    }) => {
      const bodies: string[] = [];
      await page.route("**/api/assess", async (route) => {
        bodies.push(route.request().postData() ?? "");
        await route.fulfill({
          status,
          contentType: "application/json",
          body: JSON.stringify({
            error: { code, message: "ระบบประเมินใช้งานไม่ได้ชั่วคราว กรุณาลองอีกครั้ง", retryable: true },
          }),
        });
      });
      await page.goto("/business");
      await page.getByLabel("อธิบายร้านที่ต้องการเปิด").fill(SITUATION);
      await page.getByRole("button", { name: "ตรวจความพร้อม" }).click();
      await expect(page.getByText("ระบบประเมินใช้งานไม่ได้ชั่วคราว").first()).toBeVisible();
      await expect(page.getByText(SITUATION).first()).toBeVisible();
      await page.getByRole("button", { name: "ลองอีกครั้ง" }).click();
      await expect.poll(() => bodies.length).toBe(2);
      expect(JSON.parse(bodies[1] ?? "{}").situation).toBe(SITUATION);
    });
  }
});
