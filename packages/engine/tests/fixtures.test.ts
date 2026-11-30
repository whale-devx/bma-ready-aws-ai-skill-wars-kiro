import { describe, expect, it } from "bun:test";
import fixtures from "./fixtures/rules.json";

describe("U002 test double", () => {
  it("offers one catalog revision to both routes", () => {
    const { reviewed } = fixtures.loadRules;
    expect(reviewed["food-premises-notification"].ok).toBe(true);
    expect(fixtures.loadCatalog.success.revision).toBe("sample-catalog-rev-1");
  });
  it("scripts failure and timeout at classify and explain", () => {
    for (const stage of ["classify", "explain"] as const) {
      expect(fixtures.invoke[stage].failure.reason).toBe("failure");
      expect(fixtures.invoke[stage].timeout.reason).toBe("timeout");
    }
  });
});
