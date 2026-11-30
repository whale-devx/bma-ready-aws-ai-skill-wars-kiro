import type { ChoiceKey } from "./draft";
import { SITUATION_MAX } from "./draft";
import type { Status } from "./types";

const n = (value: number) => value.toLocaleString("en-US");

export const copy = {
  brandAlt: "BMA Ready",
  back: "กลับ",
  // S02
  title: "เล่าเรื่องร้านของคุณ",
  situationLabel: "อธิบายร้านที่ต้องการเปิด",
  privacyHint: "ไม่ต้องกรอกเลขบัตรประชาชนหรือแนบเอกสาร",
  counter: (count: number) => `${n(count)} / ${n(SITUATION_MAX)} ตัวอักษร`,
  situationEmpty: "กรุณาเล่าเรื่องร้านอย่างน้อยหนึ่งประโยค",
  situationTooLong: (count: number) =>
    `ข้อความยาวเกิน ${n(SITUATION_MAX)} ตัวอักษร (ตอนนี้ ${n(count)}) กรุณาตัดออก ${n(count - SITUATION_MAX)} ตัวอักษร`,
  exampleTitle: "ตัวอย่าง (แก้ไขได้)",
  exampleHint: "ตัวอย่างนี้เป็นเพียงข้อความตั้งต้น ไม่มีผลการตรวจล่วงหน้า",
  exampleText:
    "ร้านกาแฟเล็ก ๆ ในซอยรางน้ำ เขตราชเทวี ขายเครื่องดื่มและขนม มีที่นั่งไม่เกิน 10 ที่ พื้นที่ร้านทั้งหมด 40 ตารางเมตร ฉันเป็นคนไทย เปิดร้านในนามบุคคลธรรมดาและจะไปยื่นเรื่องที่สำนักงานเขตด้วยตนเอง ตอนนี้มีบัตรประจำตัวประชาชน สำเนาทะเบียนบ้านของฉัน และสัญญาเช่าพื้นที่ร้านแล้ว แต่ยังไม่มีใบรับรองแพทย์และยังไม่ได้อบรมสุขาภิบาลอาหาร",
  /** Checklist declarations that match the example text. Editing the text clears them. */
  exampleDeclarations: {
    "thai-id-card": "declared",
    "house-registration-applicant": "declared",
    "premises-right-evidence": "declared",
    "medical-certificate": "missing",
    "food-hygiene-training": "missing",
  } as Record<string, "declared" | "missing">,
  useExample: "ใช้ตัวอย่างนี้",
  submit: "ตรวจความพร้อม",
  // S04
  evaluating: "กำลังตรวจข้อมูลที่คุณกรอก",
  pleaseWait: "กรุณารอสักครู่",
  yourInput: "ข้อมูลที่คุณกรอก",
  backToEdit: "กลับไปแก้ข้อมูล",
  // S03
  clarifyTitle: "ขอข้อมูลเพิ่มอีกนิด",
  showDescription: "ดูข้อความที่คุณเล่าไว้",
  editDescription: "แก้ข้อความที่เล่า",
  recheck: "ตรวจอีกครั้ง",
  unknown: "ยังไม่ทราบ",
  areaLabel: "พื้นที่ร้าน",
  areaUnit: "ตร.ม.",
  areaPlaceholder: "เช่น 45.5",
  areaHint: "ใส่ตัวเลข ทศนิยมได้ไม่เกิน 6 ตำแหน่ง ระบบจะไม่ปัดเศษให้",
  areaFormat: "กรุณาใส่พื้นที่เป็นตัวเลข เช่น 45 หรือ 45.5",
  areaNotPositive: "พื้นที่ต้องมากกว่า 0 ตร.ม.",
  // S08
  editTitle: "แก้ไขข้อมูลและประเมินอีกครั้ง",
  editNotice: "เปลี่ยนบริการอาจทำให้รายการเอกสารเปลี่ยน คำยืนยันที่ใช้ไม่ได้จะถูกล้าง",
  editFacts: "แก้ไขข้อมูลร้าน",
  notAnswered: "ไม่ระบุ (ให้ระบบอ่านจากข้อความที่เล่า)",
  unsentTitle: "การแก้ไขที่ยังไม่ได้ส่ง",
  unsentHint: "ผลการตรวจครั้งก่อนยังแสดงอยู่ จนกว่าคุณจะกดประเมินอีกครั้ง",
  unsentNone: "ยังไม่มีการแก้ไข",
  reassess: "ประเมินอีกครั้ง",
  cancel: "ยกเลิก",
  // S11
  networkTitle: "เชื่อมต่ออินเทอร์เน็ตไม่ได้",
  networkMessage: "ตรวจการเชื่อมต่อแล้วลองอีกครั้ง ข้อมูลของคุณยังอยู่ครบ",
  unexpectedTitle: "ได้รับคำตอบที่อ่านไม่ได้",
  unexpectedMessage: "ลองอีกครั้ง ข้อมูลของคุณยังอยู่ครบ",
  inputKept: "ข้อมูลของคุณยังอยู่ครบ",
  yourDescription: "ข้อความที่คุณเล่า",
  retry: "ลองอีกครั้ง",
  fixInput: "แก้ไขข้อมูล",
} as const;

/** Thai status labels approved in the bma-thai-copywriting skill. */
export const statusLabel: Record<Status, string> = {
  ready: "พร้อมตามข้อมูลที่ตรวจสอบ",
  not_ready: "ยังมีสิ่งที่ต้องเตรียม",
  needs_information: "ข้อมูลไม่เพียงพอ",
  unsupported: "ยังไม่รองรับบริการนี้",
};

/** Fieldset legends used when the server sends no text, and in the edit sheet. */
export const choiceLegend: Record<ChoiceKey, string> = {
  district: "ร้านอยู่ในเขตใด",
  nationality: "ผู้ยื่นมีสัญชาติใด",
  applicant_type: "ผู้ยื่นเป็นใคร",
  filing: "จะยื่นเรื่องด้วยวิธีใด",
  premises_type: "สถานที่เป็นแบบใด",
};

/** Options per contract enum. "unknown" is always offered last. */
export const choiceOptions: Record<ChoiceKey, readonly { value: string; label: string }[]> = {
  district: [
    { value: "ratchathewi", label: "เขตราชเทวี" },
    { value: "other", label: "เขตอื่น" },
  ],
  nationality: [
    { value: "thai", label: "สัญชาติไทย" },
    { value: "other", label: "สัญชาติอื่น" },
  ],
  applicant_type: [
    { value: "natural_person", label: "บุคคลธรรมดา" },
    { value: "other", label: "นิติบุคคลหรือแบบอื่น" },
  ],
  filing: [
    { value: "self", label: "ไปยื่นด้วยตนเองที่สำนักงานเขต" },
    { value: "other", label: "วิธีอื่น" },
  ],
  premises_type: [
    { value: "fixed_food_premises", label: "ร้านอาหารหรือคาเฟ่ที่มีหน้าร้านถาวร" },
    { value: "other", label: "สถานที่แบบอื่น" },
  ],
};

export function optionLabel(key: ChoiceKey, value: string | undefined): string {
  if (value === undefined) return copy.notAnswered;
  if (value === "unknown") return copy.unknown;
  return choiceOptions[key].find((o) => o.value === value)?.label ?? value;
}
