import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Count, buy this SPF 5000 sunscreen: dawn becomes just bad lighting, so brunch, beach selfies, and a blood-bank run no longer end in ash.";

const trimmed = text.trim();
const characterCount = [...trimmed].length;
if (characterCount < 1 || characterCount > 199) {
  throw new Error("Entry must be 1-199 characters.");
}
if (trimmed.includes("\n") || trimmed.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (text !== trimmed) {
  throw new Error("Entry must not have leading or trailing whitespace.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", trimmed + "\n", "utf8");
console.log(trimmed);
