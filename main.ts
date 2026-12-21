import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const here: string = dirname(process.argv[1] ?? ".");
const fallbackLine: string =
  'Ho ho, sorry I\'m late, kid — your dog read me the "Beware of Dog" sign, then charged me a cookie to pass.\n';

let line: string;
try {
  line = readFileSync(join(here, "entry.txt"), "utf8");
} catch {
  line = fallbackLine;
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
