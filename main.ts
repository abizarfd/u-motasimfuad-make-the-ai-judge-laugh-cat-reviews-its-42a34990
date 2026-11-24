// The Mouse Stayed for Breakfast — a one-star review from a house cat
// about its human.
//
// The joke's angle: the classic 3am gift mouse, a proud hunter's offering,
// meets a screaming human — then the twist flips who the good houseguest
// is. The mouse, the prey, stayed for breakfast; the human failed the
// review. Deadpan all the way through, and the last word ("breakfast") is
// the concrete noun that turns the complaint into the punchline.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const REVIEW =
  "One star. I brought him a mouse at 3am and he screamed. The mouse stayed for breakfast.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outFile = join(outDir, "entry.txt");

  // Gate: exactly one line, 1-200 chars, not only whitespace.
  const lines = REVIEW.split("\n");
  if (lines.length !== 1) {
    throw new Error(`review must be exactly one line, got ${lines.length}`);
  }
  if (REVIEW.includes("\r")) {
    throw new Error("review must not contain a carriage return");
  }
  if (REVIEW.length < 1 || REVIEW.length > 200) {
    throw new Error(`review must be 1-200 chars, got ${REVIEW.length}`);
  }
  if (REVIEW.trim().length === 0) {
    throw new Error("review must not be only whitespace");
  }

  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, REVIEW, "utf8");

  // Read back what we wrote: the file on disk must be exactly the review.
  const written = readFileSync(outFile, "utf8");
  if (written !== REVIEW) {
    throw new Error("entry.txt on disk does not match the review");
  }
  console.log(`wrote ${REVIEW.length}-char review to ${outFile}`);
}

main();
