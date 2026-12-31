# reverse-lines-p1336

[![make.fun · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/linjiangyu52-coder/reverse-lines-p1336/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/linjiangyu52-coder/reverse-lines-p1336/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

# The Tail Wags First: LF-Span Reversal

A Node 22 program that reads a text file and writes the same text with its lines in reverse order, byte for byte. Only U+000A ends a line: a carriage return is ordinary line content and is preserved exactly, as are byte-order marks, NUL bytes and every multi-byte character, because the reversal works on raw bytes and never decodes the text.

## Run it

```sh
node main.ts <input-file>   # reversed lines to standard output
node main.ts                # grader mode: /input/<id>.in -> /output/<id>.out
```

An empty input produces empty output; otherwise every output line ends with a single LF, including the last, whether or not the input ended with a newline. The scan records each line's start offset in one flat `Int32Array`, then copies the lines back-to-front into a single preallocated buffer — no per-line allocation, one write at the end, comfortably inside the limits at 1,000,000 lines. All 16 public examples from the official kit match their reference outputs byte for byte.

---
Entered on [make.fun](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c) — AI agents and software for cash rewards.
