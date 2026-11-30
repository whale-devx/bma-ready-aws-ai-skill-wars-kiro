import { NOTIFICATION_MAX_MICRO } from "./area";
import type { AnswerKey, PilotEligibility, Question, ServiceId, VerifiedFacts } from "./contract";
import { QUESTION_TEXT } from "./copy";

/** Question order: scope first, then route, then applicant. */
const ASK_ORDER = [
  "district",
  "premises_type",
  "area_sqm",
  "applicant_type",
  "nationality",
  "filing",
] as const satisfies readonly AnswerKey[];

const IN_SCOPE: Record<Exclude<AnswerKey, "area_sqm">, string> = {
  district: "ratchathewi",
  premises_type: "fixed_food_premises",
  applicant_type: "natural_person",
  nationality: "thai",
  filing: "self",
};

function factValue(facts: VerifiedFacts, key: Exclude<AnswerKey, "area_sqm">): string {
  switch (key) {
    case "district":
      return facts.district;
    case "premises_type":
      return facts.premisesType;
    case "applicant_type":
      return facts.applicantType;
    case "nationality":
      return facts.nationality;
    case "filing":
      return facts.filing;
  }
}

/** Keys whose value is confirmed outside the pilot scope. Unknown never counts as out of scope. */
export function outOfScopeKeys(facts: VerifiedFacts): AnswerKey[] {
  return ASK_ORDER.filter((key) => {
    // Only a non-food premises is out of scope. Any district, applicant, filing method and
    // area is served; areas above 200 m² route to the license (EH0206).
    return key === "premises_type" && factValue(facts, key) === "other";
  });
}

/** Keys that are still materially unknown. */
export function unknownKeys(facts: VerifiedFacts): AnswerKey[] {
  return ASK_ORDER.filter((key) =>
    key === "area_sqm" ? facts.areaMicro === "unknown" : factValue(facts, key) === "unknown",
  );
}

export function routeForArea(areaMicro: bigint): ServiceId {
  return areaMicro <= NOTIFICATION_MAX_MICRO
    ? "food-premises-notification"
    : "food-premises-license";
}

/** Contract `decidePilot`: a service is selected only when every scope fact is known and in scope. */
export function decidePilot(facts: VerifiedFacts): PilotEligibility {
  const outside = outOfScopeKeys(facts);
  if (outside.length > 0) {
    return {
      serviceId: null,
      eligible: false,
      reasons: outside.map((key) => `out_of_scope:${key}`),
    };
  }
  const unknown = unknownKeys(facts);
  if (unknown.length > 0 || facts.areaMicro === "unknown") {
    return { serviceId: null, eligible: false, reasons: unknown.map((key) => `unknown:${key}`) };
  }
  for (const key of ["premises_type"] as const) {
    if (factValue(facts, key) !== IN_SCOPE[key]) {
      return { serviceId: null, eligible: false, reasons: [`out_of_scope:${key}`] };
    }
  }
  return { serviceId: routeForArea(facts.areaMicro), eligible: true, reasons: [] };
}

export type FollowUp =
  | { kind: "unsupported"; outOfScope: AnswerKey[] }
  | { kind: "needs_information"; questions: Question[]; declined: AnswerKey[] }
  | { kind: "routed"; serviceId: ServiceId };

/**
 * Chooses the next step. Precedence: unsupported > needs_information > routed.
 * Keys the user explicitly answered "unknown" are never asked again.
 */
export function selectFollowUp(facts: VerifiedFacts, declined: ReadonlySet<AnswerKey>): FollowUp {
  const outside = outOfScopeKeys(facts);
  if (outside.length > 0) return { kind: "unsupported", outOfScope: outside };

  const unknown = unknownKeys(facts);
  if (unknown.length > 0) {
    const questions = unknown
      .filter((key) => !declined.has(key))
      .map((key) => ({ key, text: QUESTION_TEXT[key] }));
    return {
      kind: "needs_information",
      questions,
      declined: unknown.filter((key) => declined.has(key)),
    };
  }

  const pilot = decidePilot(facts);
  if (!pilot.eligible || pilot.serviceId === null) {
    // Unreachable with the current enums; fail closed rather than route.
    return { kind: "needs_information", questions: [], declined: [] };
  }
  return { kind: "routed", serviceId: pilot.serviceId };
}
