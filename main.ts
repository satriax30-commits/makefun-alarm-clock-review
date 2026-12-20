// Funniest One-Line Alarm Clock Review — make.fun
// Writes a single one-line review of the entrant's own alarm clock
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic: fixed text, no clock, no randomness, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Five stars: at 6:30 it shrieks so loud my dreams filed a noise complaint — and still lost.";

// Gate: 1–140 characters, not only whitespace (kit RULES.txt).
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, must be 1-140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
