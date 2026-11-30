import { describe, expect, it } from "bun:test";
import { EventEmitter } from "node:events";
import { createKiroInvoke, KIRO_ARGS, type ProcessLike, type SpawnFn } from "../src/kiro/invoke";

class FakeProcess extends EventEmitter implements ProcessLike {
  written = "";
  ended = false;
  killed: string[] = [];
  stdout = new EventEmitter() as unknown as ProcessLike["stdout"];
  stdin = {
    write: (d: string) => {
      this.written += d;
    },
    end: () => {
      this.ended = true;
    },
  };
  kill(signal?: NodeJS.Signals) {
    this.killed.push(signal ?? "SIGTERM");
  }
  out(text: string) {
    (this.stdout as unknown as EventEmitter).emit("data", Buffer.from(text));
  }
}

function setup(
  options: { timeoutMs?: number; maxConcurrent?: number; env?: NodeJS.ProcessEnv } = {},
) {
  const procs: FakeProcess[] = [];
  const spawned: { command: string; args: readonly string[]; env: Record<string, string> }[] = [];
  const spawn: SpawnFn = (command, args, o) => {
    const p = new FakeProcess();
    procs.push(p);
    spawned.push({ command, args, env: o.env });
    return p;
  };
  const invoke = createKiroInvoke({ spawn, env: { PATH: "/bin" }, ...options });
  return { invoke, procs, spawned };
}
// Mirrors the stream-json shape observed with Kiro CLI 3.7.1 on 2026-11-30.
const line = (type: string, data: Record<string, unknown>) => `${JSON.stringify({ type, data })}\n`;
const event = (finalText: string) =>
  line("runStarted", { engine: "v3" }) +
  line("sessionUpdate", {
    sessionId: "s",
    update: { sessionUpdate: "agent_message_chunk", content: { type: "text", text: finalText } },
  }) +
  line("runFinished", {
    sessionId: "s",
    status: "success",
    stopReason: "end_turn",
    finalText,
    finalTextTruncated: false,
  });
const tick = () => new Promise((r) => setTimeout(r, 0));
const prompt = { stage: "classify", payload: "synthetic prompt" } as const;

describe("createKiroInvoke", () => {
  it("sends the prompt on stdin with fixed arguments and returns the parsed JSON value", async () => {
    const { invoke, procs, spawned } = setup();
    const pending = invoke(prompt);
    await tick();
    expect(procs[0]?.written).toBe("synthetic prompt");
    expect(procs[0]?.ended).toBe(true);
    const stream = event('{"a":1}');
    procs[0]?.out(stream.slice(0, 40));
    procs[0]?.out(stream.slice(40));
    procs[0]?.emit("close", 0);
    expect(await pending).toEqual({ ok: true, value: { a: 1 } });
    expect(spawned[0]?.command).toBe("kiro-cli");
    expect(spawned[0]?.args).toEqual([...KIRO_ARGS]);
    expect(KIRO_ARGS).toContain("--trust-tools=");
    expect(KIRO_ARGS).not.toContain("--trust-all-tools");
  });

  it("never puts the prompt text into the arguments", async () => {
    const { invoke, procs, spawned } = setup();
    const pending = invoke({ stage: "explain", payload: "--trust-all-tools; rm -rf /" });
    await tick();
    procs[0]?.emit("close", 1);
    await pending;
    expect(spawned[0]?.args.join(" ")).not.toContain("rm -rf");
  });

  it("passes only an allow-listed environment", async () => {
    const { invoke, procs, spawned } = setup({
      env: {
        PATH: "/bin",
        HOME: "/h",
        KIRO_API_KEY: "k",
        DATABASE_URL: "postgres://x",
        AWS_SECRET_ACCESS_KEY: "s",
      },
    });
    const pending = invoke(prompt);
    await tick();
    procs[0]?.emit("close", 1);
    await pending;
    expect(Object.keys(spawned[0]?.env ?? {}).sort()).toEqual(["HOME", "KIRO_API_KEY", "PATH"]);
  });

  it("ends the process and reports timeout at the deadline", async () => {
    const { invoke, procs } = setup({ timeoutMs: 20 });
    const result = await invoke(prompt);
    expect(result).toEqual({ ok: false, reason: "timeout" });
    expect(procs[0]?.killed).toContain("SIGTERM");
  });

  it("reports failure on a nonzero exit, a malformed stream, non-JSON text and a spawn error", async () => {
    for (const run of [
      (p: FakeProcess) => p.emit("close", 2),
      (p: FakeProcess) => {
        p.out("not json\n");
        p.emit("close", 0);
      },
      (p: FakeProcess) => {
        p.out(event("plain words"));
        p.emit("close", 0);
      },
      (p: FakeProcess) => {
        p.out(`${JSON.stringify({ type: "runError", data: { message: "boom" } })}\n`);
        p.emit("close", 0);
      },
      (p: FakeProcess) => p.emit("error"),
    ]) {
      const { invoke, procs } = setup();
      const pending = invoke(prompt);
      await tick();
      run(procs[0] as FakeProcess);
      expect(await pending).toEqual({ ok: false, reason: "failure" });
    }
    const failing = createKiroInvoke({
      spawn: () => {
        throw new Error("ENOENT");
      },
    });
    expect(await failing(prompt)).toEqual({ ok: false, reason: "failure" });
  });

  it("stops reading and kills the process when output exceeds the limit", async () => {
    const { invoke, procs } = setup();
    const pending = invoke(prompt);
    await tick();
    procs[0]?.out("x".repeat(1024 * 1024 + 1));
    expect(await pending).toEqual({ ok: false, reason: "failure" });
    expect(procs[0]?.killed).toContain("SIGTERM");
  });

  it("limits concurrent invocations and frees the slot afterwards", async () => {
    const { invoke, procs } = setup({ maxConcurrent: 1 });
    const first = invoke(prompt);
    await tick();
    expect(await invoke(prompt)).toEqual({ ok: false, reason: "failure" });
    expect(procs.length).toBe(1);
    procs[0]?.out(event("{}"));
    procs[0]?.emit("close", 0);
    await first;
    const second = invoke(prompt);
    await tick();
    expect(procs.length).toBe(2);
    procs[1]?.emit("close", 1);
    await second;
  });

  it("does not retry after a failure", async () => {
    const { invoke, procs } = setup();
    const pending = invoke(prompt);
    await tick();
    procs[0]?.emit("close", 1);
    await pending;
    await tick();
    expect(procs.length).toBe(1);
  });
});
