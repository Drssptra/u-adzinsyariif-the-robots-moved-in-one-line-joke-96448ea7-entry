// The Couch Vote — one-line joke entry.
// Craft: three concrete household robots (vacuum, fridge, kettle) make the takeover domestic and felt.
// Craft: the house meeting and vote invert ownership — the human becomes the tolerated tenant.
// Craft: the final two words, "their floor", land the turn at the very end with no filler after it.
import { existsSync, writeFileSync } from "node:fs";

const line =
  "My robot vacuum, smart fridge, and talking kettle held a house meeting without me and voted I can keep the couch—provided I stop leaving socks on their floor.";

if (line.length > 240) {
  throw new Error(`entry.txt line is ${line.length} characters, over the 240-character limit`);
}

const outPath = existsSync("/output") ? "/output/entry.txt" : "./entry.txt";
writeFileSync(outPath, line + "\n", "utf8");
console.log(line);
