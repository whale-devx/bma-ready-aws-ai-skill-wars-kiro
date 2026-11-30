import { expect, test } from "@playwright/test";

test("health check shows explicit success text", async ({ page }) => {
  await page.goto("/status");
  await expect(page.getByText("ยังไม่ได้ตรวจสอบ")).toBeVisible();

  await page.getByRole("button", { name: "ตรวจสอบสถานะ" }).click();

  await expect(page.getByText("พื้นที่ทำงานพร้อมใช้งาน")).toBeVisible();
});
