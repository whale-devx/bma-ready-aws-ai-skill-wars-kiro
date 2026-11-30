import { describe, expect, test } from "bun:test";
import {
  checkArea,
  checkSituation,
  countCodePoints,
  type Draft,
  emptyDraft,
  prepareRequest,
} from "../src/assessment/draft";

const draft = (patch: Partial<Draft>): Draft => ({ ...emptyDraft, ...patch });

describe("FR-01 situation length (trimmed Unicode code points)", () => {
  test("counts code points, not UTF-16 units", () => {
    expect("😀".length).toBe(2);
    expect(countCodePoints("😀")).toBe(1);
    expect(countCodePoints("ร้านกาแฟ")).toBe(8); // Thai marks are separate code points
  });

  test("empty and whitespace-only are rejected", () => {
    expect(checkSituation("")).toBe("empty");
    expect(checkSituation(" \n\t　")).toBe("empty");
  });

  test("1 and 2,000 code points are accepted after trimming", () => {
    expect(checkSituation("ก")).toBeNull();
    expect(checkSituation(`  ${"ก".repeat(2000)}  `)).toBeNull();
    expect(checkSituation("😀".repeat(2000))).toBeNull();
  });

  test("2,001 code points are rejected", () => {
    expect(checkSituation("ก".repeat(2001))).toBe("too_long");
  });
});

describe("prepareRequest never builds a request for invalid input", () => {
  test.each(["", "   ", "ก".repeat(2001)])("situation %#", (situation) => {
    const result = prepareRequest(draft({ situation }));
    expect(result.ok).toBe(false);
  });

  test("valid situation is trimmed and has no answers by default", () => {
    expect(prepareRequest(draft({ situation: "  ร้านกาแฟเล็ก ๆ  " }))).toEqual({
      ok: true,
      request: { situation: "ร้านกาแฟเล็ก ๆ" },
    });
  });

  test("unset facts are omitted so the server reads the description", () => {
    const result = prepareRequest(draft({ situation: "ร้าน", choices: { district: undefined } }));
    expect(result).toEqual({ ok: true, request: { situation: "ร้าน" } });
  });

  test("explicit unknown is sent for every question type", () => {
    const result = prepareRequest(
      draft({
        situation: "ร้าน",
        choices: {
          district: "unknown",
          nationality: "unknown",
          applicant_type: "unknown",
          filing: "unknown",
          premises_type: "unknown",
        },
        area: { text: "", unknown: true },
      }),
    );
    expect(result.ok && result.request.answers).toEqual({
      district: "unknown",
      nationality: "unknown",
      applicant_type: "unknown",
      filing: "unknown",
      premises_type: "unknown",
      area_sqm: "unknown",
    });
  });

  test("unknown area wins over typed text, and the text is kept in the draft", () => {
    const d = draft({ situation: "ร้าน", area: { text: "45", unknown: true } });
    const result = prepareRequest(d);
    expect(result.ok && result.request.answers?.area_sqm).toBe("unknown");
    expect(d.area.text).toBe("45");
  });

  test("edited district and exact area are sent unchanged", () => {
    const result = prepareRequest(
      draft({
        situation: "ร้าน",
        choices: { district: "ratchathewi" },
        area: { text: "200.01", unknown: false },
      }),
    );
    expect(result.ok && result.request.answers).toEqual({
      district: "ratchathewi",
      area_sqm: "200.01",
    });
  });

  test("invalid area blocks the request", () => {
    const result = prepareRequest(
      draft({ situation: "ร้าน", area: { text: "45,5", unknown: false } }),
    );
    expect(result).toEqual({ ok: false, errors: { area: "format" } });
  });
});

describe("area_sqm format", () => {
  test.each(["1", "45", "45.5", "200", "200.01", "0.000001", "300.123456"])("accepts %s", (v) => {
    expect(checkArea(v)).toBeNull();
  });
  test.each(["", "-1", "+1", "1e2", "01", "1.", ".5", "1.1234567", "45,5", "๔๕", " 45"])(
    "rejects format %p",
    (v) => {
      expect(checkArea(v)).toBe("format");
    },
  );
  test.each(["0", "0.0", "0.000000"])("rejects non-positive %s", (v) => {
    expect(checkArea(v)).toBe("not_positive");
  });
});
