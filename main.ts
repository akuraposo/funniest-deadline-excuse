// "The elevator rotisserie chicken": I was on my way to send the work when
// the lift stopped between floors — with a stranger eating a whole chicken.
// One concrete detail, one surprise, spoken like a real person telling it.
// Writes the single-line excuse to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I was on my way to send it when the elevator stopped between floors with a man eating a whole rotisserie chicken.";
// The gate requires 1-120 UTF-8 characters, not only whitespace.
// Count code points (not UTF-16 units) so the check matches the gate.
const charCount = [...line].length;
if (charCount < 1 || charCount > 120 || !/\S/.test(line)) {
  throw new Error(`entry must be 1-120 characters, got ${charCount}: ${line}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
