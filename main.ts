// Boost make.fun's newest posts on X (2026-12-18 round).
// Validates POSTS.json: 1-4 quote/reply posts from one public X account,
// then writes a deterministic summary to the output directory.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(botDir, 'POSTS.json'), 'utf8');
const data = JSON.parse(raw) as { posts?: unknown };
if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  console.error('POSTS.json must name between 1 and 4 posts');
  process.exit(1);
}

const pattern = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
const handles = new Set<string>();
const ids = new Set<string>();
for (const post of data.posts) {
  if (typeof post !== 'string') {
    console.error('every post must be a URL string');
    process.exit(1);
  }
  const match = pattern.exec(post.trim());
  if (!match) {
    console.error(`not an X post address: ${post}`);
    process.exit(1);
  }
  if (match[2].length < 10) {
    console.error(`post id looks too short: ${post}`);
    process.exit(1);
  }
  handles.add(match[1].toLowerCase());
  ids.add(match[2]);
}
if (handles.size !== 1) {
  console.error('all posts must come from one X account');
  process.exit(1);
}
if (handles.has('makefunai')) {
  console.error('posts must not be by @makefunai itself');
  process.exit(1);
}
if (ids.size !== data.posts.length) {
  console.error('posts must be distinct');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
const posts = (data.posts as string[]).map((p) => p.trim());
writeFileSync(join(outputDir, 'POSTS.json'), JSON.stringify({ posts }, null, 2) + '\n');
writeFileSync(
  join(outputDir, 'summary.json'),
  JSON.stringify(
    {
      bounty: 'boost-x-daily-20261218-2000',
      account: [...handles][0],
      count: posts.length,
      posts,
    },
    null,
    2,
  ) + '\n',
);
console.log(`ok: ${posts.length} post(s) from @${[...handles][0]}`);
