import type { AnswerKey, AnswerSet, AssessRequest } from "./types";

export const SITUATION_MAX = 2000;

/** Unicode code points, as the contract counts them (not UTF-16 units). */
export function countCodePoints(text: string): number {
  return [...text].length;
}

export type SituationIssue = "empty" | "too_long";

export function checkSituation(text: string): SituationIssue | null {
  const length = countCodePoints(text.trim());
  if (length === 0) return "empty";
  if (length > SITUATION_MAX) return "too_long";
  return null;
}

/** Contract `area_sqm`: ASCII decimal, at most six fractional digits, positive. */
const AREA_PATTERN = /^(0|[1-9][0-9]*)(\.[0-9]{1,6})?$/;

export type AreaIssue = "format" | "not_positive";

export function checkArea(value: string): AreaIssue | null {
  if (!AREA_PATTERN.test(value)) return "format";
  if (/^0(\.0+)?$/.test(value)) return "not_positive";
  return null;
}

/** Choice keys. `area_sqm` is a text field with a separate "unknown" choice. */
export type ChoiceKey = Exclude<AnswerKey, "area_sqm">;

/**
 * Editable facts. `undefined` means the person has not answered, so the key is omitted
 * and the server reads the description. "unknown" is an explicit answer and is sent.
 */
export interface Draft {
  situation: string;
  choices: Partial<Record<ChoiceKey, string>>;
  /** Area text is kept while "unknown" is ticked, so unticking restores it. Empty text means unanswered. */
  area: { text: string; unknown: boolean };
  /**
   * Checklist declarations by item ID. Unconfirmed items are simply absent.
   * Contract: "declared" goes in declaredItems; "missing" goes in answers as item.<id>.
   */
  declarations: Record<string, Declaration>;
}

export type Declaration = "declared" | "missing";

export const emptyDraft: Draft = {
  situation: "",
  choices: {},
  area: { text: "", unknown: false },
  declarations: {},
};

/** Keeps only declarations for items in the latest checklist (old-route items are dropped). */
export function pruneDeclarations(
  declarations: Draft["declarations"],
  itemIds: readonly string[],
): Draft["declarations"] {
  const keep = new Set(itemIds);
  return Object.fromEntries(Object.entries(declarations).filter(([id]) => keep.has(id)));
}

export interface DraftErrors {
  situation?: SituationIssue;
  area?: AreaIssue;
}

export type Prepared = { ok: true; request: AssessRequest } | { ok: false; errors: DraftErrors };

/** Builds the request only when every local check passes. Callers must not fetch otherwise. */
export function prepareRequest(draft: Draft): Prepared {
  const errors: DraftErrors = {};
  const situationIssue = checkSituation(draft.situation);
  if (situationIssue) errors.situation = situationIssue;

  let areaValue: string | undefined;
  const areaText = draft.area.text.trim();
  if (draft.area.unknown) areaValue = "unknown";
  else if (areaText !== "") {
    const text = areaText;
    const areaIssue = checkArea(text);
    if (areaIssue) errors.area = areaIssue;
    else areaValue = text;
  }

  if (errors.situation || errors.area) return { ok: false, errors };

  const answers: Record<string, string> = {};
  for (const [key, value] of Object.entries(draft.choices)) {
    if (value !== undefined) answers[key] = value;
  }
  if (areaValue !== undefined) answers.area_sqm = areaValue;

  const declaredItems: string[] = [];
  for (const [id, state] of Object.entries(draft.declarations)) {
    if (state === "declared") declaredItems.push(id);
    else answers[`item.${id}`] = "missing";
  }

  const request: AssessRequest = { situation: draft.situation.trim() };
  if (Object.keys(answers).length > 0) request.answers = answers as AnswerSet;
  if (declaredItems.length > 0) request.declaredItems = declaredItems.sort();
  return { ok: true, request };
}
