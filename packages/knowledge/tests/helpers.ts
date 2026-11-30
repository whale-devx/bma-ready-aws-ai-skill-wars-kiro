// Test-only builders. Nothing here is imported by runtime code.
import bundled from "../data/registry.json";
import type { NormalizedRequest, RuleSet, ServiceId, VerifiedFacts } from "../src/contract";
import { createKnowledgeStore, type KnowledgeRuleSet } from "../src/store";
import fixtures from "./fixtures/assessment.json";

export const sqm = (whole: number) => BigInt(whole) * 1_000_000n;

export const inScope = (areaMicro: bigint | "unknown" = sqm(80)): VerifiedFacts => ({
  district: "ratchathewi",
  nationality: "thai",
  applicantType: "natural_person",
  filing: "self",
  premisesType: "fixed_food_premises",
  areaMicro,
});

export const request = (
  facts: VerifiedFacts,
  declared: string[] = [],
  missing: string[] = [],
): NormalizedRequest => ({
  situation: "ร้านกาแฟใหม่ในเขตราชเทวี (สถานการณ์สมมุติสำหรับการทดสอบ)",
  facts,
  declaredItemIds: new Set(declared),
  missingItemIds: new Set(missing),
});

/**
 * SYNTHETIC registry for exercising the ready path only. Every record is marked
 * reviewed by a fictional reviewer. It is never bundled or served, and its
 * results must not be shown as evidence that real data is reviewed.
 */
export function syntheticReviewedRegistry(): unknown {
  const raw = structuredClone(bundled) as Omit<typeof bundled, "reviews"> & {
    reviews: { recordId: string; reviewer: string; reviewedOn: string }[];
  };
  const review = (recordId: string) => ({
    recordId,
    reviewer: "Fictional reviewer (test only)",
    reviewedOn: "2026-11-30",
  });
  for (const s of raw.sources) s.evidenceState = "reviewed";
  for (const r of raw.rules) r.evidenceState = "reviewed";
  raw.reviews = [...raw.sources.map((s) => review(s.id)), ...raw.rules.map((r) => review(r.id))];
  // Confirm the notification form only. The licence form keeps its real conflict.
  const form = raw.formReferences.find((f) => f.id === "form-eh0207-application");
  if (form) {
    (form as { status: string }).status = "confirmed";
    (form as { resolvedValue: string | null }).resolvedValue = "fictional-form-code";
    raw.reviews.push(review(form.id));
  }
  return raw;
}

export async function rulesFor(
  serviceId: ServiceId,
  facts: VerifiedFacts,
  raw: unknown = bundled,
): Promise<KnowledgeRuleSet> {
  const result = await createKnowledgeStore(() => raw).loadRules(serviceId, facts);
  if (!result.ok) throw new Error("registry failed to load");
  return result.rules;
}

/** RuleSet built from the MOB test double (packages/knowledge/tests/fixtures/assessment.json). */
export function fixtureRuleSet(serviceId: ServiceId = "food-premises-notification"): RuleSet {
  const items = fixtures.registry.items
    .filter((it) => (it.serviceIds as string[]).includes(serviceId))
    .map((it) => ({ ...it, serviceIds: it.serviceIds as ServiceId[] }));
  return {
    serviceId,
    registry: { items },
    rules: items.map((item) => ({ id: `rule-${item.id}`, item, applies: true, required: true })),
    sources: fixtures.sources,
    dataStatus: "partial",
    reviewed: false,
  };
}
