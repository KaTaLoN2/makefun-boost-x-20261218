// Entry program for the 18 Dec 2026 make.fun Boost X round.
// Reads POSTS.json, sanity-checks the listed quote posts, and emits
// a stable summary the judges can reproduce byte for byte.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR || '.';
const targetDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(join(sourceDir, 'POSTS.json'), 'utf8'));
} catch {
  fail('POSTS.json is missing or is not valid JSON');
}

const list = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(list) || list.length === 0 || list.length > 4) {
  fail('expected between one and four post addresses');
}

const addressShape = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/([0-9]+)$/;
const owners = new Set<string>();
const seenIds = new Set<string>();
const cleaned: string[] = [];

for (const item of list) {
  if (typeof item !== 'string') fail('each entry must be a string address');
  const address = item.trim();
  const parts = addressShape.exec(address);
  if (!parts) fail(`unrecognised post address: ${address}`);
  if (parts[2].length < 10) fail(`post id too short: ${address}`);
  owners.add(parts[1].toLowerCase());
  if (seenIds.has(parts[2])) fail(`duplicate post id: ${parts[2]}`);
  seenIds.add(parts[2]);
  cleaned.push(address);
}

if (owners.size !== 1) fail('every post must share a single author');
const author = [...owners][0];
if (author === 'makefunai') fail('the boosted account cannot boost itself');

mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, 'POSTS.json'), JSON.stringify({ posts: cleaned }, null, 2) + '\n');
const summary = {
  round: 'boost-x-daily-20261218-2000',
  author,
  total: cleaned.length,
  posts: cleaned,
};
writeFileSync(join(targetDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
console.log(`validated ${cleaned.length} post(s) by @${author} for ${summary.round}`);
