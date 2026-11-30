import { describe, expect, test } from "bun:test";
import { loadRulesFixture, TEST_MODE } from "./support";

const SERVICE_IDS = ["food-premises-notification", "food-premises-license"];

describe(`rules fixture shape [${TEST_MODE}] (T18)`, () => {
  const fixture = loadRulesFixture();

  test("is labelled as unreviewed sample data", () => {
    expect(fixture.reviewed).toBe(false);
    expect(fixture.dataStatus).toBe("sample");
  });

  test("has unique item IDs, known service IDs and resolvable source IDs", () => {
    const sourceIds = new Set(fixture.sources.map((source) => source.id));
    const itemIds = fixture.items.map((item) => item.id);
    expect(new Set(itemIds).size).toBe(itemIds.length);
    for (const item of fixture.items) {
      expect(item.serviceIds.length).toBeGreaterThan(0);
      for (const id of item.serviceIds) expect(SERVICE_IDS).toContain(id);
      for (const id of item.sourceIds) expect(sourceIds.has(id)).toBe(true);
    }
  });

  test("covers both routes from one catalog revision", () => {
    for (const serviceId of SERVICE_IDS) {
      expect(fixture.items.some((item) => item.serviceIds.includes(serviceId as never))).toBe(true);
    }
    expect(fixture.catalogRevision.length).toBeGreaterThan(0);
  });
});
