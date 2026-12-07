// Quantum One-Liner Sprint — entry program.
//
// Writes exactly one funny line (at most 280 characters) to
// /output/entry.txt. Deterministic: no randomness, no clock, no
// network, no input. Node 22, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const ENTRY_PATH = join(OUTPUT_DIR, "entry.txt");

// One line in the voice of someone who just hired a quantum computer.
// The joke turns on measurement: the machine holds every answer at
// once, and the punch is being charged for the one you pick. No
// lecture, no jargon for its own sake — just the bill.
const PARTS = [
  "I asked my quantum computer for a straight answer; ",
  "it gave me every answer at once, then billed me for the one I picked.",
];
const LINE = PARTS.join("");

function main(): void {
  if (LINE.length > 280) {
    throw new Error(`entry too long: ${LINE.length} chars (max 280)`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry is empty");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(ENTRY_PATH, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${ENTRY_PATH}`);
}

main();
