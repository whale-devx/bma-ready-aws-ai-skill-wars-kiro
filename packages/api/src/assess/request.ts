import type { AssessRequest } from "./types";

export const MAX_BODY_BYTES = 16 * 1024;
const MAX_SITUATION = 2000;
const MAX_ENTRIES = 64;
const MAX_TOKEN = 80;
const ENUMS: Record<string, readonly string[]> = {
  district: ["ratchathewi", "other", "unknown"],
  nationality: ["thai", "other", "unknown"],
  applicant_type: ["natural_person", "other", "unknown"],
  filing: ["self", "other", "unknown"],
  premises_type: ["fixed_food_premises", "other", "unknown"],
};
const AREA = /^(0|[1-9][0-9]*)(\.[0-9]{1,6})?$/;
const ITEM_PREFIX = "item.";

export type ParseResult = { ok: true; request: AssessRequest } | { ok: false };

const invalid: ParseResult = { ok: false };

function codePoints(value: string): number {
  let count = 0;
  for (const _ of value) count += 1;
  return count;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

function validArea(value: string): boolean {
  if (value === "unknown") return true;
  return AREA.test(value) && /[1-9]/.test(value);
}

function validAnswers(raw: unknown): Record<string, string> | null {
  if (!isPlainObject(raw)) return null;
  const entries = Object.entries(raw);
  if (entries.length > MAX_ENTRIES) return null;
  const out: Record<string, string> = Object.create(null);
  for (const [key, value] of entries) {
    if (typeof value !== "string") return null;
    if (codePoints(key) > MAX_TOKEN || codePoints(value) > MAX_TOKEN) return null;
    if (key === "area_sqm") {
      if (!validArea(value)) return null;
    } else if (key.startsWith(ITEM_PREFIX)) {
      if (key.length === ITEM_PREFIX.length || value !== "missing") return null;
    } else {
      // Own keys only: "constructor" or "__proto__" must not resolve to inherited members.
      if (!Object.hasOwn(ENUMS, key) || !ENUMS[key]?.includes(value)) return null;
    }
    out[key] = value;
  }
  return out;
}

function validDeclared(raw: unknown): string[] | null {
  if (!Array.isArray(raw) || raw.length > MAX_ENTRIES) return null;
  const seen = new Set<string>();
  for (const id of raw) {
    if (typeof id !== "string" || id.length === 0 || codePoints(id) > MAX_TOKEN) return null;
    if (seen.has(id)) return null;
    seen.add(id);
  }
  return [...raw] as string[];
}

/** Validates a parsed JSON body against the contract. Never throws. */
export function parseAssessRequest(body: unknown): ParseResult {
  if (!isPlainObject(body)) return invalid;
  for (const key of Object.keys(body)) {
    if (key !== "situation" && key !== "answers" && key !== "declaredItems") return invalid;
  }
  if (typeof body.situation !== "string") return invalid;
  const situation = body.situation.trim();
  const length = codePoints(situation);
  if (length < 1 || length > MAX_SITUATION) return invalid;

  const answers = body.answers === undefined ? {} : validAnswers(body.answers);
  if (answers === null) return invalid;
  const declaredItems = body.declaredItems === undefined ? [] : validDeclared(body.declaredItems);
  if (declaredItems === null) return invalid;

  // The same ID cannot be both declared present and marked missing.
  for (const id of declaredItems) {
    if (`${ITEM_PREFIX}${id}` in answers) return invalid;
  }
  return { ok: true, request: { situation, answers: { ...answers }, declaredItems } };
}

export function isJsonContentType(header: string | null): boolean {
  if (!header) return false;
  return header.split(";")[0]?.trim().toLowerCase() === "application/json";
}

/** Reads at most MAX_BODY_BYTES. Returns null when the body is too large or not valid UTF-8 JSON. */
export async function readJsonBody(request: Request): Promise<unknown | null> {
  const declared = request.headers.get("content-length");
  if (declared !== null && Number(declared) > MAX_BODY_BYTES) return null;
  if (!request.body) return null;
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_BODY_BYTES) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } catch {
    return null;
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  try {
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch {
    return null;
  }
}
