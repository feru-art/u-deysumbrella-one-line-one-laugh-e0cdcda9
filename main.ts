// One Line, One Laugh — entry program.
//
// The whole entry is a single funny line. This program's only job is
// to place that line, exactly as written below, into the file the
// grader reads: /output/entry.txt. Nothing else is produced, and the
// line is written directly to its final path in one step so the
// output folder never holds temporary or hidden files.
//
// Gate recap for this competition: the file must be UTF-8 text of
// 1 to 140 characters, not only white space. The line below is plain
// ASCII, one line, well inside that limit, and it is written with no
// trailing newline so the byte count matches the text itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry line. It was picked from five candidate lines by local
// pairwise judging against the competition's published criteria:
// a funny one-line joke, a turn in the line itself, readable in one
// breath, fresh wording in plain words, landing on a single read.
const ENTRY_LINE =
  "I bring my neighbor cookies because his Wi-Fi password is taped to his fridge.";

// The grader reads this exact path. When the program is run outside
// the grading sandbox (for example during a local check), the caller
// may point ENTRY_OUTPUT_PATH at a scratch file instead; the default
// stays the competition path.
const OUTPUT_PATH = process.env.ENTRY_OUTPUT_PATH ?? "/output/entry.txt";

// Guard rails mirroring the gate, checked before anything is
// written. They exist so a careless edit to the line above fails
// loudly here instead of silently producing an invalid entry.
function checkLine(line: string): void {
  const characters = [...line].length;
  if (characters < 1 || characters > 140) {
    throw new Error(`entry line must be 1-140 characters, got ${characters}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  // The line is deliberately plain ASCII: every character then costs
  // exactly one byte, which keeps the entry small for the size
  // tie-break and removes any encoding surprise.
  for (const ch of line) {
    if (ch.codePointAt(0)! > 0x7f) {
      throw new Error("entry line must stay plain ASCII");
    }
  }
}

// Write the line straight to its destination. The parent folder is
// created when missing; the file itself is written in one direct
// call, with no staging file and no rename step.
function writeEntry(path: string, line: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line, "utf8");
}

// Entry point: validate, then write. Any failure throws, which makes
// the process exit non-zero so a broken run is never mistaken for a
// finished one.
function main(): void {
  checkLine(ENTRY_LINE);
  writeEntry(OUTPUT_PATH, ENTRY_LINE);
}

main();
