// Vibe Check — entry program.
//
// Writes exactly one line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Node standard library only; offline; deterministic.
//
// The line is the whole entry. It names the vibe this very codebase
// gives off: a single file, main.ts, that writes one line to
// /output/entry.txt and exits — no dependencies, no config, no
// ceremony. The joke lands because it is literally true of the code
// sitting next to it in this repo.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text itself. Keep it a single line of 1..199 characters:
// the gate rejects anything else, so check the count before changing it.
const TEXT =
  "This codebase is one file named main.ts that writes a single line to /output/entry.txt and then leaves — the vibe of a coworker who closes exactly one ticket and has never once joined the standup.";

const MAX_CHARS = 199;

function validate(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > MAX_CHARS) {
    throw new Error(
      `entry.txt must be 1..${MAX_CHARS} characters, got ${points}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry.txt must not start or end with whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  return points;
}

function main(): void {
  const points = validate(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
  console.log(`wrote entry.txt (${points} characters)`);
}

main();
