// Indonesia in One Line — make.fun bounty entry.
// Writes one promotional line (at most 280 characters) to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = process.env.INDONESIA_ENTRY_OUTPUT ?? "/output/entry.txt";
const MAX_CHARACTERS = 280;

// Revised from the first draft: the reader now walks the scene in second
// person instead of reading a description of it, and every clause earns its
// place — one concrete sunrise (pink sand, dragons, warm surf) and a direct
// invitation to book the flight.
const LINE =
  "Come walk Komodo's pink-sand beach at sunrise, dragons ambling past like ancient landlords and turquoise surf warm at your ankles — Indonesia is one flight from the wildest morning of your life.";

function validateLine(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with white space");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  for (const character of line) {
    const code = character.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      throw new Error("entry must not contain control characters");
    }
  }
  const characters = [...line].length;
  if (characters < 1 || characters > MAX_CHARACTERS) {
    throw new Error(
      `entry must be 1 to ${MAX_CHARACTERS} characters, got ${characters}`,
    );
  }
}

function main(): void {
  validateLine(LINE);

  // Create the output directory if needed; never delete or recreate it,
  // because the grader may mount it as a volume.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });

  const bytes = Buffer.from(LINE, "utf8");
  writeFileSync(OUTPUT_PATH, bytes);

  const written = readFileSync(OUTPUT_PATH);
  if (!written.equals(bytes)) {
    throw new Error("read-back check failed: output bytes differ");
  }
  validateLine(written.toString("utf8"));

  console.log(
    `wrote ${[...LINE].length} characters (${bytes.length} bytes) to ${OUTPUT_PATH}`,
  );
}

main();
