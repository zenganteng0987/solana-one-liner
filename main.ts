// SPDX-License-Identifier: MIT
// The Solana One-Liner Open — writes the chosen one-liner to /output/entry.txt.
// No network, no arguments, exits 0. The line is a single-line pitch for the
// Solana network itself: sub-second arrival, thousands of transactions a
// second, each for less than a penny — no coin, no price, no promised return.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your money on Solana arrives before your thumb leaves the screen — thousands of transactions a second, for less than a penny each.";

// Gate self-check: the kit requires 1-200 characters, one line, not only
// whitespace. Fail loudly here instead of shipping an entry the gate refuses.
if ([...LINE].length < 1 || [...LINE].length > 200 || /\n/.test(LINE) || !LINE.trim()) {
  console.error(`entry line fails the gate: ${[...LINE].length} chars`);
  process.exit(1);
}

const dirs = new Set<string>(["/output"]);
const envDir = process.env.MAKEFUN_OUTPUT_DIR;
if (envDir) dirs.add(envDir);

for (const dir of dirs) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
  } catch {
    // Best effort per target: keep going so the other target still gets the file.
  }
}

console.log(`Wrote entry.txt (${[...LINE].length} chars)`);
