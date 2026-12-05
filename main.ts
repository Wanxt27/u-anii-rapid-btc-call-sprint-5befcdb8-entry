// Rapid BTC Call Sprint — one-line Bitcoin price call.
//
// The call: Bitcoin reclaims $48,000 by Dec 8. The reasoning behind it,
// kept here in the comments only — the output file holds just the line:
//   - BTC crashed intraday to $42,000 on 5 Dec 2026, down ~16% on the day
//     and ~19% on the week, below realized price (~$52,500).
//   - The flush liquidated $156M of longs, clearing out leverage.
//   - Spot buyers stepped in below $45,000 and price was already clawing
//     back above $45,000 from the $42k low.
//   - So the call is a bounce call: direction up, level $48,000,
//     timeframe by Dec 8, signalled by the leverage flush plus spot buying.
//     One committed sentence, no hedging in both directions.
//
// The program is deterministic: same input, same bytes, every run. It
// writes exactly one file, /output/entry.txt, and never deletes the
// output directory itself — only its known file, entry.txt, is removed
// before the fresh write.

import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single committed call — 144 characters, one line.
const ENTRY_LINE =
  "Bitcoin reclaims $48,000 by Dec 8: the flush to $42,000 liquidated " +
  "$156M of longs, clearing leverage while spot buyers stepped in " +
  "below $45,000.";

// The gate accepts 1 to 160 characters of text; the line sits inside it
// with room to spare, and the trailing newline is the file's line ending.
const MIN_CHARS = 1;
const MAX_CHARS = 160;

function main(): void {
  if (ENTRY_LINE.length < MIN_CHARS || ENTRY_LINE.length > MAX_CHARS) {
    throw new Error(
      `entry line is ${ENTRY_LINE.length} chars, outside the ${MIN_CHARS}-${MAX_CHARS} gate`,
    );
  }
  if (ENTRY_LINE.includes("\n")) {
    throw new Error("entry line must be a single line");
  }

  // The grader mounts the output directory at /output; a local run can
  // point elsewhere with OUTPUT_DIR so nothing outside the sandbox is
  // touched by accident.
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const outFile = join(outDir, "entry.txt");

  mkdirSync(outDir, { recursive: true });
  if (existsSync(outFile)) {
    rmSync(outFile);
  }
  writeFileSync(outFile, ENTRY_LINE + "\n", "utf8");

  // Read the file back and confirm what landed is exactly the line we
  // meant to write — a stale or partial write must fail loudly here,
  // not silently pass the gate with the wrong text.
  const written = readFileSync(outFile, "utf8");
  if (written !== ENTRY_LINE + "\n") {
    throw new Error("entry.txt does not match the intended call");
  }
  // Exactly one line: the gate judges a single line, so a second line
  // sneaking in (from a stale file or a bad join) must fail here.
  if (written.split("\n").filter((line) => line.length > 0).length !== 1) {
    throw new Error("entry.txt must hold exactly one line");
  }
}

main();
