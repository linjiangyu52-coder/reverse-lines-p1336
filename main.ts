// The Tail Wags First: LF-Span Reversal
//
// Reads a text file and writes its lines in reverse order, byte for byte.
// Only U+000A ends a line: a carriage return (or any other character) is
// ordinary line content and is copied exactly where it was. The work is
// done on raw bytes, never on decoded text, so multi-byte characters,
// byte-order marks and NUL bytes all survive untouched, and no chunk
// boundary can split a character.
//
// Two ways in, same reversal:
//   node main.ts <path>   read <path>, write the reversed lines to stdout
//   node main.ts          grader mode: read the single /input/<id>.in
//                         file, write /output/<id>.out
//
// An empty input produces empty output. Otherwise every output line is
// followed by a single LF, including the last one, whether or not the
// input ended with a newline.
//
// Speed: one indexOf scan records each line's start offset in a flat
// Int32Array (at most 1,000,000 lines, so 4 MiB), then the lines are
// copied back-to-front into one preallocated output buffer. No per-line
// allocation, no quadratic list surgery, one write at the end.

import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";

const LF = 0x0a;

/** Reverse the LF-separated lines of `data`, returning a new Buffer. */
function reverseLines(data: Buffer): Buffer {
  const len = data.length;
  if (len === 0) return Buffer.alloc(0);

  // First pass: count lines so the offset table is allocated once.
  // A trailing LF terminates the last line; it does not start a new one.
  let lineCount = 0;
  for (let i = data.indexOf(LF); i !== -1; i = data.indexOf(LF, i + 1)) {
    lineCount++;
  }
  const endsWithLf = data[len - 1] === LF;
  if (!endsWithLf) lineCount++;

  // starts[k] is the byte offset where line k begins. The sentinel
  // starts[lineCount] makes every line's end starts[k+1] - 1: it is len
  // when the file ends with LF (last line ends just before that LF) and
  // len + 1 when it does not (last line runs to the very end).
  const starts = new Int32Array(lineCount + 1);
  let k = 0;
  let lineStart = 0;
  for (let i = data.indexOf(LF); i !== -1; i = data.indexOf(LF, i + 1)) {
    starts[k++] = lineStart;
    lineStart = i + 1;
  }
  if (!endsWithLf) starts[k++] = lineStart;
  starts[lineCount] = endsWithLf ? len : len + 1;

  // Output size: same bytes, plus one LF if the input lacked a final one.
  const out = Buffer.alloc(len + (endsWithLf ? 0 : 1));
  let pos = 0;
  for (let j = lineCount - 1; j >= 0; j--) {
    const s = starts[j];
    const e = starts[j + 1] - 1;
    if (e > s) data.copy(out, pos, s, e);
    pos += e - s;
    out[pos++] = LF;
  }
  return out;
}

function main(): void {
  const arg = process.argv[2];
  if (arg) {
    process.stdout.write(reverseLines(readFileSync(arg)));
    return;
  }
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const inputs = readdirSync(inputDir).filter((name) => name.endsWith(".in"));
  if (inputs.length !== 1) {
    throw new Error(`expected exactly one *.in file in ${inputDir}, found ${inputs.length}`);
  }
  const id = inputs[0].slice(0, -3);
  const data = readFileSync(`${inputDir}/${inputs[0]}`);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(`${outputDir}/${id}.out`, reverseLines(data));
}

main();
