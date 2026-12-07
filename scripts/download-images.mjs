// Download source files from Wikimedia Commons (one request at a time, with
// a polite delay) and record their metadata for IMAGE_SOURCES.md.
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { imageManifest } from './image-manifest.mjs';

const UA = 'GreatNorthernWarEdu/1.0 (educational school project; https://github.com/Brevnocar)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Editorial attribution for files whose Commons metadata is thin.
const overrides = {
  'lesnaya-nattier': {
    artist: 'Жан-Марк Натье',
    date: '1717',
    desc: '«Сражение при Лесной». Государственный музей изобразительных искусств им. А. С. Пушкина.',
  },
  'narva-map-1883': {
    artist: 'Хромолитография Иванова',
    date: '1883',
    desc: 'Карта битвы под Нарвой в 1700 г.',
  },
  'lesnaya-plan-1883': {
    artist: 'Русское историческое издание',
    date: '1883',
    desc: 'План сражения при деревне Лесной в 1708 году.',
  },
  'poltava-plan-1895': {
    artist: 'Русское историческое издание',
    date: '1895',
    desc: 'План Полтавской битвы 1709 года.',
  },
  'poltava-map-1911': {
    artist: 'Русская историческая картография',
    date: '1911',
    desc: 'Карта Полтавского сражения.',
  },
  'peter-nattier': {
    artist: 'Неизвестный художник по оригиналу Жан-Марка Натье',
    date: '1717',
    desc: 'Портрет Петра I. Государственный Эрмитаж.',
  },
};

mkdirSync('_downloads', { recursive: true });
const rows = [];
for (const item of imageManifest) {
  const url =
    'https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=2200&titles=' +
    encodeURIComponent(item.title);
  let j;
  for (let attempt = 1; attempt <= 4; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    const text = await res.text();
    try {
      j = JSON.parse(text);
      break;
    } catch {
      console.log('retry', item.key, 'attempt', attempt, text.slice(0, 60));
      await sleep(5000 * attempt);
    }
  }
  const page = Object.values(j?.query?.pages ?? {})[0];
  if (!page || !page.imageinfo) {
    console.log('MISSING', item.key, item.title);
    continue;
  }
  const info = page.imageinfo[0];
  const m = info.extmetadata ?? {};
  const strip = (s) => (s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const meta = {
    key: item.key,
    title: item.title,
    page: info.descriptionurl,
    width: info.width,
    height: info.height,
    license: strip(m.LicenseShortName?.value),
    licenseUrl: strip(m.LicenseUrl?.value),
    artist: strip(m.Artist?.value),
    date: strip(m.DateTimeOriginal?.value),
    desc: strip(m.ImageDescription?.value),
    objectName: strip(m.ObjectName?.value),
    ...overrides[item.key],
  };
  const source = info.width > 2200 ? info.thumburl.split('?')[0] : info.url.split('?')[0];
  const ext = source.split('.').pop().toLowerCase();
  const file = `_downloads/${item.key}.${ext}`;
  rows.push({ ...meta, source, file });
  if (existsSync(file)) {
    console.log('cached', item.key);
    continue;
  }
  for (let attempt = 1; attempt <= 4; attempt++) {
    const res = await fetch(source, { headers: { 'User-Agent': UA } });
    if (res.ok) {
      const buf = Buffer.from(await res.arrayBuffer());
      writeFileSync(file, buf);
      console.log('saved', item.key, (buf.length / 1024).toFixed(0) + 'KB');
      break;
    }
    console.log('dl retry', item.key, res.status);
    await sleep(4000 * attempt);
  }
  await sleep(2200);
}
writeFileSync('scripts/image-data.json', JSON.stringify(rows, null, 2));
console.log('done', rows.length);
