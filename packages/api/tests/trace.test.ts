import { describe, expect, it } from "bun:test";
import type { InvokePort } from "../src/assess/types";
import { TRACE_STEPS, TraceStore } from "../src/trace/trace";

describe("TraceStore", () => {
  it("records steps in order with status, duration and source IDs", () => {
    const store = new TraceStore();
    const trace = store.start("req-1");
    trace.step("classify", { status: "ok", durationMs: 12, counts: { questions: 1 } });
    trace.step("retrieve", { status: "ok", durationMs: 3, ids: ["rule.area", "src.guide-1"] });
    const got = store.get("req-1");
    expect(got?.steps.map((s) => s.step)).toEqual(["classify", "retrieve"]);
    expect(got?.steps[1]?.ids).toEqual(["rule.area", "src.guide-1"]);
    expect(got?.kiroCalls).toBe(0);
  });

  it("requires a reason when a step is skipped or failed", () => {
    const trace = new TraceStore().start("req-2");
    expect(() => trace.step("analyze", { status: "skipped", durationMs: 0 })).toThrow();
    expect(() => trace.step("analyze", { status: "failed", durationMs: 1 })).toThrow();
    trace.step("analyze", { status: "skipped", durationMs: 0, reason: "needs_information" });
    expect(trace.snapshot().steps[0]?.reason).toBe("needs_information");
  });

  it("drops unsafe IDs and free-text reasons so raw resident text cannot be stored", () => {
    const trace = new TraceStore().start("req-3");
    trace.step("decide", {
      status: "failed",
      durationMs: 1,
      reason: "ผู้ใช้พิมพ์ว่า ร้านกาแฟ 200 ตร.ม.",
      ids: ["rule.ok", "ร้านกาแฟ ของฉัน", "a".repeat(100)],
    });
    const step = trace.snapshot().steps[0];
    expect(step?.ids).toEqual(["rule.ok"]);
    expect(step?.reason).toBe("redacted");
    expect(JSON.stringify(trace.snapshot())).not.toContain("ร้านกาแฟ");
  });

  it("counts Kiro calls as they happen at the adapter, including failures", async () => {
    const trace = new TraceStore().start("req-4");
    let n = 0;
    const base: InvokePort = async () =>
      ++n === 1 ? { ok: true, value: {} } : { ok: false, reason: "timeout" };
    const invoke = trace.wrapInvoke(base);
    await invoke({ stage: "classify", payload: "secret text" });
    await invoke({ stage: "explain", payload: "secret text" });
    const snap = trace.snapshot();
    expect(snap.kiroCalls).toBe(2);
    expect(snap.kiro.map((k) => [k.stage, k.outcome])).toEqual([
      ["classify", "ok"],
      ["explain", "timeout"],
    ]);
    expect(JSON.stringify(snap)).not.toContain("secret text");
  });

  it("counts a call whose port throws and rethrows", async () => {
    const trace = new TraceStore().start("req-5");
    const invoke = trace.wrapInvoke(async () => {
      throw new Error("boom");
    });
    await expect(invoke({ stage: "classify", payload: "x" })).rejects.toThrow("boom");
    expect(trace.snapshot().kiroCalls).toBe(1);
    expect(trace.snapshot().kiro[0]?.outcome).toBe("failure");
  });

  it("returns undefined for an unknown ID and evicts the oldest past the bound", () => {
    const store = new TraceStore(2);
    store.start("a");
    store.start("b");
    store.start("c");
    expect(store.get("a")).toBeUndefined();
    expect(store.get("b")).toBeDefined();
    expect(store.get("c")).toBeDefined();
    expect(store.get("zzz")).toBeUndefined();
  });

  it("returns copies so callers cannot mutate stored traces", () => {
    const store = new TraceStore();
    const trace = store.start("req-6");
    trace.step("validate", { status: "ok", durationMs: 1 });
    const snap = store.get("req-6");
    snap?.steps.pop();
    expect(store.get("req-6")?.steps.length).toBe(1);
  });

  it("lists the six pipeline steps in contract order", () => {
    expect(TRACE_STEPS).toEqual([
      "classify",
      "retrieve",
      "analyze",
      "decide",
      "generate",
      "validate",
    ]);
  });
});
