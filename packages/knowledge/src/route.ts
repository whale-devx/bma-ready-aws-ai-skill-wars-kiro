// U003-02 deterministic route selection. Areas are integer millionths of a square
// metre (contracts/public.md). No rounding and no model call.
import type { PilotEligibility, ServiceId, VerifiedFacts } from "./contract";

/**
 * Candidate value: 200 m² inclusive selects EH0207. Observed on both GOV.BKK
 * pages on 2026-11-30; stays a candidate until a reviewer is recorded.
 */
export const NOTIFICATION_MAX_MICRO = 200_000_000n;
/** Pilot coverage ceiling from the contract, not an official legal threshold. */
export const PILOT_MAX_MICRO = 300_000_000n;

export type RouteDecision =
  | { kind: "route"; serviceId: ServiceId }
  | { kind: "needs_area" }
  | { kind: "invalid_area" }
  | { kind: "beyond_pilot" };

export function selectRoute(areaMicro: bigint | "unknown"): RouteDecision {
  if (areaMicro === "unknown") return { kind: "needs_area" };
  if (areaMicro <= 0n) return { kind: "invalid_area" };
  if (areaMicro <= NOTIFICATION_MAX_MICRO) {
    return { kind: "route", serviceId: "food-premises-notification" };
  }
  // No pilot ceiling: every area above 200 m² routes to the license (EH0206).
  return { kind: "route", serviceId: "food-premises-license" };
}

const SCOPE_FACTS = [
  ["district", "ratchathewi"],
  ["nationality", "thai"],
  ["applicantType", "natural_person"],
  ["filing", "self"],
  ["premisesType", "fixed_food_premises"],
] as const;

/**
 * Reason codes: `<fact>_other` (confirmed out of scope), `<fact>_unknown`,
 * `area_unknown`, `area_invalid`, `area_beyond_pilot`. Listed in a fixed order.
 */
export function decidePilot(facts: VerifiedFacts): PilotEligibility {
  const reasons: string[] = [];
  for (const [fact] of SCOPE_FACTS) {
    const value = facts[fact];
    // Only a non-food premises is out of scope; any district or applicant is served.
    if (value === "other" && fact === "premisesType") reasons.push(`${fact}_other`);
    else if (value === "unknown") reasons.push(`${fact}_unknown`);
  }
  const route = selectRoute(facts.areaMicro);
  if (route.kind === "needs_area") reasons.push("area_unknown");
  if (route.kind === "invalid_area") reasons.push("area_invalid");
  if (route.kind === "beyond_pilot") reasons.push("area_beyond_pilot");

  const outOfScope = reasons.some((r) => r.endsWith("_other") || r === "area_invalid");
  const serviceId = route.kind === "route" && !outOfScope ? route.serviceId : null;
  return { serviceId, eligible: serviceId !== null && reasons.length === 0, reasons };
}

export type Scope = "unsupported" | "invalid" | "needs_information" | "in_scope";

/** Collapses reasons by precedence: unsupported > invalid > needs_information. */
export function scopeOf(e: PilotEligibility): Scope {
  if (e.reasons.some((r) => r.endsWith("_other") || r === "area_beyond_pilot")) {
    return "unsupported";
  }
  if (e.reasons.includes("area_invalid")) return "invalid";
  if (e.reasons.length > 0) return "needs_information";
  return "in_scope";
}
