import { describe, expect, it } from "bun:test";
import { parseStream } from "../src/kiro/stream";

const line = (type: string, data: Record<string, unknown>) => `${JSON.stringify({ type, data })}\n`;
const finished = (over: Record<string, unknown> = {}) =>
  line("runFinished", {
    sessionId: "s",
    status: "success",
    stopReason: "end_turn",
    finalText: '{"probe":"ok"}',
    finalTextTruncated: false,
    ...over,
  });
const start = line("runStarted", { engine: "v3" }) + line("metadata", { turnDurationMs: 1 });

describe("parseStream (Kiro CLI 3.7.1 stream-json)", () => {
  it("returns finalText from a successful runFinished", () => {
    expect(parseStream(start + finished())).toEqual({ ok: true, text: '{"probe":"ok"}' });
  });
  it.each([
    ["no runFinished", start],
    ["status not success", start + finished({ status: "cancelled" })],
    ["truncated text", start + finished({ finalTextTruncated: true })],
    ["missing truncation flag", start + finished({ finalTextTruncated: undefined })],
    ["empty text", start + finished({ finalText: "  " })],
    ["runError", `${start}${line("runError", { message: "boom" })}`],
    ["event after runFinished", start + finished() + line("sessionUpdate", {})],
    ["non-JSON line", `${start}oops\n${finished()}`],
    ["event without type", `${JSON.stringify({ data: {} })}\n${finished()}`],
    [
      "the earlier guessed shape without a data envelope",
      `${JSON.stringify({ update: { sessionUpdate: "agent_message_chunk", content: { type: "text", text: "{}" } } })}\n`,
    ],
  ])("fails closed: %s", (_name, stdout) => {
    expect(parseStream(stdout)).toEqual({ ok: false });
  });
});
