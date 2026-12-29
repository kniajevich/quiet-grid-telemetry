import fs from "node:fs";
import { analyzeFrame } from "../core/analyzer.mjs";

const filePath = process.argv[2];
const strict = process.argv.includes("--strict");

if (!filePath || !fs.existsSync(filePath)) {
  console.error("usage: node cli/grid-cli.mjs <frames.ndjson|frame.json> [--strict]");
  process.exit(2);
}

const raw = fs.readFileSync(filePath, "utf8").trim();
const frames = raw.startsWith("[")
  ? JSON.parse(raw)
  : raw.startsWith("{")
    ? [JSON.parse(raw)]
    : raw.split(/\r?\n/).filter(Boolean).map((line) => JSON.parse(line));

const results = frames.map((frame) => ({
  node_id: frame.node_id ?? null,
  ts: frame.ts ?? null,
  ...analyzeFrame(frame)
}));

const hasFault = results.some((r) => r.status === "fault");
const hasWarn = results.some((r) => r.status === "warn");

process.stdout.write(JSON.stringify({ count: results.length, hasFault, hasWarn, results }, null, 2) + "\n");

if (hasFault) process.exit(1);
if (strict && hasWarn) process.exit(1);
process.exit(0);
