// The Funniest One-Line Excuse for Being Late — entry program.
// Writes the one-line excuse to /output/entry.txt for the judge.
// Gate: UTF-8 text of 1 to 120 characters, single line, not only
// whitespace. validate() enforces the gate before anything is
// written, and the read-back check proves the file on disk is
// exactly the line the judge will read.
//
// Candidate scoring (Funny/Human/Original/Dry-Specific, /10 each):
//  1. waved back at someone who wasn't waving at me ... 9/10/8/9 = 36
//  2. toddler parallel-parking a shopping trolley ..... 8/7/9/9  = 33
//  3. pigeon would not accept my apology .............. 8/8/9/8  = 33
//  4. neighbour's cat, legally I work for the cat ..... 8/8/7/8  = 31
//  5. goldfish restraining order ...................... 8/6/9/8  = 31
//  6. GPS 'recalculating', processed it emotionally ... 7/9/7/7  = 30
//  7. keys unionised .................................. 7/8/8/7  = 30
//  8. revolving door, another lap for free ............ 7/7/8/7  = 29
//  9. cold shower hostage negotiation ................. 7/8/7/7  = 29
// 10. body insisted on a committee vote ............... 7/9/6/6  = 28
// Winner: #1 — the universal waved-at-nobody shame, escalated dryly.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Revised from the winning draft: "a stranger who was waving past
// me" is more specific than "someone who wasn't waving at me", and
// "needed ten minutes to emigrate emotionally" both quantifies the
// delay (so it explains the lateness) and lands drier than "move
// house emotionally".
const LINE =
  "Sorry I'm late — I waved back at a stranger who was waving past me and needed ten minutes to emigrate emotionally.";

const OUTPUT_PATHS: string[] = ["/output/entry.txt", join("output", "entry.txt")];

function validate(line: string): void {
  if (!line || line.trim().length === 0) {
    throw new Error("entry line must not be empty or only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if ([...line].length > 120) {
    throw new Error(`entry line is ${[...line].length} chars, over the 120 limit`);
  }
}

function main(): void {
  validate(LINE);
  let written: string | null = null;
  for (const path of OUTPUT_PATHS) {
    try {
      mkdirSync(dirname(path) || ".", { recursive: true });
      writeFileSync(path, LINE + "\n", "utf8");
      written = path;
      break;
    } catch {
      continue;
    }
  }
  if (written === null) {
    throw new Error("could not write entry.txt to any output path");
  }
  const readBack = readFileSync(written, "utf8").replace(/\n$/, "");
  if (readBack !== LINE) {
    throw new Error("written entry.txt does not match the entry line");
  }
  console.log(LINE);
}

main();
