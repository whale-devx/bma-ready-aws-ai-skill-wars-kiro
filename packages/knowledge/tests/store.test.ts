// U003-02 · FR-03, FR-09 · T02–T04, T10, T18. Test mode: fixture (bundled registry, no model).
import { describe, expect, it } from "bun:test";
import bundled from "../data/registry.json";
import { createKnowledgeStore, knowledgeStore, unknownItemIds } from "../src/store";
import { inScope, rulesFor, sqm, syntheticReviewedRegistry } from "./helpers";

const NOTIFY = "food-premises-notification" as const;
const LICENSE = "food-premises-license" as const;
const applicableIds = (rules: Awaited<ReturnType<typeof rulesFor>>) =>
  rules.rules.filter((r) => r.applies).map((r) => r.item.id);

describe("U003 loadCatalog", () => {
  it("returns one frozen revision with every item", async () => {
    const result = await knowledgeStore.loadCatalog();
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.revision).toBe(bundled.revision);
    expect(result.catalog.items.map((i) => i.id)).toEqual(bundled.items.map((i) => i.id));
    expect(Object.isFrozen(result.catalog.items)).toBe(true);
  });

  it("fails closed when the registry is invalid or the loader throws", async () => {
    const broken = createKnowledgeStore(() => ({ ...bundled, sources: "nope" }));
    const throwing = createKnowledgeStore(() => {
      throw new Error("disk");
    });
    expect(await broken.loadCatalog()).toEqual({ ok: false });
    expect(await throwing.loadCatalog()).toEqual({ ok: false });
    expect(await throwing.loadRules(NOTIFY, inScope())).toEqual({ ok: false });
  });

  it("reports unknown declared IDs against the global catalog", async () => {
    const result = await knowledgeStore.loadCatalog();
    if (!result.ok) throw new Error("catalog");
    expect(unknownItemIds(result.catalog, ["thai-id-card", "x-unknown"])).toEqual(["x-unknown"]);
  });
});

describe("U003 loadRules", () => {
  it("uses the same catalog revision for both routes", async () => {
    const n = await rulesFor(NOTIFY, inScope(sqm(200)));
    const l = await rulesFor(LICENSE, inScope(sqm(250)));
    expect(n.revision).toBe(bundled.revision);
    expect(l.revision).toBe(n.revision);
  });

  it("returns only this route's rules and sources (T02, T03)", async () => {
    const n = await rulesFor(NOTIFY, inScope(sqm(200)));
    expect(n.serviceId).toBe(NOTIFY);
    expect(n.rules.every((r) => r.id.startsWith("rule-eh0207-"))).toBe(true);
    const ids = n.sources.map((s) => s.id);
    expect(ids.every((id) => id.startsWith("gb-eh0207-") || id.startsWith("rg-2026-"))).toBe(true);
    expect(n.registry.items.every((it) => it.serviceIds.join() === NOTIFY)).toBe(true);
  });

  it("switches the source set when the route changes (T04)", async () => {
    const l = await rulesFor(LICENSE, inScope(200_010_000n));
    const ids = l.sources.map((s) => s.id);
    expect(ids).toContain("gb-eh0206-doc-13");
    expect(ids).toContain("hd-flow-2022-step3");
    expect(ids.some((id) => id.startsWith("gb-eh0207-"))).toBe(false);
    expect(applicableIds(l)).toContain("land-use-notice");
  });

  it("cites only usable sources, each with a contract Source shape", async () => {
    for (const rules of [
      await rulesFor(NOTIFY, inScope(sqm(80))),
      await rulesFor(LICENSE, inScope(sqm(250))),
    ]) {
      const ids = new Set(rules.sources.map((s) => s.id));
      for (const r of rules.rules.filter((x) => x.applies)) {
        expect(r.item.sourceIds.every((id) => ids.has(id))).toBe(true);
      }
      for (const s of rules.sources) {
        expect(Object.keys(s).sort()).toEqual(
          ["checkedOn", "effectiveDate", "id", "locator", "title", "url"].sort(),
        );
      }
    }
  });

  it("excludes conditional items for a fixed café filed in person by a Thai person", async () => {
    const ids = applicableIds(await rulesFor(LICENSE, inScope(sqm(250))));
    for (const excluded of [
      "juristic-person-certificate",
      "foreign-passport-work-permit",
      "vehicle-registration-book",
      "vehicle-owner-consent",
      "power-of-attorney",
      "building-control-permit",
    ]) {
      expect(ids).not.toContain(excluded);
    }
    expect(ids).toContain("premises-right-evidence");
    expect(ids).toContain("location-sketch-map");
  });

  it("does not make an unknown condition false (power of attorney when filing is unknown)", async () => {
    const rules = await rulesFor(NOTIFY, { ...inScope(sqm(80)), filing: "unknown" });
    const poa = rules.rules.find((r) => r.item.id === "power-of-attorney");
    expect(poa?.applicability).toBe("unknown");
    expect(poa?.applies).toBe(true);
    expect(poa?.required).toBe(false);
  });

  it("keeps real data partial and unreviewed, with the form reference pending (T10)", async () => {
    const l = await rulesFor(LICENSE, inScope(sqm(250)));
    expect(l.dataStatus).toBe("partial");
    expect(l.reviewed).toBe(false);
    expect(l.pendingFormReferences.map((f) => f.id)).toEqual(["form-eh0206-application"]);
  });

  it("returns verified data only for a fully reviewed registry with no pending form", async () => {
    const raw = syntheticReviewedRegistry();
    const n = await rulesFor(NOTIFY, inScope(sqm(80)), raw);
    const l = await rulesFor(LICENSE, inScope(sqm(250)), raw);
    expect(n.reviewed).toBe(true);
    expect(n.dataStatus).toBe("verified");
    expect(l.reviewed).toBe(true);
    expect(l.dataStatus).toBe("partial"); // the licence form conflict is still unresolved
  });

  it("returns identical rule sets on repeated calls", async () => {
    const a = await rulesFor(LICENSE, inScope(sqm(250)));
    const b = await rulesFor(LICENSE, inScope(sqm(250)));
    expect(b).toEqual(a);
  });
});
