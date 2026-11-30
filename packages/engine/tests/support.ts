import type { AnswerKey, Invoke, InvokeResult, ItemDef, KiroPrompt, Source } from "../src/contract";
import standIn from "./fixtures/rules.provisional.json";

/**
 * Test mode label. Every test in this suite uses a scripted fake invoke; none calls a model.
 * Swap the import above to "./fixtures/rules.json" when MOB places the approved double.
 */
export const TEST_MODE = "fake-invoke, stand-in fixture (unapproved)";

export interface RulesFixture {
  catalogRevision: string;
  dataStatus: string;
  reviewed: boolean;
  sources: Source[];
  items: ItemDef[];
}

export function loadRulesFixture(): RulesFixture {
  return standIn as unknown as RulesFixture;
}

export interface FakeInvoke extends Invoke {
  calls: KiroPrompt[];
}

/** Returns scripted results in order; an Error entry is thrown. Extra calls throw loudly. */
export function scriptedInvoke(...script: Array<InvokeResult | Error>): FakeInvoke {
  const calls: KiroPrompt[] = [];
  const fn = (async (prompt: KiroPrompt) => {
    calls.push(prompt);
    const step = script[calls.length - 1];
    if (step === undefined) throw new Error(`unexpected invoke call #${calls.length}`);
    if (step instanceof Error) throw step;
    return step;
  }) as FakeInvoke;
  fn.calls = calls;
  return fn;
}

type FactSpec = Partial<Record<AnswerKey, [value: string, evidence: string]>>;

/** Builds a well-formed classify reply. Keys not given are "unknown" with null evidence. */
export function classifyReply(spec: FactSpec): { facts: Record<string, unknown> } {
  const keys: AnswerKey[] = [
    "district",
    "nationality",
    "applicant_type",
    "filing",
    "premises_type",
    "area_sqm",
  ];
  const facts: Record<string, unknown> = {};
  for (const key of keys) {
    const entry = spec[key];
    facts[key] = entry
      ? { value: entry[0], evidence: entry[1] }
      : { value: "unknown", evidence: null };
  }
  return { facts };
}

export function ok(value: unknown): InvokeResult {
  return { ok: true, value };
}
