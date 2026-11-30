import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Kimchi and peanut butter belong in the same sandwich because the chili's acid cuts the peanut's fat while the cabbage keeps the crunch\u2014a banh mi that took a wrong turn and found a better one.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
