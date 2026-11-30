// Local mirror of the types in contracts/public.md (public-v2-rc2,
// SHA-256 9028e8a752bad8c12350206fe9e78a5a1e3e8f1dfa4f4c75c968740a100b9c51).
// @bma/contracts does not export these types yet. Replace this file with that
// import once MOB publishes them. Do not change a shape here without a MOB change.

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

export interface VerifiedFacts {
  district: Tri<"ratchathewi">;
  nationality: Tri<"thai">;
  applicantType: Tri<"natural_person">;
  filing: Tri<"self">;
  premisesType: Tri<"fixed_food_premises">;
  areaMicro: bigint | "unknown";
}
export interface NormalizedRequest {
  situation: string;
  facts: VerifiedFacts;
  missingItemIds: ReadonlySet<string>;
  declaredItemIds: ReadonlySet<string>;
}
export interface PilotEligibility {
  serviceId: ServiceId | null;
  eligible: boolean;
  reasons: string[];
}

export interface ItemDef {
  id: string;
  label: string;
  serviceIds: ServiceId[];
  sourceIds: string[];
}
export interface ItemRegistry {
  items: readonly ItemDef[];
}
export interface ApplicableRule {
  id: string;
  item: ItemDef;
  applies: boolean;
  required: boolean;
}
export interface RuleSet {
  serviceId: ServiceId;
  registry: ItemRegistry;
  rules: readonly ApplicableRule[];
  sources: readonly Source[];
  dataStatus: DataStatus;
  reviewed: boolean;
}
export type LoadRulesResult = { ok: true; rules: RuleSet } | { ok: false };
export type LoadCatalogResult =
  | { ok: true; catalog: ItemRegistry; revision: string }
  | { ok: false };

export interface ValidationContext {
  facts: VerifiedFacts;
  rules: RuleSet;
  request: NormalizedRequest;
}
export type VettedAssessment = Omit<AssessSuccess, "mode" | "notice">;
export type ValidationResult = { ok: true; value: VettedAssessment } | { ok: false };

export const SERVICE_IDS: readonly ServiceId[] = [
  "food-premises-notification",
  "food-premises-license",
];
export const ANSWER_KEYS: readonly AnswerKey[] = [
  "district",
  "nationality",
  "applicant_type",
  "filing",
  "premises_type",
  "area_sqm",
];
