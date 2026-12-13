import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "You moved my approved leave, pinged me on the beach for a 'quick question,' then thanked 'the team' — the team was me, in swim shorts, on hotel Wi-Fi.";

if (text.length === 0 || text.length > 200) {
  throw new Error(`entry length ${text.length} violates 1-200 chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, text + "\n", "utf8");

const readBack = readFileSync(entryPath, "utf8");
if (readBack !== text + "\n") {
  throw new Error("read-back verification failed: entry.txt does not match entry text plus trailing newline");
}
const readBackText = readBack.endsWith("\n") ? readBack.slice(0, -1) : readBack;
if (readBackText.length === 0 || readBackText.length > 200) {
  throw new Error(`read-back length ${readBackText.length} violates 1-200 chars`);
}
