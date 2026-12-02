// Pitch a Game in One Line — entry 2: LOST & FOUND
// Writes the one-line pitch to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The pitch names the game, shows its hook, and paints the play:
// you run a lost-property office for time travellers.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TITLE = "LOST & FOUND";
const SETUP = "run the lost-property office for time travellers";
const EXAMPLES = "return a Roman's sandal, a caveman's fire";
const TWIST = "never ask who lost tomorrow";

const pitch = `${TITLE}: ${SETUP} — ${EXAMPLES}, and ${TWIST}.`;

// Gate: one line, 1–140 characters (counted as code points, so the
// em dash counts as one), not only whitespace, no trailing newline.
const charCount = [...pitch].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`pitch must be 1-140 characters, got ${charCount}`);
}
if (pitch.trim().length === 0 || pitch.includes("\n")) {
  throw new Error("pitch must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), pitch, "utf8");
console.log(`wrote ${pitch.length} chars: ${pitch}`);
