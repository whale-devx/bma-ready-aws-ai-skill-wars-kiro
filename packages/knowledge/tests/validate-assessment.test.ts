// U003-02 · FR-05, FR-09 · T09, T10, T18. Test mode: fixture. Raw model values come
// from the MOB double or are built here; no model is called.
import { describe, expect, it } from "bun:test";
import type { RuleSet, ValidationContext, VerifiedFacts } from "../src/contract";
import { decideStatus } from "../src/readiness";
import { decidePilot } from "../src/route";
import { validateAssessment } from "../src/validate-assessment";
import fixtures from "./fixtures/assessment.json";
import { fixtureRuleSet, inScope, request, rulesFor, sqm } from "./helpers";

const fixtureCtx = (): ValidationContext => {
  const facts = inScope(sqm(80));
  return { facts, rules: fixtureRuleSet(), request: request(facts) };
};

/** Builds the raw value a correct model answer would contain for this context. */
function correctRaw(ctx: ValidationContext) {
  const eligibility = decidePilot(ctx.facts);
  const expected = decideStatus({
    eligibility,
    rules: ctx.rules,
    request: ctx.request,
    mode: "live",
  });
  const byId = new Map(ctx.rules.rules.map((r) => [r.item.id, r.item]));
  return {
    serviceId: eligibility.serviceId,
    status: expected.status,
    questions: [] as unknown[],
    checklist: expected.items.map((i) => ({
      id: i.id,
      label: "label from the model",
      reason: "เหตุผลที่โมเดลอธิบาย",
      required: i.required,
      sourceIds: [...(byId.get(i.id)?.sourceIds ?? [])],
      state: i.state,
    })),
    sources: [] as unknown[],
    dataStatus: ctx.rules.dataStatus,
  };
}

async function realCtx(serviceId: RuleSet["serviceId"], facts: VerifiedFacts) {
  const rules = await rulesFor(serviceId, facts);
  return { facts, rules, request: request(facts) } satisfies ValidationContext;
}

describe("U003 validateAssessment with the MOB test double", () => {
  it("accepts the well-formed value and replaces source metadata from the registry", () => {
    const result = validateAssessment(fixtures.rawModelValues.wellFormed, fixtureCtx());
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value.status).toBe("needs_information");
    expect(result.value.sources).toEqual(fixtures.sources);
  });

  it.each([
    ["malformed"],
    ["extraKey"],
    ["foreignSource"],
    ["danglingItem"],
    ["omitsMandatoryItem"],
  ] as const)("rejects the %s value (T09)", (name) => {
    expect(validateAssessment(fixtures.rawModelValues[name], fixtureCtx())).toEqual({ ok: false });
  });
});

describe("U003 validateAssessment against the bundled registry", () => {
  it("accepts a correct notification answer and uses trusted labels", async () => {
    const ctx = await realCtx("food-premises-notification", inScope(sqm(200)));
    const result = validateAssessment(correctRaw(ctx), ctx);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value.dataStatus).toBe("partial");
    const item = ctx.rules.registry.items.find((i) => i.id === result.value.checklist[0]?.id);
    expect(result.value.checklist[0]?.label).toBe(item?.label ?? "");
  });

  it("rejects a source ID that does not exist", async () => {
    const ctx = await realCtx("food-premises-notification", inScope(sqm(80)));
    const raw = correctRaw(ctx);
    raw.checklist[0]?.sourceIds.push("gb-eh0207-doc-99");
    expect(validateAssessment(raw, ctx)).toEqual({ ok: false });
  });

  it("rejects a real source ID that belongs to the other route", async () => {
    const ctx = await realCtx("food-premises-notification", inScope(sqm(80)));
    const raw = correctRaw(ctx);
    const id = raw.checklist.find((c) => c.id === "thai-id-card");
    if (id) id.sourceIds = ["gb-eh0206-doc-01"];
    expect(validateAssessment(raw, ctx)).toEqual({ ok: false });
  });

  it("rejects a source of this route that backs a different item", async () => {
    const ctx = await realCtx("food-premises-notification", inScope(sqm(80)));
    const raw = correctRaw(ctx);
    const id = raw.checklist.find((c) => c.id === "thai-id-card");
    if (id) id.sourceIds = ["gb-eh0207-doc-13"];
    expect(validateAssessment(raw, ctx)).toEqual({ ok: false });
  });

  it("rejects an item that belongs only to the other route", async () => {
    const ctx = await realCtx("food-premises-notification", inScope(sqm(80)));
    const raw = correctRaw(ctx);
    raw.checklist.push({
      id: "land-use-notice",
      label: "x",
      reason: "x",
      required: true,
      sourceIds: ["gb-eh0206-doc-09"],
      state: "unconfirmed",
    });
    expect(validateAssessment(raw, ctx)).toEqual({ ok: false });
  });

  it("rejects an answer that omits a mandatory item", async () => {
    const ctx = await realCtx("food-premises-license", inScope(sqm(250)));
    const raw = correctRaw(ctx);
    raw.checklist = raw.checklist.filter((c) => c.id !== "premises-right-evidence");
    expect(validateAssessment(raw, ctx)).toEqual({ ok: false });
  });

  it("rejects an excluded conditional item such as power of attorney for self-filing", async () => {
    const ctx = await realCtx("food-premises-notification", inScope(sqm(80)));
    const raw = correctRaw(ctx);
    raw.checklist.push({
      id: "power-of-attorney",
      label: "x",
      reason: "x",
      required: true,
      sourceIds: ["gb-eh0207-doc-09"],
      state: "unconfirmed",
    });
    expect(validateAssessment(raw, ctx)).toEqual({ ok: false });
  });

  it.each([
    ["claims ready on partial evidence (T10)", { status: "ready" }],
    ["claims verified data", { dataStatus: "verified" }],
    ["picks the other route", { serviceId: "food-premises-license" }],
  ] as const)("rejects an answer that %s", async (_label, patch) => {
    const ctx = await realCtx("food-premises-notification", inScope(sqm(200)));
    expect(validateAssessment({ ...correctRaw(ctx), ...patch }, ctx)).toEqual({ ok: false });
  });

  it("rejects a wrong item state or required flag", async () => {
    const ctx = await realCtx("food-premises-notification", inScope(sqm(80)));
    const declared = correctRaw(ctx);
    if (declared.checklist[0]) declared.checklist[0].state = "declared";
    const optional = correctRaw(ctx);
    if (optional.checklist[0]) optional.checklist[0].required = false;
    expect(validateAssessment(declared, ctx)).toEqual({ ok: false });
    expect(validateAssessment(optional, ctx)).toEqual({ ok: false });
  });

  it("rejects an invented question key and accepts a contract key", async () => {
    const ctx = await realCtx("food-premises-notification", inScope(sqm(80)));
    const bad = { ...correctRaw(ctx), questions: [{ key: "fee", text: "?" }] };
    const good = { ...correctRaw(ctx), questions: [{ key: "filing", text: "ยื่นเองหรือไม่" }] };
    expect(validateAssessment(bad, ctx)).toEqual({ ok: false });
    expect(validateAssessment(good, ctx).ok).toBe(true);
  });

  it("requires a null service and an empty checklist when the area is unknown", async () => {
    const rules = await rulesFor("food-premises-notification", inScope(sqm(80)));
    const facts = inScope("unknown");
    const ctx = { facts, rules, request: request(facts) };
    const base = {
      serviceId: null,
      status: "needs_information",
      questions: [{ key: "area_sqm", text: "พื้นที่ร้านกี่ตารางเมตร" }],
      checklist: [],
      sources: [],
      dataStatus: rules.dataStatus,
    };
    expect(validateAssessment(base, ctx).ok).toBe(true);
    const withItem = {
      ...base,
      checklist: correctRaw({ ...ctx, facts: inScope(sqm(80)) }).checklist,
    };
    expect(validateAssessment(withItem, ctx)).toEqual({ ok: false });
  });

  it("returns the same vetted value on repeated runs", async () => {
    const ctx = await realCtx("food-premises-license", inScope(200_010_000n));
    const raw = correctRaw(ctx);
    expect(validateAssessment(raw, ctx)).toEqual(validateAssessment(raw, ctx));
  });
});
