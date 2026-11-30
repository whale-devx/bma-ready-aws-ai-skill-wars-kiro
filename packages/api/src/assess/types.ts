// Mirrors the parts of contracts/public.md (public-v2-rc2) that U004 uses.
// The contract file stays the source of truth. Do not extend these types.
export type ServiceId = "food-premises-notification" | "food-premises-license";
export type Status = "unsupported" | "needs_information" | "not_ready" | "ready";
export type DataStatus = "verified" | "partial" | "sample" | "unavailable";
export type Mode = "live" | "fixture";
export type AnswerKey =
  | "district"
  | "nationality"
  | "applicant_type"
  | "filing"
  | "premises_type"
  | "area_sqm";

export interface AssessRequest {
  situation: string;
  answers?: Record<string, string>;
  declaredItems?: string[];
}

export interface Question {
  key: AnswerKey;
  text: string;
}

export interface Source {
  id: string;
  title: string;
  url: string;
  locator: string;
  checkedOn: string;
  effectiveDate: string | null;
}

export interface ChecklistItem {
  id: string;
  label: string;
  reason: string;
  required: boolean;
  sourceIds: string[];
  state: "missing" | "declared" | "unconfirmed" | "unresolved";
}

export interface AssessSuccess {
  serviceId: ServiceId | null;
  status: Status;
  questions: Question[];
  checklist: ChecklistItem[];
  sources: Source[];
  dataStatus: DataStatus;
  mode: Mode;
  notice: string;
}

export type ErrorCode = "invalid_request" | "assessment_unavailable" | "timeout";

export interface ErrorBody {
  error: { code: ErrorCode; message: string; retryable: boolean };
}

export type RawModelValue = unknown;
export type InvokeResult =
  | { ok: true; value: RawModelValue }
  | { ok: false; reason: "timeout" | "failure" };
export interface KiroPrompt {
  stage: "classify" | "explain";
  payload: string;
}
export type InvokePort = (prompt: KiroPrompt) => Promise<InvokeResult>;

/** U002 owns the implementation. U004 only composes it. */
export type AssessFn = (req: AssessRequest) => Promise<AssessSuccess | ErrorBody>;
