/**
 * Extracts the final assistant text from `kiro-cli chat --v3 --output-format stream-json`.
 *
 * Shape observed with Kiro CLI 3.7.1 on 2026-11-30: one JSON object per line, each
 * `{ "type": string, "data": object }`. A successful run ends with
 * `{ "type": "runFinished", "data": { "status": "success", "finalText": string,
 * "finalTextTruncated": false, ... } }`. A failed run ends with `{ "type": "runError" }`.
 * Anything else fails closed.
 */
export type StreamParse = { ok: true; text: string } | { ok: false };

const failed: StreamParse = { ok: false };

function isObj(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

export function parseStream(stdout: string): StreamParse {
  let result: StreamParse = failed;
  let finished = false;
  for (const line of stdout.split("\n")) {
    const trimmed = line.trim();
    if (trimmed === "") continue;
    let event: unknown;
    try {
      event = JSON.parse(trimmed);
    } catch {
      return failed;
    }
    if (!isObj(event) || typeof event.type !== "string") return failed;
    if (event.type === "runError") return failed;
    // runFinished is the terminal record. Nothing may follow it.
    if (finished) return failed;
    if (event.type !== "runFinished") continue;
    finished = true;
    const data = event.data;
    if (
      isObj(data) &&
      data.status === "success" &&
      data.finalTextTruncated === false &&
      typeof data.finalText === "string" &&
      data.finalText.trim() !== ""
    ) {
      result = { ok: true, text: data.finalText };
    }
  }
  return finished ? result : failed;
}

/** The model must answer with one JSON value. Fenced or prefixed text is not accepted. */
export function parseModelJson(text: string): { ok: true; value: unknown } | { ok: false } {
  try {
    return { ok: true, value: JSON.parse(text.trim()) };
  } catch {
    return { ok: false };
  }
}
