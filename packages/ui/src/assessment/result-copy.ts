import type { ChecklistItem, ServiceId, Status } from "./types";

/**
 * Official GOV.BKK procedure titles, copied from U003 registry revision
 * u003-registry-2026-11-30-r1 (sources gb-eh0207-* and gb-eh0206-*, checked 2026-11-30).
 */
export const serviceName: Record<ServiceId, string> = {
  "food-premises-notification": "การขอรับหนังสือรับรองการแจ้งจัดตั้งสถานที่จำหน่ายอาหารหรือสถานที่สะสมอาหาร",
  "food-premises-license": "การขอรับใบอนุญาตจัดตั้งสถานที่จำหน่ายอาหารหรือสถานที่สะสมอาหาร (รายใหม่)",
};

/** Text and symbol per status, so it never depends on colour alone. */
export const statusTag: Record<Status, { symbol: string; label: string }> = {
  ready: { symbol: "✓", label: "พร้อมตามข้อมูลที่ตรวจสอบ" },
  not_ready: { symbol: "!", label: "ยังมีสิ่งที่ต้องเตรียม" },
  needs_information: { symbol: "?", label: "ข้อมูลไม่เพียงพอ" },
  unsupported: { symbol: "i", label: "ยังไม่รองรับบริการนี้" },
};

export type ItemState = ChecklistItem["state"];

export const itemState: Record<ItemState, { symbol: string; label: string }> = {
  declared: { symbol: "✓", label: "มีแล้ว" },
  missing: { symbol: "✕", label: "ยังไม่มี" },
  unconfirmed: { symbol: "?", label: "ยังไม่ยืนยัน" },
  unresolved: { symbol: "…", label: "รอตรวจสอบแหล่งข้อมูล" },
};

export const resultCopy = {
  routeUnknown: "ยังระบุขั้นตอนที่ต้องใช้ไม่ได้",
  outOfScope: "กรณีนี้อยู่นอกขอบเขตที่ผู้ช่วยตรวจได้",
  partial: "ข้อมูลครอบคลุมเพียงบางส่วน",
  sample: "ข้อมูลตัวอย่าง ไม่ใช่ผลการประเมินจริง",
  notApproval: "ผลนี้ช่วยเตรียมตัวเท่านั้น ไม่ใช่การอนุมัติ เจ้าหน้าที่เป็นผู้พิจารณาคำขอ",
  nextSteps: "ขั้นต่อไป",
  gapsTitle: "ทำไมยังไม่สรุปว่าพร้อม",
  gapNoQuestions: "ไม่มีคำถามเพิ่มเติมสำหรับคุณ",
  gapUnconfirmed: (n: number) => `ยังมี ${n} รายการที่คุณยังไม่ยืนยัน`,
  gapMissing: (n: number) => `มี ${n} รายการที่คุณระบุว่ายังไม่มี`,
  gapUnresolved: (n: number) => `${n} รายการรอตรวจสอบแหล่งข้อมูล ยืนยันเองไม่ได้`,
  gapReview: "แหล่งข้อมูลยังไม่ได้ตรวจทานครบ ระบบจึงยังไม่สรุปว่าพร้อม แม้คุณยืนยันครบทุกรายการ",
  allDeclaredButUnreviewed: "คุณยืนยันครบทุกรายการแล้ว ระบบจะยังไม่สรุปว่าพร้อมจนกว่าแหล่งข้อมูลจะได้รับการตรวจทาน",
  viewChecklist: "ดูรายการที่ต้องเตรียม",
  viewHandoff: "ดูช่องทางหน่วยงาน",
  answerMore: "ตอบคำถามเพิ่ม",
  backToOverview: "กลับไปภาพรวม",
  checklistTitle: "รายการที่ต้องเตรียม",
  checklistEmpty: "ยังไม่มีรายการที่ยืนยันแหล่งข้อมูลได้สำหรับกรณีนี้",
  required: "จำเป็น",
  optional: "ไม่บังคับ",
  yourDeclaration: "คำยืนยันของคุณ",
  unresolvedHint: "ยังยืนยันไม่ได้จนกว่าแหล่งข้อมูลจะได้รับการตรวจ",
  source: "ที่มา",
  checkSource: "ตรวจสอบที่มา",
  recheckAfterEdit: "ตรวจอีกครั้งหลังแก้ไข",
  unsentDeclarations: (n: number) => `มีคำยืนยันที่ยังไม่ได้ส่ง ${n} รายการ กดตรวจอีกครั้งเพื่ออัปเดตผล`,
  // S07
  sourceTitle: "ตรวจสอบที่มา",
  close: "ปิด",
  docTitle: "ชื่อเอกสาร",
  locator: "ตำแหน่งที่อ้างอิง",
  checkedOn: "ตรวจเมื่อ (วันที่อ่านแหล่งข้อมูล)",
  effectiveDate: "มีผลบังคับตั้งแต่",
  unknownDate: "ไม่ทราบ",
  openGuide: "เปิดคู่มือทางการ (เว็บภายนอก)",
  sourceMissing: "ไม่พบข้อมูลแหล่งที่มาที่ตรวจแล้วสำหรับรายการนี้",
  noSafeLink: "ไม่มีลิงก์ที่ตรวจแล้วสำหรับแหล่งข้อมูลนี้",
  // S10
  handoffTitle: "ช่องทางของหน่วยงาน",
  handoffNotice: "เว็บไซต์ถัดไปดำเนินการโดยหน่วยงานของรัฐ ไม่ใช่ BMA-Ready",
  guideCard: "คู่มือของหน่วยงาน",
  noChannels: "ยังไม่มีช่องทางที่ตรวจแล้วสำหรับกรณีนี้ กรุณาสอบถามสำนักงานเขตที่ร้านตั้งอยู่",
  backToResult: "กลับไปผลการตรวจ",
  openNamed: (title: string) => `เปิด ${title} (เว็บภายนอก)`,
} as const;

/** "2026-11-30" → "30 พฤศจิกายน 2569". Unparseable input is shown as given. */
export function thaiDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return iso;
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return new Intl.DateTimeFormat("th-TH", { dateStyle: "long", timeZone: "UTC" }).format(date);
}

/** Only reviewed HTTPS links are ever rendered as links. */
export function safeHttpsUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}
