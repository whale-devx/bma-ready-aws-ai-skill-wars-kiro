import { parseAreaMicro } from "./area";
import type { ExtractedFacts } from "./classify";
import type { AnswerKey, VerifiedFacts } from "./contract";

export const ANSWER_KEYS = [
  "district",
  "nationality",
  "applicant_type",
  "filing",
  "premises_type",
  "area_sqm",
] as const satisfies readonly AnswerKey[];

const ENUM_ANSWERS: Record<Exclude<AnswerKey, "area_sqm">, readonly string[]> = {
  district: ["ratchathewi", "other", "unknown"],
  nationality: ["thai", "other", "unknown"],
  applicant_type: ["natural_person", "other", "unknown"],
  filing: ["self", "other", "unknown"],
  premises_type: ["fixed_food_premises", "other", "unknown"],
};

const MAX_ANSWERS = 64;
const MAX_TOKEN = 80;
const MAX_SITUATION = 2000;

/** Structured answers the user edited, parsed into internal values. */
export interface EditedAnswers {
  values: Partial<ExtractedFacts>;
  /** Keys the user explicitly answered `"unknown"`. They must not be asked again. */
  declined: ReadonlySet<AnswerKey>;
}

export type IntakeInput =
  | { ok: true; situation: string; answers: EditedAnswers }
  | { ok: false; field: string };

function codePoints(text: string): number {
  return [...text].length;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== "object" || Array.isArray(value)) return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

/**
 * Validates `situation` and the fact answers of a request. `item.<id>` keys are accepted
 * structurally here and left to the checklist stage. Anything invalid maps to 400.
 */
export function readIntakeInput(situation: unknown, answers: unknown): IntakeInput {
  if (typeof situation !== "string") return { ok: false, field: "situation" };
  const trimmed = situation.trim();
  const length = codePoints(trimmed);
  if (length < 1 || length > MAX_SITUATION) return { ok: false, field: "situation" };

  const values: Partial<Record<AnswerKey, unknown>> = {};
  const declined = new Set<AnswerKey>();

  if (answers !== undefined) {
    if (!isPlainObject(answers)) return { ok: false, field: "answers" };
    const entries = Object.entries(answers);
    if (entries.length > MAX_ANSWERS) return { ok: false, field: "answers" };

    for (const [key, value] of entries) {
      if (typeof value !== "string") return { ok: false, field: key };
      if (codePoints(key) > MAX_TOKEN || codePoints(value) > MAX_TOKEN) {
        return { ok: false, field: key };
      }
      if (key.startsWith("item.")) {
        if (value !== "missing" || key.length === "item.".length) return { ok: false, field: key };
        continue;
      }
      if (!(ANSWER_KEYS as readonly string[]).includes(key)) return { ok: false, field: key };
      const answerKey = key as AnswerKey;

      if (value === "unknown") {
        values[answerKey] = "unknown";
        declined.add(answerKey);
      } else if (answerKey === "area_sqm") {
        const micro = parseAreaMicro(value);
        if (micro === null) return { ok: false, field: key };
        values[answerKey] = micro;
      } else {
        if (!ENUM_ANSWERS[answerKey].includes(value)) return { ok: false, field: key };
        values[answerKey] = value;
      }
    }
  }

  return {
    ok: true,
    situation: trimmed,
    answers: { values: values as Partial<ExtractedFacts>, declined },
  };
}

/** Edited answers take precedence over facts extracted from the narrative, key by key. */
export function mergeFacts(extracted: ExtractedFacts, edited: EditedAnswers): VerifiedFacts {
  const pick = <K extends keyof ExtractedFacts>(key: K): ExtractedFacts[K] =>
    Object.hasOwn(edited.values, key) ? (edited.values[key] as ExtractedFacts[K]) : extracted[key];

  return {
    district: pick("district"),
    nationality: pick("nationality"),
    applicantType: pick("applicant_type"),
    filing: pick("filing"),
    premisesType: pick("premises_type"),
    areaMicro: pick("area_sqm"),
  };
}
