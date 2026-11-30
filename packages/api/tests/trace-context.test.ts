import { describe, expect, it } from "bun:test";
import { createApp } from "../src/app";
import type { AssessFn, InvokePort } from "../src/assess/types";
import { currentTrace, runWithTrace, tracedInvoke } from "../src/trace/context";
import { TraceStore } from "../src/trace/trace";

const okInvoke: InvokePort = async () => ({ ok: true, value: {} });

describe("trace context", () => {
  it("has no current trace outside a run", () => {
    expect(currentTrace()).toBeUndefined();
  });

  it("exposes the trace inside a run, across awaits", async () => {
    const trace = new TraceStore().start("r1");
    await runWithTrace(trace, async () => {
      await Promise.resolve();
      expect(currentTrace()).toBe(trace);
    });
  });

  it("tracedInvoke counts calls into the current trace", async () => {
    const trace = new TraceStore().start("r2");
    const invoke = tracedInvoke(okInvoke);
    await runWithTrace(trace, async () => {
      await invoke({ stage: "classify", payload: "x" });
      await invoke({ stage: "explain", payload: "x" });
    });
    expect(trace.snapshot().kiroCalls).toBe(2);
  });

  it("tracedInvoke passes through when there is no trace", async () => {
    const result = await tracedInvoke(okInvoke)({ stage: "classify", payload: "x" });
    expect(result.ok).toBe(true);
  });

  it("keeps concurrent requests apart", async () => {
    const store = new TraceStore();
    const a = store.start("a");
    const b = store.start("b");
    const invoke = tracedInvoke(okInvoke);
    await Promise.all([
      runWithTrace(a, () => invoke({ stage: "classify", payload: "x" })),
      runWithTrace(b, async () => {
        await invoke({ stage: "classify", payload: "x" });
        await invoke({ stage: "explain", payload: "x" });
      }),
    ]);
    expect(a.snapshot().kiroCalls).toBe(1);
    expect(b.snapshot().kiroCalls).toBe(2);
  });
});

describe("assess route with Developer Mode", () => {
  it("counts a Kiro call made inside assess under the request ID", async () => {
    const invoke = tracedInvoke(okInvoke);
    const assess: AssessFn = async () => {
      await invoke({ stage: "classify", payload: "ลับ" });
      return { error: { code: "assessment_unavailable", message: "m", retryable: true } };
    };
    const app = createApp({ assess, expectedMode: "live", traces: new TraceStore() });
    const res = await app.fetch(
      new Request("http://localhost/api/assess", {
        method: "POST",
        body: JSON.stringify({ situation: "ร้านกาแฟ" }),
        headers: { "content-type": "application/json" },
      }),
    );
    const id = res.headers.get("x-request-id") as string;
    const trace = await app.fetch(new Request(`http://localhost/api/dev/trace/${id}`));
    const body = (await trace.json()) as { kiroCalls: number };
    expect(body.kiroCalls).toBe(1);
    expect(JSON.stringify(body)).not.toContain("ลับ");
  });
});
