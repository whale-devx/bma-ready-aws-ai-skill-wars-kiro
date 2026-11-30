// U003-02 · FR-03, FR-05 · T02–T06, T18. Test mode: fixture (pure functions, no model).
import { describe, expect, it } from "bun:test";
import bundled from "../data/registry.json";
import type { VerifiedFacts } from "../src/contract";
import {
  decidePilot,
  NOTIFICATION_MAX_MICRO,
  PILOT_MAX_MICRO,
  scopeOf,
  selectRoute,
} from "../src/route";

const m = (millionths: bigint) => millionths;
const sqm = (whole: number) => BigInt(whole) * 1_000_000n;
const inScope = (areaMicro: bigint | "unknown"): VerifiedFacts => ({
  district: "ratchathewi",
  nationality: "thai",
  applicantType: "natural_person",
  filing: "self",
  premisesType: "fixed_food_premises",
  areaMicro,
});

describe("U003-02 route selector (exact millionths of a square metre)", () => {
  const cases = [
    ["80 m² (T02)", sqm(80), "food-premises-notification"],
    ["200 m² exactly (T03)", sqm(200), "food-premises-notification"],
    ["200.000001 m²", m(200_000_001n), "food-premises-license"],
    ["200.01 m² (T04)", m(200_010_000n), "food-premises-license"],
    ["200.1 m² (T04)", m(200_100_000n), "food-premises-license"],
    ["250 m² (T04)", sqm(250), "food-premises-license"],
    ["300 m² exactly", sqm(300), "food-premises-license"],
    ["0.000001 m²", m(1n), "food-premises-notification"],
  ] as const;
  for (const [label, area, serviceId] of cases) {
    it(`${label} selects ${serviceId}`, () => {
      expect(selectRoute(area)).toEqual({ kind: "route", serviceId });
    });
  }

  it("asks for the area when it is unknown (T05)", () => {
    expect(selectRoute("unknown")).toEqual({ kind: "needs_area" });
  });

  it("marks areas above the 300 m² pilot ceiling as beyond the pilot", () => {
    expect(selectRoute(m(300_000_001n))).toEqual({ kind: "beyond_pilot" });
    expect(selectRoute(sqm(1000))).toEqual({ kind: "beyond_pilot" });
  });

  it("marks zero and negative areas invalid instead of matching a route (T06)", () => {
    expect(selectRoute(0n)).toEqual({ kind: "invalid_area" });
    expect(selectRoute(-1n)).toEqual({ kind: "invalid_area" });
  });

  it("uses the same thresholds as the registry, which labels 200 m² a candidate", () => {
    const byId = new Map(bundled.thresholds.map((t) => [t.id, t]));
    expect(BigInt(byId.get("threshold-notification-max-area")?.micro ?? 0)).toBe(
      NOTIFICATION_MAX_MICRO,
    );
    expect(BigInt(byId.get("threshold-pilot-max-area")?.micro ?? 0)).toBe(PILOT_MAX_MICRO);
    expect(byId.get("threshold-notification-max-area")?.status).toBe("candidate");
  });

  it("returns the same decision on every run", () => {
    const runs = Array.from({ length: 5 }, () => selectRoute(m(200_010_000n)));
    for (const r of runs) expect(r).toEqual(runs[0]);
  });
});

describe("U003-02 decidePilot", () => {
  it("selects the route and is eligible for an in-scope case", () => {
    expect(decidePilot(inScope(sqm(200)))).toEqual({
      serviceId: "food-premises-notification",
      eligible: true,
      reasons: [],
    });
  });

  it("returns a null service ID and asks for the area when it is missing", () => {
    const d = decidePilot(inScope("unknown"));
    expect(d.serviceId).toBeNull();
    expect(d.eligible).toBe(false);
    expect(d.reasons).toEqual(["area_unknown"]);
    expect(scopeOf(d)).toBe("needs_information");
  });

  it("is unsupported with a null service ID above 300 m²", () => {
    const d = decidePilot(inScope(m(300_000_001n)));
    expect(d).toEqual({ serviceId: null, eligible: false, reasons: ["area_beyond_pilot"] });
    expect(scopeOf(d)).toBe("unsupported");
  });

  it("keeps the route but needs information when a scope fact is unknown", () => {
    const d = decidePilot({ ...inScope(m(200_010_000n)), filing: "unknown" });
    expect(d).toEqual({
      serviceId: "food-premises-license",
      eligible: false,
      reasons: ["filing_unknown"],
    });
    expect(scopeOf(d)).toBe("needs_information");
  });

  it.each([
    ["district"],
    ["nationality"],
    ["applicantType"],
    ["filing"],
    ["premisesType"],
  ] as const)("is unsupported when %s is confirmed out of scope", (fact) => {
    const d = decidePilot({ ...inScope(sqm(80)), [fact]: "other" });
    expect(d.serviceId).toBeNull();
    expect(d.eligible).toBe(false);
    expect(scopeOf(d)).toBe("unsupported");
  });

  it("prefers unsupported over unknown facts", () => {
    const d = decidePilot({ ...inScope("unknown"), district: "other" });
    expect(scopeOf(d)).toBe("unsupported");
    expect(d.reasons).toEqual(["district_other", "area_unknown"]);
  });

  it("rejects an invalid area without selecting a route", () => {
    const d = decidePilot(inScope(0n));
    expect(d).toEqual({ serviceId: null, eligible: false, reasons: ["area_invalid"] });
    expect(scopeOf(d)).toBe("invalid");
  });
});
