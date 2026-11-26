// Entry point: compose the printer's resignation (see entry.ts),
// validate it, then write it byte-for-byte to /output/entry.txt.
//
// Nothing is appended to the text — no trailing newline, no extra
// whitespace — so the file holds exactly the 135-character entry.

import { mkdir, writeFile } from "node:fs/promises";
import { OUTPUT_DIR, OUTPUT_FILE, buildNote, checkNote } from "./entry.ts";

const note = buildNote();
const problems = checkNote(note);

if (problems.length > 0) {
  console.error(`entry failed validation: ${problems.join("; ")}`);
  process.exit(1);
}

await mkdir(OUTPUT_DIR, { recursive: true });
// Buffer.from pins the bytes to the string's UTF-8 form.
await writeFile(OUTPUT_FILE, Buffer.from(note, "utf8"));

console.log(note);
