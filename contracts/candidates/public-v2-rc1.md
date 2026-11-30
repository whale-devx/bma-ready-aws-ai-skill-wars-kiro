# BMA-Ready public-v2-rc1

Candidate prepared for the B001 MOB on 2026-11-29. PRD §11.1 records the expected v1 SHA-256 `94ab727cdc9526afc1746cd795d99f2b4e188eeeda0bbc65fe677ff7fd7a85f1`. The search found neither matching v1 bytes nor a decision approving them. The interfaces below define the proposed replacement.

The decision record belongs outside these bytes. Record the candidate ID, full SHA-256, decision, MOB approver and time when adopting it.

## Flow

The browser sends HTTP JSON `POST /api/assess` to the same origin. U004 invokes Kiro on the server with event credentials. The server never accepts the trusted mode from the client or the model.

## Services and statuses

- Service IDs are `food-premises-notification` (official EH0207) and `food-premises-license` (official EH0206).
- Statuses are `unsupported`, `needs_information`, `not_ready` and `ready`. `dataStatus` is `verified`, `partial`, `sample` or `unavailable`.
- `verified` means complete verified coverage of all applicable items.
- Precedence is `unsupported` > `needs_information` > `not_ready` > `ready`.
  - `unsupported` applies to a confirmed location outside Ratchathewi, an applicant other than a Thai natural person filing in person, an unsupported service or premises type, or a new fixed food premises above the 300 m² pilot scope. Unknown scope facts request clarification.
  - `needs_information` applies to material unknowns, conflicts, partial data, or unconfirmed declarations.
  - `not_ready` applies when items are explicitly missing and every other material fact and response is known.
  - `ready` requires complete verified data and every applicable declaration present.
- The current evidence covers routing and selected documents. Return an incomplete assessment for this coverage.
- `serviceId` is the selected route once the service is determinable, even if documents are missing. The route can be identifiable while the overall assessment is incomplete. `serviceId` is null when the route is undetermined or unsupported.
- The runtime mode is `live` for genuine backend inference and `fixture` for isolated tests. Only genuine inference with complete verified evidence may yield `ready`. A live failure returns an error; the demo never replays a stored result. Integrated acceptance uses genuine Kiro with edited input.
- For an in-scope case compare the positive area in square metres exactly: through **200 inclusive** select notification (EH0207), above **200** through **300 inclusive** select license (EH0206). Larger premises fall on the license side of the official threshold and exceed pilot coverage. Missing area requires a question and a null service ID. Eligibility ends at preparation guidance. Officials decide the application.

## Request rules

- The body is a plain object with no extra root keys. All maps and records are plain objects with bounded counts.
- The JSON body is at most 16 KiB. Trim `situation` and require 1–2000 Unicode code points. Omitted `answers` and `declaredItems` default to an empty object and empty list respectively. Reject extra keys, non-string answer values, more than 64 answers or declarations, and keys, values or IDs longer than 80 code points.
- Answer keys are `district`, `nationality`, `applicant_type`, `filing`, `premises_type` and `area_sqm`. Their enumerated values are defined below. Interpret an omitted key using explicit evidence in the current situation; ask if it remains materially unknown. An explicit `"unknown"` takes precedence over older prose.
- Only explicit facts count. For example, `filing: "self"` implies nothing about nationality. The current structured answer overrides older prose. Ambiguity in narrative text produces a question, never a guess.
- `area_sqm` is ASCII decimal matching `^(0|[1-9][0-9]*)(\.[0-9]{1,6})?$`. It has no sign, exponent or whitespace, and at most six fractional places. A numeric value must be positive. Use integer millionths of a square metre for the comparison, including for numbers extracted from Thai prose. The literal `"unknown"` requests clarification. An invalid structured value returns 400.
- `declaredItems` lists known item IDs declared present. An answer keyed `item.<id>` with the value `"missing"` marks that known ID missing. An unmentioned ID remains unconfirmed.
  - Duplicate ids are rejected.
  - Conflicting present and missing declarations for the same ID return 400.
  - Unknown ids are rejected.
  - Known ids that no longer apply after route edits are ignored.
- Applicable-rule mapping and known ids come only from the reviewed catalog.

## Errors

| Condition | HTTP | code | retryable |
|---|---|---|---|
| Malformed or oversized body, non-JSON media, invalid field, unknown ID or conflicting declarations | 400 | `invalid_request` | no |
| Registry load failure or invalid model response | 503 | `assessment_unavailable` | yes |
| Kiro timeout | 504 | `timeout` | yes |

Return 200 with `AssessSuccess` for completed assessments and clarification requests, including unsupported cases. On error return `ErrorBody` with a short resident-facing Thai message. If sources are missing for individual obligations, the result is `dataStatus: "partial"` with a safe handoff. It is not an error.

## Contract and ports

```ts
export type ServiceId = "food-premises-notification" | "food-premises-license";
export type Status = "unsupported" | "needs_information" | "not_ready" | "ready";
export type DataStatus = "verified" | "partial" | "sample" | "unavailable";
export type Mode = "live" | "fixture";
export type Tri<T extends string> = T | "other" | "unknown";
export type AnswerKey = "district" | "nationality" | "applicant_type" | "filing" | "premises_type" | "area_sqm";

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
export interface NormalizedRequest {
  situation: string;
  facts: VerifiedFacts;
  missingItemIds: ReadonlySet<string>;
  declaredItemIds: ReadonlySet<string>;
}

export interface Question { key: AnswerKey; text: string }
export interface Source {
  id: string; title: string; url: string;
  locator: string; checkedOn: string; effectiveDate: string | null;
}
export interface ChecklistItem {
  id: string; label: string; reason: string; required: boolean; sourceIds: string[];
  state: "missing" | "declared" | "unconfirmed" | "unresolved";
}
export interface AssessSuccess {
  serviceId: ServiceId | null; status: Status; questions: Question[];
  checklist: ChecklistItem[]; sources: Source[]; dataStatus: DataStatus;
  mode: Mode; notice: string;
}
export type ErrorCode = "invalid_request" | "assessment_unavailable" | "timeout";
export interface ErrorBody { error: { code: ErrorCode; message: string; retryable: boolean } }

export interface VerifiedFacts {
  district: Tri<"ratchathewi">; nationality: Tri<"thai">; applicantType: Tri<"natural_person">;
  filing: Tri<"self">; premisesType: Tri<"fixed_food_premises">; areaMicro: bigint | "unknown";
}
export interface PilotEligibility { serviceId: ServiceId | null; eligible: boolean; reasons: string[] }
export declare function decidePilot(facts: VerifiedFacts): PilotEligibility;

export interface ItemDef { id: string; label: string; serviceIds: ServiceId[]; sourceIds: string[] }
export interface ItemRegistry { items: readonly ItemDef[] }
export interface ApplicableRule { id: string; item: ItemDef; applies: boolean; required: boolean }
export interface RuleSet {
  serviceId: ServiceId; registry: ItemRegistry; rules: readonly ApplicableRule[];
  sources: readonly Source[]; dataStatus: DataStatus; reviewed: boolean;
}
export type LoadRulesResult = { ok: true; rules: RuleSet } | { ok: false };

export type RawModelValue = unknown;
export type InvokeResult = { ok: true; value: RawModelValue } | { ok: false; reason: "timeout" | "failure" };
export interface KiroPrompt { stage: "classify" | "explain"; payload: string }

export interface ValidationContext { facts: VerifiedFacts; rules: RuleSet; request: NormalizedRequest }
export type VettedAssessment = Omit<AssessSuccess, "mode" | "notice">;
export type ValidationResult = { ok: true; value: VettedAssessment } | { ok: false };

export type FetchLike = typeof fetch;

export interface AssessPorts {
  loadRules(serviceId: ServiceId, facts: VerifiedFacts): Promise<LoadRulesResult>;
  invoke(prompt: KiroPrompt): Promise<InvokeResult>;
  validateAssessment(raw: RawModelValue, ctx: ValidationContext): ValidationResult;
  readonly mode: Mode;
}
export declare function assess(req: AssessRequest, ports: AssessPorts): Promise<AssessSuccess | ErrorBody>;
```

U001 is the browser client and takes an injected `FetchLike` (native `fetch` is acceptable). U002 `assess` classifies facts and extracts them through the injected Kiro `invoke`. It then retrieves the applicable rules from U003 and has Kiro explain them. U003 owns `loadRules` and `validateAssessment`. `validateAssessment` is synchronous and returns only a vetted success. U004 owns `invoke`, HTTP and timeouts. `mode`, `notice` and all source metadata come from trusted implementation. Resolve IDs to HTTPS URLs, locators and review dates in the reviewed registry. Reject invented or dangling IDs, omitted applicable mandatory items and unsupported claims. When no service is selectable, return the scoped clarification or handoff with empty checklist; no service-specific lookup is required. For a selected service with partial coverage include the limitation and official handoff in `notice`.

The UI discards late responses for an older edit. The server re-evaluates applicability each time and drops old-route declarations. If the model generates malformed output or disagrees with deterministic validation, return 503. A missing individual source or contested form number instead yields qualified guidance from the reviewed subset. Include a question about a document only when answerable using the public request fields; document presence/missing controls use checklist item IDs.

Parsed integer areas and sets are internal values. Serialize any facts passed to Kiro as decimal strings and arrays. When a user explicitly answers “unknown”, retain the unknown and offer a partial plan or official handoff rather than repeatedly asking the same question.

## Test doubles

- **U001:** a scripted fake `FetchLike` returning 200, 400, 503 and 504 bodies. It never touches the network.
- **U002:** fixture `loadRules` (reviewed, partial and failing variants), a scripted `invoke`, a stub `validateAssessment`, and a constant `mode`.
- **U003:** a fixture registry, and malformed, extra-key and foreign-source raw model values.
- **U004:** a fake transport and a controllable clock for timeout and failure paths. It uses no live Kiro.
