// U003-02 fail-closed completeness check. Precedence (contracts/public.md):
// unsupported > needs_information > not_ready > ready. Deterministic; no model call.
import type {
  ChecklistItem,
  Mode,
  NormalizedRequest,
  PilotEligibility,
  RuleSet,
  Status,
} from "./contract";
import { scopeOf } from "./route";
import type { EvaluatedRule, KnowledgeRuleSet } from "./store";

export interface ReadinessInput {
  eligibility: PilotEligibility;
  /** Rules for eligibility.serviceId, or null when no route is selected or loading failed. */
  rules: RuleSet | null;
  request: Pick<NormalizedRequest, "declaredItemIds" | "missingItemIds">;
  mode: Mode;
}
export interface ExpectedItem {
  id: string;
  required: boolean;
  state: ChecklistItem["state"];
}
export interface ReadinessResult {
  status: Status;
  /** Machine-readable reasons, in a fixed order, for every condition that blocked `ready`. */
  reasons: string[];
  /** Applicable items with the state the declarations support. */
  items: ExpectedItem[];
}

const isEvaluated = (r: RuleSet["rules"][number]): r is EvaluatedRule => "applicability" in r;
const hasPending = (r: RuleSet): r is KnowledgeRuleSet => "pendingFormReferences" in r;

export function expectedItems(rules: RuleSet, request: ReadinessInput["request"]): ExpectedItem[] {
  const items: ExpectedItem[] = [];
  for (const rule of rules.rules) {
    if (!rule.applies) continue;
    const id = rule.item.id;
    const declared = request.declaredItemIds.has(id);
    const missing = request.missingItemIds.has(id);
    let state: ChecklistItem["state"] = "unconfirmed";
    if (declared && missing) state = "unresolved";
    else if (isEvaluated(rule) && rule.applicability === "unknown") state = "unresolved";
    else if (declared) state = "declared";
    else if (missing) state = "missing";
    items.push({ id, required: rule.required, state });
  }
  return items;
}

export function decideStatus(input: ReadinessInput): ReadinessResult {
  const { eligibility, rules, request, mode } = input;
  const scope = scopeOf(eligibility);
  if (scope === "unsupported") {
    return { status: "unsupported", reasons: [...eligibility.reasons], items: [] };
  }

  const reasons = [...eligibility.reasons];
  if (scope === "invalid" || eligibility.serviceId === null) {
    return { status: "needs_information", reasons, items: [] };
  }
  if (rules === null) {
    return { status: "needs_information", reasons: [...reasons, "rules_unavailable"], items: [] };
  }
  if (rules.serviceId !== eligibility.serviceId) {
    return {
      status: "needs_information",
      reasons: [...reasons, "rules_route_mismatch"],
      items: [],
    };
  }

  const items = expectedItems(rules, request);
  if (rules.dataStatus !== "verified") reasons.push(`data_${rules.dataStatus}`);
  if (!rules.reviewed) reasons.push("evidence_unreviewed");
  if (hasPending(rules)) {
    for (const f of rules.pendingFormReferences) reasons.push(`form_pending:${f.id}`);
  }
  const sourceIds = new Set(rules.sources.map((s) => s.id));
  for (const rule of rules.rules) {
    if (!rule.applies) continue;
    const blocking = isEvaluated(rule) ? rule.requiredIfApplies : rule.required;
    if (isEvaluated(rule) && rule.applicability === "unknown" && blocking) {
      reasons.push(`applicability_unknown:${rule.item.id}`);
    }
    if (rule.item.sourceIds.length === 0 || rule.item.sourceIds.some((id) => !sourceIds.has(id))) {
      reasons.push(`source_missing:${rule.item.id}`);
    }
  }
  for (const item of items) {
    const conflicting = request.declaredItemIds.has(item.id) && request.missingItemIds.has(item.id);
    if (conflicting) reasons.push(`declaration_conflict:${item.id}`);
    else if (item.required && item.state === "unconfirmed") reasons.push(`unconfirmed:${item.id}`);
  }
  if (reasons.length > 0) return { status: "needs_information", reasons, items };

  const missing = items.filter((i) => i.required && i.state === "missing");
  if (missing.length > 0) {
    return { status: "not_ready", reasons: missing.map((i) => `missing:${i.id}`), items };
  }
  // Only genuine live inference with complete verified evidence may claim ready.
  if (mode !== "live") return { status: "needs_information", reasons: ["mode_not_live"], items };
  return { status: "ready", reasons: [], items };
}
