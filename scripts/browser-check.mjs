// Local visual/functional check with a real browser.
// Uses the Playwright installation that is already present on this machine
// (playwright-core + Chromium in %LOCALAPPDATA%\ms-playwright).
//
// Usage: node scripts/browser-check.mjs [--shots]
//
// It does not ship with the site: the site itself has no test dependency.

import { createRequire } from 'node:module';
import { existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const require = createRequire(import.meta.url);

const CANDIDATES = [
  'playwright-core',
  'C:/Users/Brevnocar/Desktop/Proekt3/petr-website/node_modules/playwright-core',
];

let chromium;
for (const id of CANDIDATES) {
  try {
    ({ chromium } = require(id));
    break;
  } catch {
    /* try next */
  }
}
if (!chromium) {
  console.error('playwright-core not found');
  process.exit(2);
}

const BASE = process.env.BASE_URL || 'http://localhost:4173/great-northern-war/';
const SHOTS = process.argv.includes('--shots');
const SHOT_DIR = resolve(process.cwd(), '_shots');

if (SHOTS && !existsSync(SHOT_DIR)) mkdirSync(SHOT_DIR);

const BATTLES = ['narva', 'lesnaya', 'poltava'];
const SUBPAGES = ['', '/background', '/battle', '/aftermath', '/people', '/map', '/quiz'];

const routes = [
  '/',
  '/timeline',
  '/sources',
  ...BATTLES.flatMap((slug) => SUBPAGES.map((sub) => `/${slug}${sub}`)),
  '/this-route-does-not-exist',
];

const viewports = [
  { name: '2560', width: 2560, height: 1440 },
  { name: '1920', width: 1920, height: 1080 },
  { name: '1600', width: 1600, height: 900 },
  { name: '1366', width: 1366, height: 768 },
  { name: '768', width: 768, height: 1024 },
  { name: '390', width: 390, height: 844 },
  { name: '375', width: 375, height: 812 },
  { name: '360', width: 360, height: 800 },
];

const problems = [];

function note(kind, route, viewport, detail) {
  problems.push({ kind, route, viewport, detail });
}

const browser = await chromium.launch();

for (const vp of viewports) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  let consoleErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => consoleErrors.push(`pageerror: ${err.message}`));

  for (const route of routes) {
    consoleErrors = [];
    const url = `${BASE.replace(/\/$/, '')}${route}`;
    const response = await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
    const status = response ? response.status() : 0;
    const expected = route === '/this-route-does-not-exist' ? 404 : 200;
    if (status !== expected) note('http', route, vp.name, `status ${status}`);

    await page.waitForTimeout(350);

    // h1 present
    const h1 = await page.locator('h1').first().count();
    if (h1 === 0) note('h1', route, vp.name, 'no h1');

    // horizontal overflow
    const overflow = await page.evaluate(() => {
      const doc = document.documentElement;
      const wide = [...document.querySelectorAll('body *')]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.right > window.innerWidth + 1.5;
        })
        .slice(0, 3)
        .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)}`);
      return { scroll: doc.scrollWidth - window.innerWidth, wide };
    });
    if (overflow.scroll > 1) note('hscroll', route, vp.name, `+${overflow.scroll}px ${overflow.wide.join(' | ')}`);

    // broken images
    if (route !== '/this-route-does-not-exist') {
      const broken = await page.evaluate(() =>
        [...document.images]
          .filter((img) => img.currentSrc && img.naturalWidth === 0)
          .map((img) => img.currentSrc.split('/').pop()),
      );
      if (broken.length) note('image', route, vp.name, broken.join(', '));
    }

    if (consoleErrors.length) note('console', route, vp.name, consoleErrors.slice(0, 3).join(' ~ '));

    // capture a few key screens
    if (SHOTS && ['/', '/narva', '/poltava/battle', '/poltava/quiz', '/sources'].includes(route)) {
      const file = `${vp.name}${route === '/' ? '-home' : route.replace(/\//g, '-')}.png`;
      await page.screenshot({ path: resolve(SHOT_DIR, file), fullPage: route === '/' ? false : true });
    }
  }

  await context.close();
}

await browser.close();

const grouped = new Map();
for (const p of problems) {
  const key = `${p.kind}::${p.route}::${p.detail}`;
  if (!grouped.has(key)) grouped.set(key, { ...p, viewports: [] });
  grouped.get(key).viewports.push(p.viewport);
}

if (!grouped.size) {
  console.log(`OK: ${routes.length} routes x ${viewports.length} viewports, no problems.`);
} else {
  console.log(`Found ${grouped.size} distinct problems:`);
  for (const value of grouped.values()) {
    console.log(`- [${value.kind}] ${value.route} @ ${value.viewports.join(',')} :: ${value.detail}`);
  }
  process.exitCode = 1;
}
