// One Line, 2027 — make.fun bounty u-coral-puffin-64-5894-one-line-2027-20187d89
// Writes a single bold sentence (<=200 chars) predicting Bitcoin, gold or AI in 2027
// to /output/entry.txt, as the program/v1 harness requires.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "In 2027, your AI assistant will trade your Bitcoin for gold, your gold for Bitcoin, and keep the difference as its salary.";

// The gate requires 1-200 characters, a single sentence, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || !/\.$/.test(LINE)) {
  throw new Error(`Entry line must be one sentence of 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
