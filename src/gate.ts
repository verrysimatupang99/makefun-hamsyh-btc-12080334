const MAX_ENTRY_BYTES = 400;

export function assertEntryGate(text: string): void {
  const bytes = new TextEncoder().encode(text).length;
  if (bytes < 1 || bytes > MAX_ENTRY_BYTES) {
    throw new Error(`entry.txt must be 1..400 UTF-8 bytes; rendered ${bytes}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
}
