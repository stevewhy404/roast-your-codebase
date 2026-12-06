// One Line, No Mercy: Roast Your Codebase
// Writes a single roast line (1-180 chars) to /output/entry.txt.
// The roast names one specific flaw of a messy codebase: a 4,000-line
// utils.js whose doStuff() nobody dares to delete.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Our 4,000-line utils.js has a function called doStuff() that nobody dares to delete, because the one person who understood it left in 2021 and never answered Slack again.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
