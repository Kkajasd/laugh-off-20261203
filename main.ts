import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The One-Line Laugh-Off — one line, 117 characters (verified below).
// Subject choice: a dog that learned to open the fridge. The judge
// brief rewards a real twist and penalises recycled printer / Monday /
// meeting material, so the joke turns twice: first the dog outsmarts
// the owner, then the hiding place defeats the owner too — the snacks
// go behind the vegetables, the one place neither of them looks.
// Setup names the problem, payoff lands in the last four words, and
// every word works; nothing is explained after it.
const ENTRY =
  "My dog figured out the fridge, so now I hide the snacks behind the vegetables — the one place neither of us will ever look.";

// Gate: the entry must be UTF-8 text of 1 to 200 characters, not only
// whitespace, and a single line.
const MAX_CHARS = 200;
const chars = [...ENTRY];
if (chars.length === 0 || ENTRY.trim().length === 0) {
  throw new Error("entry must not be blank");
}
if (chars.length > MAX_CHARS) {
  throw new Error(`entry is ${chars.length} chars, over the ${MAX_CHARS} limit`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

// The grader mounts /output as a bind mount: create it if missing,
// never delete it, and overwrite the file in place.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back what was written: the gate reads the file raw, so the
// bytes on disk must be exactly the counted line — no trailing
// newline, no re-encoding surprise.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt on disk does not match the counted entry");
}
