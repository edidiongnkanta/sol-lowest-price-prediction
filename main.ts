import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const text =
  "Next 24h SOL low: $57.80 — two consecutive lows near $59 leave support exposed; a failed bounce could sweep stops below $58.58.";

if (text.length < 1 || text.length > 180 || /[\r\n]/.test(text)) {
  throw new Error("Entry text must be a single line of 1 to 180 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), `${text}\n`, "utf8");
