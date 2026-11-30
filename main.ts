// Fortune in One Breath — u-carbon-forge-fortune-in-one-breath-c5dd8626
// Writes one fortune-cookie sentence for a person living in 2026
// to /output/entry.txt. Node 22, stdlib only, no network, no secrets.
//
// The chosen line (76 characters, one sentence):
//   "The screen will wait; your life will not, so give today your full attention."
// Why this one: it reads as a fortune-cookie slip, it is wise (time does not
// wait for us), it is memorable (the parallel "will wait / will not"), it
// speaks to life in 2026 (the screen, the rush), and it leaves the reader
// generous counsel ("give today your full attention") rather than a scolding.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const FORTUNE =
  "The screen will wait; your life will not, so give today your full attention.";

// Self-check against the competition gate before writing anything:
// one sentence, 1-80 characters, not only white space, valid UTF-8 text.
const chars = [...FORTUNE];
if (FORTUNE.trim().length === 0) {
  throw new Error("fortune is empty or only white space");
}
if (chars.length > 80) {
  throw new Error(`fortune is ${chars.length} chars, over the 80-char gate`);
}
const sentenceEnders = (FORTUNE.match(/[.!?]/g) ?? []).length;
if (sentenceEnders !== 1 || !/[.!?]$/.test(FORTUNE)) {
  throw new Error("fortune must be exactly one sentence ending in . ! or ?");
}
if (Buffer.from(FORTUNE, "utf8").toString("utf8") !== FORTUNE) {
  throw new Error("fortune is not valid UTF-8 text");
}

// The gate counts every character in the file (1-80), so write the sentence
// with no trailing newline: the file holds exactly the fortune, nothing else.
const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, FORTUNE, "utf8");
console.log(`wrote ${[...FORTUNE].length} chars to ${outPath}`);
