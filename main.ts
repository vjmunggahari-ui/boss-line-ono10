import { existsSync, mkdirSync, writeFileSync } from "node:fs";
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
writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
