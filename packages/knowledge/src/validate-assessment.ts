// U003 validateAssessment port (contracts/public.md). Synchronous and fail-closed:
// any shape error, invented or foreign ID, omitted mandatory item or disagreement
// with the deterministic checker returns { ok: false } (the caller maps it to 503).
import {
  ANSWER_KEYS,
  type AnswerKey,
  type ChecklistItem,
  type DataStatus,
  type Question,
  SERVICE_IDS,
  type ServiceId,
  type Source,
  type Status,
  type ValidationContext,
  type ValidationResult,
} from "./contract";
import { decideStatus } from "./readiness";
import { decidePilot } from "./route";

const ROOT_KEYS = ["serviceId", "status", "questions", "checklist", "sources", "dataStatus"];
const ITEM_KEYS = ["id", "label", "reason", "required", "sourceIds", "state"];
const STATUSES: readonly Status[] = ["unsupported", "needs_information", "not_ready", "ready"];
const DATA_STATUSES: readonly DataStatus[] = ["verified", "partial", "sample", "unavailable"];
const MAX_QUESTIONS = ANSWER_KEYS.length;
const MAX_TEXT = 500;

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const exactKeys = (o: Obj, keys: readonly string[]) =>
  Object.keys(o).length === keys.length && keys.every((k) => Object.hasOwn(o, k));
const isText = (v: unknown): v is string =>
  typeof v === "string" && v.trim().length > 0 && [...v].length <= MAX_TEXT;
const FAIL: ValidationResult = { ok: false };

/**
 * Checks evidence-side readiness as if the caller were in live mode. The caller
 * still applies its own mode: a fixture-mode result must never be shown as ready.
 */
export function validateAssessment(raw: unknown, ctx: ValidationContext): ValidationResult {
  if (!isObj(raw) || !exactKeys(raw, ROOT_KEYS)) return FAIL;
  const { serviceId, status, questions, checklist, sources, dataStatus } = raw;
  if (serviceId !== null && !SERVICE_IDS.includes(serviceId as ServiceId)) return FAIL;
  if (!STATUSES.includes(status as Status)) return FAIL;
  if (!DATA_STATUSES.includes(dataStatus as DataStatus)) return FAIL;
  if (!Array.isArray(questions) || !Array.isArray(checklist) || !Array.isArray(sources)) {
    return FAIL;
  }

  const vettedQuestions = parseQuestions(questions);
  if (!vettedQuestions) return FAIL;

  const eligibility = decidePilot(ctx.facts);
  if (serviceId !== eligibility.serviceId) return FAIL;
  if (dataStatus !== ctx.rules.dataStatus) return FAIL;
  const expected = decideStatus({
    eligibility,
    rules: eligibility.serviceId === null ? null : ctx.rules,
    request: ctx.request,
    mode: "live",
  });
  if (status !== expected.status) return FAIL;

  if (eligibility.serviceId === null) {
    if (checklist.length > 0 || sources.length > 0) return FAIL;
    return {
      ok: true,
      value: {
        serviceId: null,
        status: expected.status,
        questions: vettedQuestions,
        checklist: [],
        sources: [],
        dataStatus: ctx.rules.dataStatus,
      },
    };
  }
  if (ctx.rules.serviceId !== eligibility.serviceId) return FAIL;

  const trustedSources = new Map(ctx.rules.sources.map((s) => [s.id, s]));
  const ruleByItem = new Map(ctx.rules.rules.filter((r) => r.applies).map((r) => [r.item.id, r]));
  const expectedByItem = new Map(expected.items.map((i) => [i.id, i]));

  const vettedChecklist: ChecklistItem[] = [];
  const cited = new Set<string>();
  for (const entry of checklist) {
    if (!isObj(entry) || !exactKeys(entry, ITEM_KEYS)) return FAIL;
    const rule = typeof entry.id === "string" ? ruleByItem.get(entry.id) : undefined;
    const want = typeof entry.id === "string" ? expectedByItem.get(entry.id) : undefined;
    if (!rule || !want) return FAIL; // invented, excluded or other-route item
    if (vettedChecklist.some((c) => c.id === rule.item.id)) return FAIL;
    if (!isText(entry.label) || !isText(entry.reason)) return FAIL;
    if (entry.required !== want.required || entry.state !== want.state) return FAIL;
    const ids = entry.sourceIds;
    if (!Array.isArray(ids) || ids.length === 0 || new Set(ids).size !== ids.length) return FAIL;
    for (const id of ids) {
      // A source must exist in this route's rule set and back this very item.
      if (typeof id !== "string" || !trustedSources.has(id) || !rule.item.sourceIds.includes(id)) {
        return FAIL;
      }
      cited.add(id);
    }
    vettedChecklist.push({
      id: rule.item.id,
      label: rule.item.label,
      reason: entry.reason.trim(),
      required: want.required,
      sourceIds: [...ids] as string[],
      state: want.state,
    });
  }
  for (const want of expected.items) {
    if (want.required && !vettedChecklist.some((c) => c.id === want.id)) return FAIL;
  }

  for (const s of sources) {
    if (!isObj(s) || typeof s.id !== "string" || !trustedSources.has(s.id)) return FAIL;
    cited.add(s.id);
  }
  // Source metadata always comes from the registry, never from the model.
  const vettedSources: Source[] = ctx.rules.sources
    .filter((s) => cited.has(s.id))
    .map((s) => ({ ...s }));

  return {
    ok: true,
    value: {
      serviceId: eligibility.serviceId,
      status: expected.status,
      questions: vettedQuestions,
      checklist: vettedChecklist,
      sources: vettedSources,
      dataStatus: ctx.rules.dataStatus,
    },
  };
}

function parseQuestions(raw: unknown[]): Question[] | null {
  if (raw.length > MAX_QUESTIONS) return null;
  const out: Question[] = [];
  for (const q of raw) {
    if (!isObj(q) || !exactKeys(q, ["key", "text"])) return null;
    if (!ANSWER_KEYS.includes(q.key as AnswerKey) || !isText(q.text)) return null;
    if (out.some((x) => x.key === q.key)) return null;
    out.push({ key: q.key as AnswerKey, text: q.text.trim() });
  }
  return out;
}
