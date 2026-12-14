// The Funniest One-Line Late Excuse
// Writes one single-sentence excuse to entry.txt in the output directory.
// Gate: UTF-8 text of 1 to 160 characters, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late: I arrived at 8:50, saw the empty meeting room, assumed I'd been fired, and went home to process it over toast.";

// The file holds the line plus one trailing newline; both count toward the gate.
const payload = LINE + "\n";

function check(text: string): void {
  if (!/^[\x20-\x7e\n]+$/.test(text)) {
    throw new Error("entry must be plain ASCII");
  }
  const body = text.endsWith("\n") ? text.slice(0, -1) : text;
  if (body.includes("\n") || body.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (body.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const chars = [...text].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry must be 1-160 characters including newline, got ${chars}`);
  }
}

check(payload);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, payload, "utf8");

// Verify after write: read back and require an exact byte-for-byte match.
const written = readFileSync(outPath, "utf8");
check(written);
if (written !== payload) {
  throw new Error("verify failed: written entry does not match the intended line");
}

console.log(`wrote ${[...written].length} characters to ${outPath}`);
