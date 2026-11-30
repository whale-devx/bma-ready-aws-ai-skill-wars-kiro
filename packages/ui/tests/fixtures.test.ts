import { describe, expect, it } from "bun:test";
import fixtures from "./fixtures/assess-http.json";

describe("U001 test double", () => {
  it("scripts 200, 400, 503 and 504 without touching the network", () => {
    const statuses = new Set(fixtures.responses.map((r) => r.httpStatus));
    expect([...statuses].sort()).toEqual([200, 400, 503, 504]);
  });
  it("never scripts a ready result", () => {
    expect(fixtures.responses.some((r) => "status" in r.body && r.body.status === "ready")).toBe(
      false,
    );
  });
});
