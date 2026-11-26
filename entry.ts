// The resignation note itself, kept apart from the file-writing code
// so the words can be checked without touching the filesystem.
//
// The printer's whole career, reduced to one sentence: the sheet
// count, the jam count, the missing gratitude, and the verdict.

export const EXPECTED_LENGTH = 135;

export const OUTPUT_DIR = "/output";
export const OUTPUT_FILE = "/output/entry.txt";

// Each clause is one beat of the complaint. Concatenated in order,
// with no separator, they form the entry verbatim.
export const CLAUSES: readonly string[] = [
  "After 41,209 sheets, ",
  "312 jams and zero thank-yous, ",
  "I quit: the paper stays in, ",
  "the ink stays out, ",
  "and you can explain that to the boss.",
];

export function buildNote(parts: readonly string[] = CLAUSES): string {
  let note = "";
  for (const part of parts) note += part;
  return note;
}

// Returns every problem found, so the caller can report them all at
// once instead of failing on the first one.
export function checkNote(note: string): string[] {
  const problems: string[] = [];
  if (note.length !== EXPECTED_LENGTH) {
    problems.push(`length is ${note.length}, expected ${EXPECTED_LENGTH}`);
  }
  if (/[\r\n]$/.test(note)) {
    problems.push("note must not end with a newline");
  }
  if (note !== note.trim()) {
    problems.push("note must not have leading or trailing whitespace");
  }
  const required = ["41,209 sheets", "312 jams", "I quit:", "to the boss."];
  for (const phrase of required) {
    if (!note.includes(phrase)) problems.push(`missing phrase: ${phrase}`);
  }
  return problems;
}
