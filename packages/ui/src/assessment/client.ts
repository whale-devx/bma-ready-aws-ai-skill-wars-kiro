import type {
  AssessRequest,
  AssessSuccess,
  ErrorBody,
  ErrorCode,
  FetchLike,
  Status,
} from "./types";

export type AssessOutcome =
  | { kind: "success"; body: AssessSuccess }
  | { kind: "error"; status: number; body: ErrorBody }
  | { kind: "network" }
  | { kind: "unexpected"; status: number };

const STATUSES: readonly Status[] = ["unsupported", "needs_information", "not_ready", "ready"];
const ERROR_CODES: readonly ErrorCode[] = ["invalid_request", "assessment_unavailable", "timeout"];

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

function isSuccess(v: unknown): v is AssessSuccess {
  return (
    isObject(v) &&
    STATUSES.includes(v.status as Status) &&
    Array.isArray(v.questions) &&
    v.questions.every(
      (q) => isObject(q) && typeof q.key === "string" && typeof q.text === "string",
    ) &&
    Array.isArray(v.checklist) &&
    Array.isArray(v.sources) &&
    typeof v.dataStatus === "string" &&
    typeof v.notice === "string" &&
    (v.serviceId === null || typeof v.serviceId === "string")
  );
}

function isErrorBody(v: unknown): v is ErrorBody {
  return (
    isObject(v) &&
    isObject(v.error) &&
    ERROR_CODES.includes(v.error.code as ErrorCode) &&
    typeof v.error.message === "string" &&
    typeof v.error.retryable === "boolean"
  );
}

/**
 * Sends one assessment request through the injected fetch. Never retries: the caller
 * decides when to resend. Unknown shapes are reported, never shown as a result.
 */
export async function postAssessment(
  fetchLike: FetchLike,
  request: AssessRequest,
  signal?: AbortSignal,
): Promise<AssessOutcome> {
  let response: Response;
  try {
    response = await fetchLike("/api/assess", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(request),
      cache: "no-store",
      signal,
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    return { kind: "network" };
  }

  let body: unknown;
  try {
    body = await response.json();
  } catch {
    return { kind: "unexpected", status: response.status };
  }

  if (response.status === 200 && isSuccess(body)) return { kind: "success", body };
  if (response.status !== 200 && isErrorBody(body)) {
    return { kind: "error", status: response.status, body };
  }
  return { kind: "unexpected", status: response.status };
}
