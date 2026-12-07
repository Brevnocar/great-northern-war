// Regenerates SOURCES.md and IMAGE_SOURCES.md from the TypeScript data files,
// so the docs can never drift from what the site actually shows.
//
// Usage: node scripts/gen-docs.mjs

import { build } from 'esbuild';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const TMP = resolve(process.cwd(), '.tmp-docs');
rmSync(TMP, { recursive: true, force: true });
mkdirSync(TMP, { recursive: true });

await build({
  entryPoints: {
    images: 'src/data/images.ts',
    battles: 'src/data/battles.ts',
    sources: 'src/data/sources.ts',
  },
  outdir: TMP,
  bundle: true,
  format: 'esm',
  platform: 'node',
  logLevel: 'error',
  define: { 'import.meta.env.BASE_URL': '"/great-northern-war/"' },
});

const imagesModule = await import(pathToFileURL(resolve(TMP, 'images.js')).href);
const battlesModule = await import(pathToFileURL(resolve(TMP, 'battles.js')).href);
const sourcesModule = await import(pathToFileURL(resolve(TMP, 'sources.js')).href);

const { images } = imagesModule;
const { battleList } = battlesModule;
const { generalSources, sourceKinds } = sourcesModule;

const kindOrder = ['primary', 'book', 'article', 'encyclopedia', 'map', 'museum', 'image'];

function sourceLine(item) {
  const meta = [item.author, item.year, item.publisher].filter(Boolean).join(' · ');
  const link = item.url ? ` — ${item.url}` : '';
  const note = item.note ? `\n  - ${item.note}` : '';
  return `- **${item.title}** (${sourceKinds[item.kind]})${meta ? ` — ${meta}` : ''}${link}${note}`;
}

// ---------------------------------------------------------------- SOURCES.md
let sources = `# Источники

Библиография проекта «Северная война · 1700–1721». Файл сгенерирован из
\`src/data/*.ts\` скриптом \`node scripts/gen-docs.mjs\`: то, что здесь написано,
совпадает с тем, что видит читатель на странице «Источники».

Ссылки проверялись в декабре 2026 года. Часть бумажных изданий указана без URL —
они использовались в библиотечных или оцифрованных версиях.

---

## Общие работы о Северной войне

${generalSources.map(sourceLine).join('\n')}

---

`;

for (const battle of battleList) {
  sources += `## ${battle.name} · ${battle.year}\n\n`;
  sources += `${battle.dateHuman}. ${battle.result}.\n\n`;
  const groups = new Map();
  for (const item of battle.sources) {
    if (!groups.has(item.kind)) groups.set(item.kind, []);
    groups.get(item.kind).push(item);
  }
  for (const kind of kindOrder) {
    const list = groups.get(kind);
    if (!list) continue;
    sources += `### ${sourceKinds[kind]}\n\n${list.map(sourceLine).join('\n')}\n\n`;
  }
  sources += '---\n\n';
}

sources += `## Как различать факт и интерпретацию

- **Даты** даны по старому стилю с новым стилем в скобках, если это важно для
  понимания. Шведский календарь 1700–1712 годов отличался от обоих, поэтому в
  разделе о Полтаве отдельно указано ранение Карла XII «27 июня (8 июля) 1709».
- **Численность** сторон в источниках расходится: в тексте указаны диапазоны,
  а не одна «точная» цифра. Причины расхождений — разные способы считать
  нестроевых, гарнизоны, казаков и подкрепления.
- **Оценки** (кто виноват в поражении под Нарвой, насколько редуты решили исход
  Полтавы) прямо названы оценками и даны со ссылкой на историографическую
  традицию.
- **Изображения** XIX–XX веков не являются документами эпохи. Под каждой такой
  картиной стоит пометка о том, что это позднее историческое искусство.

## Ограничения

Проект учебный (8В класс), а не академическая монография. Он опирается на
перечисленные выше работы, но не претендует на исчерпывающий разбор
историографии. Электронные ссылки на старую версию сайта БРЭ могут быть
нестабильны.
`;

writeFileSync('SOURCES.md', sources, 'utf8');

// ---------------------------------------------------------- IMAGE_SOURCES.md
const entries = Object.values(images).sort((a, b) => a.key.localeCompare(b.key));

let imgs = `# Источники изображений

Все файлы скачаны с Wikimedia Commons (или из указанного музея), проверены
вручную и перекодированы в WebP в нескольких размерах. Оригиналы лежат
в \`_downloads/\`, готовые файлы — в \`public/images/\`.

Файл сгенерирован из \`src/data/images.ts\` скриптом \`node scripts/gen-docs.mjs\`.

- Всего изображений: **${entries.length}**
- Форматы: WebP, ширины ${[...new Set(entries.flatMap((i) => i.widths))].sort((a, b) => a - b).join(', ')} px
- Большинство работ созданы до 1918 года и находятся в общественном достоянии;
  исключения отмечены в колонке «Права».

| # | Файл (ключ) | Название | Автор | Дата | Собрание / место | Права | Источник |
|---|---|---|---|---|---|---|---|
`;

entries.forEach((image, index) => {
  const name = image.title.replace(/\|/g, '\\|');
  const artist = image.artist.replace(/\|/g, '\\|');
  imgs += `| ${index + 1} | \`${image.key}\` | ${name} | ${artist} | ${image.date} | ${image.place} | ${image.license} | [Commons](${image.source}) |\n`;
});

imgs += `
## Пояснения

- **Public domain** — срок авторского права истёк. Указание автора и собрания
  всё равно обязательно как элемент научной добросовестности.
- **CC BY-SA 3.0** — фотография мозаики М. В. Ломоносова «Полтавская баталия»
  (Serge Lachinov). Требует указания автора и сохранения лицензии.
- **CC0** — оцифровки музеев, переданные в общественное достояние.
- **Поздние картины.** «Нарва» А. Коцебу (1866), «Полтава» Л. Каравака (1718),
  «Лесная» Ж.-М. Натье (1717) и другие баталии — историческое искусство, а не
  репортаж с места событий. Это указано в подписях на сайте.
- **Схемы.** SVG-схемы сражений в \`src/components/BattleMap.tsx\` нарисованы для
  проекта по описаниям в литературе. Они подписаны как «современная учебная
  реконструкция» и не являются старинными картами.
- **Карта театра войны.** Основа — Natural Earth 1:50m (public domain),
  обработана скриптом \`scripts/build-map.mjs\`.
`;

writeFileSync('IMAGE_SOURCES.md', imgs, 'utf8');

rmSync(TMP, { recursive: true, force: true });
console.log(`SOURCES.md: ${generalSources.length + battleList.reduce((n, b) => n + b.sources.length, 0)} записей`);
console.log(`IMAGE_SOURCES.md: ${entries.length} изображений`);
