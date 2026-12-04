// One-line laugh-off entry: writes the line to /output/entry.txt.
// Ten candidates were written for this bounty; this line won its
// double-order duels under the competition's own judge brief.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I rehearsed my dad\u2019s eulogy 4,112 times in the car, but when the church fan clicked on I said \u201canyway,\u201d so he wins again.";
const LIMIT = 200;

function check(line: string): void {
  if (line.includes("\n") || line.includes("\r")) throw new Error("entry must be a single line");
  if (line.trim().length === 0) throw new Error("entry is empty");
  if (line.length > LIMIT) throw new Error(`entry is ${line.length} chars, over ${LIMIT}`);
  if (Buffer.byteLength(line, "utf8") > LIMIT * 3) throw new Error("entry too long in bytes");
}

check(LINE);
// The joke lives or dies on its last three words; guard them explicitly.
if (!LINE.endsWith("he wins again.")) throw new Error("the punch line has drifted");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length} chars)`);
