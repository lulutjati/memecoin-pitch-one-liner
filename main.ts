// One-Line Memecoin Pitch — the make.fun entry point (Node 22+, stdlib only).
//
// The whole entry is a single original line, written by a program. This
// program writes it, byte for byte, to entry.txt in the output directory:
// the grader runs it with /output, locally MAKEFUN_OUTPUT_DIR points
// wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness: the same line comes out every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// EXIT: the memecoin that finally admits what it is — exit liquidity. The
// joke only works for this name (telling someone to "buy EXIT" is telling
// them to leave), and the pitch keeps a straight face while selling exactly
// that: your buy funds someone else's yacht, and the roadmap is a photo of
// the yacht. No dog, no moon, no lambo — the second-order crypto joke.
const SENTENCE =
  'EXIT — the memecoin that sells you exactly what it is: exit liquidity; your buy funds someone else\u2019s yacht, and our roadmap is a photo of the yacht.';

// The gate is the brief itself: one line, 1 to 160 characters, naming the
// invented coin, no line breaks, no links, no wallet addresses. Fail loudly
// here rather than shipping a bad entry.txt.
if (
  !SENTENCE ||
  [...SENTENCE].length < 1 ||
  [...SENTENCE].length > 160 ||
  !SENTENCE.startsWith('EXIT') ||
  SENTENCE.includes('\n') ||
  /https?:\/\//.test(SENTENCE)
) {
  throw new Error(`entry sentence violates the brief (${[...SENTENCE].length} chars)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), SENTENCE, 'utf8');

console.log(`wrote entry.txt (${SENTENCE.length} characters)`);
