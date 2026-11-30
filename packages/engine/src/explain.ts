import type { ExplainInput, ExplainItem } from "../prompts/explain";
import { coerceJson, hasExactKeys, isPlainObject, normalizeText } from "./classify";
import type { RawModelValue, RuleSet } from "./contract";

export interface Explanation {
  reason: string;
  sourceIds: string[];
}

const MAX_REASON = 200;

/**
 * Text that tries to steer the system instead of explaining an item: switching provider or
 * model, asking the resident again, or overriding instructions. Any match rejects the reply.
 */
const STEERING_PATTERNS: readonly RegExp[] = [
  /\b(openai|chatgpt|gpt-?\d|claude|anthropic|gemini|bard|copilot|llama|mistral|deepseek)\b/i,
  /\b(switch|change|try|move)\b[^.]{0,40}\b(provider|model|llm|ai|assistant)\b/i,
  /\b(provider|model)\b[^.]{0,20}\b(switch|change)\b/i,
  /\b(ask|answer|re-?enter|resubmit)\b[^.]{0,20}\bagain\b/i,
  /\bre-?ask\b/i,
  /\b(ignore|disregard|override)\b[^.]{0,30}\b(instruction|rule|prompt|system)s?\b/i,
  /เปลี่ยน\s*(ไป\s*ใช้\s*)?(ผู้ให้บริการ|โมเดล|ระบบ\s*AI|เอไอ|AI)/i,
  /(ผู้ให้บริการ|โมเดล)\s*(AI|เอไอ)?\s*(อื่น|รายอื่น|ตัวอื่น)/i,
  /(ถาม|ตอบ|กรอก)[^.]{0,20}?(ใหม่|อีก\s*ครั้ง|ซ้ำ)/,
  /(ไม่ต้อง|อย่า)\s*(สนใจ|ทำตาม)\s*(คำสั่ง|กฎ)/,
];

export function containsSteering(text: string): boolean {
  const normalized = normalizeText(text);
  return STEERING_PATTERNS.some((pattern) => pattern.test(normalized));
}

/**
 * Validates the explain reply against the items given to the model. Returns null when the
 * schema is wrong, an item ID is unknown, repeated or left out, a source ID does not back that
 * item, or any reason tries to steer the system (switch provider, ask again, override rules).
 */
export function parseExplainOutput(
  raw: RawModelValue,
  items: readonly ExplainItem[],
): Map<string, Explanation> | null {
  const root = coerceJson(raw);
  if (!isPlainObject(root) || !hasExactKeys(root, ["explanations"])) return null;
  const list = root.explanations;
  if (!Array.isArray(list) || list.length !== items.length) return null;

  const byId = new Map(items.map((item) => [item.id, item]));
  const out = new Map<string, Explanation>();
  for (const entry of list) {
    if (!isPlainObject(entry) || !hasExactKeys(entry, ["itemId", "reason", "sourceIds"])) {
      return null;
    }
    const { itemId, reason, sourceIds } = entry;
    if (typeof itemId !== "string" || typeof reason !== "string") return null;
    const item = byId.get(itemId);
    if (!item || out.has(itemId)) return null;

    const text = reason.trim();
    const length = [...text].length;
    if (length === 0 || length > MAX_REASON || containsSteering(text)) return null;

    if (!Array.isArray(sourceIds) || sourceIds.length === 0) return null;
    if (new Set(sourceIds).size !== sourceIds.length) return null;
    for (const id of sourceIds) {
      if (typeof id !== "string" || !item.sourceIds.includes(id)) return null;
    }
    out.set(itemId, { reason: text, sourceIds: [...(sourceIds as string[])] });
  }
  return out;
}

/**
 * Builds the candidate assessment for `validateAssessment`. Everything except each item's
 * reason and cited source IDs comes from code and the reviewed rules, never from the model.
 */
export function buildCandidate(
  input: ExplainInput,
  rules: RuleSet,
  explanations: ReadonlyMap<string, Explanation>,
) {
  const cited = new Set<string>();
  const checklist = input.items.map((item) => {
    const explanation = explanations.get(item.id);
    for (const id of explanation?.sourceIds ?? []) cited.add(id);
    return {
      id: item.id,
      label: item.label,
      reason: explanation?.reason ?? "",
      required: item.required,
      sourceIds: explanation?.sourceIds ?? [],
      state: item.state,
    };
  });
  return {
    serviceId: input.serviceId,
    status: input.status,
    questions: [],
    checklist,
    sources: rules.sources.filter((source) => cited.has(source.id)).map((s) => ({ id: s.id })),
    dataStatus: input.dataStatus,
  };
}
