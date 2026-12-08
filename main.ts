// One Bold Line: Crypto and AI Predictions for 2027
// Writes a single bold, checkable prediction to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const PREDICTION =
  "In 2027, AI agents will pay each other in stablecoins for compute, data and subtasks, and the first agent-to-agent invoice above $1 million will settle without a human touching the payment.";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

function selfCheck(line: string): string | null {
  if (line.length < 1 || line.length > 200) {
    return `length ${line.length} is outside the 1-200 character gate`;
  }
  if (line.includes("\n") || line.includes("\r")) {
    return "prediction must be a single line";
  }
  if (line.trim().length === 0) {
    return "prediction must not be only whitespace";
  }
  if (/https?:\/\//.test(line)) {
    return "prediction must not contain a URL";
  }
  if (!/AI/i.test(line) || !/stablecoin|crypto|bitcoin|token/i.test(line)) {
    return "prediction must mention both AI and crypto";
  }
  return null;
}

const problem = selfCheck(PREDICTION);
if (problem) {
  console.error(`self-check failed: ${problem}`);
  process.exit(1);
}

try {
  mkdirSync(OUT_DIR, { recursive: true });
} catch (err) {
  console.error(`could not create ${OUT_DIR}: ${err}`);
  process.exit(1);
}

try {
  writeFileSync(OUT_FILE, PREDICTION, "utf8");
} catch (err) {
  console.error(`could not write ${OUT_FILE}: ${err}`);
  process.exit(1);
}

console.log(`wrote ${PREDICTION.length} characters to ${OUT_FILE}`);
