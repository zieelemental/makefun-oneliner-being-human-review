// Funniest One-Line Review of Being Human — entry for u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b
// Writes the final entry text to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falling back to /output/entry.txt). Deterministic, no network,
// no external imports. Gate: at most 180 characters.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Stunning open world, but battery dies daily, knees make sound effects, and I keep forgetting why I entered this room. ★★☆☆☆";

function validate(s: string): void {
  const chars = [...s];
  if (chars.length < 1 || chars.length > 180) {
    throw new Error(`entry must be 1-180 characters, got ${chars.length}`);
  }
  if (s.trim().length === 0) throw new Error("entry must not be only white space");
  if (Buffer.from(s, "utf8").toString("utf8") !== s) throw new Error("entry is not valid UTF-8");
}

validate(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
validate(readFileSync(outPath, "utf8").replace(/\n$/, ""));
console.log(`Wrote ${[...ENTRY].length} characters to ${outPath} (gate: <=180)`);
