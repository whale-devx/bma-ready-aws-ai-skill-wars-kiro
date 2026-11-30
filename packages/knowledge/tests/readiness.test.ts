// U003-02 · FR-05 · T05, T07, T10, T18. Test mode: fixture. The ready cases use a
// SYNTHETIC reviewed registry and must not be shown as a real ready result.
import { describe, expect, it } from "bun:test";
import type { VerifiedFacts } from "../src/contract";
import { decideStatus } from "../src/readiness";
import { decidePilot } from "../src/route";
import { inScope, request, rulesFor, sqm, syntheticReviewedRegistry } from "./helpers";

const NOTIFY = "food-premises-notification" as const;
const LICENSE = "food-premises-license" as const;

async function run(
  facts: VerifiedFacts,
  opts: { declared?: string[]; missing?: string[]; synthetic?: boolean; mode?: "live" | "fixture" },
) {
  const eligibility = decidePilot(facts);
  const rules =
    eligibility.serviceId === null
      ? null
      : await rulesFor(
          eligibility.serviceId,
          facts,
          opts.synthetic ? syntheticReviewedRegistry() : undefined,
        );
  const req = request(facts, opts.declared, opts.missing);
  return decideStatus({ eligibility, rules, request: req, mode: opts.mode ?? "live" });
}

async function requiredIds(serviceId: typeof NOTIFY | typeof LICENSE, facts: VerifiedFacts) {
  const rules = await rulesFor(serviceId, facts, syntheticReviewedRegistry());
  return rules.rules.filter((r) => r.required).map((r) => r.item.id);
}

describe("U003-02 precedence unsupported > needs_information > not_ready > ready", () => {
  it("returns unsupported above 300 m² even with missing items", async () => {
    const r = await run(inScope(300_000_001n), { missing: ["thai-id-card"] });
    expect(r.status).toBe("unsupported");
    expect(r.items).toEqual([]);
  });

  it("returns needs_information when the area is unknown (T05)", async () => {
    const r = await run(inScope("unknown"), { synthetic: true });
    expect(r.status).toBe("needs_information");
    expect(r.reasons).toContain("area_unknown");
  });

  it("returns needs_information for real data: draft evidence and a pending form (T10)", async () => {
    const facts = inScope(sqm(250));
    const all = await requiredIds(LICENSE, facts);
    const r = await run(facts, { declared: all });
    expect(r.status).toBe("needs_information");
    expect(r.reasons).toContain("data_partial");
    expect(r.reasons).toContain("evidence_unreviewed");
    expect(r.reasons).toContain("form_pending:form-eh0206-application");
  });

  it("returns needs_information, not not_ready, when evidence is partial and an item is missing", async () => {
    const r = await run(inScope(sqm(80)), { missing: ["thai-id-card"] });
    expect(r.status).toBe("needs_information");
  });

  it("returns needs_information when a mandatory item is unconfirmed", async () => {
    const facts = inScope(sqm(80));
    const [first, ...rest] = await requiredIds(NOTIFY, facts);
    const r = await run(facts, { declared: rest, synthetic: true });
    expect(r.status).toBe("needs_information");
    expect(r.reasons).toEqual([`unconfirmed:${first}`]);
  });

  it("returns needs_information for a contradictory declaration", async () => {
    const facts = inScope(sqm(80));
    const all = await requiredIds(NOTIFY, facts);
    const r = await run(facts, { declared: all, missing: [all[0] ?? ""], synthetic: true });
    expect(r.status).toBe("needs_information");
    expect(r.reasons).toContain(`declaration_conflict:${all[0]}`);
  });

  it("returns needs_information when a scope fact is unknown", async () => {
    const facts = { ...inScope(sqm(80)), filing: "unknown" as const };
    const all = await requiredIds(NOTIFY, inScope(sqm(80)));
    const r = await run(facts, { declared: all, synthetic: true });
    expect(r.status).toBe("needs_information");
    expect(r.reasons).toContain("filing_unknown");
    expect(r.reasons).toContain("applicability_unknown:power-of-attorney");
  });

  it("returns not_ready when everything else is complete and a mandatory item is missing (T07)", async () => {
    const facts = inScope(sqm(80));
    const [first, ...rest] = await requiredIds(NOTIFY, facts);
    const r = await run(facts, { declared: rest, missing: [first ?? ""], synthetic: true });
    expect(r.status).toBe("not_ready");
    expect(r.reasons).toEqual([`missing:${first}`]);
  });

  it("returns ready only with reviewed data, every mandatory item declared and live mode", async () => {
    const facts = inScope(sqm(200));
    const all = await requiredIds(NOTIFY, facts);
    const live = await run(facts, { declared: all, synthetic: true, mode: "live" });
    const fixture = await run(facts, { declared: all, synthetic: true, mode: "fixture" });
    expect(live.status).toBe("ready");
    expect(fixture.status).toBe("needs_information");
    expect(fixture.reasons).toEqual(["mode_not_live"]);
  });

  it("never returns ready on the licence route while its form reference conflicts", async () => {
    const facts = inScope(sqm(250));
    const all = await requiredIds(LICENSE, facts);
    const r = await run(facts, { declared: all, synthetic: true });
    expect(r.status).toBe("needs_information");
    expect(r.reasons).toEqual(["data_partial", "form_pending:form-eh0206-application"]);
  });

  it("ignores declarations for items of the other route", async () => {
    const facts = inScope(sqm(200));
    const all = await requiredIds(NOTIFY, facts);
    const r = await run(facts, { declared: [...all, "land-use-notice"], synthetic: true });
    expect(r.status).toBe("ready");
    expect(r.items.some((i) => i.id === "land-use-notice")).toBe(false);
  });

  it("returns the same result for the same input without calling a model", async () => {
    const facts = inScope(200_010_000n);
    const a = await run(facts, { declared: ["thai-id-card"] });
    const b = await run(facts, { declared: ["thai-id-card"] });
    expect(b).toEqual(a);
  });
});
