// One Line: The Funniest Excuse for Being Late.
// Writes exactly one deadpan line to /output/entry.txt (gate: 1-200 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Sorry I'm late; my goldfish staged a hunger strike and demanded I negotiate in person.";

function codePoints(text: string): number {
  let n = 0;
  for (const _ch of text) n++;
  return n;
}

function validate(text: string): string {
  // Collapse any run of whitespace to single spaces so the line stays clean
  // however it was typed, then trim the ends.
  const trimmed = text.replace(/\s+/g, " ").trim();
  const words = trimmed === "" ? 0 : trimmed.split(" ").length;
  if (words < 3) throw new Error("entry needs at least three words");
  if (trimmed.length === 0) throw new Error("entry must not be blank");
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const count = codePoints(trimmed);
  if (count < 1 || count > 200) {
    throw new Error(`entry must be 1-200 characters, got ${count}`);
  }
  // Reject control characters other than plain spaces.
  for (const ch of trimmed) {
    const cp = ch.codePointAt(0) ?? 0;
    if (cp < 0x20 || cp === 0x7f) throw new Error("control character in entry");
  }
  return trimmed;
}

function main(): void {
  const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";
  const text = validate(LINE);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, text + "\n", "utf8");
}

main();
