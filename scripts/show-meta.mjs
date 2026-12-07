import { readFileSync } from 'node:fs';
const all = JSON.parse(readFileSync('scripts/image-meta.json', 'utf8'));
for (const i of all) {
  console.log(`\n${i.title}\n  ${i.w}x${i.h} | ${i.license} | ${i.date}\n  artist: ${i.artist}\n  desc: ${(i.desc || '').slice(0, 220)}\n  page: ${i.page}`);
}
