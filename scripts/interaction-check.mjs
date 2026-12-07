// Interaction check: navigation, mobile menu, quiz, lightbox, tabs.
// Run with the local static server on http://localhost:4173/great-northern-war/

import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);

let chromium;
for (const id of [
  'playwright-core',
  'C:/Users/Brevnocar/Desktop/Proekt3/petr-website/node_modules/playwright-core',
]) {
  try {
    ({ chromium } = require(id));
    break;
  } catch {
    /* next */
  }
}

const BASE = process.env.BASE_URL || 'http://localhost:4173/great-northern-war';
const results = [];
function check(name, ok, detail = '') {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' :: ' + detail : ''}`);
}

const browser = await chromium.launch();

// ---------- desktop: nav, tabs, quiz, lightbox ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));

  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  check('home h1', (await page.locator('h1').first().innerText()).includes('СЕВЕРНАЯ'));

  // top nav to Poltava
  await page.getByRole('navigation', { name: 'Основная навигация' }).getByText('Полтава').click();
  await page.waitForURL('**/poltava');
  check('nav to /poltava', page.url().endsWith('/poltava'));

  // section tab
  await page.getByRole('navigation', { name: 'Разделы сражения' }).getByText('Сражение').click();
  await page.waitForURL('**/poltava/battle');
  check('tab to /poltava/battle', page.url().endsWith('/poltava/battle'));
  check('battle content', (await page.locator('h2').first().innerText()).length > 3);

  // in-page anchor from the aside
  const firstAnchor = page.locator('aside nav a').first();
  if (await firstAnchor.count()) {
    const href = await firstAnchor.getAttribute('href');
    await firstAnchor.click();
    await page.waitForTimeout(500);
    check('aside anchor scrolls', page.url().includes(href ?? '#'));
  }

  // quiz flow
  await page.goto(`${BASE}/poltava/quiz`, { waitUntil: 'networkidle' });
  const option = page.locator('button:has-text("27 июня (8 июля) 1709")').first();
  await option.click();
  await page.waitForTimeout(400);
  check('quiz shows explanation', await page.getByText('пояснение').first().isVisible());

  for (let i = 0; i < 10; i += 1) {
    const next = page.getByRole('button', { name: /Следующий вопрос|Показать результат/ });
    if (!(await next.count())) break;
    await next.first().click();
    await page.waitForTimeout(160);
    // answer the current question if options are visible
    const opts = page.locator('[aria-label="Варианты ответа"] button');
    if (await opts.count()) {
      await opts.first().click();
      await page.waitForTimeout(160);
    }
  }
  const scoreVisible = await page.getByText('результат').first().isVisible().catch(() => false);
  check('quiz reaches result', scoreVisible);
  const restart = page.getByRole('button', { name: /Пройти заново/ });
  check('quiz restart button', (await restart.count()) > 0);
  if (await restart.count()) {
    await restart.click();
    await page.waitForTimeout(300);
    check('quiz restarts', await page.getByText('01 / 10').first().isVisible());
  }

  // lightbox
  await page.goto(`${BASE}/narva/battle`, { waitUntil: 'networkidle' });
  await page.evaluate(() => window.scrollTo(0, 1400));
  await page.waitForTimeout(700);
  const figButton = page.locator('figure button').first();
  if (await figButton.count()) {
    await figButton.click();
    await page.waitForTimeout(500);
    const dialog = page.getByRole('dialog');
    check('lightbox opens', await dialog.isVisible());
    await page.keyboard.press('Escape');
    await page.waitForTimeout(400);
    check('lightbox closes on Escape', !(await dialog.isVisible().catch(() => false)));
  }

  // reading progress grows on scroll
  const before = await page.evaluate(() => {
    const bar = document.querySelector('header > div[aria-hidden="true"]');
    return bar ? getComputedStyle(bar).transform : '';
  });
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.6));
  await page.waitForTimeout(400);
  const after = await page.evaluate(() => {
    const bar = document.querySelector('header > div[aria-hidden="true"]');
    return bar ? getComputedStyle(bar).transform : '';
  });
  check('reading progress updates', before !== after, `${before} -> ${after}`);

  check('no page errors (desktop)', errors.length === 0, errors.join(' | '));
  await ctx.close();
}

// ---------- mobile: menu ----------
{
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Открыть меню' }).click();
  await page.waitForTimeout(500);
  const menu = page.locator('#mobile-menu');
  check('mobile menu opens', await menu.isVisible());
  check('body locked while menu open', (await page.evaluate(() => document.body.style.overflow)) === 'hidden');
  await menu.getByRole('link', { name: 'Лесная' }).click();
  await page.waitForURL('**/lesnaya');
  await page.waitForTimeout(600);
  check('mobile menu navigates and closes', !(await menu.isVisible().catch(() => false)));
  check('body unlocked', (await page.evaluate(() => document.body.style.overflow)) === '');

  // mobile tab bar scrolls horizontally inside its own box
  const tabOverflow = await page.evaluate(() => {
    const nav = document.querySelector('nav[aria-label="Разделы сражения"]');
    const box = nav?.parentElement;
    return box ? { client: box.clientWidth, scroll: box.scrollWidth } : null;
  });
  check('tabs scroll inside container', !!tabOverflow && tabOverflow.scroll > tabOverflow.client);

  // footer credit present
  const footer = (await page.locator('footer').innerText()).replace(/\s+/g, ' ');
  check('footer credit', footer.includes('© 2026 · Северная война · Учебный проект · 8В · Иван Демидов'), footer.slice(0, 120));
  await ctx.close();
}

// ---------- direct deep link (fresh context, no router history) ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
  const page = await ctx.newPage();
  const resp = await page.goto(`${BASE}/lesnaya/quiz`, { waitUntil: 'networkidle' });
  check('deep link status 200', resp?.status() === 200, String(resp?.status()));
  check('deep link renders quiz', await page.getByText('01 / 10').first().isVisible());
  await ctx.close();
}

await browser.close();

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
if (failed.length) process.exitCode = 1;
