import { describe, expect, it } from "bun:test";
import { createApp } from "../src/app";
import type { AssessSuccess, InvokePort } from "../src/assess/types";
import { createLiveAssess, kiroTimeoutMs } from "../src/compose";
import { TraceStore } from "../src/trace/trace";

const TEXT = "ฉันเป็นคนไทย จะเปิดร้านอาหารที่เขตราชเทวี ในนามตัวเอง และจะไปยื่นเรื่องเอง";
const FACTS = {
  district: { value: "ratchathewi", evidence: "เขตราชเทวี" },
  nationality: { value: "thai", evidence: "ฉันเป็นคนไทย" },
  applicant_type: { value: "natural_person", evidence: "ในนามตัวเอง" },
  filing: { value: "self", evidence: "จะไปยื่นเรื่องเอง" },
  premises_type: { value: "fixed_food_premises", evidence: "ร้านอาหาร" },
  area_sqm: { value: "unknown", evidence: null },
};

/**
 * Synthetic model. For `explain` it returns only a reason and source IDs per item, the
 * explain-v2 reply shape. The engine builds the full assessment from code.
 */
function syntheticInvoke(log: string[]): InvokePort {
  return async ({ stage, payload }) => {
    log.push(stage);
    if (stage === "classify") return { ok: true, value: { facts: FACTS } };
    const literal = payload.split("<data>\n")[1]?.split("\n</data>")[0] ?? "";
    const input = JSON.parse(JSON.parse(literal.replace(/\\u003c/g, "<").replace(/\\u003e/g, ">")));
    return {
      ok: true,
      value: {
        explanations: input.items.map((i: { id: string; sourceIds: string[] }) => ({
          itemId: i.id,
          reason: "จำเป็นต้องใช้",
          sourceIds: i.sourceIds,
        })),
      },
    };
  };
}

function post(app: ReturnType<typeof createApp>, body: unknown) {
  return app.fetch(
    new Request("http://localhost/api/assess", {
      method: "POST",
      body: JSON.stringify(body),
      headers: { "content-type": "application/json" },
    }),
  );
}

describe("live composition with a synthetic model (not live Kiro)", () => {
  it("asks for the missing area without loading rules", async () => {
    const log: string[] = [];
    const app = createApp({
      assess: createLiveAssess({ invoke: syntheticInvoke(log) }),
      expectedMode: "live",
    });
    const res = await post(app, { situation: TEXT });
    const body = (await res.json()) as AssessSuccess;
    expect(res.status).toBe(200);
    expect(body.status).toBe("needs_information");
    expect(body.questions.map((q) => q.key)).toEqual(["area_sqm"]);
    expect(log).toEqual(["classify"]);
  });

  it("changes route and references when the area moves from 200 to 200.01", async () => {
    const app = createApp({
      assess: createLiveAssess({ invoke: syntheticInvoke([]) }),
      expectedMode: "live",
    });
    const a = (await (
      await post(app, { situation: TEXT, answers: { area_sqm: "200" } })
    ).json()) as AssessSuccess;
    const b = (await (
      await post(app, { situation: TEXT, answers: { area_sqm: "200.01" } })
    ).json()) as AssessSuccess;
    expect(a.serviceId).toBe("food-premises-notification");
    expect(b.serviceId).toBe("food-premises-license");
    expect(a.mode).toBe("live");
    expect(a.sources.length).toBeGreaterThan(0);
    expect(b.checklist.map((c) => c.id)).not.toEqual(a.checklist.map((c) => c.id));
    // Evidence in the registry is not fully reviewed, so the result must not claim ready.
    expect(a.status).not.toBe("ready");
    expect(b.status).not.toBe("ready");
  });

  it("returns the safe 503 and no stale result when the model fails", async () => {
    const failing: InvokePort = async ({ stage }) =>
      stage === "classify"
        ? { ok: true, value: { facts: { ...FACTS, area_sqm: { value: "120", evidence: "120" } } } }
        : { ok: false, reason: "failure" };
    const app = createApp({ assess: createLiveAssess({ invoke: failing }), expectedMode: "live" });
    const res = await post(app, { situation: `${TEXT} 120`, answers: { area_sqm: "120" } });
    expect(res.status).toBe(503);
    expect(await res.json()).toMatchObject({
      error: { code: "assessment_unavailable", retryable: true },
    });
  });

  it("counts Kiro calls in the Developer Mode trace", async () => {
    const traces = new TraceStore();
    const app = createApp({
      assess: createLiveAssess({ invoke: syntheticInvoke([]) }),
      expectedMode: "live",
      traces,
    });
    const res = await post(app, { situation: TEXT, answers: { area_sqm: "120" } });
    const id = res.headers.get("x-request-id") as string;
    expect(traces.get(id)?.kiroCalls).toBe(2);
  });
});

describe("six-step trace through the composition (synthetic model)", () => {
  it("records every step with rule and source IDs and no resident text", async () => {
    const traces = new TraceStore();
    const app = createApp({
      assess: createLiveAssess({ invoke: syntheticInvoke([]) }),
      expectedMode: "live",
      traces,
    });
    const res = await post(app, { situation: TEXT, answers: { area_sqm: "200.01" } });
    const t = traces.get(res.headers.get("x-request-id") as string);
    expect(t?.steps.map((s) => s.step)).toEqual([
      "classify",
      "retrieve",
      "analyze",
      "decide",
      "generate",
      "validate",
    ]);
    expect(t?.steps.every((s) => s.status === "ok")).toBe(true);
    expect(t?.steps[1]?.ids.length).toBeGreaterThan(0);
    expect(t?.kiroCalls).toBe(2);
    expect(JSON.stringify(t)).not.toContain("ราชเทวี");
  });

  it("records the failed step for a registry failure", async () => {
    const traces = new TraceStore();
    const { failingStore } = await import("../src/compose");
    const app = createApp({
      assess: createLiveAssess({ invoke: syntheticInvoke([]), store: failingStore }),
      expectedMode: "live",
      traces,
    });
    const res = await post(app, { situation: TEXT, answers: { area_sqm: "120" } });
    expect(res.status).toBe(503);
    const t = traces.get(res.headers.get("x-request-id") as string);
    expect(t?.steps[1]).toMatchObject({
      step: "retrieve",
      status: "failed",
      reason: "rules_unavailable",
    });
  });
});
describe("kiroTimeoutMs", () => {
  it("defaults to 45 s and accepts only a bounded integer", () => {
    expect(kiroTimeoutMs(undefined)).toBe(45_000);
    expect(kiroTimeoutMs("60000")).toBe(60_000);
    expect(kiroTimeoutMs("10")).toBe(45_000);
    expect(kiroTimeoutMs("999999")).toBe(45_000);
    expect(kiroTimeoutMs("abc")).toBe(45_000);
  });
});

describe("failure rehearsals through the composition (synthetic)", () => {
  const withArea = { situation: TEXT, answers: { area_sqm: "120" } };
  it("returns 503 when the rule registry cannot load, after classify only", async () => {
    const log: string[] = [];
    const store = {
      loadCatalog: async () => ({ ok: false as const }),
      loadRules: async () => ({ ok: false as const }),
    };
    const app = createApp({
      assess: createLiveAssess({ invoke: syntheticInvoke(log), store }),
      expectedMode: "live",
    });
    const res = await post(app, withArea);
    expect(res.status).toBe(503);
    expect(await res.json()).toMatchObject({
      error: { code: "assessment_unavailable", retryable: true },
    });
    expect(log).toEqual(["classify"]);
  });

  it("returns 504 when Kiro times out at explain, with no further call", async () => {
    const log: string[] = [];
    const base = syntheticInvoke(log);
    const invoke: InvokePort = async (p) => {
      if (p.stage !== "explain") return base(p);
      log.push("explain");
      return { ok: false, reason: "timeout" };
    };
    const app = createApp({ assess: createLiveAssess({ invoke }), expectedMode: "live" });
    const res = await post(app, withArea);
    expect(res.status).toBe(504);
    expect(await res.json()).toMatchObject({ error: { code: "timeout", retryable: true } });
    expect(log).toEqual(["classify", "explain"]);
  });
});
