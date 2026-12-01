// The Useless Invention Pitch Tank — entry program.
// Writes a single-line pitch (151 characters, ASCII) to /output/entry.txt
// and, for local verification, also to ./output/entry.txt.
// Node 22+, no dependencies, fully deterministic: same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PITCH =
  "Investors, meet the Umbrella That Opens Inward: it keeps the pavement perfectly dry while you get soaked. We're seeking $2 million for 10% of the rain.";

function writeEntry(targetDir: string): void {
  mkdirSync(targetDir, { recursive: true });
  writeFileSync(join(targetDir, "entry.txt"), PITCH, "utf8");
}

// Grader output path.
try {
  writeEntry("/output");
} catch (err) {
  console.error("error: could not write /output/entry.txt:", (err as Error).message);
  process.exit(1);
}

// Local verification copy (same bytes). Best effort only: the repo
// directory may be read-only in the grading sandbox, and a failure
// here must never fail the run after /output was written.
const here = dirname(fileURLToPath(import.meta.url));
try {
  writeEntry(join(here, "output"));
} catch {
  /* local copy only — ignore */
}

console.log(`wrote entry.txt (${[...PITCH].length} chars, ${Buffer.byteLength(PITCH, "utf8")} bytes)`);
