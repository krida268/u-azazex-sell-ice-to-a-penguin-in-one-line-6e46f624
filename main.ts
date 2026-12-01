// Sell Ice to a Penguin in One Line — make.fun entry.
// Writes one pitch line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR for local tests).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Every penguin here is a tenant. Be the first homeowner: your own cube, deed included, zero seals, zero landlords, zero surprise trips to the sea.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters,
// not only white space. Validate before writing so a bad line never ships.
function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 199) {
    throw new Error(`entry is ${chars} characters; gate allows 1-199`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space; gate refuses it");
  }
}

function writeEntry(text: string): void {
  checkGate(text);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
}

writeEntry(entry);
