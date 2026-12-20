import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { startServer } from '../scripts/serve.mjs';
import { readFile } from 'node:fs/promises';
import { parseReadme } from '../scripts/catalog.mjs';
import { readmePages } from '../scripts/readme.mjs';
import { parseFragment } from 'parse5';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { mkdtemp, rm } from 'node:fs/promises';
import { collectPreviews } from '../scripts/previews.mjs';

const catalog = parseReadme(await readFile(new URL('../README.md', import.meta.url), 'utf8'));
const sections = catalog.flatMap((group) => group.sections);
const resourceCount = sections.reduce((count, section) => count + section.resources.length, 0);
const initialSection = sections[0];
const selectedSection = sections.find((section) => section.resources.length && section !== initialSection) || initialSection;
const mobileSection = sections.at(-1);
const nodeText = (node) => node.nodeName === '#text' ? node.value : (node.childNodes ?? []).map(nodeText).join('');
const description = nodeText(parseFragment(readmePages(await readFile(new URL('../README.md', import.meta.url), 'utf8')).about)).trim();

const preview = startServer({ port: 0, basePath: '/off-syllabus/' });
await new Promise((resolve) => preview.server.on('listening', resolve));
const origin = `http://127.0.0.1:${preview.server.address().port}`;
const launchOptions = { headless: true, chromiumSandbox: true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {}) };
const browser = await chromium.launch(launchOptions);
const errors = [];
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, colorScheme: 'light' });
  page.on('pageerror', (error) => errors.push(error.message));
  // Tests exercise graceful image failures without relying on external websites.
  await page.route('**/*', (route) => route.request().url().startsWith(origin) ? route.continue() : route.abort());
  await page.goto(`${origin}/off-syllabus/`);
  await page.waitForSelector('[aria-current="page"]');
  const root = page.locator('html');
  const light = page.getByRole('button', { name: 'Light appearance', exact: true });
  const dark = page.getByRole('button', { name: 'Dark appearance', exact: true });
  const system = page.getByRole('button', { name: 'System appearance', exact: true });
  assert.equal(await root.getAttribute('data-appearance'), 'system');
  assert.equal(await root.getAttribute('data-theme'), 'light');
  await dark.click();
  assert.equal(await root.getAttribute('data-theme'), 'dark');
  await page.reload();
  assert.equal(await root.getAttribute('data-appearance'), 'dark');
  assert.equal(await dark.getAttribute('aria-pressed'), 'true');
  await light.focus(); await page.keyboard.press('Enter');
  await page.emulateMedia({ colorScheme: 'dark' });
  assert.equal(await root.getAttribute('data-theme'), 'light');
  await system.click();
  assert.equal(await root.getAttribute('data-theme'), 'dark');
  await page.emulateMedia({ colorScheme: 'light' });
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'light');
  await page.reload();
  assert.equal(await system.getAttribute('aria-pressed'), 'true');
  assert.match(await page.getByRole('link', { name: 'View repository on GitHub', exact: true }).getAttribute('href'), /^https:\/\/github.com\//);
  await page.evaluate(() => document.fonts.ready);
  assert.match(await page.locator('body').evaluate((element) => getComputedStyle(element).fontFamily), /Manrope/);
  assert.equal(await page.locator('.site-header .search-bar').count(), 1);
  assert.equal(await page.locator('main .search-bar,footer,.readme-link,.site-description,.prototype-switcher').count(), 0);
  assert.equal(await page.locator('.index-count').count(), 0);
  assert.equal(await page.locator('.header-browse > :first-child').getAttribute('class'), 'search-bar');
  assert.equal(await page.locator('.resource > .resource-domain').count(), 0);
  assert.equal(await page.locator('.resource-heading > .resource-domain').count(), resourceCount);
  assert.equal(await page.locator('.resource-thumbnail img').first().evaluate((image) => getComputedStyle(image).backgroundColor), 'rgba(0, 0, 0, 0)');
  const radii = await page.locator('.catalog,.resource-thumbnail,.search-bar,.appearance-control,.appearance-control button,.source-link,.index-group a').evaluateAll((elements) => [...new Set(elements.map((element) => getComputedStyle(element).borderRadius))]);
  assert.deepEqual(radii, ['12px']);
  assert.equal(await page.locator('.resource-section:visible').count(), 1);
  assert.equal(await page.locator('.resource').count(), resourceCount);
  await page.locator(`[data-section-link][href="#${selectedSection.id}"]`).click();
  await page.locator(`[id="${selectedSection.id}"]:visible`).waitFor();
  assert.equal(await page.locator('.resource:visible').count(), selectedSection.resources.length);
  const thumbnail = page.locator('.resource:visible [data-preview]').first();
  await thumbnail.focus(); await page.keyboard.press('Enter');
  await page.locator('.expanded-preview:visible').waitFor();
  const expandedImage = page.locator('.expanded-image img');
  if (await expandedImage.count()) {
    await expandedImage.evaluate((image) => image.complete || new Promise((resolve) => { image.addEventListener('load', resolve, { once: true }); image.addEventListener('error', resolve, { once: true }); }));
    if (await expandedImage.evaluate((image) => image.naturalWidth > 0)) assert.equal(await page.locator('.expanded-image .preview-fallback').isVisible(), false);
    else assert.equal(await page.locator('.expanded-image .preview-fallback').isVisible(), true);
  }
  assert.equal(await thumbnail.getAttribute('aria-expanded'), 'true');
  assert.equal(await page.locator(':focus').getAttribute('aria-label'), 'Close preview');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.expanded-preview:visible').count(), 0);
  assert.equal(await thumbnail.getAttribute('aria-expanded'), 'false');
  await page.locator('#resource-search').fill(initialSection.title);
  assert.ok(await page.locator('.resource:visible').count() > 0);
  await page.locator('#resource-search').fill('there-is-no-resource-with-this-name');
  assert.equal(await page.locator('.empty-state:visible').count(), 1);
  await page.locator('[data-reset-search]').click();
  assert.equal(await page.locator('.resource:visible').count(), selectedSection.resources.length);
  // On wide screens the frame is fixed to the window. The index and the gallery scroll inside it; the page never scrolls.
  const longSection = sections.reduce((longest, section) => section.resources.length > longest.resources.length ? section : longest);
  const shortSection = sections.filter((section) => section !== longSection && section !== selectedSection && section.resources.length).reduce((shortest, section) => section.resources.length < shortest.resources.length ? section : shortest);
  await page.setViewportSize({ width: 1440, height: 700 });
  const gallery = page.locator('main');
  const frame = () => page.locator('.catalog').evaluate((catalog) => { const { x, y, width, height } = catalog.getBoundingClientRect(); return { x, y, width, height }; });
  // A DOM click, so Playwright does not scroll the link into view first.
  const choose = async (section) => {
    await page.locator(`[data-section-link][href="#${section.id}"]`).evaluate((link) => link.click());
    await page.locator(`[id="${section.id}"]:visible`).waitFor();
  };
  await choose(shortSection);
  const shortFrame = await frame();
  await choose(longSection);
  assert.deepEqual(await frame(), shortFrame, 'The frame moved or changed size');
  assert.ok(await page.evaluate(() => document.documentElement.scrollHeight <= innerHeight), 'The page scrolls');
  assert.ok(await gallery.evaluate((main) => main.scrollHeight > main.clientHeight + 200), 'The longest section must overflow the gallery for this check');
  assert.equal(await gallery.evaluate((main) => main.scrollTop), 0, 'Choosing a section scrolled the gallery');
  assert.equal(await page.evaluate(() => document.activeElement.closest('.resource-section')?.id), longSection.id);
  // With nothing focused, as on first load, the scroll keys still scroll the gallery.
  await page.evaluate(() => document.activeElement.blur());
  await page.keyboard.press('PageDown');
  await page.waitForFunction(() => document.querySelector('main').scrollTop > 0);
  await page.keyboard.press('Home');
  await page.waitForFunction(() => document.querySelector('main').scrollTop === 0);
  await page.goBack();
  await page.locator(`[id="${shortSection.id}"]:visible`).waitFor();
  assert.equal(await page.locator(`[data-section-link][href="#${shortSection.id}"]`).getAttribute('aria-current'), 'page');
  await page.goForward();
  await page.locator(`[id="${longSection.id}"]:visible`).waitFor();
  // After scrolling past a section's start, the next section must start in view.
  await gallery.evaluate((main) => { main.scrollTop = main.scrollHeight; });
  await choose(shortSection);
  assert.ok(await page.locator(`[id="${shortSection.id}"]`).evaluate((section) => { const main = section.closest('main'); const top = section.getBoundingClientRect().top - main.getBoundingClientRect().top; return top >= 0 && top < main.clientHeight; }), 'The new section starts out of view');
  // On a short window, every index link stays reachable without scrolling the page.
  const lastLink = page.locator('[data-section-link]').last();
  await lastLink.evaluate((link) => link.scrollIntoView({ block: 'nearest' }));
  assert.ok(await lastLink.evaluate((link) => link.getBoundingClientRect().bottom <= innerHeight), 'The last index link cannot be reached');
  assert.equal(await page.evaluate(() => scrollY), 0, 'Reaching the last index link scrolled the page');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForFunction(() => !document.getElementById('index-menu').open);
  assert.equal(await page.locator('#index-menu').getAttribute('open'), null);
  await page.locator('#index-menu summary').click();
  await page.locator(`[data-section-link][href="#${mobileSection.id}"]`).click();
  await page.locator(`[id="${mobileSection.id}"]:visible`).waitFor();
  assert.equal(await page.locator('.resource:visible').count(), mobileSection.resources.length);
  assert.equal(await page.locator('#index-menu').getAttribute('open'), null);
  for (const width of [320, 736, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Overflow at ${width}px`);
    const heading = await page.locator('.resource-section:visible .section-heading h2').boundingBox();
    const count = await page.locator('.resource-section:visible .resource-count').boundingBox();
    assert.ok(Math.abs(heading.y + heading.height / 2 - count.y - count.height / 2) < 1, `Count not vertically centered at ${width}px`);
  }
  await page.goto(`${origin}/off-syllabus/#category-does-not-exist`);
  await page.waitForSelector('[aria-current="page"]');
  assert.equal(decodeURIComponent(new URL(page.url()).hash), `#${initialSection.id}`);
  await page.locator('.page-navigation').getByRole('link', { name: 'Index', exact: true }).click();
  await page.locator('.readme-document').waitFor();
  assert.equal(await page.locator('.page-navigation [aria-current="page"]').innerText(), 'Index');
  assert.equal(await page.locator('.readme-document h1').innerText(), 'Index');
  assert.equal(await page.locator('.readme-document #table-of-contents').count(), 0);
  assert.equal(await page.locator('.readme-document #computer-science').count(), 1);
  await page.evaluate(() => document.activeElement.blur());
  await page.keyboard.press('PageDown');
  await page.waitForFunction(() => document.querySelector('main').scrollTop > 0);
  await page.locator('.page-navigation').getByRole('link', { name: 'About', exact: true }).click();
  await page.locator('.about-document').waitFor();
  assert.equal((await page.locator('.about-document').innerText()).replace(/\s+/g, ' ').trim(), `About ${description}`.replace(/\s+/g, ' ').trim());
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `About overflow at ${width}px`);
  }
  await page.locator('#resource-search').fill('cryptography');
  await page.locator('#resource-search').press('Enter');
  await page.locator('.search-status:visible').waitFor();
  assert.ok(await page.locator('.resource:visible').count() > 0);
  assert.equal(await page.locator('#resource-search').inputValue(), 'cryptography');
  // A first visit starts at the top, with the header in view. The first Tab stop is the skip link.
  for (const address of ['', '?q=cryptography']) {
    const firstVisit = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await firstVisit.route('**/*', (route) => route.request().url().startsWith(origin) ? route.continue() : route.abort());
    await firstVisit.goto(`${origin}/off-syllabus/${address}`);
    await firstVisit.locator('.resource:visible').first().waitFor();
    await firstVisit.waitForTimeout(250);
    assert.equal(await firstVisit.evaluate(() => scrollY), 0, `A first visit to "${address}" starts below the header`);
    await firstVisit.keyboard.press('Tab');
    assert.equal(await firstVisit.evaluate(() => document.activeElement.className), 'skip-link', `The first Tab stop on "${address}" is not the skip link`);
    await firstVisit.close();
  }
  const noScript = await browser.newPage({ javaScriptEnabled: false });
  await noScript.goto(`${origin}/off-syllabus/`);
  assert.equal(await noScript.locator('.resource:visible').count(), resourceCount);
  assert.ok(await noScript.locator('.resource h3 a').first().getAttribute('href'));
  const noStorage = await browser.newPage({ colorScheme: 'dark' });
  await noStorage.addInitScript(() => {
    Storage.prototype.getItem = Storage.prototype.setItem = () => { throw new Error('Storage unavailable'); };
  });
  await noStorage.route('**/*', (route) => route.request().url().startsWith(origin) ? route.continue() : route.abort());
  await noStorage.goto(`${origin}/off-syllabus/`);
  await noStorage.getByRole('button', { name: 'Light appearance', exact: true }).click();
  assert.equal(await noStorage.locator('html').getAttribute('data-theme'), 'light');
  assert.deepEqual(errors, []);

  // Preview capture. One page hides its body while it loads, as some real sites do; it must still get a screenshot.
  // The other page is blocked; the build log must say why. Capture refuses private addresses, so a resolver rule
  // sends a public-looking host name to the local test server.
  const capturePages = http.createServer((request, response) => {
    if (request.url === '/slow') {
      response.writeHead(200, { 'Content-Type': 'text/html' });
      response.end('<!doctype html><title>Slow reveal</title><style>body{visibility:hidden}</style><h1>Preview capture check</h1><p>This page hides its body while it loads.</p><script>setTimeout(() => { document.body.style.visibility = "visible"; }, 2500)</script>');
      return;
    }
    response.writeHead(403, { 'Content-Type': 'text/html' });
    response.end('<!doctype html><title>Just a moment...</title><p>Checking your browser before you can see this page.</p>');
  });
  await new Promise((resolve) => capturePages.listen(0, '127.0.0.1', resolve));
  const captureOrigin = `http://preview-check.example:${capturePages.address().port}`;
  const captureDir = await mkdtemp(path.join(os.tmpdir(), 'off-syllabus-capture-'));
  const captureLog = [];
  try {
    const captured = await collectPreviews([{ url: `${captureOrigin}/slow` }, { url: `${captureOrigin}/blocked` }], {
      cacheDir: captureDir, log: (line) => captureLog.push(line), discoverUrl: async () => ({}),
      browserFactory: () => chromium.launch({ ...launchOptions, args: ['--host-resolver-rules=MAP preview-check.example 127.0.0.1'] }),
    });
    assert.equal(captured[`${captureOrigin}/slow`].kind, 'screenshot', captureLog.join('\n'));
    assert.equal(captured[`${captureOrigin}/blocked`].kind, 'text');
    assert.match(captureLog.join('\n'), /\/blocked.*HTTP 403/);
  } finally { capturePages.close(); await rm(captureDir, { recursive: true, force: true }); }

  console.log('Browser checks passed: appearance defaults, overrides, persistence, OS changes, unavailable storage, font, project subpath, navigation, search, previews, keyboard, mobile, missing images, no-JavaScript links, and preview capture.');
} finally { await browser.close(); preview.close(); }
