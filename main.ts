// One sentence that makes a stranger smile.
// Writes a single original sentence (max 280 characters) to /output/entry.txt.
// Deterministic: the same sentence is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Somewhere between your last bad day and your next great one, you're standing here looking exactly like the plot twist everyone was rooting for — so keep going, the good part is coming.";

// The gate requires 1 to 280 characters; fail loudly instead of writing
// an invalid entry.
if (SENTENCE.length < 1 || SENTENCE.length > 280) {
  throw new Error(`Sentence is ${SENTENCE.length} characters, must be 1-280.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE + "\n", "utf8");
