import type { AssessSuccess, ErrorBody, ErrorCode, Mode } from "./types";

const CODES: readonly ErrorCode[] = ["invalid_request", "assessment_unavailable", "timeout"];
const STATUSES = ["unsupported", "needs_information", "not_ready", "ready"];
const DATA = ["verified", "partial", "sample", "unavailable"];
const SERVICES = ["food-premises-notification", "food-premises-license"];
const KEYS = ["district", "nationality", "applicant_type", "filing", "premises_type", "area_sqm"];
const STATES = ["missing", "declared", "unconfirmed", "unresolved"];

const isObj = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);
const isStr = (v: unknown): v is string => typeof v === "string";
const hasOnly = (o: Record<string, unknown>, keys: string[]) =>
  Object.keys(o).length === keys.length && keys.every((k) => k in o);

export function isErrorBody(value: unknown): value is ErrorBody {
  if (!isObj(value) || !hasOnly(value, ["error"]) || !isObj(value.error)) return false;
  const e = value.error;
  return (
    hasOnly(e, ["code", "message", "retryable"]) &&
    CODES.includes(e.code as ErrorCode) &&
    isStr(e.message) &&
    typeof e.retryable === "boolean"
  );
}

function isSource(v: unknown): boolean {
  return (
    isObj(v) &&
    hasOnly(v, ["id", "title", "url", "locator", "checkedOn", "effectiveDate"]) &&
    isStr(v.id) &&
    isStr(v.title) &&
    isStr(v.url) &&
    v.url.startsWith("https://") &&
    isStr(v.locator) &&
    isStr(v.checkedOn) &&
    (v.effectiveDate === null || isStr(v.effectiveDate))
  );
}

function isItem(v: unknown): boolean {
  return (
    isObj(v) &&
    hasOnly(v, ["id", "label", "reason", "required", "sourceIds", "state"]) &&
    isStr(v.id) &&
    isStr(v.label) &&
    isStr(v.reason) &&
    typeof v.required === "boolean" &&
    Array.isArray(v.sourceIds) &&
    v.sourceIds.every(isStr) &&
    STATES.includes(v.state as string)
  );
}

function isQuestion(v: unknown): boolean {
  return isObj(v) && hasOnly(v, ["key", "text"]) && KEYS.includes(v.key as string) && isStr(v.text);
}

/** Checks the response shape against the contract and the runtime mode this server expects. */
export function isAssessSuccess(value: unknown, expectedMode: Mode): value is AssessSuccess {
  if (!isObj(value)) return false;
  if (
    !hasOnly(value, [
      "serviceId",
      "status",
      "questions",
      "checklist",
      "sources",
      "dataStatus",
      "mode",
      "notice",
    ])
  )
    return false;
  const sources = value.sources;
  const checklist = value.checklist;
  if (!Array.isArray(sources) || !Array.isArray(checklist) || !Array.isArray(value.questions))
    return false;
  const sourceIds = new Set(sources.filter(isObj).map((s) => s.id));
  return (
    (value.serviceId === null || SERVICES.includes(value.serviceId as string)) &&
    STATUSES.includes(value.status as string) &&
    value.questions.every(isQuestion) &&
    checklist.every(isItem) &&
    sources.every(isSource) &&
    // Every checklist source ID must resolve to a source in the same response.
    checklist.every((i) =>
      (i as { sourceIds: string[] }).sourceIds.every((id) => sourceIds.has(id)),
    ) &&
    DATA.includes(value.dataStatus as string) &&
    value.mode === expectedMode &&
    isStr(value.notice) &&
    // Only genuine live inference with verified data may report ready.
    (value.status !== "ready" || (value.mode === "live" && value.dataStatus === "verified"))
  );
}
