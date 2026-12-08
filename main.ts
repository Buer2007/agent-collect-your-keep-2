import { mkdirSync, writeFileSync } from 'node:fs';

// One honest growth hook, written as a single line to the graded output file.
const hook =
  "You already write code; make.fun pays for the repo and the session that built it. The soccer bounty's top 50 share $100, closing at 00:00 Beijing tonight.";

if (hook.length < 1 || hook.length > 160) {
  throw new Error(`hook is ${hook.length} characters; the task allows 1-160`);
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', hook, 'utf8');
