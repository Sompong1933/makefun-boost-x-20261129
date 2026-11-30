// Entry program for a make.fun boost-posts bounty (Node 22, standard library only).
//
// The entry itself is four posts on X, all from @popsovia633, each one quoting a
// different one of make.fun's newest posts on x.com/makefunai, with make.fun (or
// @makefunai) and the play code makefun-duck-orca-salmon in each post's own words.
// This program does the only thing the bounty asks of code: it copies POSTS.json
// from the repository root to /output/POSTS.json and exits 0. The house reads the
// post addresses from POSTS.json in the repository, then reads each post's reposts,
// quotes and likes from X and scores them (2 points per repost and per quote,
// 1 per like, summed over the four posts). Nothing this program writes is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in
// for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
  // Confirm the copy is a usable posts list before reporting success.
  const listed = JSON.parse(readFileSync(join(OUTPUT_DIR, 'POSTS.json'), 'utf8')) as { posts?: unknown };
  if (!Array.isArray(listed.posts) || listed.posts.length === 0) {
    throw new Error('POSTS.json holds no posts');
  }
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
