import { describe, expect, it } from "bun:test";
import fixtures from "./fixtures/assessment.json";

describe("U003 test double", () => {
  const sourceIds = new Set(fixtures.sources.map((s) => s.id));
  const itemIds = new Set(fixtures.registry.items.map((i) => i.id));
  it("keeps the foreign-source value outside the registry", () => {
    const { checklist } = fixtures.rawModelValues.foreignSource;
    expect(checklist.every((c) => c.sourceIds.every((id) => sourceIds.has(id)))).toBe(false);
  });
  it("keeps the dangling item outside the registry", () => {
    const { checklist } = fixtures.rawModelValues.danglingItem;
    expect(checklist.every((c) => itemIds.has(c.id))).toBe(false);
  });
});
