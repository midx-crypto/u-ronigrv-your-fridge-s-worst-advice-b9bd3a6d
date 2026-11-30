// Your Fridge's Worst Advice — one line of terrible advice from a fridge.
//
// The line: the fridge tells its owner to eat the leftovers, and vouches for
// them with its own credentials — it has been standing in this kitchen for
// six years, and it is still delicious. The joke lands on the parallel: the
// fridge judges food the way it judges itself, by how long it has survived
// in the cold, and cheerfully volunteers itself as proof that old things
// are still good to eat. Fridge voice throughout: earnest, confident,
// honestly trying to help, and completely wrong.
//
// Node 22, standard library only. Writes exactly one line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, for local
// testing). The gate requires UTF-8 text of 1 to 280 characters, not only
// whitespace, so the program enforces the same bound before writing.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Eat the leftovers. They have only been here since Tuesday. I have been here for six years, and I am still delicious.";

// Gate mirror: 1 to 280 characters, single line, not only whitespace.
// The line below is 116 characters: well inside the gate, and short
// enough that the judge reads it in one breath.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");

// Verify after write: the file on disk must be byte-identical to the line
// the gate checked above, so a truncated or recoded write fails loudly
// instead of submitting a damaged entry.
if (readFileSync(outFile, "utf8") !== LINE) {
  throw new Error("entry.txt on disk does not match the verified line");
}
