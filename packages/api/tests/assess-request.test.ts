import { describe, expect, it } from "bun:test";
import { parseAssessRequest } from "../src/assess/request";

const ok = (body: unknown) => parseAssessRequest(body);

describe("parseAssessRequest", () => {
  it("accepts a minimal body and defaults answers and declaredItems", () => {
    const r = ok({ situation: "  ร้านกาแฟ  " });
    expect(r).toEqual({
      ok: true,
      request: { situation: "ร้านกาแฟ", answers: {}, declaredItems: [] },
    });
  });
  it("rejects empty or whitespace-only text", () => {
    expect(ok({ situation: "" }).ok).toBe(false);
    expect(ok({ situation: "   " }).ok).toBe(false);
  });
  it("counts Unicode code points for the 2000 limit", () => {
    expect(ok({ situation: "😀".repeat(2000) }).ok).toBe(true);
    expect(ok({ situation: "😀".repeat(2001) }).ok).toBe(false);
  });
  it("rejects extra root keys and non-object bodies", () => {
    expect(ok({ situation: "x", extra: 1 }).ok).toBe(false);
    expect(ok(null).ok).toBe(false);
    expect(ok([]).ok).toBe(false);
    expect(ok("x").ok).toBe(false);
  });
  it.each([
    ["0", false],
    ["0.0", false],
    ["200", true],
    ["200.01", true],
    ["200.1234567", false],
    ["-1", false],
    ["1e3", false],
    [" 200", false],
    ["01", false],
    ["unknown", true],
  ])("area_sqm %p valid=%p", (area, valid) => {
    expect(ok({ situation: "x", answers: { area_sqm: area } }).ok).toBe(valid);
  });
  it("rejects non-string answer values and unknown answer keys", () => {
    expect(ok({ situation: "x", answers: { area_sqm: 200 } }).ok).toBe(false);
    expect(ok({ situation: "x", answers: { colour: "red" } }).ok).toBe(false);
  });
  it.each(["constructor", "__proto__", "toString", "hasOwnProperty"])(
    "rejects the inherited-member answer key %s without throwing",
    (key) => {
      const body = JSON.parse(`{"situation":"x","answers":{"${key}":"a"}}`);
      expect(ok(body).ok).toBe(false);
    },
  );
  it("checks enumerated values", () => {
    expect(ok({ situation: "x", answers: { district: "ratchathewi" } }).ok).toBe(true);
    expect(ok({ situation: "x", answers: { district: "bangkok" } }).ok).toBe(false);
    expect(ok({ situation: "x", answers: { filing: "unknown" } }).ok).toBe(true);
  });
  it("accepts item.<id> only with the value missing", () => {
    expect(ok({ situation: "x", answers: { "item.a": "missing" } }).ok).toBe(true);
    expect(ok({ situation: "x", answers: { "item.a": "present" } }).ok).toBe(false);
    expect(ok({ situation: "x", answers: { "item.": "missing" } }).ok).toBe(false);
  });
  it("rejects duplicate declared IDs and a conflicting present and missing pair", () => {
    expect(ok({ situation: "x", declaredItems: ["a", "a"] }).ok).toBe(false);
    expect(ok({ situation: "x", declaredItems: ["a"], answers: { "item.a": "missing" } }).ok).toBe(
      false,
    );
  });
  it("bounds counts and token length", () => {
    const many = Array.from({ length: 65 }, (_, i) => `id${i}`);
    expect(ok({ situation: "x", declaredItems: many }).ok).toBe(false);
    expect(ok({ situation: "x", declaredItems: many.slice(0, 64) }).ok).toBe(true);
    expect(ok({ situation: "x", declaredItems: ["a".repeat(81)] }).ok).toBe(false);
    expect(ok({ situation: "x", declaredItems: ["a".repeat(80)] }).ok).toBe(true);
    expect(ok({ situation: "x", declaredItems: [1] }).ok).toBe(false);
  });
});
