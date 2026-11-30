import { buildClassifyPayload } from "../prompts/classify";
import { parseAreaMicro, textContainsArea } from "./area";
import type { AnswerKey, Invoke, RawModelValue, Tri } from "./contract";

/** A fact taken from the narrative. `"unknown"` means the text did not state it. */
export interface ExtractedFacts {
  district: Tri<"ratchathewi">;
  nationality: Tri<"thai">;
  applicant_type: Tri<"natural_person">;
  filing: Tri<"self">;
  premises_type: Tri<"fixed_food_premises">;
  area_sqm: bigint | "unknown";
}

export type ClassifyResult =
  | { ok: true; facts: ExtractedFacts }
  | { ok: false; reason: "timeout" | "failure" | "malformed" };

const ENUM_VALUES: Record<Exclude<AnswerKey, "area_sqm">, readonly string[]> = {
  district: ["ratchathewi", "other", "unknown"],
  nationality: ["thai", "other", "unknown"],
  applicant_type: ["natural_person", "other", "unknown"],
  filing: ["self", "other", "unknown"],
  premises_type: ["fixed_food_premises", "other", "unknown"],
};

const FACT_KEYS = [
  "district",
  "nationality",
  "applicant_type",
  "filing",
  "premises_type",
  "area_sqm",
] as const satisfies readonly AnswerKey[];

const MAX_EVIDENCE = 400;

export function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== "object" || Array.isArray(value)) return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

export function hasExactKeys(value: Record<string, unknown>, keys: readonly string[]): boolean {
  const own = Object.keys(value);
  return own.length === keys.length && keys.every((key) => Object.hasOwn(value, key));
}

/** Collapses whitespace so quotes survive JSON escaping and line wrapping. */
export function normalizeText(text: string): string {
  return text.normalize("NFC").replace(/\s+/gu, " ").trim();
}

/** Accepts an object or a JSON string, optionally wrapped in one code fence. */
export function coerceJson(raw: RawModelValue): unknown {
  if (typeof raw !== "string") return raw;
  const fenced = /^\s*```(?:json)?\s*([\s\S]*?)\s*```\s*$/i.exec(raw);
  try {
    return JSON.parse(fenced ? (fenced[1] ?? "") : raw);
  } catch {
    return undefined;
  }
}

/**
 * Validates the classify model output and grounds every stated fact in the situation text.
 * Returns null for any malformed, ungrounded or invented value. Never repairs or guesses.
 */
export function parseClassifyOutput(raw: RawModelValue, situation: string): ExtractedFacts | null {
  const root = coerceJson(raw);
  if (!isPlainObject(root) || !hasExactKeys(root, ["facts"])) return null;
  const facts = root.facts;
  if (!isPlainObject(facts) || !hasExactKeys(facts, FACT_KEYS)) return null;

  const haystack = normalizeText(situation);
  const out: Partial<Record<AnswerKey, unknown>> = {};

  for (const key of FACT_KEYS) {
    const entry = facts[key];
    if (!isPlainObject(entry) || !hasExactKeys(entry, ["value", "evidence"])) return null;
    const { value, evidence } = entry;
    if (typeof value !== "string") return null;

    if (value === "unknown") {
      if (evidence !== null) return null;
      out[key] = "unknown";
      continue;
    }

    if (typeof evidence !== "string") return null;
    const quote = normalizeText(evidence);
    if (quote.length === 0 || quote.length > MAX_EVIDENCE || !haystack.includes(quote)) {
      return null;
    }

    if (key === "area_sqm") {
      const micro = parseAreaMicro(value);
      if (micro === null || !textContainsArea(quote, micro)) return null;
      out[key] = micro;
    } else {
      if (!ENUM_VALUES[key].includes(value)) return null;
      out[key] = value;
    }
  }

  return out as unknown as ExtractedFacts;
}

/**
 * Runs the Kiro `classify` stage once through the injected port. No retry and no fallback:
 * a failure, timeout or malformed answer is returned to the caller as an error.
 */
export async function classifySituation(
  situation: string,
  invoke: Invoke,
): Promise<ClassifyResult> {
  let result: Awaited<ReturnType<Invoke>>;
  try {
    result = await invoke({ stage: "classify", payload: buildClassifyPayload(situation) });
  } catch {
    return { ok: false, reason: "failure" };
  }
  if (!isPlainObject(result) || typeof result.ok !== "boolean")
    return { ok: false, reason: "failure" };
  if (!result.ok) return { ok: false, reason: result.reason === "timeout" ? "timeout" : "failure" };
  const facts = parseClassifyOutput(result.value, situation);
  return facts ? { ok: true, facts } : { ok: false, reason: "malformed" };
}
