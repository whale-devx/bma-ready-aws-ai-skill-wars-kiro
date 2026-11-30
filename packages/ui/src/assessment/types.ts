// Subset of contracts/public.md (public-v2-rc2, SHA-256 9028e8a7…9c51) that U001 consumes.
// U001 must not edit the contract. Replace this file with the MOB-published shared types
// once packages/contracts exposes them.

export type ServiceId = "food-premises-notification" | "food-premises-license";
export type Status = "unsupported" | "needs_information" | "not_ready" | "ready";
export type DataStatus = "verified" | "partial" | "sample" | "unavailable";
export type Mode = "live" | "fixture";
export type Tri<T extends string> = T | "other" | "unknown";
export type AnswerKey =
  | "district"
  | "nationality"
  | "applicant_type"
  | "filing"
  | "premises_type"
  | "area_sqm";

export interface AnswerSet {
  district?: Tri<"ratchathewi">;
  nationality?: Tri<"thai">;
  applicant_type?: Tri<"natural_person">;
  filing?: Tri<"self">;
  premises_type?: Tri<"fixed_food_premises">;
  area_sqm?: string;
  [itemKey: `item.${string}`]: "missing" | undefined;
}

export interface AssessRequest {
  situation: string;
  answers?: AnswerSet;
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

/** The browser client takes an injected fetch (contract: U001 `FetchLike`). */
export type FetchLike = (input: string, init: RequestInit) => Promise<Response>;
