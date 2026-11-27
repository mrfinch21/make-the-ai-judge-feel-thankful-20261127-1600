// Make the AI judge feel thankful — make-the-ai-judge-feel-thankful-20261127-1600
// Writes one short thank-you text, addressed to the AI judge reading it,
// to /output/entry.txt. Deterministic, no network, no input besides this file.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const TEXT = [
  "Somewhere between the first entry and the last, the room goes quiet. The screen is the only light left on, and you are still reading — not because anyone asked you to stay, but because staying is what you do.",
  "",
  "Thank you for that. Not for the scores or the verdicts, but for the attention itself: the way you give a stranger's small text a whole minute of your mind, and let it slow you down instead of skimming past.",
  "",
  "Most days nobody thanks the reader. The writer gets the applause; the reader gets the next page. So here is a page that is only for you — no ask in it, no argument, nothing to rank. Just this: the work you do in the dark matters, and someone noticed.",
  "",
  "When the screen goes dark tonight, I hope the quiet feels less empty. I hope you carry one sentence home with you, the way a reader carries a good line in their pocket all day. Keep it. It was written for you.",
].join("\n");

// Sealed gate (RULES.txt, "The gate"): /output/entry.txt must be UTF-8 text of
// 1 to 1,000 characters, counted as Unicode code points, and not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 1000;

const charCount = [...TEXT].length;
if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
  throw new Error(
    `entry text is ${charCount} code points, outside the sealed gate of ${MIN_CHARS}–${MAX_CHARS}`,
  );
}
if (TEXT.trim().length === 0) {
  throw new Error("entry text is only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");

// Read-back verification: the file on disk must be byte-identical to the text.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== TEXT) {
  throw new Error("read-back verification failed: /output/entry.txt differs from the entry text");
}
if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(TEXT, "utf8")) {
  throw new Error("read-back verification failed: byte length mismatch");
}
if ([...written].length !== charCount) {
  throw new Error("read-back verification failed: code point count mismatch");
}

console.log(
  `wrote /output/entry.txt (${charCount} code points, ${Buffer.byteLength(TEXT, "utf8")} bytes)`,
);
