import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Three ingredients, restaurant result: patience does the seasoning.
const entry =
  "Bone-in chicken thighs, lemon, garlic: cold pan, skin down, untouched 12 minutes till shatter-crisp; flip, baste in fat with lemon and smashed garlic. Serve hot.";

const chars = [...entry].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry must be 1-160 characters, got ${chars}`);
}
if (!entry.trim()) {
  throw new Error("entry must not be only white space");
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be one line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${chars} characters to ${join(outputDir, "entry.txt")}`);
console.log(entry);
