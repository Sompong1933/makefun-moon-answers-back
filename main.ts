// make.fun bounty: The Moon Finally Answers Back
// Writes a single-line reply from the Moon (1-240 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "After 4.5 billion years of listening to your wishes, howls, and 3 AM promises — fine. Your crush likes you back. Now let me sleep.";

// The sealed scorer only accepts 1–240 characters of non-whitespace text
// (bounty rules: "One line, 1 to 240 characters"). The entry line is 130
// characters, comfortably inside the limit.
const MAX_CHARS = 240;
if (LINE.trim().length === 0 || LINE.length > MAX_CHARS) {
  throw new Error(
    `Line must be 1-240 characters, got ${LINE.length}: ${JSON.stringify(LINE)}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length}-character line to /output/entry.txt`);
console.log(LINE);
