import type { InvokePort, KiroPrompt } from "../assess/types";

/** Internal Developer Mode trace. It never changes the public response contract. */
export const TRACE_STEPS = [
  "classify",
  "retrieve",
  "analyze",
  "decide",
  "generate",
  "validate",
] as const;
export type TraceStepName = (typeof TRACE_STEPS)[number];
export type StepStatus = "ok" | "skipped" | "failed";
export type KiroOutcome = "ok" | "timeout" | "failure";

export interface StepInput {
  status: StepStatus;
  durationMs: number;
  /** Numeric summary of inputs and outputs, e.g. question count. Never raw text. */
  counts?: Record<string, number>;
  /** Rule and source IDs used. Entries that are not safe identifiers are dropped. */
  ids?: string[];
  /** Required when skipped or failed. Must be a short code, otherwise stored as "redacted". */
  reason?: string;
}

export interface TraceStep {
  step: TraceStepName;
  status: StepStatus;
  durationMs: number;
  counts: Record<string, number>;
  ids: string[];
  reason?: string;
}

export interface KiroCall {
  stage: KiroPrompt["stage"];
  outcome: KiroOutcome;
  durationMs: number;
}

export interface TraceSnapshot {
  requestId: string;
  steps: TraceStep[];
  kiroCalls: number;
  kiro: KiroCall[];
}

const SAFE_ID = /^[A-Za-z0-9._:-]{1,64}$/;
const SAFE_REASON = /^[a-z0-9_]{1,40}$/;
const MAX_IDS = 50;

export class Trace {
  private readonly steps: TraceStep[] = [];
  private readonly kiro: KiroCall[] = [];
  constructor(readonly requestId: string) {}

  step(name: TraceStepName, input: StepInput): void {
    if (input.status !== "ok" && !input.reason) {
      throw new Error("A skipped or failed step needs a reason");
    }
    const entry: TraceStep = {
      step: name,
      status: input.status,
      durationMs: Math.max(0, Math.round(input.durationMs)),
      counts: { ...(input.counts ?? {}) },
      ids: (input.ids ?? []).filter((id) => SAFE_ID.test(id)).slice(0, MAX_IDS),
    };
    if (input.reason !== undefined) {
      entry.reason = SAFE_REASON.test(input.reason) ? input.reason : "redacted";
    }
    this.steps.push(entry);
  }

  /** Counts each call at the adapter boundary. Prompt text and model output are not stored. */
  wrapInvoke(invoke: InvokePort): InvokePort {
    return async (prompt) => {
      const started = performance.now();
      const record = (outcome: KiroOutcome) =>
        this.kiro.push({
          stage: prompt.stage,
          outcome,
          durationMs: Math.round(performance.now() - started),
        });
      try {
        const result = await invoke(prompt);
        record(result.ok ? "ok" : result.reason);
        return result;
      } catch (error) {
        record("failure");
        throw error;
      }
    };
  }

  snapshot(): TraceSnapshot {
    return {
      requestId: this.requestId,
      steps: this.steps.map((s) => ({ ...s, counts: { ...s.counts }, ids: [...s.ids] })),
      kiroCalls: this.kiro.length,
      kiro: this.kiro.map((k) => ({ ...k })),
    };
  }
}

/** In-memory, bounded. Traces are lost on restart, which is intended for a presenter aid. */
export class TraceStore {
  private readonly traces = new Map<string, Trace>();
  constructor(private readonly maxTraces = 100) {}

  start(requestId: string): Trace {
    const trace = new Trace(requestId);
    this.traces.delete(requestId);
    this.traces.set(requestId, trace);
    while (this.traces.size > this.maxTraces) {
      const oldest = this.traces.keys().next().value;
      if (oldest === undefined) break;
      this.traces.delete(oldest);
    }
    return trace;
  }

  get(requestId: string): TraceSnapshot | undefined {
    return this.traces.get(requestId)?.snapshot();
  }
}
