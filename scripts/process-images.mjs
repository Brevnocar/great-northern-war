// Convert downloaded originals into responsive WebP files in public/images.
import sharp from 'sharp';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const data = JSON.parse(readFileSync('scripts/image-data.json', 'utf8'));
const heroes = new Set([
  'narva-cederstrom',
  'narva-karl-xii',
  'lesnaya-nattier',
  'poltava-caravaque',
  'poltava-mosaic',
]);

// Some scans include the gilded frame or a wide paper margin. Cropping it keeps
// the picture itself in focus on covers and in the gallery. Values are fractions
// of the original width/height.
const crops = {
  'poltava-caravaque': { left: 0.021, right: 0.025, top: 0.03, bottom: 0.027 },
};

const sizes = (key, width) => {
  const list = heroes.has(key) ? [720, 1200, 1800, 2400] : [520, 900, 1400];
  return [...new Set(list.filter((w) => w <= width))];
};

mkdirSync('public/images', { recursive: true });
const out = [];
for (const item of data) {
  const source = sharp(item.file, { failOn: 'none', limitInputPixels: false }).rotate();
  const meta = await source.metadata();
  let width = meta.width ?? item.width;
  let height = meta.height ?? item.height;
  let buffer;

  const crop = crops[item.key];
  if (crop) {
    const left = Math.round(width * crop.left);
    const top = Math.round(height * crop.top);
    const cropWidth = width - left - Math.round(width * crop.right);
    const cropHeight = height - top - Math.round(height * crop.bottom);
    buffer = await source.extract({ left, top, width: cropWidth, height: cropHeight }).toBuffer();
    width = cropWidth;
    height = cropHeight;
  }

  const widths = sizes(item.key, width);
  for (const w of widths) {
    const name = `${item.key}-${w}.webp`;
    const pipeline = buffer
      ? sharp(buffer)
      : sharp(item.file, { failOn: 'none', limitInputPixels: false }).rotate();
    await pipeline
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 76, effort: 5 })
      .toFile(`public/images/${name}`);
  }
  const ratio = +(height / width).toFixed(4);
  out.push({ ...item, width, height, ratio, widths });
  console.log(item.key, width + 'x' + height, widths.join(','));
}
writeFileSync('scripts/image-processed.json', JSON.stringify(out, null, 2));
