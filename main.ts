// Funniest One-Line Review of Being Human Wins — make.fun entry.
// One sentence, 21 words, closes with the star rating as part of the joke:
// the open world is stunning, the hardware (battery, knees, memory) is not.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Stunning open world, but battery dies daily, knees make sound effects, and I keep forgetting why I entered this room. ★★☆☆☆";
const GATE_MAX = 180;

function assertValid(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > GATE_MAX) {
    throw new Error(`entry must be 1-${GATE_MAX} characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) throw new Error("entry must not be only white space");
  if (text.includes("\n")) throw new Error("entry must be a single line");
}

assertValid(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
assertValid(readFileSync(outPath, "utf8").replace(/\n$/, ""));
console.log(`entry.txt written (${[...ENTRY].length}/${GATE_MAX} characters)`);
