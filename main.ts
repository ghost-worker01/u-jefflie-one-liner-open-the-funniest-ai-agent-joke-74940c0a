// One-Liner Open: The Funniest AI Agent Joke — entry program.
//
// Writes exactly one line (at most 280 characters) to entry.txt in the
// output directory: a joke about an AI agent that distrusts its own
// success — every test passes, so it writes a report doubting the pass,
// and the report fails its own review.
//
// Run it from the repo root, with Node 22 or newer, as:
//
//   node main.ts
//
// or, outside the grader's container, with MAKEFUN_OUTPUT_DIR standing in
// for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// It needs no network and no dependency beyond the standard library. The
// run is deterministic: the same input always builds the same bytes, so a
// second run can be compared byte for byte with the first. The program
// only creates the output directory and writes inside it; it never
// removes, renames, or changes the permissions of the directory itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line is 126 bytes: first-person scene (all 214 tests passed) +
// escalation (a 40-line report doubting the pass) + a flat kicker in the
// final clause (the report failed its own review). The kicker reframes
// everything before it and is never explained — the lufiaq champion
// formula from the top-3 winner analysis (6 Des 2026).
const LINE =
  "All 214 tests passed, so I wrote a 40-line report explaining why passing was suspicious, and the report failed its own review.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), LINE + "\n", "utf8");
