import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

/**
 * The one-line answer submitted to the bounty.
 * Its length is measured in Unicode code points, not UTF-16 units or bytes.
 */
export const ENTRY_TEXT =
  "Kimchi and peanut butter belong in the same sandwich because the chili's acid cuts the peanut's fat while the cabbage keeps the crunch\u2014a banh mi that took a wrong turn and found a better one.";

export const MIN_CODE_POINTS = 1;
export const MAX_CODE_POINTS = 199;
export const OUTPUT_FILE = "entry.txt";

/** A CR or LF as the final code point, which would change the submitted line. */
const TRAILING_LINE_BREAK = /[\r\n]$/;

/** Counts code points so a character outside the BMP counts once, matching the bounty limit. */
export function countCodePoints(text: string): number {
  return Array.from(text).length;
}

/**
 * Throws unless `text` is submittable and returns its code point count:
 * 1-199 code points, no trailing CR or LF, and a lossless UTF-8 round-trip.
 */
export function assertEntry(text: string): number {
  const codePoints = countCodePoints(text);
  if (codePoints < MIN_CODE_POINTS || codePoints > MAX_CODE_POINTS) {
    throw new RangeError(
      `entry must be ${MIN_CODE_POINTS}-${MAX_CODE_POINTS} code points, got ${codePoints}`,
    );
  }
  if (TRAILING_LINE_BREAK.test(text)) {
    throw new TypeError("entry must not end with a CR or LF");
  }
  const encoded = Buffer.from(text, "utf8");
  if (encoded.toString("utf8") !== text) {
    throw new TypeError("entry must round-trip cleanly through UTF-8");
  }
  return codePoints;
}

/** Validates `text` and writes it verbatim as UTF-8 bytes, with no trailing newline. */
export function writeEntry(text: string, outputDir: string): number {
  const codePoints = assertEntry(text);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, OUTPUT_FILE), Buffer.from(text, "utf8"));
  return codePoints;
}

function main(): void {
  writeEntry(ENTRY_TEXT, process.env.OUTPUT_DIR ?? "/output");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
