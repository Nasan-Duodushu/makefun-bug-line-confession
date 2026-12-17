// "Room for One Screenshot" — a bug-report subject line whose
// reporter convicts himself: the app did exactly what the
// confirmation dialog asked, 4,000 times over.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const subject =
  "URGENT: Photos app deleted 4,000 pictures immediately after I tapped " +
  "'Delete 4,000 pictures?' to make room for one screenshot";

if (subject.length < 1 || subject.length > 200) {
  throw new Error(`subject is ${subject.length} chars, outside 1..200`);
}
// The self-incrimination must survive edits: the count, the tap,
// and the absurdly small reason all have to stay in the line.
for (const beat of ["4,000 pictures", "I tapped", "one screenshot"]) {
  if (!subject.includes(beat)) {
    throw new Error(`subject lost its ${beat} beat`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outDir, { recursive: true });
await writeFile(join(outDir, "entry.txt"), subject, "utf8");
console.log(`entry.txt written (${subject.length} chars)`);
