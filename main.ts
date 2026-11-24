// "The Mouse Stayed for Breakfast"
// A house cat leaves a one-star review of its human.
//
// What happened, as the cat tells it: at 3am it did the generous thing
// and brought its human a mouse. The human, instead of thanking the
// hunter, screamed. The mouse — the prey, the gift itself — turned out
// to be the polite one: it stayed for breakfast. So the review lands as
// a real one-star complaint, except the customer is the cat and the
// "staff" is the human, who fails the only test that mattered.
//
// Writing choices:
// - Deadpan the whole way: no winking, no exclamation marks. The comedy
//   lives in the flat tone plus one impossible detail (3am delivery).
// - The punchline is the final sentence. It reframes everything before
//   it: the mouse was never the problem; the human's manners were.
// - 87 characters, one line, no trailing newline, so the text reads as
//   a single review-body line wherever it is pasted.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry itself — the only string that matters in this file.
const REVIEW =
  "One star. I brought him a mouse at 3am and he screamed. The mouse stayed for breakfast.";

// Competition rules for a one-line entry.
const MAX_CHARS = 200;
const MIN_CHARS = 1;

/** Every rule the entry must satisfy before we write anything. */
function checkSingleLine(text: string): void {
  if (text.split("\n").length !== 1) {
    throw new Error("entry must be exactly one line");
  }
}

function checkNoCarriageReturn(text: string): void {
  if (text.includes("\r")) {
    throw new Error("entry must not contain a carriage return");
  }
}

function checkLength(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${text.length}`,
    );
  }
}

function checkNotBlank(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

const VALIDATORS: Array<(text: string) => void> = [
  checkSingleLine,
  checkNoCarriageReturn,
  checkLength,
  checkNotBlank,
];

function validate(text: string): void {
  for (const check of VALIDATORS) {
    check(text);
  }
}

/** Where the entry goes, from the runner's environment. */
function outputPath(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(outDir, "entry.txt");
}

function writeEntry(path: string, text: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text, "utf8");
}

/** Guard against a truncated or altered write. */
function verifyWritten(path: string, expected: string): void {
  const onDisk = readFileSync(path, "utf8");
  if (onDisk !== expected) {
    throw new Error("entry.txt on disk does not match the review");
  }
}

function main(): void {
  validate(REVIEW);
  const path = outputPath();
  writeEntry(path, REVIEW);
  verifyWritten(path, REVIEW);
  console.log(`wrote ${REVIEW.length}-char review to ${path}`);
}

main();
