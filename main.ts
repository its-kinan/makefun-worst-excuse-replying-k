// Writes the entry: one funny one-line excuse for replying "k" to a
// three-paragraph message. Deterministic: a constant string, no network,
// no clock, no randomness.
//
// The gate (RULES.txt) is 1–280 characters, one line, not only whitespace.
// Fail loudly here instead of shipping an entry the sealed scorer rejects.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I condensed your three paragraphs into their essence and it turns out your whole message was just k with extra steps.";

if (LINE.length < 1 || LINE.length > 280 || !LINE.trim() || LINE.includes("\n")) {
  throw new Error(`entry line fails the 1-280 char gate: ${LINE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
