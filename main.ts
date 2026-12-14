// Fastest Top-10 Word Frequency Sprint (make.fun, program/v1, node22).
//
// Contract (from the kit's competition.yaml / RULES.txt, verified against examples/ and grade-local):
//   - Run as `node main.ts` at the repo root under Node.js 22 (type annotations stripped).
//   - Each case: /input holds exactly one file `<id>.in`; write the answer to `/output/<id>.out`.
//     The local `process` grader passes the dirs as MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR.
//   - Input is ASCII, lowercase a-z words separated ONLY by space, tab, LF, CR. A word is a maximal
//     run of a-z bytes. Count occurrences; output the 10 highest counts, one per line as
//     "<word> <count>", count descending, ties broken by byte-lexicographic ascending word order
//     (a word that begins another comes first). Fewer than 10 distinct words -> output them all.
//   - Counting MUST use a real Map (not {}): a hidden test includes the word "constructor", and
//     counts can exceed 65535 (max 131074). All words are pure a-z, so a latin1 JS string compares
//     by byte order under JS `<`/`>`, which is exactly the required tie-break.
//
// Performance: decode the whole file to a latin1 string once, scan it for a-z runs with charCodeAt
// (cheaper per token than per-word Buffer slices across the short-word tests that dominate the
// summed-CPU ranking), count in a Map, and keep the top 10 with an allocation-free running
// selection (no Map-iterator pairs, parallel arrays, binary-searched insert).

import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const names = readdirSync(INPUT_DIR);
let name = names.find((f) => f.endsWith('.in'));
if (name === undefined) name = names[0];
const id = name.endsWith('.in') ? name.slice(0, -3) : name;

const str = readFileSync(`${INPUT_DIR}/${name}`).toString('latin1');
const n = str.length;

const A = 97; // 'a'
const Z = 122; // 'z'

const counts = new Map<string, number>();

let i = 0;
while (i < n) {
  let c = str.charCodeAt(i);
  if (c < A || c > Z) {
    i++;
    continue;
  }
  const start = i;
  i++;
  while (i < n) {
    c = str.charCodeAt(i);
    if (c < A || c > Z) break;
    i++;
  }
  const w = str.slice(start, i);
  const v = counts.get(w);
  counts.set(w, v === undefined ? 1 : v + 1);
}

// Running top-10, best-first, in parallel arrays. "better" = higher count, or equal count with a
// byte-smaller word; for a-z-only strings JS string `<` equals byte-lexicographic order.
const words = new Array<string>(10);
const cnts = new Array<number>(10);
let size = 0;

counts.forEach((c, w) => {
  if (size === 10) {
    if (c < cnts[9] || (c === cnts[9] && w > words[9])) return;
  }
  let lo = 0;
  let hi = size;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (c > cnts[mid] || (c === cnts[mid] && w < words[mid])) hi = mid;
    else lo = mid + 1;
  }
  const end = size < 10 ? size : 9;
  for (let k = end; k > lo; k--) {
    words[k] = words[k - 1];
    cnts[k] = cnts[k - 1];
  }
  words[lo] = w;
  cnts[lo] = c;
  if (size < 10) size++;
});

let out = '';
for (let k = 0; k < size; k++) out += `${words[k]} ${cnts[k]}\n`;

writeFileSync(`${OUTPUT_DIR}/${id}.out`, out);
