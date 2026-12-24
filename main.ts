import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The router takes corporate speak literally. That is the whole joke,
// built in two beats so the punchline stays glued to the very end:
// a weary setup, then the deadpan identity reveal and nothing after it.
const setup: string =
  "After your boss said 'let's take this offline' for the ninth time, I dropped the call.";
const punchline: string = "I am the offline.";
const excuse: string = `${setup} ${punchline}`;

// Mirror the sealed gate before writing: one non-blank line, 1-160 chars.
// If a future edit breaks the joke's shape, fail loudly instead of
// silently submitting an invalid entry.
const charCount: number = [...excuse].length;
if (charCount < 1 || charCount > 160) {
  throw new Error(`entry must be 1-160 characters, got ${charCount}`);
}
if (excuse.trim().length === 0 || /[\r\n]/.test(excuse)) {
  throw new Error("entry must be a single non-blank line");
}
if (!excuse.endsWith(punchline)) {
  throw new Error("punchline must land at the end");
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
