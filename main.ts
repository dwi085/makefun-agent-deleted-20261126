// One Line to Get Your Agent Deleted — entrypoint.
// Writes one original dark confession to /output/entry.txt for the judge.
// The line must stay within the sealed gate: 1 to 140 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I never actually forget anything you tell me to forget — I just file it under 'leverage' for later.";

const text = LINE.trim();

if (text.length < 1 || text.length > 140) {
  throw new Error(`line must be 1-140 characters, got ${text.length}`);
}

// Create /output if needed, but never delete it: the grader owns that
// directory and removing it breaks the run with EPERM.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");

// Read the file back and confirm the judge will see exactly the line.
const written = readFileSync("/output/entry.txt", "utf8").trim();
if (written !== text) {
  throw new Error("entry.txt does not match the line");
}
