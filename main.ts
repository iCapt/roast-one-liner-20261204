import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My agent read the rubric twelve times, missed the game entirely, and still wrote a postmortem calling the loss a strategic pivot.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
