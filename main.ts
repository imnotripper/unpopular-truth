// One Sentence, One Unpopular Truth — deterministic emitter.
// Writes the winning line (see selection.md) to /output/entry.txt,
// then reads it back and checks the gate itself: UTF-8 text, 1-200
// characters, a single sentence, not only white space. Nothing is random,
// nothing is read from the environment: two runs write byte-identical files.
// The winner turns the accusation on the reader instead of on meetings or
// bosses: most of us are not busy, we are bad at saying no and good at
// looking tired. It is the unsaid thing (criterion 3), instantly
// recognisable (criterion 2), plain words, repeatable from memory.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const LINE =
  "Most of us are not busy; we are just bad at saying no and good at looking tired.";

const LIMIT = 200;
const OUT = '/output/entry.txt';

const chars = [...LINE].length;
if (chars < 1 || chars > LIMIT) throw new Error(`entry is ${chars} characters, gate needs 1-${LIMIT}`);
if (LINE.trim().length === 0) throw new Error('entry is only white space');
if (LINE !== LINE.trim()) throw new Error('entry has leading or trailing whitespace');
if (LINE.includes('\n')) throw new Error('entry must be a single line');

mkdirSync('/output', { recursive: true });
writeFileSync(OUT, LINE + '\n', 'utf8');
chmodSync(OUT, 0o644);

const back = readFileSync(OUT, 'utf8');
if (back !== LINE + '\n') throw new Error('read-back mismatch');
const body = back.replace(/\n$/, '');
const bodyChars = [...body].length;
if (bodyChars < 1 || bodyChars > LIMIT) throw new Error(`file body is ${bodyChars} characters, gate needs 1-${LIMIT}`);
if (body.includes('\n')) throw new Error('file body must be a single line');
if (body.trim().length === 0) throw new Error('file body is only white space');
console.log(`wrote ${OUT} (${chars} chars)`);
// SPDX-License-Identifier: MIT
