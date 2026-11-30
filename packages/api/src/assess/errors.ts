import type { ErrorBody, ErrorCode } from "./types";

const TABLE: Record<ErrorCode, { status: 400 | 503 | 504; message: string; retryable: boolean }> = {
  invalid_request: {
    status: 400,
    message: "ข้อมูลที่ส่งไม่ถูกต้อง กรุณาตรวจสอบแล้วลองอีกครั้ง",
    retryable: false,
  },
  assessment_unavailable: {
    status: 503,
    message: "ระบบประเมินใช้งานไม่ได้ชั่วคราว กรุณาลองอีกครั้ง",
    retryable: true,
  },
  timeout: {
    status: 504,
    message: "ใช้เวลานานเกินไป กรุณาลองอีกครั้ง",
    retryable: true,
  },
};

export function errorBody(code: ErrorCode): ErrorBody {
  const { message, retryable } = TABLE[code];
  return { error: { code, message, retryable } };
}

export function statusFor(code: ErrorCode): 400 | 503 | 504 {
  return TABLE[code].status;
}
