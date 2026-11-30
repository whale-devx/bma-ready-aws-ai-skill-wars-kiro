/**
 * Extracts the final assistant text from `kiro-cli chat --output-format stream-json` output.
 *
 * UNVERIFIED: the exact event shape has not been observed with the event credential.
 * This parser follows the ACP session-update shape (`agent_message_chunk` with text content)
 * and fails closed on anything else. Re-check it against a real probe before relying on it.
 */
export type StreamParse = { ok: true; text: string } | { ok: false };

const failed: StreamParse = { ok: false };

function isObj(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function chunkText(event: Record<string, unknown>): string | null {
  const update = isObj(event.update)
    ? event.update
    : isObj(event.params) && isObj(event.params.update)
      ? event.params.update
      : null;
  if (update?.sessionUpdate !== "agent_message_chunk") return null;
  const content = update.content;
  if (isObj(content) && content.type === "text" && typeof content.text === "string") {
    return content.text;
  }
  return null;
}

export function parseStream(stdout: string): StreamParse {
  let text = "";
  let sawChunk = false;
  for (const line of stdout.split("\n")) {
    const trimmed = line.trim();
    if (trimmed === "") continue;
    let event: unknown;
    try {
      event = JSON.parse(trimmed);
    } catch {
      return failed;
    }
    if (!isObj(event)) return failed;
    if (event.type === "runError") return failed;
    const piece = chunkText(event);
    if (piece !== null) {
      sawChunk = true;
      text += piece;
    }
  }
  return sawChunk && text.trim() !== "" ? { ok: true, text } : failed;
}

/** The model must answer with one JSON value. Fenced or prefixed text is not accepted. */
export function parseModelJson(text: string): { ok: true; value: unknown } | { ok: false } {
  try {
    return { ok: true, value: JSON.parse(text.trim()) };
  } catch {
    return { ok: false };
  }
}
