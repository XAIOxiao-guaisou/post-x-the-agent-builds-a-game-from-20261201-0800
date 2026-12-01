// Entry for the make.fun bounty "The agent builds a game from one prompt"
// (post-x-the-agent-builds-a-game-from-20261201-0800), Node 22, standard library only.
//
// The entry is the X post itself: a 30-second video of an AI coding agent building
// a tiny browser game (NEON DODGE) from one prompt, ending with make.fun's referral
// end card carrying the entrant's code. This program does the one thing the harness
// asks of it: it copies POST.json from the repository root to /output/POST.json,
// where the gate reads the post's address. It writes nothing else about the post;
// the house reads the post and its counts from X itself.
//
// Run locally the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POST.json');
const target = join(OUTPUT_DIR, 'POST.json');

mkdirSync(OUTPUT_DIR, { recursive: true });

const raw = readFileSync(source, 'utf8');
const post = JSON.parse(raw) as { url?: unknown };
if (
  typeof post.url !== 'string' ||
  !/^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+/.test(post.url)
) {
  console.error('POST.json does not name an X post address (https://x.com/<handle>/status/<id>)');
  process.exit(1);
}

// The copy is byte for byte, so the grader's two runs write identical output.
copyFileSync(source, target);
