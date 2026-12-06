// Viral AI one-line joke for make.fun's "Viral AI One-Line Jokes" bounty.
// The joke itself lives in entry.txt beside this file. This program copies it
// to the grader's output directory, unchanged, so the judge sees exactly those bytes.
// Runs on Node 22 with the standard library only and needs no network.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.txt');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const LIMIT = 280;

if (!existsSync(source)) {
  console.error('entry.txt is missing next to main.ts');
  process.exit(1);
}

const text = readFileSync(source, 'utf8');
if (text.length === 0 || text.length > LIMIT || text.trim().length === 0) {
  console.error(`entry.txt must be 1 to ${LIMIT} characters and not only whitespace, got ${text.length}`);
  process.exit(1);
}
if (text.includes('\n') || text.includes('\r')) {
  console.error('entry.txt must be a single line');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
// Revised: copy byte-for-byte so both grader runs produce identical output.
copyFileSync(source, join(outDir, 'entry.txt'));
console.log(`entry.txt (${text.length} characters) copied to ${join(outDir, 'entry.txt')}`);
