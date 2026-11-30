import { describe, expect, it } from "bun:test";
import { createApp } from "../src/app";
import { errorBody } from "../src/assess/errors";
import type { AssessFn, AssessSuccess, ErrorBody } from "../src/assess/types";

const SOURCE = {
  id: "s1",
  title: "t",
  url: "https://example.invalid/s1",
  locator: "l",
  checkedOn: "2026-11-30",
  effectiveDate: null,
};
const success = (over: Partial<AssessSuccess> = {}): AssessSuccess => ({
  serviceId: null,
  status: "needs_information",
  questions: [{ key: "area_sqm", text: "พื้นที่กี่ตารางเมตร" }],
  checklist: [],
  sources: [],
  dataStatus: "unavailable",
  mode: "live",
  notice: "n",
  ...over,
});

function harness(
  result: AssessSuccess | ErrorBody | (() => never),
  mode: "live" | "fixture" = "live",
) {
  const calls: unknown[] = [];
  const assess: AssessFn = async (req) => {
    calls.push(req);
    if (typeof result === "function") return result();
    return result;
  };
  const app = createApp({ assess, expectedMode: mode });
  const post = (
    body: BodyInit,
    headers: Record<string, string> = { "content-type": "application/json" },
  ) => app.fetch(new Request("http://localhost/api/assess", { method: "POST", body, headers }));
  return { calls, post, app };
}
const json = (v: unknown) => JSON.stringify(v);

describe("POST /api/assess", () => {
  it("returns a valid success body unchanged", async () => {
    const h = harness(success());
    const res = await h.post(json({ situation: "ร้านกาแฟ", answers: { area_sqm: "200" } }));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual(success());
    expect(h.calls).toEqual([
      { situation: "ร้านกาแฟ", answers: { area_sqm: "200" }, declaredItems: [] },
    ]);
  });

  it.each([
    ["empty text", { situation: "" }],
    ["text over 2000 code points", { situation: "ก".repeat(2001) }],
    ["area 0", { situation: "x", answers: { area_sqm: "0" } }],
    ["area over six decimals", { situation: "x", answers: { area_sqm: "1.1234567" } }],
    ["extra key", { situation: "x", more: true }],
  ])("returns 400 invalid_request without calling assess: %s", async (_name, body) => {
    const h = harness(success());
    const res = await h.post(json(body));
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual(errorBody("invalid_request"));
    expect(h.calls.length).toBe(0);
  });

  it.each(["constructor", "__proto__", "toString", "hasOwnProperty"])(
    "returns 400, not 500, for the inherited-member answer key %s",
    async (key) => {
      const h = harness(success());
      const res = await h.post(`{"situation":"x","answers":{"${key}":"a"}}`);
      expect(res.status).toBe(400);
      expect(await res.json()).toEqual(errorBody("invalid_request"));
      expect(h.calls.length).toBe(0);
    },
  );

  it("returns 400 when the client body stream fails midway", async () => {
    const h = harness(success());
    const body = new ReadableStream({
      pull(controller) {
        controller.error(new Error("socket reset"));
      },
    });
    const res = await h.app.fetch(
      new Request("http://localhost/api/assess", {
        method: "POST",
        body,
        headers: { "content-type": "application/json" },
        duplex: "half",
      } as RequestInit),
    );
    expect(res.status).toBe(400);
    expect(h.calls.length).toBe(0);
  });

  it("never returns framework error text when something unexpected throws", async () => {
    const h = harness(success());
    const req = new Request("http://localhost/api/assess", {
      method: "POST",
      body: json({ situation: "x" }),
      headers: { "content-type": "application/json" },
    });
    Object.defineProperty(req, "body", {
      get() {
        throw new Error("internal detail");
      },
    });
    const res = await h.app.fetch(req);
    expect(res.status).toBe(503);
    const text = await res.text();
    expect(text).not.toContain("internal detail");
    expect(JSON.parse(text)).toEqual(errorBody("assessment_unavailable"));
  });

  it("rejects a body over 16 KiB, malformed JSON and a non-JSON media type", async () => {
    const h = harness(success());
    const big = await h.post(json({ situation: "x", pad: "a".repeat(17000) }));
    expect(big.status).toBe(400);
    const bad = await h.post("{not json");
    expect(bad.status).toBe(400);
    const text = await h.post(json({ situation: "x" }), { "content-type": "text/plain" });
    expect(text.status).toBe(400);
    const none = await h.post(json({ situation: "x" }), {});
    expect(none.status).toBe(400);
    expect(h.calls.length).toBe(0);
  });

  it("maps assess errors to 503 and 504 with retryable true", async () => {
    const unavailable = await harness(errorBody("assessment_unavailable")).post(
      json({ situation: "x" }),
    );
    expect(unavailable.status).toBe(503);
    expect((await unavailable.json()).error).toMatchObject({
      code: "assessment_unavailable",
      retryable: true,
    });
    const timeout = await harness(errorBody("timeout")).post(json({ situation: "x" }));
    expect(timeout.status).toBe(504);
    expect((await timeout.json()).error).toMatchObject({ code: "timeout", retryable: true });
  });

  it("returns 503 when assess throws or returns an invalid shape", async () => {
    const thrown = await harness(() => {
      throw new Error("secret detail");
    }).post(json({ situation: "x" }));
    expect(thrown.status).toBe(503);
    expect(JSON.stringify(await thrown.json())).not.toContain("secret");
    const malformed = await harness({ status: "ready" } as unknown as AssessSuccess).post(
      json({ situation: "x" }),
    );
    expect(malformed.status).toBe(503);
  });

  it("refuses a fixture result in a live server and a ready result without verified data", async () => {
    const fixture = await harness(success({ mode: "fixture" })).post(json({ situation: "x" }));
    expect(fixture.status).toBe(503);
    const ready = await harness(success({ status: "ready", dataStatus: "partial" })).post(
      json({ situation: "x" }),
    );
    expect(ready.status).toBe(503);
  });

  it("rejects a checklist source ID that is not in the response sources", async () => {
    const dangling = success({
      checklist: [
        { id: "i", label: "l", reason: "r", required: true, sourceIds: ["nope"], state: "missing" },
      ],
      sources: [SOURCE],
    });
    expect((await harness(dangling).post(json({ situation: "x" }))).status).toBe(503);
  });

  it("answers 503 by default until U002 and U003 are wired", async () => {
    const { app } = await import("../src/app");
    const res = await app.fetch(
      new Request("http://localhost/api/assess", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: json({ situation: "x" }),
      }),
    );
    expect(res.status).toBe(503);
  });

  it("keeps health and OpenAPI working and documents the endpoint", async () => {
    const { app } = harness(success());
    const health = await app.fetch(new Request("http://localhost/api/health"));
    expect(await health.json()).toEqual({ status: "ok" });
    const spec = await app.fetch(new Request("http://localhost/api/openapi/json"));
    expect(spec.status).toBe(200);
    const doc = await spec.json();
    expect(Object.keys(doc.paths)).toContain("/api/assess");
    expect(Object.keys(doc.paths["/api/assess"].post.responses).sort()).toEqual(
      expect.arrayContaining(["400", "503", "504"]),
    );
  });
});
