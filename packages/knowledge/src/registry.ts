// U003 rule and evidence registry: schema and fail-closed validation.
// Data lives in packages/knowledge/data/registry.json. Every check returns an error
// message instead of throwing, so a load failure maps to the contract's 503 path.
import { SERVICE_IDS, type ServiceId } from "./contract";

export type EvidenceState = "draft" | "reviewed" | "stale";
export type FactKey = "district" | "nationality" | "applicantType" | "filing" | "premisesType";

export type Condition =
  | { kind: "always" }
  | { kind: "fact"; fact: FactKey; op: "eq" | "ne"; value: string }
  | { kind: "area_above"; micro: bigint }
  | { kind: "unmodelled"; note: string };

export interface RegistrySource {
  id: string;
  title: string;
  url: string;
  issuer: string;
  locator: string;
  checkedOn: string;
  effectiveDate: string | null;
  documentDate: string | null;
  serviceIds: ServiceId[];
  evidenceState: EvidenceState;
}
export interface RegistryItem {
  id: string;
  label: string;
  serviceIds: ServiceId[];
}
export interface RegistryRule {
  id: string;
  serviceId: ServiceId;
  kind: "route" | "handoff" | "document";
  itemId: string | null;
  condition: Condition;
  required: boolean;
  statement: string;
  sourceIds: string[];
  evidenceState: EvidenceState;
}
export interface ReviewRecord {
  recordId: string;
  reviewer: string;
  reviewedOn: string;
}
export interface FormReference {
  id: string;
  serviceId: ServiceId;
  itemId: string;
  status: "pending_confirmation" | "confirmed";
  resolvedValue: string | null;
  observed: { sourceId: string; value: string }[];
  relatedSourceIds: string[];
  note: string;
}
export interface Threshold {
  id: string;
  micro: bigint;
  inclusive: boolean;
  basis: "official_source" | "pilot_scope";
  status: "candidate" | "reviewed" | "contract_scope";
  sourceIds: string[];
  note: string;
}
export interface Registry {
  schemaVersion: 1;
  revision: string;
  notice: string;
  reviews: ReviewRecord[];
  thresholds: Threshold[];
  sources: RegistrySource[];
  items: RegistryItem[];
  rules: RegistryRule[];
  formReferences: FormReference[];
  openQuestions: string[];
}
export type ParseRegistryResult =
  | { ok: true; registry: Registry }
  | { ok: false; errors: string[] };

const OFFICIAL_HOSTS = new Set([
  "gov.bangkok.go.th",
  "foodsanitation.bangkok.go.th",
  "webportal.bangkok.go.th",
]);
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const ID = /^[a-z0-9][a-z0-9-]{0,79}$/;
const FORBIDDEN_TEXT = /sample|example\.invalid|seed|workshop/i;
const FACT_KEYS: readonly FactKey[] = [
  "district",
  "nationality",
  "applicantType",
  "filing",
  "premisesType",
];
const EVIDENCE_STATES: readonly EvidenceState[] = ["draft", "reviewed", "stale"];

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const isStr = (v: unknown): v is string => typeof v === "string" && v.length > 0;
const isStrArr = (v: unknown): v is string[] => Array.isArray(v) && v.every(isStr);
const isService = (v: unknown): v is ServiceId => SERVICE_IDS.includes(v as ServiceId);
const isMicro = (v: unknown): v is string => typeof v === "string" && /^[1-9][0-9]*$/.test(v);

function hasExactKeys(o: Obj, keys: readonly string[], where: string, errors: string[]): boolean {
  const extra = Object.keys(o).filter((k) => !keys.includes(k));
  const missing = keys.filter((k) => !(k in o));
  for (const k of extra) {
    errors.push(
      /fee/i.test(k)
        ? `${where}: fee field "${k}" is not allowed`
        : `${where}: unexpected key "${k}"`,
    );
  }
  for (const k of missing) errors.push(`${where}: missing key "${k}"`);
  return extra.length === 0 && missing.length === 0;
}

function officialHttps(url: unknown): boolean {
  if (typeof url !== "string") return false;
  try {
    const u = new URL(url);
    return u.protocol === "https:" && OFFICIAL_HOSTS.has(u.hostname);
  } catch {
    return false;
  }
}

function parseCondition(v: unknown, where: string, errors: string[]): Condition | null {
  if (!isObj(v)) {
    errors.push(`${where}: condition must be an object`);
    return null;
  }
  switch (v.kind) {
    case "always":
      return hasExactKeys(v, ["kind"], where, errors) ? { kind: "always" } : null;
    case "fact":
      if (!hasExactKeys(v, ["kind", "fact", "op", "value"], where, errors)) return null;
      if (
        !FACT_KEYS.includes(v.fact as FactKey) ||
        (v.op !== "eq" && v.op !== "ne") ||
        !isStr(v.value)
      ) {
        errors.push(`${where}: invalid fact condition`);
        return null;
      }
      return { kind: "fact", fact: v.fact as FactKey, op: v.op, value: v.value };
    case "area_above":
      if (!hasExactKeys(v, ["kind", "micro"], where, errors) || !isMicro(v.micro)) {
        errors.push(`${where}: invalid area condition`);
        return null;
      }
      return { kind: "area_above", micro: BigInt(v.micro) };
    case "unmodelled":
      if (!hasExactKeys(v, ["kind", "note"], where, errors) || !isStr(v.note)) return null;
      return { kind: "unmodelled", note: v.note };
    default:
      errors.push(`${where}: unknown condition kind`);
      return null;
  }
}

/** Validates raw registry JSON. Returns every error found; never a partial registry. */
export function parseRegistry(input: unknown): ParseRegistryResult {
  const errors: string[] = [];
  if (!isObj(input)) return { ok: false, errors: ["registry: must be an object"] };
  // Work on a copy so freezing the result never touches the caller's object.
  const raw: Obj = structuredClone(input);
  const rootKeys = [
    "schemaVersion",
    "revision",
    "notice",
    "reviews",
    "thresholds",
    "sources",
    "items",
    "rules",
    "formReferences",
    "openQuestions",
  ];
  if (!hasExactKeys(raw, rootKeys, "registry", errors)) return { ok: false, errors };
  if (raw.schemaVersion !== 1) errors.push("registry: schemaVersion must be 1");
  if (!isStr(raw.revision)) errors.push("registry: revision is required");
  if (!isStr(raw.notice)) errors.push("registry: notice is required");
  if (!isStrArr(raw.openQuestions)) errors.push("registry: openQuestions must be strings");
  const arrays = ["reviews", "thresholds", "sources", "items", "rules", "formReferences"] as const;
  for (const k of arrays) if (!Array.isArray(raw[k])) errors.push(`registry: ${k} must be a list`);
  if (errors.length > 0) return { ok: false, errors };

  if (FORBIDDEN_TEXT.test(JSON.stringify(raw))) {
    errors.push("registry: sample, seed or workshop data is not allowed");
  }

  const seen = new Set<string>();
  const uniqueId = (id: unknown, where: string): id is string => {
    if (typeof id !== "string" || !ID.test(id)) {
      errors.push(`${where}: invalid id`);
      return false;
    }
    if (seen.has(id)) {
      errors.push(`${where}: duplicate id "${id}"`);
      return false;
    }
    seen.add(id);
    return true;
  };
  const evidenceState = (v: unknown, where: string): EvidenceState => {
    if (!EVIDENCE_STATES.includes(v as EvidenceState))
      errors.push(`${where}: invalid evidenceState`);
    return v as EvidenceState;
  };

  // Review records: the only basis for a "reviewed" state.
  const reviews: ReviewRecord[] = [];
  for (const [i, r] of (raw.reviews as unknown[]).entries()) {
    const where = `reviews[${i}]`;
    if (!isObj(r) || !hasExactKeys(r, ["recordId", "reviewer", "reviewedOn"], where, errors))
      continue;
    if (
      !isStr(r.recordId) ||
      !isStr(r.reviewer) ||
      !(typeof r.reviewedOn === "string" && ISO_DATE.test(r.reviewedOn))
    ) {
      errors.push(`${where}: incomplete review record`);
      continue;
    }
    reviews.push({ recordId: r.recordId, reviewer: r.reviewer, reviewedOn: r.reviewedOn });
  }
  const reviewedIds = new Set(reviews.map((r) => r.recordId));
  const requireReviewIfReviewed = (id: string, state: EvidenceState, where: string) => {
    if (state === "reviewed" && !reviewedIds.has(id)) {
      errors.push(`${where}: "${id}" is reviewed but has no review record`);
    }
  };

  const sources: RegistrySource[] = [];
  const sourceKeys = [
    "id",
    "title",
    "url",
    "issuer",
    "locator",
    "checkedOn",
    "effectiveDate",
    "serviceIds",
    "evidenceState",
  ];
  for (const [i, s] of (raw.sources as unknown[]).entries()) {
    const where = `sources[${i}]`;
    if (!isObj(s)) {
      errors.push(`${where}: must be an object`);
      continue;
    }
    const keys = "documentDate" in s ? [...sourceKeys, "documentDate"] : sourceKeys;
    if (!hasExactKeys(s, keys, where, errors)) continue;
    if (!uniqueId(s.id, where)) continue;
    for (const k of ["title", "issuer", "locator"] as const) {
      if (!isStr(s[k])) errors.push(`${where}: ${k} is required`);
    }
    if (!officialHttps(s.url)) errors.push(`${where}: url must be HTTPS on an official BMA host`);
    if (!(typeof s.checkedOn === "string" && ISO_DATE.test(s.checkedOn))) {
      errors.push(`${where}: checkedOn must be an ISO date`);
    }
    if (
      !(
        s.effectiveDate === null ||
        (typeof s.effectiveDate === "string" && ISO_DATE.test(s.effectiveDate))
      )
    ) {
      errors.push(`${where}: effectiveDate must be null (unknown) or an ISO date`);
    }
    const documentDate = s.documentDate ?? null;
    if (
      !(documentDate === null || (typeof documentDate === "string" && ISO_DATE.test(documentDate)))
    ) {
      errors.push(`${where}: documentDate must be an ISO date`);
    }
    if (
      !Array.isArray(s.serviceIds) ||
      s.serviceIds.length === 0 ||
      !s.serviceIds.every(isService)
    ) {
      errors.push(`${where}: serviceIds must list known services`);
    }
    const state = evidenceState(s.evidenceState, where);
    requireReviewIfReviewed(s.id, state, where);
    sources.push({
      ...(s as unknown as RegistrySource),
      documentDate: documentDate as string | null,
    });
  }
  const sourceById = new Map(sources.map((s) => [s.id, s]));

  const items: RegistryItem[] = [];
  for (const [i, it] of (raw.items as unknown[]).entries()) {
    const where = `items[${i}]`;
    if (!isObj(it) || !hasExactKeys(it, ["id", "label", "serviceIds"], where, errors)) continue;
    if (!uniqueId(it.id, where)) continue;
    if (!isStr(it.label)) errors.push(`${where}: label is required`);
    if (
      !Array.isArray(it.serviceIds) ||
      it.serviceIds.length === 0 ||
      !it.serviceIds.every(isService)
    ) {
      errors.push(`${where}: serviceIds must list known services`);
    }
    items.push(it as unknown as RegistryItem);
  }
  const itemById = new Map(items.map((it) => [it.id, it]));

  const citesOwnRoute = (
    ids: unknown,
    serviceId: ServiceId,
    where: string,
    label: string,
  ): ids is string[] => {
    if (!isStrArr(ids)) {
      errors.push(`${where}: sourceIds must be strings`);
      return false;
    }
    let ok = true;
    for (const id of ids) {
      const s = sourceById.get(id);
      if (!s) {
        errors.push(`${where}: "${label}" cites unknown source "${id}"`);
        ok = false;
      } else if (!s.serviceIds.includes(serviceId)) {
        errors.push(`${where}: "${label}" cites "${id}" from another route`);
        ok = false;
      }
    }
    return ok;
  };

  const rules: RegistryRule[] = [];
  const ruleKeys = [
    "id",
    "serviceId",
    "kind",
    "itemId",
    "condition",
    "required",
    "statement",
    "sourceIds",
    "evidenceState",
  ];
  for (const [i, r] of (raw.rules as unknown[]).entries()) {
    const where = `rules[${i}]`;
    if (!isObj(r) || !hasExactKeys(r, ruleKeys, where, errors)) continue;
    if (!uniqueId(r.id, where)) continue;
    const id = r.id;
    if (!isService(r.serviceId)) {
      errors.push(`${where}: "${id}" has unknown serviceId`);
      continue;
    }
    if (!["route", "handoff", "document"].includes(r.kind as string))
      errors.push(`${where}: invalid kind`);
    if (r.kind === "document") {
      const item = typeof r.itemId === "string" ? itemById.get(r.itemId) : undefined;
      if (!item) errors.push(`${where}: "${id}" refers to an unknown item`);
      else if (!item.serviceIds.includes(r.serviceId)) {
        errors.push(
          `${where}: "${id}" applies item "${item.id}" to a route the item does not list`,
        );
      }
    } else if (r.itemId !== null) {
      errors.push(`${where}: "${id}" must not reference an item`);
    }
    if (typeof r.required !== "boolean") errors.push(`${where}: required must be boolean`);
    if (!isStr(r.statement)) errors.push(`${where}: statement is required`);
    const condition = parseCondition(r.condition, where, errors);
    const sourceIds: unknown = r.sourceIds;
    const cites = citesOwnRoute(sourceIds, r.serviceId, where, id);
    if (cites && sourceIds.length === 0) errors.push(`${where}: "${id}" cites no source`);
    const state = evidenceState(r.evidenceState, where);
    requireReviewIfReviewed(id, state, where);
    // A rule cannot be more reviewed than the evidence it cites.
    const citesUnreviewed =
      cites && sourceIds.some((s) => sourceById.get(s)?.evidenceState !== "reviewed");
    if (state === "reviewed" && citesUnreviewed) {
      errors.push(`${where}: "${id}" is reviewed but cites unreviewed evidence`);
    }
    if (condition) rules.push({ ...(r as unknown as RegistryRule), condition });
  }
  for (const s of SERVICE_IDS) {
    if (!rules.some((r) => r.serviceId === s && r.kind === "route")) {
      errors.push(`rules: no route rule for "${s}"`);
    }
  }

  const formReferences: FormReference[] = [];
  const formKeys = [
    "id",
    "serviceId",
    "itemId",
    "status",
    "resolvedValue",
    "observed",
    "relatedSourceIds",
    "note",
  ];
  for (const [i, f] of (raw.formReferences as unknown[]).entries()) {
    const where = `formReferences[${i}]`;
    if (!isObj(f) || !hasExactKeys(f, formKeys, where, errors)) continue;
    if (!uniqueId(f.id, where) || !isService(f.serviceId)) continue;
    if (typeof f.itemId !== "string" || !itemById.has(f.itemId))
      errors.push(`${where}: unknown item`);
    if (!Array.isArray(f.observed) || f.observed.length === 0) {
      errors.push(`${where}: observed values are required`);
      continue;
    }
    const observedIds: string[] = [];
    for (const o of f.observed) {
      if (!isObj(o) || !isStr(o.sourceId) || !isStr(o.value))
        errors.push(`${where}: invalid observed value`);
      else observedIds.push(o.sourceId);
    }
    citesOwnRoute(observedIds, f.serviceId, where, f.id);
    citesOwnRoute(f.relatedSourceIds, f.serviceId, where, f.id);
    const values = new Set((f.observed as { value: string }[]).map((o) => o.value));
    if (f.status === "pending_confirmation") {
      if (f.resolvedValue !== null)
        errors.push(`${where}: a pending form reference must not choose a value`);
    } else if (f.status === "confirmed") {
      if (!isStr(f.resolvedValue) || !reviewedIds.has(f.id)) {
        errors.push(`${where}: a confirmed form reference needs a value and a review record`);
      }
    } else {
      errors.push(`${where}: invalid status`);
    }
    if (values.size > 1 && f.status !== "pending_confirmation") {
      errors.push(`${where}: conflicting observed values must stay pending_confirmation`);
    }
    formReferences.push(f as unknown as FormReference);
  }

  const thresholds: Threshold[] = [];
  const thresholdKeys = ["id", "micro", "inclusive", "basis", "status", "sourceIds", "note"];
  for (const [i, t] of (raw.thresholds as unknown[]).entries()) {
    const where = `thresholds[${i}]`;
    if (!isObj(t) || !hasExactKeys(t, thresholdKeys, where, errors)) continue;
    if (!uniqueId(t.id, where)) continue;
    if (!isMicro(t.micro) || typeof t.inclusive !== "boolean" || !isStr(t.note)) {
      errors.push(`${where}: invalid threshold`);
      continue;
    }
    if (!isStrArr(t.sourceIds) || t.sourceIds.some((id) => !sourceById.has(id))) {
      errors.push(`${where}: unknown source`);
    }
    if (t.status === "reviewed" && !reviewedIds.has(t.id)) {
      errors.push(`${where}: reviewed threshold has no review record`);
    }
    thresholds.push({ ...(t as unknown as Threshold), micro: BigInt(t.micro) });
  }

  if (errors.length > 0) return { ok: false, errors };
  return {
    ok: true,
    registry: deepFreeze({
      schemaVersion: 1,
      revision: raw.revision as string,
      notice: raw.notice as string,
      reviews,
      thresholds,
      sources,
      items,
      rules,
      formReferences,
      openQuestions: raw.openQuestions as string[],
    }),
  };
}

function deepFreeze<T>(value: T): T {
  if (typeof value === "object" && value !== null && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const v of Object.values(value)) deepFreeze(v);
  }
  return value;
}
