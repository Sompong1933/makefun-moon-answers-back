import { mkdirSync, writeFileSync } from "node:fs";

// The Moon, after 4.5 billion years of night shifts, finally replies.
const reply =
  "After 4.5 billion years of listening to your wishes, howls, and 3 AM promises — fine. Your crush likes you back. Now let me sleep.";

// Text bounties cap entries at 240 characters; refuse anything outside 1-240.
if (reply.length < 1 || reply.length > 240) {
  throw new Error(`Entry must be 1-240 characters, got ${reply.length}`);
}

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, reply + "\n", "utf8");

console.log(`Wrote ${reply.length} characters to ${outFile}`);
