// U003-01 · FR-03, FR-09 · T09, T10, T18. Test mode: fixture (bundled data, no HTTP, no Kiro).
import { describe, expect, it } from "bun:test";
import bundled from "../data/registry.json";
import { parseRegistry } from "../src/registry";

const clone = (): Record<string, unknown> & typeof bundled => structuredClone(bundled);
const errorsOf = (raw: unknown): string[] => {
  const r = parseRegistry(raw);
  return r.ok ? [] : r.errors;
};

describe("U003-01 bundled registry", () => {
  const parsed = parseRegistry(bundled);

  it("passes schema validation", () => {
    expect(errorsOf(bundled)).toEqual([]);
    expect(parsed.ok).toBe(true);
  });

  it("gives every rule an id, URL, issuer, locator and date checked through its sources", () => {
    const byId = new Map(bundled.sources.map((s) => [s.id, s]));
    for (const rule of bundled.rules) {
      expect(rule.id).toMatch(/^rule-/);
      expect(rule.sourceIds.length).toBeGreaterThan(0);
      for (const id of rule.sourceIds) {
        const s = byId.get(id);
        expect(s).toBeDefined();
        expect(s?.url).toMatch(/^https:\/\//);
        expect(s?.issuer.length).toBeGreaterThan(0);
        expect(s?.locator.length).toBeGreaterThan(0);
        expect(s?.checkedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
    }
  });

  it("records unknown effective dates as null and never invents one for GOV.BKK pages", () => {
    for (const s of bundled.sources) {
      if (s.url.startsWith("https://gov.bangkok.go.th/")) expect(s.effectiveDate).toBeNull();
      else
        expect(s.effectiveDate === null || /^\d{4}-\d{2}-\d{2}$/.test(s.effectiveDate)).toBe(true);
    }
  });

  it("keeps the conflicting licence form number pending with no chosen value", () => {
    const form = bundled.formReferences.find((f) => f.id === "form-eh0206-application");
    expect(form?.status).toBe("pending_confirmation");
    expect(form?.resolvedValue).toBeNull();
    expect(new Set(form?.observed.map((o) => o.value)).size).toBeGreaterThan(1);
  });

  it("does not put a form number in any item label or rule statement", () => {
    const text = JSON.stringify([bundled.items, bundled.rules]);
    expect(text).not.toMatch(/สอ\.\s?\d/);
  });

  it("contains no fee data", () => {
    expect(JSON.stringify(bundled)).not.toMatch(/fee|ค่าธรรมเนียม|บาท/i);
  });

  it("contains no workshop seed or sample data", () => {
    expect(JSON.stringify(bundled)).not.toMatch(/sample|example\.invalid|seed|workshop/i);
  });

  it("keeps every record draft while no reviewer is recorded", () => {
    expect(bundled.reviews).toEqual([]);
    for (const r of [...bundled.sources, ...bundled.rules]) expect(r.evidenceState).toBe("draft");
  });

  it("covers proof of premises rights and maps for both routes", () => {
    for (const service of ["eh0207", "eh0206"]) {
      for (const item of [
        "premises-right-evidence",
        "location-sketch-map",
        "premises-plan-or-photos",
      ]) {
        expect(bundled.rules.some((r) => r.id === `rule-${service}-${item}`)).toBe(true);
      }
    }
  });

  it("references every source from a rule, form reference or threshold", () => {
    const used = new Set<string>();
    for (const r of bundled.rules) for (const id of r.sourceIds) used.add(id);
    for (const f of bundled.formReferences) {
      for (const o of f.observed) used.add(o.sourceId);
      for (const id of f.relatedSourceIds) used.add(id);
    }
    for (const t of bundled.thresholds) for (const id of t.sourceIds) used.add(id);
    expect(bundled.sources.filter((s) => !used.has(s.id)).map((s) => s.id)).toEqual([]);
  });
});

describe("U003-01 registry validator rejects bad data", () => {
  it("rejects a non-object", () => {
    expect(errorsOf("registry")).not.toEqual([]);
  });

  it("rejects a source without a locator", () => {
    const raw = clone();
    raw.sources[0].locator = "";
    expect(errorsOf(raw).join("\n")).toContain("locator");
  });

  it("rejects a non-HTTPS or non-official source URL", () => {
    const raw = clone();
    raw.sources[0].url = "http://gov.bangkok.go.th/x";
    const other = clone();
    other.sources[0].url = "https://example.com/x";
    expect(errorsOf(raw)).not.toEqual([]);
    expect(errorsOf(other)).not.toEqual([]);
  });

  it("rejects a rule that cites an unknown source", () => {
    const raw = clone();
    raw.rules[0].sourceIds = ["no-such-source"];
    expect(errorsOf(raw).join("\n")).toContain("no-such-source");
  });

  it("rejects a rule that cites a source of the other route", () => {
    const raw = clone();
    const rule = raw.rules.find((r) => r.id === "rule-eh0207-thai-id-card");
    if (rule) rule.sourceIds = ["gb-eh0206-doc-01"];
    expect(errorsOf(raw).join("\n")).toContain("rule-eh0207-thai-id-card");
  });

  it("rejects a reviewed record without an actual review record", () => {
    const raw = clone();
    raw.rules[0].evidenceState = "reviewed";
    expect(errorsOf(raw).join("\n")).toContain("review");
  });

  it("rejects a chosen value on a pending form reference", () => {
    const raw = clone();
    (raw.formReferences[0] as { resolvedValue: unknown }).resolvedValue = "สอ. 2";
    expect(errorsOf(raw)).not.toEqual([]);
  });

  it("rejects any fee field", () => {
    const raw = clone();
    (raw.rules[0] as Record<string, unknown>).fee = 200;
    expect(errorsOf(raw).join("\n")).toMatch(/fee/i);
  });

  it("rejects duplicate IDs", () => {
    const raw = clone();
    raw.rules.push(structuredClone(raw.rules[0]));
    expect(errorsOf(raw).join("\n")).toContain("duplicate");
  });

  it("rejects a rule for an unknown item or one the item does not list", () => {
    const raw = clone();
    const rule = raw.rules.find((r) => r.id === "rule-eh0206-land-use-notice");
    const copy = structuredClone(rule);
    if (copy) {
      copy.id = "rule-eh0207-land-use-notice";
      copy.serviceId = "food-premises-notification";
      copy.sourceIds = ["gb-eh0207-doc-01"];
      raw.rules.push(copy);
    }
    expect(errorsOf(raw).join("\n")).toContain("rule-eh0207-land-use-notice");
  });

  it("rejects sample identifiers and placeholder hosts", () => {
    const raw = clone();
    raw.sources[0].id = "sample-src-1";
    expect(errorsOf(raw)).not.toEqual([]);
  });
});
