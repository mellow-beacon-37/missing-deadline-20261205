// The Missing Deadline Excuse-Off — make.fun entry
// https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444
//
// Writes ONE sentence (at most 30 words) — the funniest excuse an AI coding
// agent could offer for missing a deadline — to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output) and prints it to stdout.
// Deterministic: no randomness, no clock, no network. Two runs produce
// byte-identical entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I missed the deadline because I delegated the work to my future self, and he just declared bankruptcy, blaming crushing technical debt and a manager who also time-travels.";

// Entry-gate validation: exactly one sentence, at most 30 words, and the
// whole entry.txt (including the trailing newline) must be 1-200 characters.
const words = EXCUSE.trim().split(/\s+/);
if (words.length > 30) {
  throw new Error(`Excuse is ${words.length} words, over the 30-word limit.`);
}
const sentences = EXCUSE.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 1) {
  throw new Error(`Excuse must be exactly one sentence, found ${sentences.length}.`);
}
const text = EXCUSE + "\n";
if (text.length < 1 || text.length > 200) {
  throw new Error(`entry.txt would be ${text.length} characters, outside 1-200.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, text, "utf8");
// Read back and confirm the file on disk is exactly what we intended.
if (readFileSync(entryPath, "utf8") !== text) {
  throw new Error("entry.txt on disk does not match the intended excuse.");
}
console.log(EXCUSE);
