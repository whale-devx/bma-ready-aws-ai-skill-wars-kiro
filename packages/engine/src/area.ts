/** Area handling per contract: ASCII decimal, positive, at most six fractional places. */

export const AREA_PATTERN = /^(0|[1-9][0-9]*)(\.[0-9]{1,6})?$/;

export const NOTIFICATION_MAX_MICRO = 200_000_000n; // 200 m², inclusive
export const PILOT_MAX_MICRO = 300_000_000n; // 300 m², inclusive

/** Parses a contract area string into integer millionths of a square metre, or null if invalid. */
export function parseAreaMicro(value: string): bigint | null {
  const match = AREA_PATTERN.exec(value);
  if (!match) return null;
  const whole = BigInt(match[1] ?? "0");
  const fraction = (match[2] ?? ".").slice(1).padEnd(6, "0");
  const micro = whole * 1_000_000n + BigInt(fraction || "0");
  return micro > 0n ? micro : null;
}

/** Serializes integer millionths back to a canonical decimal string for prompts and logs. */
export function formatAreaMicro(micro: bigint): string {
  const whole = micro / 1_000_000n;
  const fraction = (micro % 1_000_000n).toString().padStart(6, "0").replace(/0+$/, "");
  return fraction ? `${whole}.${fraction}` : `${whole}`;
}

const THAI_DIGITS = "๐๑๒๓๔๕๖๗๘๙";

/** Converts Thai digits to ASCII and removes thousands separators between digits. */
export function normalizeDigits(text: string): string {
  let out = "";
  for (const ch of text) {
    const index = THAI_DIGITS.indexOf(ch);
    out += index >= 0 ? String(index) : ch;
  }
  return out.replace(/(\d),(?=\d{3}\b)/g, "$1");
}

/**
 * True when `text` contains a number equal to `micro` as a standalone token.
 * Used to check that a model-extracted area is grounded in the quoted evidence.
 */
export function textContainsArea(text: string, micro: bigint): boolean {
  const numbers = normalizeDigits(text).match(/(?<![\d.])\d+(?:\.\d+)?(?![\d.])/g) ?? [];
  return numbers.some((token) => {
    const trimmed = token.replace(/^0+(?=\d)/, "");
    const parsed = parseAreaMicro(trimmed);
    return parsed !== null && parsed === micro;
  });
}
