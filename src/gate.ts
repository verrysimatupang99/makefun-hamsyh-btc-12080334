const MAX_ENTRY_BYTES = 400;
const HEDGING_WORDS = [
  "around",
  "could",
  "either",
  "if",
  "likely",
  "maybe",
  "might",
  "perhaps",
  "range",
  "toward",
];

function sentenceCount(text: string): number {
  return text.match(/[.!?](?=\s|$)/g)?.length ?? 0;
}

export function assertEntryGate(text: string): void {
  const bytes = new TextEncoder().encode(text).length;
  if (bytes < 1 || bytes > MAX_ENTRY_BYTES) {
    throw new Error(`entry.txt must be 1..400 UTF-8 bytes; rendered ${bytes}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }

  const sentences = sentenceCount(text);
  if (sentences < 1 || sentences > 2) {
    throw new Error(`entry.txt must hold one or two sentences; rendered ${sentences}`);
  }
  if (!/\bBTC\b/.test(text) || !/\btomorrow\b/i.test(text)) {
    throw new Error("entry.txt must be unmistakably a BTC call for tomorrow");
  }
  if (!text.includes("Invalidation:") || (text.match(/\$\d[\d,]*/g) ?? []).length < 3) {
    throw new Error("entry.txt must state an exact invalidation and a numbered price path");
  }

  const hedged = HEDGING_WORDS.filter((word) => new RegExp(`\\b${word}\\b`, "i").test(text));
  if (hedged.length > 0) {
    throw new Error(`entry.txt must commit, not hedge; found ${hedged.join(", ")}`);
  }
}
