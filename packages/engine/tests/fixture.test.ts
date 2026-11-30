import { describe, expect, test } from "bun:test";
import type { ServiceId } from "../src/contract";
import { loadFixture, TEST_MODE } from "./support";

const SERVICE_IDS: ServiceId[] = ["food-premises-notification", "food-premises-license"];

describe(`rules fixture shape [${TEST_MODE}] (T18)`, () => {
  const fixture = loadFixture();

  test("is labelled as sample data in fixture mode", () => {
    expect(fixture.mode).toBe("fixture");
    for (const variant of ["reviewed", "partial"] as const) {
      for (const serviceId of SERVICE_IDS) {
        const result = fixture.loadRules[variant][serviceId];
        if (!result.ok) throw new Error(`${variant}/${serviceId} should load`);
        expect(["sample", "partial"]).toContain(result.rules.dataStatus);
      }
    }
  });

  test("has unique item IDs, known service IDs and resolvable source IDs", () => {
    for (const serviceId of SERVICE_IDS) {
      const result = fixture.loadRules.reviewed[serviceId];
      if (!result.ok) throw new Error(`${serviceId} should load`);
      const { rules } = result;
      expect(rules.serviceId).toBe(serviceId);
      const sourceIds = new Set(rules.sources.map((source) => source.id));
      const itemIds = rules.registry.items.map((item) => item.id);
      expect(new Set(itemIds).size).toBe(itemIds.length);
      for (const item of rules.registry.items) {
        expect(item.serviceIds.length).toBeGreaterThan(0);
        for (const id of item.serviceIds) expect(SERVICE_IDS).toContain(id);
        for (const id of item.sourceIds) expect(sourceIds.has(id)).toBe(true);
      }
      for (const rule of rules.rules) {
        expect(itemIds).toContain(rule.item.id);
        expect(rule.item.serviceIds).toContain(serviceId);
      }
    }
  });

  test("covers both routes from one catalog revision", () => {
    const catalog = fixture.loadCatalog.success;
    if (!catalog.ok) throw new Error("catalog should load");
    expect(catalog.revision.length).toBeGreaterThan(0);
    for (const serviceId of SERVICE_IDS) {
      expect(catalog.catalog.items.some((item) => item.serviceIds.includes(serviceId))).toBe(true);
    }
  });

  test("offers failing variants for rules and catalog", () => {
    expect(fixture.loadRules.failing.ok).toBe(false);
    expect(fixture.loadCatalog.failing.ok).toBe(false);
  });
});
