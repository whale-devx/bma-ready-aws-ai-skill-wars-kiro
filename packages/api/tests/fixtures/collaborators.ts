// TEST DOUBLE ONLY. Never import from runtime code or present its output as an AI result.
export type Outcome<T> = { kind: "value"; value: T } | { kind: "failure" } | { kind: "timeout" };

export interface FakeClock {
  now(): number;
  advance(ms: number): void;
}

export function createFakeClock(start = 0): FakeClock {
  let current = start;
  return {
    now: () => current,
    advance: (ms) => {
      current += ms;
    },
  };
}

export interface FakeTransport<T> {
  readonly calls: number;
  send(): Promise<T>;
}

/** Plays scripted outcomes in order and counts calls. Calling past the script throws. */
export function createFakeTransport<T>(script: Outcome<T>[]): FakeTransport<T> {
  let calls = 0;
  return {
    get calls() {
      return calls;
    },
    async send() {
      const step = script[calls];
      calls += 1;
      if (!step) throw new Error("fake transport script exhausted");
      if (step.kind === "failure") throw new Error("fake transport failure");
      if (step.kind === "timeout") throw new Error("fake transport timeout");
      return step.value;
    },
  };
}
