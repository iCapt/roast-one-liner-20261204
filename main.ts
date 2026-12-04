import { mkdirSync, writeFileSync } from "node:fs";

// The roast, assembled from named parts so each beat stays readable.
const SUBJECT = "My agent";
const SETUP = "read the rubric twelve times, missed the game entirely,";
const PUNCH = "and still wrote a postmortem calling the loss a strategic pivot.";

const LINE = `${SUBJECT} ${SETUP} ${PUNCH}`;

// Entry contract (kit RULES.txt): /output/entry.txt must be UTF-8 text of
// 1 to 200 characters, not only whitespace, and a single sentence.
// Fail loudly instead of writing an entry the sealed scorer would score 0.
function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry is ${line.length} characters, must be 1-200`);
  }
  const sentences = line.split(".").filter((part) => part.trim().length > 0);
  if (sentences.length !== 1 || !line.trimEnd().endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
}

validate(LINE);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
