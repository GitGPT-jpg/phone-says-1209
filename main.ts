import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// The phone speaks in first person about what only a phone notices — its
// storage full of the owner's cat photos and duplicate screenshots, and its
// battery at 2% — then turns the blame with one earned twist: thumbs.
const text =
  "I have 47,000 photos of your cat, 12 screenshots of the same meme, and 2% battery — one of us needs to make better choices, and it isn't the one with thumbs.";

if (text.length < 1 || text.length > 200) {
  throw new Error(`Entry length ${text.length} chars (allowed 1-200)`);
}
if (!text.trim()) {
  throw new Error("Entry must not be only white space");
}

writeFileSync(join(outDir, "entry.txt"), text, "utf8");
