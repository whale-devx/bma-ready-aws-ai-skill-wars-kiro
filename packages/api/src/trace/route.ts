import { Elysia } from "elysia";
import type { TraceStore } from "./trace";

const SAFE_REQUEST_ID = /^[A-Za-z0-9-]{1,64}$/;

/** Presenter-only read access. Mount it only when Developer Mode is on. */
export function traceRoute(traces: TraceStore) {
  return new Elysia().get("/dev/trace/:requestId", ({ params, set }) => {
    set.headers["cache-control"] = "no-store";
    const snapshot = SAFE_REQUEST_ID.test(params.requestId)
      ? traces.get(params.requestId)
      : undefined;
    if (!snapshot) {
      set.status = 404;
      return { error: "not_found" };
    }
    return snapshot;
  });
}
