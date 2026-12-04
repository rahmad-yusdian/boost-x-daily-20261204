// Boost make.fun's newest posts on X: this program is the entry's runner, not the entry.
// The entry itself is the four quote posts listed in POSTS.json. All this program does is
// copy that list from the repository into the grader's output directory, so the house can
// read the posts and their counts. It runs on Node 22 with only the standard library.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POSTS.json');
const target = join(outputDir, 'POSTS.json');

if (!existsSync(source)) {
  console.error(`POSTS.json not found in ${botDir}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);
const listed = JSON.parse(readFileSync(target, 'utf8')).posts.length;
console.log(`Copied POSTS.json (${listed} posts) to ${target}`);
