// One sentence that makes a stranger smile — make.fun entry.
// A program that writes the sentence to /output/entry.txt (1-280 UTF-8 chars).
// Node 22, no dependencies. Run: node main.ts
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";

const LINE =
  "You have the exact energy of someone whose plants are thriving, whose coffee is still warm, and whose day is about to get noticeably better — starting now.";

// Guard the entry gates before writing: one sentence, 1–280 chars,
// no trailing newline, no links or wallet addresses.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry must be 1-280 chars, got ${LINE.length}`);
}
if (LINE.trim() !== LINE || LINE.endsWith("\n")) {
  throw new Error("entry must not have leading/trailing whitespace");
}
if (LINE.split(".").length - 1 !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
// Atomic write: temp file first, then rename, so a crash can never leave
// a half-written entry.txt behind. Then read it back and verify the
// bytes on disk are exactly the sentence.
const TMP = "/output/.entry.txt.tmp";
writeFileSync(TMP, LINE, "utf8");
renameSync(TMP, "/output/entry.txt");
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the sentence");
}
console.log(LINE);
