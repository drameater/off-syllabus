import { mkdir, readFile, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { parse } from 'parse5';
import { chromium } from 'playwright';
import { digest, publicUrl, previewKey } from './catalog.mjs';

const DAY = 86_400_000;
const MAX_HTML_BYTES = 2_000_000;
const MIN_PAGE_TEXT = 35;
// A 1280×800 capture below this size is almost one flat color.
const MIN_SCREENSHOT_BYTES = 10_000;
const ACCESS_CHECK = /just a moment|attention required|access denied|403 forbidden|404 not found|page not found|checking your browser|verify you are human/i;

export async function mapConcurrent(values, concurrency, operation) {
  const results = new Array(values.length);
  let cursor = 0;
  await Promise.all(Array.from({ length: Math.min(concurrency, values.length) }, async () => {
    for (;;) {
      const index = cursor++;
      if (index >= values.length) return;
      results[index] = await operation(values[index], index);
    }
  }));
  return results;
}

/** Parse standards-based metadata, including relative image URLs and HTML entities. */
export function extractMetadata(html, pageUrl) {
  const meta = new Map();
  const links = [];
  let base = pageUrl;
  let title = '';
  function walk(node) {
    const attrs = Object.fromEntries((node.attrs ?? []).map(({ name, value }) => [name, value]));
    if (node.tagName === 'meta') {
      const key = (attrs.property || attrs.name || '').toLowerCase();
      if (attrs.content?.trim() && !meta.has(key)) meta.set(key, attrs.content.trim());
    }
    if (node.tagName === 'base' && attrs.href) base = publicUrl(attrs.href, pageUrl) ?? pageUrl;
    if (node.tagName === 'link') links.push(attrs);
    if (node.tagName === 'title') title = (node.childNodes ?? []).map((part) => part.value ?? '').join('').trim();
    for (const child of node.childNodes ?? []) walk(child);
  }
  walk(parse(html));
  const first = (...keys) => keys.map((key) => meta.get(key)).find(Boolean) ?? '';
  const candidate = first('og:image:secure_url', 'og:image', 'og:image:url', 'twitter:image', 'twitter:image:src') || links.find((link) => link.rel?.split(/\s+/).includes('image_src'))?.href;
  return {
    title: first('og:title', 'twitter:title') || title,
    description: first('og:description', 'twitter:description', 'description'),
    image: candidate ? publicUrl(candidate, base) : null,
    imageAlt: first('og:image:alt', 'twitter:image:alt'),
  };
}

async function fetchPublic(url, options = {}, redirects = 0) {
  if (!publicUrl(url)) throw new Error('Unsupported or private URL');
  const response = await fetch(url, {
    ...options,
    redirect: 'manual',
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; OffSyllabusPreview/1.0)', ...options.headers },
    signal: AbortSignal.timeout(12_000),
  });
  if ([301, 302, 303, 307, 308].includes(response.status)) {
    await response.body?.cancel();
    if (redirects >= 5) throw new Error('Too many redirects');
    const target = publicUrl(response.headers.get('location'), url);
    if (!target) throw new Error('Unsupported redirect');
    return fetchPublic(target, options, redirects + 1);
  }
  if (!response.ok) { await response.body?.cancel(); throw new Error(`HTTP ${response.status}`); }
  return response;
}

async function discover(url) {
  // Some sites, such as chatgpt.com, send an app shell without metadata unless the request asks for HTML.
  const response = await fetchPublic(url, { headers: { Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8' } });
  if (!response.headers.get('content-type')?.includes('html')) { await response.body?.cancel(); throw new Error('Source is not HTML'); }
  const reader = response.body.getReader();
  const chunks = [];
  let length = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      length += value.length;
      if (length > MAX_HTML_BYTES) break;
    }
  } finally { await reader.cancel(); }
  const charset = response.headers.get('content-type')?.match(/charset=([^;\s]+)/i)?.[1] ?? 'utf-8';
  let decoder;
  try { decoder = new TextDecoder(charset); } catch { decoder = new TextDecoder(); }
  return extractMetadata(decoder.decode(Buffer.concat(chunks)), response.url || url);
}

/** Returns true for an image that browsers will show on this site, or the reason it is not usable. */
async function usableImage(url) {
  if (!url) return 'no preview image';
  try {
    const response = await fetchPublic(url, { headers: { Range: 'bytes=0-1023' } });
    const type = response.headers.get('content-type')?.split(';')[0];
    // Browsers refuse to show an image on other sites when its server sends this policy.
    const policy = response.headers.get('cross-origin-resource-policy')?.trim().toLowerCase();
    await response.body?.cancel();
    if (!['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/svg+xml', 'image/avif'].includes(type)) return `preview image is ${type || 'not an image'}`;
    if (policy === 'same-origin' || policy === 'same-site') return `preview image has Cross-Origin-Resource-Policy: ${policy}`;
    return true;
  } catch (failure) { return `preview image failed: ${failure.message}`; }
}

/** Returns why a rendered page cannot be a preview, or null when it can. */
function blockReason(title, body, status) {
  const shown = title.trim().slice(0, 60);
  if (status >= 400) return `HTTP ${status}${shown ? ` "${shown}"` : ''}`;
  if (ACCESS_CHECK.test(title)) return `access check "${shown}"`;
  if (body.trim().length < MIN_PAGE_TEXT) return 'no visible text';
  return null;
}

export async function collectPreviews(resources, { cacheDir, network = true, refresh = false, screenshots = true, log = console.log, now = Date.now(), discoverUrl = discover, validateImage = usableImage, browserFactory, covered = new Set() } = {}) {
  await mkdir(path.join(cacheDir, 'screenshots'), { recursive: true });
  let manifest;
  try { manifest = JSON.parse(await readFile(path.join(cacheDir, 'manifest.json'), 'utf8')); } catch { manifest = { version: 1, entries: {} }; }
  if (manifest.version !== 1 || !manifest.entries) manifest = { version: 1, entries: {} };
  const keys = [...new Set(resources.map((resource) => previewKey(resource.url)))];
  let browser;
  let browserPromise;
  let browserWarning = false;
  const getBrowser = () => browserPromise ??= (browserFactory ? browserFactory() : chromium.launch({ headless: true, chromiumSandbox: true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {}) })).then((result) => { browser = result; return result; });
  let updated = 0;
  const entries = await mapConcurrent(keys, 4, async (url) => {
    let cached = manifest.entries[url];
    if (cached?.kind === 'screenshot') {
      try { await access(path.join(cacheDir, cached.file)); } catch { cached = undefined; }
    }
    if (!network || (!refresh && cached && now < (cached.retryAfter ?? cached.checkedAt + 30 * DAY))) return [url, cached ?? { kind: 'text', title: '', description: '' }];
    let metadata = {};
    let result;
    // Each step records why it gave no preview, so the build log can explain a fallback.
    let pageIssue;
    let captureIssue = screenshots ? undefined : 'screenshots off';
    try { metadata = await discoverUrl(url); } catch (failure) { pageIssue = failure.cause?.code ? `${failure.message} (${failure.cause.code})` : failure.message; }
    const imageCheck = metadata.image ? await validateImage(metadata.image) : 'no preview image';
    if (imageCheck === true) result = { kind: 'image', image: metadata.image, imageAlt: metadata.imageAlt ?? '' };
    else pageIssue ??= typeof imageCheck === 'string' ? imageCheck : 'preview image is not usable';
    if (!result && screenshots) {
      let page;
      try {
        const instance = await getBrowser();
        page = await instance.newPage({ viewport: { width: 1280, height: 800 }, colorScheme: 'light', reducedMotion: 'reduce', acceptDownloads: false });
        // Preview navigation is read-only. Never visit local/private subresources.
        await page.route('**/*', (route) => publicUrl(route.request().url()) ? route.continue() : route.abort());
        let response;
        try { response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 16_000 }); } catch (failure) { captureIssue = failure.message.split('\n')[0]; }
        // Some pages, such as Unit 42, hide their body for a few seconds while they load.
        // Wait for visible text before judging the page, then give it time to settle.
        await page.waitForFunction((minimum) => (document.body?.innerText ?? '').trim().length >= minimum, MIN_PAGE_TEXT, { timeout: 6000 }).catch(() => {});
        await page.waitForTimeout(1800);
        const rendered = await page.evaluate(() => ({ title: document.title, body: document.body?.innerText ?? '', html: document.documentElement.outerHTML, url: location.href }));
        // A failed navigation leaves the browser's own error page, which is not a public URL; report the navigation error then.
        const blocked = publicUrl(rendered.url) ? blockReason(rendered.title, rendered.body, response?.status() ?? 200) : captureIssue ?? 'redirected to a non-public address';
        if (blocked) throw new Error(blocked);
        const renderedMeta = extractMetadata(rendered.html.slice(0, MAX_HTML_BYTES), rendered.url);
        metadata = { ...metadata, title: metadata.title || renderedMeta.title, description: metadata.description || renderedMeta.description };
        if (renderedMeta.image && await validateImage(renderedMeta.image) === true) result = { kind: 'image', image: renderedMeta.image, imageAlt: renderedMeta.imageAlt };
        else {
          const file = `screenshots/${digest(url)}.jpg`;
          const capture = () => page.screenshot({ path: path.join(cacheDir, file), type: 'jpeg', quality: 72, fullPage: false, timeout: 7000, animations: 'disabled' });
          // The browser sometimes captures a page before it draws the text. Load the page again and retake once.
          // Keep the second capture either way, because some pages really are this plain.
          if ((await capture()).length < MIN_SCREENSHOT_BYTES) {
            await page.reload({ waitUntil: 'load', timeout: 16_000 }).catch(() => {});
            await page.waitForTimeout(3000);
            await capture();
          }
          result = { kind: 'screenshot', file, imageAlt: '' };
        }
      } catch (failure) {
        captureIssue = failure.message.split('\n')[0];
        if (!browser && !browserWarning) { log('Screenshot browser unavailable; preserving cached previews. Run npm run setup:browsers to enable captures.'); browserWarning = true; }
      } finally { await page?.close().catch(() => {}); }
    }
    updated++;
    if (updated % 10 === 0) log(`Checked ${updated} previews…`);
    if (result) return [url, { ...metadata, ...result, checkedAt: now }];
    // A temporary failure must not erase the last successful image.
    return [url, { ...cached, kind: cached?.kind ?? 'text', title: metadata.title || cached?.title || '', description: metadata.description || cached?.description || '', checkedAt: now, retryAfter: now + DAY, error: `page: ${pageIssue}; screenshot: ${captureIssue}` }];
  });
  await browser?.close();
  // Removed README URLs do not leave active metadata entries behind.
  manifest.entries = Object.fromEntries(entries);
  // Report only links that were checked and failed; previews.json covers the links in `covered`.
  const missing = entries.filter(([url, entry]) => entry.kind === 'text' && entry.error && !covered.has(url));
  if (missing.length) log(`No preview image for ${missing.length} link${missing.length === 1 ? '' : 's'}:\n${missing.map(([url, entry]) => `  ${url} — ${entry.error}`).join('\n')}`);
  await writeFile(path.join(cacheDir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
  return manifest.entries;
}
