// One-off research helper: search Wikimedia Commons and dump candidates.
import { writeFileSync } from 'node:fs';

const UA = 'GreatNorthernWarEdu/1.0 (educational school project; https://github.com/Brevnocar)';
const queries = process.argv.slice(2);
const out = [];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

for (const q of queries) {
  const url =
    'https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=10&gsrsearch=' +
    encodeURIComponent(q) +
    '&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=800';
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  const text = await res.text();
  let j;
  try {
    j = JSON.parse(text);
  } catch {
    out.push({ q, error: text.slice(0, 200) });
    await sleep(3000);
    continue;
  }
  const pages = j.query?.pages ? Object.values(j.query.pages) : [];
  out.push({
    q,
    items: pages.map((p) => {
      const i = p.imageinfo?.[0] ?? {};
      const m = i.extmetadata ?? {};
      const strip = (s) => (s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      return {
        title: p.title,
        w: i.width,
        h: i.height,
        page: i.descriptionurl,
        url: (i.url || '').split('?')[0],
        desc: strip(m.ImageDescription?.value).slice(0, 220),
        artist: strip(m.Artist?.value).slice(0, 100),
        date: strip(m.DateTimeOriginal?.value).slice(0, 80),
        license: m.LicenseShortName?.value,
        credit: strip(m.Credit?.value).slice(0, 120),
      };
    }),
  });
  await sleep(1800);
}

writeFileSync('scripts/commons-results.json', JSON.stringify(out, null, 2));
console.log('saved', out.length, 'queries');
