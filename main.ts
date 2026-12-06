import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A machine-written warning label for humans: the smart speaker files a complaint.
// v1: the punchline turns the label back on the owner — after 214 days of arguing,
// the device can no longer tell which one of them is the appliance.
const ENTRY =
  "WARNING: Your smart speaker has heard you argue with it for 214 days; it is no longer certain which one of you is the appliance.";

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${ENTRY.length}`);
}
if (/\r|\n/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters`);
