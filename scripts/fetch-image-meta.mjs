import { writeFileSync } from 'node:fs';

const UA = 'GreatNorthernWarEdu/1.0 (educational school project; https://github.com/Brevnocar)';
const titles = [
  'File:Battle of Narva 1700.JPG',
  'File:Victory at Narva.jpg',
  'File:Karl XII vid slaget vid Narva.jpg',
  "File:Beleg en ontzet van Narva, 1700 Plan de Narva, Assiegé par 80000 Moscovites, qui furent attaqués et d'effaits dans leurs lignes par Charles XII, Roy de Suede le 30 Novembre 1700 (titel op object) Le, RP-P-OB-83.034-150.jpg",
  'File:Peter I by Kneller.jpg',
  'File:Boris P.Sheremetev by anonymous (1710, Kuskovo).jpg',
  'File:Иллюстрация к статье «Кроа-де-Крои, Карл-Евгений, герцог». Военная энциклопедия Сытина (Санкт-Петербург, 1911-1915).jpg',
  'File:Knötel IV, 29.jpg',
  'File:Battle of Lesnaya.jpg',
  'File:Battle of Lesnaya 1708 by Larmessin.jpg',
  'File:Battle of Lesnaya 2.png',
  'File:Adam Ludvig Lewenhaupt.jpg',
  'File:Peter the Greate in Battle of Poltava.jpg',
  'File:Battle of Poltava 1709.PNG',
  'File:Lomonosov Poltava 1762 1764.jpg',
  'File:Russian map of the battle of Poltava 1709.jpg',
  'File:John Simon, Portrait of Alexander Menshikov, Hermitage Museum ERG-14498.jpg',
  'File:Rehnskiöld.jpg',
  'File:Ivan Mazepa 3.png',
  'File:David von Krafft - Charles XII of Sweden.jpg',
  'File:Silvestre Augustus II of Poland with the ribbon.jpg',
  'File:Nystad Unterzeichnung 1721.jpg',
  'File:Poltava battlefield museum diorama.jpg',
  'File:Poltava battle.jpg',
];

const chunks = [];
for (let i = 0; i < titles.length; i += 20) chunks.push(titles.slice(i, i + 20));
const all = [];
for (const chunk of chunks) {
  const url =
    'https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=2200&titles=' +
    encodeURIComponent(chunk.join('|'));
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  const j = await res.json();
  for (const p of Object.values(j.query?.pages ?? {})) {
    const i = p.imageinfo?.[0] ?? {};
    const m = i.extmetadata ?? {};
    const strip = (s) => (s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    all.push({
      title: p.title,
      w: i.width,
      h: i.height,
      page: i.descriptionurl,
      url: (i.url || '').split('?')[0],
      thumb: (i.thumburl || '').split('?')[0],
      desc: strip(m.ImageDescription?.value),
      artist: strip(m.Artist?.value),
      date: strip(m.DateTimeOriginal?.value),
      license: m.LicenseShortName?.value,
      licenseUrl: m.LicenseUrl?.value,
      credit: strip(m.Credit?.value),
      objectName: strip(m.ObjectName?.value),
    });
  }
  await new Promise((r) => setTimeout(r, 2500));
}
writeFileSync('scripts/image-meta.json', JSON.stringify(all, null, 2));
console.log('saved', all.length);
