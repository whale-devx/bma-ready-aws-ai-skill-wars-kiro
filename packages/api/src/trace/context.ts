import { AsyncLocalStorage } from "node:async_hooks";
import type { InvokePort } from "../assess/types";
import type { Trace } from "./trace";

const storage = new AsyncLocalStorage<Trace>();

/** Runs `fn` with `trace` as the current request's trace, across awaits. */
export function runWithTrace<T>(trace: Trace, fn: () => T): T {
  return storage.run(trace, fn);
}

/** The current request's trace, or undefined when Developer Mode is off. */
export function currentTrace(): Trace | undefined {
  return storage.getStore();
}

/** Counts each Kiro call into the current request's trace. Passes through without one. */
export function tracedInvoke(invoke: InvokePort): InvokePort {
  return (prompt) => {
    const trace = currentTrace();
    return trace ? trace.wrapInvoke(invoke)(prompt) : invoke(prompt);
  };
}
