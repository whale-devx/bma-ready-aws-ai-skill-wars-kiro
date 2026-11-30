import { openapi } from "@elysiajs/openapi";
import { Elysia, t } from "elysia";
import { type AssessRouteDeps, assessRoute, unavailableAssess } from "./assess/route";
import { createLiveAssess, failingStore } from "./compose";
import { checkDatabase } from "./db/client";
import { checkStorage } from "./storage";
import { traceRoute } from "./trace/route";
import { TraceStore } from "./trace/trace";

const okResponse = t.Object({ status: t.Literal("ok") });
const unavailableResponse = t.Object({ status: t.Literal("unavailable") });

function readinessRoute(path: string, check: () => Promise<void>) {
  return new Elysia().get(
    path,
    async ({ set, status }) => {
      set.headers["cache-control"] = "no-store";
      try {
        await check();
        return { status: "ok" as const };
      } catch {
        return status(503, { status: "unavailable" as const });
      }
    },
    { response: { 200: okResponse, 503: unavailableResponse } },
  );
}

/** Developer Mode is off unless the demo machine sets BMA_DEVELOPER_MODE=1. */
export const developerTraces =
  process.env.BMA_DEVELOPER_MODE === "1" ? new TraceStore() : undefined;
export const app = createApp({
  // Real Kiro runs only when the demo machine opts in. Otherwise the endpoint fails closed.
  assess:
    process.env.BMA_LIVE_ASSESS === "1"
      ? createLiveAssess({
          // Rehearsal only: honoured when Developer Mode is also on.
          store:
            developerTraces && process.env.BMA_FAULT_REGISTRY === "1" ? failingStore : undefined,
        })
      : unavailableAssess,
  expectedMode: "live",
  traces: developerTraces,
});

export function createApp(deps: AssessRouteDeps) {
  const base = new Elysia({ prefix: "/api" })
    .use(openapi({ path: "/openapi", specPath: "/openapi/json" }))
    .get("/health", () => ({ status: "ok" as const }), {
      response: { 200: okResponse },
    })
    .use(readinessRoute("/health/database", checkDatabase))
    .use(readinessRoute("/health/storage", checkStorage))
    .use(assessRoute(deps));
  return deps.traces ? base.use(traceRoute(deps.traces)) : base;
}
