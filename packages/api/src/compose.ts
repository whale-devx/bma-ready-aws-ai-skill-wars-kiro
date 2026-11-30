import { assess } from "@bma/engine/src/index";
import {
  decidePilot,
  decideStatus,
  knowledgeStore,
  validateAssessment,
} from "@bma/knowledge/src/index";
import type { AssessFn, InvokePort, Mode } from "./assess/types";
import { createKiroInvoke } from "./kiro/invoke";
import { currentTrace, tracedInvoke } from "./trace/context";

type Store = Pick<typeof knowledgeStore, "loadCatalog" | "loadRules">;
type EngineRequest = Parameters<typeof assess>[0];
type EngineTrace = NonNullable<Parameters<typeof assess>[2]["trace"]>;
type TraceStep = Parameters<EngineTrace>[0];
type TraceInput = Parameters<EngineTrace>[1];

/** A store whose registry never loads. Used only to rehearse the registry-failure case. */
export const failingStore: Store = {
  loadCatalog: async () => ({ ok: false }),
  loadRules: async () => ({ ok: false }),
};

/** PRD NFR-02 proposes 45 s. Observed explain calls took 18 to over 30 s on the demo machine. */
export const DEFAULT_KIRO_TIMEOUT_MS = 45_000;

export function kiroTimeoutMs(raw = process.env.BMA_KIRO_TIMEOUT_MS): number {
  const n = Number(raw);
  return Number.isInteger(n) && n >= 1_000 && n <= 120_000 ? n : DEFAULT_KIRO_TIMEOUT_MS;
}

export interface LiveAssessOptions {
  invoke?: InvokePort;
  mode?: Mode;
  store?: Store;
}

/**
 * Composes U002's `assess` with U003's ports and U004's `invoke`. The model is reached only
 * through `invoke`. Every result passes `validateAssessment` and the response schema check.
 */
export function createLiveAssess(options: LiveAssessOptions = {}): AssessFn {
  const store = options.store ?? knowledgeStore;
  const ports = {
    mode: options.mode ?? ("live" as Mode),
    invoke: tracedInvoke(options.invoke ?? createKiroInvoke({ timeoutMs: kiroTimeoutMs() })),
    loadCatalog: () => store.loadCatalog(),
    loadRules: (
      serviceId: Parameters<Store["loadRules"]>[0],
      facts: Parameters<Store["loadRules"]>[1],
    ) => store.loadRules(serviceId, facts),
    validateAssessment,
  };
  const deps = {
    // Records each pipeline step into the current request's trace. No-op without Developer Mode.
    trace: (step: TraceStep, report: TraceInput) => currentTrace()?.step(step, report),
    expect: ({ rules, request }: Parameters<Parameters<typeof assess>[2]["expect"]>[0]) =>
      decideStatus({ eligibility: decidePilot(request.facts), rules, request, mode: "live" }),
  };
  return (req) => assess(req as unknown as EngineRequest, ports, deps);
}
