import type {
  AnswerKey,
  Invoke,
  InvokeResult,
  KiroPrompt,
  LoadCatalogResult,
  LoadRulesResult,
  Mode,
  ServiceId,
} from "../src/contract";
import approved from "./fixtures/rules.json";

/**
 * Test mode label. Every test in this suite uses a scripted fake invoke; none calls a model.
 * Rules and catalog data come from the MOB-approved U002 test double (MOB-02).
 */
export const TEST_MODE = "fake-invoke, MOB-approved test double";

export type RulesVariant = "reviewed" | "partial";

/** The approved U002 test double, typed against the engine's contract copy. */
export interface EngineFixture {
  loadRules: Record<RulesVariant, Record<ServiceId, LoadRulesResult>> & {
    failing: LoadRulesResult;
  };
  loadCatalog: { success: LoadCatalogResult; failing: LoadCatalogResult };
  invoke: Record<"classify" | "explain", Record<"success" | "failure" | "timeout", InvokeResult>>;
  mode: Mode;
}

export function loadFixture(): EngineFixture {
  return approved as unknown as EngineFixture;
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
