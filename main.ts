// One-Line Memecoin Pitch — make.fun bounty u-ninetynine99-n-one-line-memecoin-pitch-49a12b45
// Writes one original memecoin pitch to /output/entry.txt.
//
// $HITSNOOZE: backed 1:1 by the snooze button. The name is the minting
// mechanism — every alarm you dismiss mints ten — and the whitepaper is
// just you, asleep. Straight-face pitch, turn in the first half, 116 chars.
//
// Lessons applied (top5-lessons.md): concrete mechanism named in the first
// clause (snooze button, 1:1 backing, ten minted per dismissed alarm),
// turn lands before the midpoint, under ~120 chars, one concrete prop
// instead of a generic market joke.
//
// Deterministic: the same run always writes the same line.
// No network, no secrets, no input files — the line is authored here.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "$HITSNOOZE is backed 1:1 by the snooze button: every alarm you dismiss mints ten, and the whitepaper is you, asleep.";

const MAX_CHARS = 160;

// Code-point count, as the gate counts characters.
const length = [...LINE].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry line is ${length} characters, must be 1-${MAX_CHARS}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\t\r\n\x00-\x1f]/.test(LINE)) {
  throw new Error("entry must contain no tabs or control characters");
}
if (LINE.trim() !== LINE) {
  throw new Error("entry must not start or end with whitespace");
}
// One sentence: exactly one sentence terminator in the whole line, and it
// must be the final character. A second terminator anywhere else would
// split the pitch into two sentences. The "1:1" carries no terminator.
const terminators = LINE.match(/[.!?…]/g) ?? [];
if (terminators.length !== 1 || !/[.!?…]$/.test(LINE) || LINE.slice(0, -1).includes(".")) {
  throw new Error("entry must be exactly one sentence");
}
// The coin name must be in the pitch, and the pitch must name its backing.
if (!LINE.includes("$HITSNOOZE")) {
  throw new Error("entry must name the coin $HITSNOOZE");
}
if (LINE.split("$HITSNOOZE").length - 1 !== 1) {
  throw new Error("entry must name the coin exactly once");
}
if (LINE.includes("  ")) {
  throw new Error("entry must not contain double spaces");
}
if (!LINE.includes("snooze button")) {
  throw new Error("entry must name what backs the coin");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8"); // no trailing newline: file is exactly the line
console.log(`wrote ${length} chars to ${outPath}`);
