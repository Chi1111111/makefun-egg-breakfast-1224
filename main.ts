import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const line =
  "Fry the egg in chilli crisp until the edges lace and crisp, then slide it onto hot buttered toast — runny yolk, salty heat and crunch in three minutes.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const fallbackDir = resolve("./output");

function prepareOutputDir(): string {
  try {
    mkdirSync(outputDir, { recursive: true });
    return outputDir;
  } catch {
    mkdirSync(fallbackDir, { recursive: true });
    return fallbackDir;
  }
}

if (line.length >= 180) {
  throw new Error(`Line is too long: ${line.length} characters (limit: under 180)`);
}
if (line.includes("\n")) {
  throw new Error("Entry must be a single line");
}
if (/https?:\/\/|www\.|#/.test(line)) {
  throw new Error("Entry must not contain URLs or hashtags");
}
if (line.trim() !== line || !line.endsWith(".")) {
  throw new Error("Entry must be one clean sentence with no stray whitespace");
}

const targetDir = prepareOutputDir();
const target = join(targetDir, "output.txt");
writeFileSync(target, `${line}\n`, "utf8");

const written = readFileSync(target, "utf8").trimEnd();
if (written !== line) {
  throw new Error("Written output does not match the entry line");
}

console.log(line);
console.log(`Wrote ${target} (${line.length} characters, one line).`);
