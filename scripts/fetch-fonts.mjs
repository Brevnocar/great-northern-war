// Self-host the three typefaces (Cyrillic + Latin subsets only).
import { mkdirSync, writeFileSync } from 'node:fs';

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';
const families = [
  ['Cormorant Garamond', 'CormorantGaramond', 'ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600'],
  ['Golos Text', 'GolosText', 'wght@400;500;600;700'],
  ['JetBrains Mono', 'JetBrainsMono', 'wght@400;500'],
];

mkdirSync('src/assets/fonts', { recursive: true });
mkdirSync('_fonts', { recursive: true });
const cssParts = [];

for (const [family, stub, axis] of families) {
  const url = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family).replace(/%20/g, '+')}:${axis}&display=swap`;
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  const css = await res.text();
  if (!res.ok) {
    console.log('CSS FAIL', family, res.status, css.slice(0, 120));
    continue;
  }
  const blocks = css.split('@font-face').slice(1);
  for (const block of blocks) {
    const style = /font-style:\s*(\w+)/.exec(block)?.[1] ?? 'normal';
    const weight = /font-weight:\s*(\d+)/.exec(block)?.[1] ?? '400';
    const range = /unicode-range:\s*([^;]+);/.exec(block)?.[1] ?? '';
    const src = /src:\s*url\(([^)]+)\)/.exec(block)?.[1];
    if (!src) continue;
    let subset = null;
    if (range.includes('U+0400') || range.includes('U+0301')) subset = 'cyrillic';
    else if (range.includes('U+0000')) subset = 'latin';
    if (!subset) continue;
    const file = `${stub}-${style}-${weight}-${subset}.woff2`;
    const bin = await fetch(src, { headers: { 'User-Agent': UA } });
    const buf = Buffer.from(await bin.arrayBuffer());
    writeFileSync(`src/assets/fonts/${file}`, buf);
    console.log(file, (buf.length / 1024).toFixed(0) + 'KB');
    cssParts.push({ family, style, weight, subset, file, range });
  }
}
writeFileSync('scripts/fonts-data.json', JSON.stringify(cssParts, null, 2));
console.log('faces', cssParts.length);
