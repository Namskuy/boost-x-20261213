// Boost X 20261213 entry program (Node 22, standard library only).
//
// The real entry is the four X posts named in POSTS.json at the repository
// root; this program's only job is to validate that file and copy it into
// the output directory so the grader can read it. Nothing printed here is
// scored — the house reads POSTS.json and counts reposts, quotes and likes
// on X itself.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sourcePath = join(botDir, 'POSTS.json');
const targetPath = join(outputDir, 'POSTS.json');

function fail(message: string): never {
  console.error(`boost-x-20261213: ${message}`);
  process.exit(1);
}

// Read and sanity-check POSTS.json before copying anything: it must parse
// as JSON and hold a "posts" array of 1-4 x.com status URLs.
let raw: string;
try {
  raw = readFileSync(sourcePath, 'utf8');
} catch (err) {
  fail(`cannot read ${sourcePath}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw!);
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  fail('POSTS.json must contain a "posts" array with 1 to 4 entries');
}
const seen = new Set<string>();
for (const post of posts as unknown[]) {
  if (typeof post !== 'string' || !/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(post)) {
    fail(`not an x.com status URL: ${String(post)}`);
  }
  // Each entry must name a distinct post; a repeated URL would waste a slot
  // and almost certainly means a copy-paste mistake in POSTS.json.
  if (seen.has(post)) {
    fail(`duplicate post URL in POSTS.json: ${post}`);
  }
  seen.add(post);
}

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourcePath, targetPath);
} catch (err) {
  fail(`cannot write ${targetPath}: ${(err as Error).message}`);
}

console.log(`boost-x-20261213: copied ${(posts as unknown[]).length} post URLs to ${targetPath}`);
