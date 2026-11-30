import { Elysia, t } from "elysia";
import { runWithTrace } from "../trace/context";
import type { Trace, TraceStore } from "../trace/trace";
import { errorBody, statusFor } from "./errors";
import { isJsonContentType, parseAssessRequest, readJsonBody } from "./request";
import { isAssessSuccess, isErrorBody } from "./response";
import type { AssessFn, ErrorBody, ErrorCode, Mode } from "./types";

export interface AssessRouteDeps {
  /** U002's assess, with U003 and U004 ports already bound. */
  assess: AssessFn;
  /** The only runtime mode this server may return. Production uses "live". */
  expectedMode: Mode;
  /** Developer Mode only. When set, each request gets an x-request-id header and a trace. */
  traces?: TraceStore;
}

/** Used until U002 and U003 are wired in. It fails closed and never returns a stored result. */
export const unavailableAssess: AssessFn = async () => errorBody("assessment_unavailable");

const errorSchema = t.Object({
  error: t.Object({
    code: t.Union([
      t.Literal("invalid_request"),
      t.Literal("assessment_unavailable"),
      t.Literal("timeout"),
    ]),
    message: t.String(),
    retryable: t.Boolean(),
  }),
});

export function assessRoute({ assess, expectedMode, traces }: AssessRouteDeps) {
  return new Elysia().post(
    "/assess",
    async ({ request, set }) => {
      set.headers["cache-control"] = "no-store";
      let trace: Trace | undefined;
      if (traces) {
        const requestId = crypto.randomUUID();
        trace = traces.start(requestId);
        set.headers["x-request-id"] = requestId;
      }
      const fail = (code: ErrorCode): ErrorBody => {
        set.status = statusFor(code);
        return errorBody(code);
      };
      // Safety net: an unexpected throw must never reach the framework's default 500 text.
      try {
        if (!isJsonContentType(request.headers.get("content-type"))) return fail("invalid_request");
        const body = await readJsonBody(request);
        if (body === null) return fail("invalid_request");
        const parsed = parseAssessRequest(body);
        if (!parsed.ok) return fail("invalid_request");

        let result: unknown;
        try {
          result = trace
            ? await runWithTrace(trace, () => assess(parsed.request))
            : await assess(parsed.request);
        } catch {
          return fail("assessment_unavailable");
        }
        if (isErrorBody(result)) return fail(result.error.code);
        if (!isAssessSuccess(result, expectedMode)) return fail("assessment_unavailable");
        return result;
      } catch {
        return fail("assessment_unavailable");
      }
    },
    {
      parse: "none",
      detail: {
        summary: "Assess readiness for a food premises service",
        description:
          "Contract public-v2-rc2. Returns 200 with an assessment or a clarification request, 400 for an invalid request, 503 when the assessment is unavailable and 504 on timeout.",
      },
      response: { 400: errorSchema, 503: errorSchema, 504: errorSchema },
    },
  );
}
