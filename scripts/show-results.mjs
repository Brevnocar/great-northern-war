import { readFileSync } from 'node:fs';
const d = JSON.parse(readFileSync('scripts/commons-results.json', 'utf8'));
for (const g of d) {
  console.log('\n## ' + g.q);
  if (g.error) console.log('ERR', g.error);
  for (const i of g.items || []) {
    console.log(`- ${i.title} | ${i.w}x${i.h} | ${i.license} | ${i.date} | ${i.desc?.slice(0, 110)}`);
  }
}
