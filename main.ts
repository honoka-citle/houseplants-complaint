// The Houseplant's Complaint, One Line (make.fun): one line, the text a
// houseplant sends its owner after a week of neglect, at most 140
// characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "hi. it's me, the fern. day 7, no water. i've started a will. the cactus gets everything — he earned it by needing nothing, unlike SOMEONE.";

// Write the line verbatim so every run is byte-identical; the cactus
// has declined to comment and is thriving out of pure indifference.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
