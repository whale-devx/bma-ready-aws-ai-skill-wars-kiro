import { buildExplainPayload, type ExplainInput, type ExplainItem } from "../prompts/explain";
import { formatAreaMicro } from "./area";
import type {
  AssessPorts,
  AssessRequest,
  AssessSuccess,
  ErrorBody,
  ItemDef,
  NormalizedRequest,
  ServiceId,
  Status,
  VerifiedFacts,
} from "./contract";
import { INCOMPLETE_NOTICE, NOT_READY_NOTICE, READY_NOTICE } from "./copy";
import { buildCandidate, parseExplainOutput } from "./explain";
import { errorBody, runIntake } from "./intake";

/** What the deterministic stage expects the explanation to say. Supplied by the composition. */
export interface ExpectedAssessment {
  status: Status;
  items: Array<{ id: string; required: boolean; state: ExplainItem["state"] }>;
}
/** Pipeline steps reported to the optional Developer Mode trace. */
export type TraceStepName =
  | "classify"
  | "retrieve"
  | "analyze"
  | "decide"
  | "generate"
  | "validate";
export interface TraceReport {
  status: "ok" | "skipped" | "failed";
  durationMs: number;
  counts?: Record<string, number>;
  /** Rule, source and reason-code IDs only. Never resident text, prompts or model output. */
  ids?: string[];
  /** Short snake_case code, required when skipped or failed. */
  reason?: string;
}
export type TraceSink = (step: TraceStepName, report: TraceReport) => void;
const STEPS: readonly TraceStepName[] = [
  "classify",
  "retrieve",
  "analyze",
  "decide",
  "generate",
  "validate",
];

export interface AssessDeps {
  /**
   * Optional and outside the public contract. The composition passes it only in Developer
   * Mode. A throwing sink is ignored so tracing can never change a result.
   */
  trace?: TraceSink;
  /** Wraps U003's readiness check (`decideStatus`). The model never decides status or state. */
  expect(input: {
    serviceId: ServiceId;
    rules: Parameters<AssessPorts["validateAssessment"]>[1]["rules"];
    request: NormalizedRequest;
  }): ExpectedAssessment;
}

const MAX_DECLARED = 64;
const MAX_ID = 80;

type Ids = { declared: string[]; missing: string[] } | null;

/** Reads the item declarations. Anything malformed, duplicated or contradictory is a 400. */
function readItemIds(req: { declaredItems?: unknown; answers?: unknown }): Ids {
  const declared = req.declaredItems ?? [];
  if (!Array.isArray(declared) || declared.length > MAX_DECLARED) return null;
  for (const id of declared) {
    if (typeof id !== "string" || id.length < 1 || [...id].length > MAX_ID) return null;
  }
  if (new Set(declared).size !== declared.length) return null;
  const missing: string[] = [];
  const answers = req.answers;
  if (answers !== undefined && answers !== null && typeof answers === "object") {
    for (const key of Object.keys(answers)) {
      if (key.startsWith("item.")) missing.push(key.slice("item.".length));
    }
  }
  if (missing.some((id) => (declared as string[]).includes(id))) return null;
  return { declared: declared as string[], missing };
}

const fail = (reason: "timeout" | "failure"): ErrorBody =>
  errorBody(reason === "timeout" ? "timeout" : "assessment_unavailable");

function factsForModel(facts: VerifiedFacts): Record<string, string> {
  return {
    district: facts.district,
    nationality: facts.nationality,
    applicant_type: facts.applicantType,
    filing: facts.filing,
    premises_type: facts.premisesType,
    area_sqm: facts.areaMicro === "unknown" ? "unknown" : formatAreaMicro(facts.areaMicro),
  };
}

function noticeFor(status: Status, dataStatus: AssessSuccess["dataStatus"]): string {
  if (status === "ready") return READY_NOTICE;
  if (status === "not_ready" && dataStatus === "verified") return NOT_READY_NOTICE;
  return INCOMPLETE_NOTICE;
}

/**
 * U002 `assess` per contracts/public.md (public-v2-rc2). Classify, route, load rules, explain,
 * then validate. After any `invoke` failure or timeout it does not call `invoke` again and never
 * returns a stored result. `ready` is refused outside live mode.
 */
export async function assess(
  req: AssessRequest,
  ports: AssessPorts,
  deps: AssessDeps,
): Promise<AssessSuccess | ErrorBody> {
  const sink = deps.trace;
  const emit = (step: TraceStepName, report: TraceReport) => {
    if (!sink) return;
    try {
      sink(step, report);
    } catch {}
  };
  let clock = performance.now();
  const lap = () => {
    const now = performance.now();
    const ms = now - clock;
    clock = now;
    return ms;
  };
  const done = (step: TraceStepName, extra: Omit<TraceReport, "status" | "durationMs"> = {}) =>
    emit(step, { status: "ok", durationMs: lap(), ...extra });
  /** Marks `step` failed and every later step skipped, then returns `body`. */
  const stop = <T>(step: TraceStepName, reason: string, body: T, failed = true): T => {
    emit(step, { status: failed ? "failed" : "skipped", durationMs: lap(), reason });
    for (const later of STEPS.slice(STEPS.indexOf(step) + 1)) {
      emit(later, { status: "skipped", durationMs: 0, reason: `after_${step}` });
    }
    return body;
  };

  const ids = readItemIds(req);
  if (!ids) return stop("classify", "invalid_request", errorBody("invalid_request"));

  // A known-ID check needs the catalog and must finish before any inference.
  const hasIds = ids.declared.length + ids.missing.length > 0;
  let catalogRevision: string | undefined;
  if (hasIds) {
    const loaded = await ports.loadCatalog().catch(() => ({ ok: false as const }));
    if (!loaded.ok) {
      return stop("classify", "catalog_unavailable", errorBody("assessment_unavailable"));
    }
    const known = new Set(loaded.catalog.items.map((it) => it.id));
    if ([...ids.declared, ...ids.missing].some((id) => !known.has(id))) {
      return stop("classify", "unknown_item_id", errorBody("invalid_request"));
    }
    catalogRevision = loaded.revision;
  }

  const intake = await runIntake(req, { invoke: ports.invoke, mode: ports.mode }).catch(() => null);
  if (!intake) return stop("classify", "classify_threw", errorBody("assessment_unavailable"));
  if (intake.kind === "error") return stop("classify", intake.body.error.code, intake.body);
  if (intake.kind === "respond") {
    done("classify", { counts: { questions: intake.body.questions.length } });
    return stop("retrieve", `no_route_${intake.body.status}`, intake.body, false);
  }
  const { serviceId, facts, situation } = intake;
  done("classify", { ids: [serviceId] });
  let rulesResult: Awaited<ReturnType<AssessPorts["loadRules"]>>;
  try {
    rulesResult = await ports.loadRules(serviceId, facts);
  } catch {
    return stop("retrieve", "rules_threw", errorBody("assessment_unavailable"));
  }
  if (!rulesResult.ok)
    return stop("retrieve", "rules_unavailable", errorBody("assessment_unavailable"));
  const rules = rulesResult.rules;
  if (rules.serviceId !== serviceId) {
    return stop("retrieve", "rules_route_mismatch", errorBody("assessment_unavailable"));
  }
  const rulesRevision = (rules as { revision?: unknown }).revision;
  if (catalogRevision !== undefined && rulesRevision !== undefined) {
    if (rulesRevision !== catalogRevision) {
      return stop("retrieve", "catalog_revision_mismatch", errorBody("assessment_unavailable"));
    }
  }
  done("retrieve", {
    counts: { rules: rules.rules.length, applicable: rules.rules.filter((r) => r.applies).length },
    ids: [
      ...rules.rules.filter((r) => r.applies).map((r) => r.id),
      ...rules.sources.map((x) => x.id),
    ],
  });

  // IDs that belong only to the other route are ignored, not rejected.
  const routeItems = new Set(
    rules.registry.items
      .filter((it: ItemDef) => it.serviceIds.includes(serviceId))
      .map((i) => i.id),
  );
  const request: NormalizedRequest = {
    situation,
    facts,
    declaredItemIds: new Set(ids.declared.filter((id) => routeItems.has(id))),
    missingItemIds: new Set(ids.missing.filter((id) => routeItems.has(id))),
  };

  done("analyze", {
    counts: { declared: request.declaredItemIds.size, missing: request.missingItemIds.size },
  });
  let expected: ExpectedAssessment;
  try {
    expected = deps.expect({ serviceId, rules, request });
  } catch {
    return stop("decide", "decide_threw", errorBody("assessment_unavailable"));
  }
  if (ports.mode !== "live" && expected.status === "ready") {
    return stop("decide", "ready_outside_live", errorBody("assessment_unavailable"));
  }
  const reasons = (expected as { reasons?: unknown }).reasons;
  done("decide", {
    counts: { items: expected.items.length },
    ids: [
      expected.status,
      ...(Array.isArray(reasons) ? reasons.filter((r) => typeof r === "string") : []),
    ],
  });

  const ruleByItem = new Map(rules.rules.filter((r) => r.applies).map((r) => [r.item.id, r]));
  const items: ExplainItem[] = [];
  for (const want of expected.items) {
    const rule = ruleByItem.get(want.id);
    if (!rule) return stop("generate", "item_without_rule", errorBody("assessment_unavailable"));
    items.push({
      id: want.id,
      label: rule.item.label,
      required: want.required,
      state: want.state,
      sourceIds: [...rule.item.sourceIds],
    });
  }
  const usedSources = new Set(items.flatMap((i) => i.sourceIds));
  const explainInput: ExplainInput = {
    serviceId,
    status: expected.status,
    dataStatus: rules.dataStatus,
    facts: factsForModel(facts),
    items,
    sources: rules.sources
      .filter((s) => usedSources.has(s.id))
      .map((s) => ({ id: s.id, title: s.title })),
  };
  const payload = buildExplainPayload(explainInput);

  let invoked: Awaited<ReturnType<AssessPorts["invoke"]>>;
  try {
    invoked = await ports.invoke({ stage: "explain", payload });
  } catch {
    return stop("generate", "explain_threw", errorBody("assessment_unavailable"));
  }
  if (!invoked.ok) return stop("generate", `explain_${invoked.reason}`, fail(invoked.reason));

  // The model may return only a reason and source IDs per item. Anything else is a 503.
  const explanations = parseExplainOutput(invoked.value, items);
  if (!explanations) {
    return stop("generate", "explain_rejected", errorBody("assessment_unavailable"));
  }
  const candidate = buildCandidate(explainInput, rules, explanations);
  done("generate", { counts: { explanations: items.length } });

  let vetted: ReturnType<AssessPorts["validateAssessment"]>;
  try {
    vetted = ports.validateAssessment(candidate, { facts, rules, request });
  } catch {
    return stop("validate", "validate_threw", errorBody("assessment_unavailable"));
  }
  if (!vetted.ok)
    return stop("validate", "validation_rejected", errorBody("assessment_unavailable"));
  // Code owns the route, status and questions; a vetted value that disagrees is refused.
  if (
    vetted.value.serviceId !== serviceId ||
    vetted.value.status !== expected.status ||
    vetted.value.questions.length > 0
  ) {
    return stop("validate", "vetted_disagrees", errorBody("assessment_unavailable"));
  }
  if (ports.mode !== "live" && vetted.value.status === "ready") {
    return stop("validate", "ready_outside_live", errorBody("assessment_unavailable"));
  }
  done("validate", {
    counts: { checklist: vetted.value.checklist.length, sources: vetted.value.sources.length },
    ids: vetted.value.sources.map((x) => x.id),
  });
  return {
    ...vetted.value,
    mode: ports.mode,
    notice: noticeFor(vetted.value.status, vetted.value.dataStatus),
  };
}
