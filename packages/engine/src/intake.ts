import { classifySituation } from "./classify";
import type {
  AssessSuccess,
  ErrorBody,
  ErrorCode,
  Invoke,
  Mode,
  ServiceId,
  VerifiedFacts,
} from "./contract";
import { ASK_NOTICE, declinedNotice, ERROR_MESSAGE, unsupportedNotice } from "./copy";
import { mergeFacts, readIntakeInput } from "./facts";
import { selectFollowUp } from "./followup";

export interface IntakeDeps {
  invoke: Invoke;
  /** Trusted runtime mode supplied by the server, never by the client or the model. */
  mode: Mode;
}

/**
 * Result of the intake stage.
 * - `respond`: a final 200 body (clarification or unsupported). No service-specific lookup.
 * - `routed`: every scope fact is known and in scope; continue with rules and `explain` (U002-02).
 * - `error`: an ErrorBody for U004 to map to HTTP 400, 503 or 504.
 */
export type IntakeOutcome =
  | { kind: "respond"; body: AssessSuccess; facts: VerifiedFacts }
  | { kind: "routed"; serviceId: ServiceId; facts: VerifiedFacts; situation: string }
  | { kind: "error"; body: ErrorBody };

export function errorBody(code: ErrorCode): ErrorBody {
  return { error: { code, message: ERROR_MESSAGE[code], retryable: code !== "invalid_request" } };
}

function noRoute(
  status: "unsupported" | "needs_information",
  mode: Mode,
  notice: string,
  questions: AssessSuccess["questions"] = [],
): AssessSuccess {
  return {
    serviceId: null,
    status,
    questions,
    checklist: [],
    sources: [],
    dataStatus: "unavailable",
    mode,
    notice,
  };
}

/**
 * Extracts facts from the Thai situation through one `classify` invoke, applies edited answers
 * over extracted values, and selects follow-up questions. It never fills an unstated fact and
 * never returns `ready`.
 */
export async function runIntake(
  request: { situation: unknown; answers?: unknown },
  deps: IntakeDeps,
): Promise<IntakeOutcome> {
  const input = readIntakeInput(request.situation, request.answers);
  if (!input.ok) return { kind: "error", body: errorBody("invalid_request") };

  const classified = await classifySituation(input.situation, deps.invoke);
  if (!classified.ok) {
    const code = classified.reason === "timeout" ? "timeout" : "assessment_unavailable";
    return { kind: "error", body: errorBody(code) };
  }

  const facts = mergeFacts(classified.facts, input.answers);
  const next = selectFollowUp(facts, input.answers.declined);

  switch (next.kind) {
    case "unsupported":
      return {
        kind: "respond",
        facts,
        body: noRoute("unsupported", deps.mode, unsupportedNotice(next.outOfScope)),
      };
    case "needs_information": {
      const notice =
        next.declined.length > 0
          ? next.questions.length > 0
            ? `${ASK_NOTICE} ${declinedNotice(next.declined)}`
            : declinedNotice(next.declined)
          : ASK_NOTICE;
      return {
        kind: "respond",
        facts,
        body: noRoute("needs_information", deps.mode, notice, next.questions),
      };
    }
    case "routed":
      return { kind: "routed", serviceId: next.serviceId, facts, situation: input.situation };
  }
}
