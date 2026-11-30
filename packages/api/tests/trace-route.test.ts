import { describe, expect, it } from "bun:test";
import { createApp } from "../src/app";
import type { AssessFn } from "../src/assess/types";
import { TraceStore } from "../src/trace/trace";

const assess: AssessFn = async () => ({
  error: { code: "assessment_unavailable", message: "m", retryable: true },
});
const post = (app: ReturnType<typeof createApp>) =>
  app.fetch(
    new Request("http://localhost/api/assess", {
      method: "POST",
      body: JSON.stringify({ situation: "ร้านกาแฟ" }),
      headers: { "content-type": "application/json" },
    }),
  );
const getTrace = (app: ReturnType<typeof createApp>, id: string) =>
  app.fetch(new Request(`http://localhost/api/dev/trace/${id}`));

describe("Developer Mode trace endpoint", () => {
  it("is absent and adds no header when no trace store is configured", async () => {
    const app = createApp({ assess, expectedMode: "live" });
    const res = await post(app);
    expect(res.headers.get("x-request-id")).toBeNull();
    expect((await getTrace(app, "abc")).status).toBe(404);
  });

  it("returns a request ID header and serves the trace by that ID when enabled", async () => {
    const traces = new TraceStore();
    const app = createApp({ assess, expectedMode: "live", traces });
    const res = await post(app);
    const id = res.headers.get("x-request-id");
    expect(id).toMatch(/^[0-9a-f-]{36}$/);
    const trace = await getTrace(app, id as string);
    expect(trace.status).toBe(200);
    expect(trace.headers.get("cache-control")).toBe("no-store");
    const body = (await trace.json()) as { requestId: string; kiroCalls: number };
    expect(body.requestId).toBe(id as string);
    expect(body.kiroCalls).toBe(0);
  });

  it("keeps the public response body free of the request ID and trace", async () => {
    const app = createApp({ assess, expectedMode: "live", traces: new TraceStore() });
    const res = await post(app);
    expect(JSON.stringify(await res.json())).not.toContain("requestId");
  });

  it("answers 404 for an unknown or malformed ID", async () => {
    const app = createApp({ assess, expectedMode: "live", traces: new TraceStore() });
    expect((await getTrace(app, "does-not-exist")).status).toBe(404);
    expect((await getTrace(app, "a%20b")).status).toBe(404);
  });
});
