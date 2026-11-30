// U003 ports: loadCatalog and loadRules (contracts/public.md). Both read one
// frozen registry revision. Any load or schema failure returns { ok: false },
// which the caller maps to 503 assessment_unavailable.
import type {
  ApplicableRule,
  DataStatus,
  ItemDef,
  ItemRegistry,
  LoadCatalogResult,
  RuleSet,
  ServiceId,
  Source,
  VerifiedFacts,
} from "./contract";
import { type Condition, parseRegistry, type Registry, type RegistrySource } from "./registry";

export type Applicability = "applies" | "excluded" | "unknown";

/** An ApplicableRule with the evidence detail U003 used to decide it. */
export interface EvaluatedRule extends ApplicableRule {
  applicability: Applicability;
  /** The rule's own `required` flag, before an unknown condition downgrades it. */
  requiredIfApplies: boolean;
  evidenceState: "draft" | "reviewed" | "stale";
}
export interface PendingFormReference {
  id: string;
  itemId: string;
  note: string;
  sourceIds: string[];
}
export interface KnowledgeRuleSet extends RuleSet {
  rules: readonly EvaluatedRule[];
  revision: string;
  pendingFormReferences: readonly PendingFormReference[];
  handoff: readonly { statement: string; sourceIds: string[] }[];
}
export type KnowledgeLoadRulesResult = { ok: true; rules: KnowledgeRuleSet } | { ok: false };

export interface KnowledgeStore {
  loadCatalog(): Promise<LoadCatalogResult>;
  loadRules(serviceId: ServiceId, facts: VerifiedFacts): Promise<KnowledgeLoadRulesResult>;
}

type RawLoader = () => unknown | Promise<unknown>;

export function toContractSource(s: RegistrySource): Source {
  return {
    id: s.id,
    title: s.title,
    url: s.url,
    locator: s.locator,
    checkedOn: s.checkedOn,
    effectiveDate: s.effectiveDate,
  };
}

export function evaluateCondition(c: Condition, facts: VerifiedFacts): Applicability {
  switch (c.kind) {
    case "always":
      return "applies";
    case "unmodelled":
      return "unknown";
    case "area_above":
      if (facts.areaMicro === "unknown") return "unknown";
      return facts.areaMicro > c.micro ? "applies" : "excluded";
    case "fact": {
      const value = facts[c.fact];
      if (value === "unknown") return "unknown";
      // "other" is a confirmed value that differs from every named value.
      const equal = value === c.value;
      return (c.op === "eq" ? equal : !equal) ? "applies" : "excluded";
    }
  }
}

/** Creates a store over one registry. The loader runs until the first valid parse. */
export function createKnowledgeStore(load: RawLoader): KnowledgeStore {
  let cached: Registry | null = null;
  const registry = async (): Promise<Registry | null> => {
    if (cached) return cached;
    try {
      const parsed = parseRegistry(await load());
      if (!parsed.ok) return null;
      cached = parsed.registry;
      return cached;
    } catch {
      return null;
    }
  };

  return {
    async loadCatalog() {
      const r = await registry();
      if (!r) return { ok: false };
      return { ok: true, catalog: catalogOf(r), revision: r.revision };
    },
    async loadRules(serviceId, facts) {
      const r = await registry();
      if (!r) return { ok: false };
      return { ok: true, rules: ruleSetOf(r, serviceId, facts) };
    },
  };
}

function catalogOf(r: Registry): ItemRegistry {
  const items: ItemDef[] = r.items.map((it) => ({
    id: it.id,
    label: it.label,
    serviceIds: [...it.serviceIds],
    sourceIds: unique(
      r.rules.filter((rule) => rule.itemId === it.id).flatMap((rule) => rule.sourceIds),
    ),
  }));
  return Object.freeze({ items: Object.freeze(items) });
}

function ruleSetOf(r: Registry, serviceId: ServiceId, facts: VerifiedFacts): KnowledgeRuleSet {
  const sourceById = new Map(r.sources.map((s) => [s.id, s]));
  const routeRules = r.rules.filter((rule) => rule.serviceId === serviceId);
  const documentRules = routeRules.filter((rule) => rule.kind === "document");

  // Route-scoped item definitions: sourceIds cite only this route's evidence.
  const items: ItemDef[] = [];
  for (const it of r.items) {
    if (!it.serviceIds.includes(serviceId)) continue;
    const sourceIds = unique(
      documentRules.filter((rule) => rule.itemId === it.id).flatMap((rule) => rule.sourceIds),
    );
    if (sourceIds.length > 0) {
      items.push({ id: it.id, label: it.label, serviceIds: [serviceId], sourceIds });
    }
  }
  const itemById = new Map(items.map((it) => [it.id, it]));

  const rules: EvaluatedRule[] = [];
  for (const rule of documentRules) {
    const item = rule.itemId ? itemById.get(rule.itemId) : undefined;
    if (!item) continue;
    const applicability = evaluateCondition(rule.condition, facts);
    rules.push({
      id: rule.id,
      item,
      applies: applicability !== "excluded",
      required: rule.required && applicability === "applies",
      applicability,
      requiredIfApplies: rule.required,
      evidenceState: rule.evidenceState,
    });
  }

  const supportRules = routeRules.filter((rule) => rule.kind !== "document");
  const applicableItemIds = new Set(rules.filter((x) => x.applies).map((x) => x.item.id));
  const pendingFormReferences = r.formReferences
    .filter(
      (f) =>
        f.serviceId === serviceId &&
        f.status === "pending_confirmation" &&
        applicableItemIds.has(f.itemId),
    )
    .map((f) => ({
      id: f.id,
      itemId: f.itemId,
      note: f.note,
      sourceIds: unique([...f.observed.map((o) => o.sourceId), ...f.relatedSourceIds]),
    }));

  const usedSourceIds = unique([
    ...supportRules.flatMap((rule) => rule.sourceIds),
    ...rules.filter((x) => x.applies).flatMap((x) => x.item.sourceIds),
    ...pendingFormReferences.flatMap((f) => f.sourceIds),
  ]);
  const usedSources = usedSourceIds.flatMap((id) => {
    const s = sourceById.get(id);
    return s ? [s] : [];
  });

  const applicable = rules.filter((x) => x.applies);
  const reviewed =
    [...applicable, ...supportRules].every((x) => x.evidenceState === "reviewed") &&
    usedSources.every((s) => s.evidenceState === "reviewed");
  const complete =
    pendingFormReferences.length === 0 &&
    applicable.every((x) => x.applicability === "applies" || !x.requiredIfApplies);
  const dataStatus: DataStatus = reviewed && complete ? "verified" : "partial";

  return deepFreeze({
    serviceId,
    registry: { items },
    rules,
    sources: usedSources.map(toContractSource),
    dataStatus,
    reviewed,
    revision: r.revision,
    pendingFormReferences,
    handoff: supportRules
      .filter((rule) => rule.kind === "handoff")
      .map((rule) => ({ statement: rule.statement, sourceIds: [...rule.sourceIds] })),
  });
}

/** Returns the declared IDs that are not in the global catalog, in input order. */
export function unknownItemIds(catalog: ItemRegistry, ids: Iterable<string>): string[] {
  const known = new Set(catalog.items.map((it) => it.id));
  return [...ids].filter((id) => !known.has(id));
}

function unique(ids: string[]): string[] {
  return [...new Set(ids)];
}

function deepFreeze<T>(value: T): T {
  if (typeof value === "object" && value !== null && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const v of Object.values(value)) deepFreeze(v);
  }
  return value;
}

/** Store over the bundled registry at packages/knowledge/data/registry.json. */
export const knowledgeStore: KnowledgeStore = createKnowledgeStore(
  async () => (await import("../data/registry.json")).default,
);
