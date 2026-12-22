import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Whisk the egg with a spoonful of cottage cheese, cook it low in butter until just set, and finish with chili crisp: custardy, salty, and done before the toast pops.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, line, "utf8");
console.log(`Wrote ${line.length} characters to ${entryPath}`);
