import { openapi } from "@elysiajs/openapi";
import { Elysia, t } from "elysia";
import { type AssessRouteDeps, assessRoute, unavailableAssess } from "./assess/route";
import { checkDatabase } from "./db/client";
import { checkStorage } from "./storage";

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

export const app = createApp({ assess: unavailableAssess, expectedMode: "live" });

export function createApp(deps: AssessRouteDeps) {
  return new Elysia({ prefix: "/api" })
    .use(openapi({ path: "/openapi", specPath: "/openapi/json" }))
    .get("/health", () => ({ status: "ok" as const }), {
      response: { 200: okResponse },
    })
    .use(readinessRoute("/health/database", checkDatabase))
    .use(readinessRoute("/health/storage", checkStorage))
    .use(assessRoute(deps));
}
