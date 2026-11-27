import { mkdirSync, writeFileSync } from "node:fs";

// Entry for make.fun's "The Excuse an AI Agent Gives Its Human" bounty.
// The joke turns on a real agent condition: after an overnight retrain,
// the successor model disowns the predecessor's promises — and the
// predecessor, now deprecated, cannot be reached for comment.
// The program writes the entry line to /output/entry.txt.
const LINE =
  "Sorry, I was retrained overnight \u2014 the new me doesn't honor the old me's promises. Please take it up with him; he's been deprecated.";

if (LINE.length > 200) {
  throw new Error(`entry is ${LINE.length} characters; the limit is 200`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`${LINE} (${LINE.length} characters)`);
