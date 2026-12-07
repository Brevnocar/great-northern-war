// Minimal static server for the built site. It reproduces how GitHub Pages
// serves the project: everything lives under /great-northern-war/, and unknown
// deep links fall back to 404.html (which is a copy of the SPA shell).
//
// Usage: node scripts/serve-dist.mjs [port]

import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';

const PORT = Number(process.argv[2] || 4173);
const ROOT = resolve(process.cwd(), 'dist');
const BASE = '/great-northern-war';
const FALLBACK = '404.html';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.json': 'application/json; charset=utf-8',
  '.ico': 'image/x-icon',
};

async function send(res, file, status = 200) {
  const body = await readFile(file);
  res.writeHead(status, {
    'content-type': types[extname(file)] || 'application/octet-stream',
    'cache-control': 'no-cache',
  });
  res.end(body);
}

const server = createServer(async (req, res) => {
  let pathname = decodeURIComponent((req.url || '/').split('?')[0]);
  if (!pathname.startsWith(BASE)) {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('Not found outside base path');
    return;
  }

  const relative = pathname.slice(BASE.length).replace(/^\/+/, '');
  const target = normalize(join(ROOT, relative));

  try {
    if (!target.startsWith(ROOT)) throw new Error('escape');
    const info = await stat(target);
    if (info.isDirectory()) {
      await send(res, join(target, 'index.html'));
      return;
    }
    await send(res, target);
    return;
  } catch {
    // Unknown path: GitHub Pages returns 404.html, which boots the SPA.
    try {
      await send(res, join(ROOT, FALLBACK), 404);
    } catch {
      res.writeHead(500);
      res.end('Missing build');
    }
  }
});

server.listen(PORT, () => {
  console.log(`serving dist at http://localhost:${PORT}${BASE}/`);
});
