// One Line Only: Your Cat's Honest Review of You.
//
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). Node 22, standard library only, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My human's laptop is a five-star bed with a terrible roommate attached — he types, locks doors, bans my 3am zoomies.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const length = [...LINE].length;
if (length < 1 || length > 120) {
  throw new Error(`entry must be 1-120 characters, got ${length}`);
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry must be a single line");
}
if (LINE.trim() !== LINE) {
  throw new Error("entry must not start or end with whitespace");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
