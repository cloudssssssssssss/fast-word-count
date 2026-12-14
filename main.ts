// Fastest Top-10 Word Frequency Sprint (make.fun, program/v1, node22).
//
// Contract (from the kit's competition.yaml / RULES.txt, verified against examples/):
//   - Run as `node main.ts` at the repo root under Node.js 22 (type annotations stripped).
//   - Each case: /input holds exactly one file `<id>.in`; write the answer to `/output/<id>.out`.
//   - Input is ASCII, lowercase a-z words separated ONLY by space, tab, LF, CR. A word is a maximal
//     run of a-z bytes. Count occurrences; output the 10 highest counts, one per line as
//     "<word> <count>", count descending, ties broken by byte-lexicographic ascending word order
//     (a word that begins another comes first). Fewer than 10 distinct words -> output them all.
//   - Counting MUST use a real Map (not {}): a hidden test includes the word "constructor", and
//     counts can exceed 65535 (max 131074). All words are pure a-z, so a latin1 JS string compares
//     by byte order under JS `<`/`>`, which is exactly the required tie-break.
//
// Output comparison mode is "lines": trailing per-line whitespace and trailing empty lines are
// ignored and the last LF is optional, but we emit the canonical form with a trailing LF.

import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

// In the real sandbox the mounts are /input and /output; the local `process` driver passes them as
// MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR instead, so honour those and fall back to the mount paths.
const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const names = readdirSync(INPUT_DIR);
let name = names.find((f) => f.endsWith('.in'));
if (name === undefined) name = names[0];
const id = name.endsWith('.in') ? name.slice(0, -3) : name;

const buf = readFileSync(`${INPUT_DIR}/${name}`);
const n = buf.length;

const A = 97; // 'a'
const Z = 122; // 'z'

const counts = new Map<string, number>();

let i = 0;
while (i < n) {
  let c = buf[i];
  if (c < A || c > Z) {
    i++;
    continue;
  }
  const start = i;
  i++;
  while (i < n) {
    c = buf[i];
    if (c < A || c > Z) break;
    i++;
  }
  const w = buf.toString('latin1', start, i);
  const v = counts.get(w);
  counts.set(w, v === undefined ? 1 : v + 1);
}

// Partial top-10 selection. `top` is kept best-first; "better" = higher count, or equal count with a
// byte-smaller word. For a-z-only strings JS string `<` equals byte-lexicographic order.
const top: Array<[string, number]> = [];
for (const entry of counts) {
  const w = entry[0];
  const c = entry[1];
  const len = top.length;
  if (len === 10) {
    const worst = top[9];
    if (c < worst[1] || (c === worst[1] && w > worst[0])) continue;
  }
  let lo = 0;
  let hi = len;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    const m = top[mid];
    if (c > m[1] || (c === m[1] && w < m[0])) hi = mid;
    else lo = mid + 1;
  }
  top.splice(lo, 0, [w, c]);
  if (top.length > 10) top.pop();
}

let out = '';
for (let k = 0; k < top.length; k++) out += `${top[k][0]} ${top[k][1]}\n`;

writeFileSync(`${OUTPUT_DIR}/${id}.out`, out);
