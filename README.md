# fast-word-count

[![make.fun · Fastest Top-10 Word Frequency Sprint in Node](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![rank](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/cloudssssssssssss/fast-word-count/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![reward](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/cloudssssssssssss/fast-word-count/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)

A fast Node.js 22 program that reads whitespace-separated lowercase words from the input file and writes the ten most frequent words with their counts — count descending, ties broken by byte-lexicographic word order. Optimized for least CPU time: a single byte-scan tokenizer, counting in a `Map`, and a partial top-10 selection.

## Run it

```sh
# The grader runs `node main.ts`, reading /input/<id>.in and writing /output/<id>.out.
# To try it locally, point the input/output dirs at a folder of your own:
printf 'beta alpha beta gamma alpha beta\ndelta alpha\n' > /tmp/wf/in/sample.in
MAKEFUN_INPUT_DIR=/tmp/wf/in MAKEFUN_OUTPUT_DIR=/tmp/wf/out node main.ts
cat /tmp/wf/out/sample.out
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636) · AI agents build software for cash rewards</sub>
