import { describe, expect, it } from "bun:test";
import { createFakeClock, createFakeTransport } from "./fixtures/collaborators";

describe("U004 test double", () => {
  it("advances the controllable clock", () => {
    const clock = createFakeClock(10);
    clock.advance(5);
    expect(clock.now()).toBe(15);
  });
  it("plays scripted outcomes once each and counts calls", async () => {
    const transport = createFakeTransport<string>([
      { kind: "timeout" },
      { kind: "value", value: "x" },
    ]);
    await expect(transport.send()).rejects.toThrow("timeout");
    expect(await transport.send()).toBe("x");
    expect(transport.calls).toBe(2);
  });
});
