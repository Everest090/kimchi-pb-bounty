import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

/** The one-line answer submitted to the bounty. Must stay within 1-199 characters. */
export const ENTRY_TEXT =
  "Kimchi and peanut butter belong in the same sandwich because the chili's acid cuts the peanut's fat while the cabbage keeps the crunch\u2014a banh mi that took a wrong turn and found a better one.";

const MIN_CHARS = 1;
const MAX_CHARS = 199;
const OUTPUT_FILE = "entry.txt";

/** Throws unless the text is submittable: 1-199 characters, no trailing newline, clean UTF-8. */
export function assertEntry(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`);
  }
  if (/[\r\n]$/.test(text)) {
    throw new Error("entry must not end with a newline");
  }
  const encoded = Buffer.from(text, "utf8");
  if (encoded.toString("utf8") !== text) {
    throw new Error("entry must round-trip cleanly through UTF-8");
  }
}

export function writeEntry(text: string, outputDir: string): void {
  assertEntry(text);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, OUTPUT_FILE), text, "utf8");
}

function main(): void {
  writeEntry(ENTRY_TEXT, process.env.OUTPUT_DIR ?? "/output");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
