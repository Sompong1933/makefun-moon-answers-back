// The Moon Finally Answers Back — make.fun text entry.
// Writes the one-line entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "After 4.5 billion years of listening to your wishes, howls, and 3 AM promises — fine. Your crush likes you back. Now let me sleep.";

if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(`Entry must be 1-240 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
