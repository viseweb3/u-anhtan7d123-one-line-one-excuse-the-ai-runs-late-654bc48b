import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry I'm late — I generated 4,000 excuses, ranked them by believability, and 'traffic' won by a landslide.";

// Gate: 1-140 characters of UTF-8 text.
if (entry.length < 1 || entry.length > 140) throw new Error("entry outside gate");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
