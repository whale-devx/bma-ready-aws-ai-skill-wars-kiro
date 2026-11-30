import type { AnswerKey, ErrorCode } from "./contract";

/** Resident-facing Thai copy for intake. Draft wording pending a bma-thai-copywriting review. */

export const QUESTION_TEXT: Record<AnswerKey, string> = {
  district: "ร้านของคุณตั้งอยู่ในเขตใดของกรุงเทพฯ",
  premises_type: "ธุรกิจของคุณเป็นร้านอาหารหรือร้านจำหน่ายอาหารที่มีที่ตั้งประจำใช่หรือไม่",
  area_sqm: "พื้นที่ประกอบกิจการของร้านทั้งหมดกี่ตารางเมตร",
  applicant_type: "ผู้ยื่นเรื่องเป็นบุคคลธรรมดาหรือนิติบุคคล (เช่น บริษัท)",
  nationality: "ผู้ยื่นเรื่องมีสัญชาติไทยใช่หรือไม่",
  filing: "คุณจะไปยื่นเรื่องด้วยตนเองใช่หรือไม่",
};

export const FACT_LABEL: Record<AnswerKey, string> = {
  district: "เขตที่ตั้งร้าน",
  premises_type: "ประเภทสถานที่",
  area_sqm: "พื้นที่ร้าน",
  applicant_type: "ประเภทผู้ยื่น",
  nationality: "สัญชาติผู้ยื่น",
  filing: "วิธียื่นเรื่อง",
};

export const PILOT_SCOPE =
  "ตอนนี้ BMA-Ready รองรับเฉพาะร้านอาหารที่มีที่ตั้งประจำในเขตราชเทวี พื้นที่ไม่เกิน 300 ตารางเมตร ซึ่งบุคคลธรรมดาสัญชาติไทยไปยื่นเรื่องด้วยตนเอง";

export const REFERRAL = "กรุณาติดต่อสำนักงานเขตที่ร้านตั้งอยู่โดยตรงเพื่อสอบถามขั้นตอนที่ใช้กับกรณีของคุณ";

export function unsupportedNotice(keys: readonly AnswerKey[]): string {
  const labels = keys.map((key) => FACT_LABEL[key]).join(", ");
  return `${PILOT_SCOPE} ข้อมูลที่อยู่นอกขอบเขตนี้: ${labels} ${REFERRAL}`;
}

export const ASK_NOTICE = "กรุณาตอบคำถามด้านล่าง ระบบจะยังไม่สรุปความพร้อมหรือเลือกบริการจนกว่าจะได้ข้อมูลที่จำเป็น";

export function declinedNotice(keys: readonly AnswerKey[]): string {
  const labels = keys.map((key) => FACT_LABEL[key]).join(", ");
  return `คุณระบุว่ายังไม่ทราบ${labels} ระบบจึงยังเลือกบริการให้ไม่ได้และจะไม่ถามซ้ำ เมื่อทราบข้อมูลแล้วคุณแก้ไขคำตอบได้ทุกเมื่อ หรือ${REFERRAL}`;
}

export const ERROR_MESSAGE: Record<ErrorCode, string> = {
  invalid_request: "ข้อมูลที่ส่งมาไม่ถูกต้อง กรุณาตรวจสอบแล้วลองใหม่",
  assessment_unavailable: "ระบบประเมินไม่พร้อมใช้งานชั่วคราว กรุณาลองใหม่อีกครั้ง",
  timeout: "ระบบใช้เวลานานเกินไป กรุณาลองใหม่อีกครั้ง",
};
export const READY_NOTICE =
  "ผลนี้ประเมินจากข้อมูลที่คุณระบุและเอกสารที่ตรวจสอบแล้ว กรุณายืนยันกับสำนักงานเขตก่อนยื่นเรื่องจริง";
export const NOT_READY_NOTICE =
  "ยังเตรียมเอกสารไม่ครบตามรายการด้านล่าง กรุณาเตรียมให้ครบแล้วตรวจสอบกับสำนักงานเขตก่อนยื่นเรื่อง";
export const INCOMPLETE_NOTICE =
  "ข้อมูลหรือหลักฐานบางส่วนยังไม่ครบถ้วน ระบบจึงยังไม่สรุปว่าพร้อมยื่นเรื่อง รายการด้านล่างเป็นเพียงแนวทางจากข้อมูลที่ตรวจสอบแล้ว กรุณาติดต่อสำนักงานเขตเพื่อยืนยันก่อนยื่นเรื่อง";
