import { mkdirSync, writeFileSync } from "node:fs";

// One sentence stating an unpopular food opinion (max 180 characters).
const LINE =
  "Butter should be grateful the bread basket lets it sit there, because cold butter contributes nothing but grease to bread that was already perfect.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE);
