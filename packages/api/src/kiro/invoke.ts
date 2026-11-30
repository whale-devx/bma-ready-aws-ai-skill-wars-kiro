import { spawn as nodeSpawn } from "node:child_process";
import { tmpdir } from "node:os";
import type { InvokePort, InvokeResult, KiroPrompt } from "../assess/types";
import { parseModelJson, parseStream } from "./stream";

/** Fixed arguments. Nothing from a resident, the prompt or the model can change them. */
export const KIRO_ARGS: readonly string[] = [
  "chat",
  "--v3",
  "--no-interactive",
  "--output-format",
  "stream-json",
  "--trust-tools=",
];
const ALLOWED_ENV = ["PATH", "HOME", "LANG", "KIRO_API_KEY"] as const;
const MAX_OUTPUT_BYTES = 1024 * 1024;
const MAX_PROMPT_BYTES = 64 * 1024;
const KILL_GRACE_MS = 1000;

export interface ProcessLike {
  stdin: {
    write(data: string): unknown;
    end(): unknown;
    on?(event: "error", cb: () => void): unknown;
  } | null;
  stdout: { on(event: "data", cb: (chunk: Buffer | string) => void): unknown } | null;
  on(event: "close", cb: (code: number | null) => void): unknown;
  on(event: "error", cb: () => void): unknown;
  kill(signal?: NodeJS.Signals): unknown;
}

export type SpawnFn = (
  command: string,
  args: readonly string[],
  options: { env: Record<string, string>; cwd: string },
) => ProcessLike;

export interface KiroInvokeOptions {
  executable?: string;
  timeoutMs?: number;
  maxConcurrent?: number;
  spawn?: SpawnFn;
  env?: NodeJS.ProcessEnv;
  cwd?: string;
}

const defaultSpawn: SpawnFn = (command, args, options) =>
  nodeSpawn(command, [...args], {
    ...options,
    env: options.env as NodeJS.ProcessEnv,
    shell: false,
    stdio: ["pipe", "pipe", "ignore"],
  }) as unknown as ProcessLike;

function buildEnv(source: NodeJS.ProcessEnv): Record<string, string> {
  const env: Record<string, string> = {};
  for (const key of ALLOWED_ENV) {
    const value = source[key];
    if (typeof value === "string") env[key] = value;
  }
  return env;
}

/**
 * The `invoke` port. Runs headless Kiro CLI once per call with fixed arguments,
 * sends the prompt on stdin and ends the process at the deadline. It never retries
 * and never returns a stored result. Errors carry no process output.
 */
export function createKiroInvoke(options: KiroInvokeOptions = {}): InvokePort {
  const executable = options.executable ?? "kiro-cli";
  const timeoutMs = options.timeoutMs ?? 30_000;
  const maxConcurrent = options.maxConcurrent ?? 2;
  const spawn = options.spawn ?? defaultSpawn;
  const env = buildEnv(options.env ?? process.env);
  const cwd = options.cwd ?? tmpdir();
  let active = 0;

  return (prompt: KiroPrompt) =>
    new Promise<InvokeResult>((resolve) => {
      if (active >= maxConcurrent || Buffer.byteLength(prompt.payload) > MAX_PROMPT_BYTES) {
        resolve({ ok: false, reason: "failure" });
        return;
      }
      active += 1;
      let settled = false;
      let output = "";
      let outputBytes = 0;
      let child: ProcessLike;
      let timer: ReturnType<typeof setTimeout> | undefined;
      let killTimer: ReturnType<typeof setTimeout> | undefined;

      const finish = (result: InvokeResult) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        active -= 1;
        resolve(result);
      };
      const terminate = () => {
        try {
          child.kill("SIGTERM");
        } catch {}
        killTimer = setTimeout(() => {
          try {
            child.kill("SIGKILL");
          } catch {}
        }, KILL_GRACE_MS);
        killTimer.unref?.();
      };

      try {
        child = spawn(executable, KIRO_ARGS, { env, cwd });
      } catch {
        active -= 1;
        resolve({ ok: false, reason: "failure" });
        return;
      }

      timer = setTimeout(() => {
        terminate();
        finish({ ok: false, reason: "timeout" });
      }, timeoutMs);

      child.on("error", () => finish({ ok: false, reason: "failure" }));
      child.stdout?.on("data", (chunk) => {
        if (settled) return;
        outputBytes += Buffer.byteLength(chunk);
        if (outputBytes > MAX_OUTPUT_BYTES) {
          terminate();
          finish({ ok: false, reason: "failure" });
          return;
        }
        output += chunk.toString();
      });
      child.on("close", (code) => {
        clearTimeout(killTimer);
        if (settled) return;
        if (code !== 0) return finish({ ok: false, reason: "failure" });
        const stream = parseStream(output);
        if (!stream.ok) return finish({ ok: false, reason: "failure" });
        const model = parseModelJson(stream.text);
        finish(model.ok ? { ok: true, value: model.value } : { ok: false, reason: "failure" });
      });

      child.stdin?.on?.("error", () => {});
      try {
        child.stdin?.write(prompt.payload);
        child.stdin?.end();
      } catch {
        terminate();
        finish({ ok: false, reason: "failure" });
      }
    });
}
