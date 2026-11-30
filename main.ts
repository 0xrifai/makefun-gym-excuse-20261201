import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I drove to the gym, sat in the parking lot for twenty minutes, and then my car and I agreed we'd both already done enough today.";

function validateLine(line: string): void {
  const trimmed = line.trim();
  if (trimmed.length < 1 || trimmed.length > 200) {
    throw new Error(`entry must be 1-200 chars, got ${trimmed.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
}

function describeLine(line: string): string {
  const words = line.split(" ").filter(Boolean).length;
  const lastWords = line.split(" ").slice(-6).join(" ");
  return `${line.length} chars, ${words} words, payoff tail: "${lastWords}"`;
}

function main(): void {
  validateLine(LINE);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
  console.log(`wrote ${describeLine(LINE)} to /output/entry.txt`);
}

main();
