import { mkdir, readFile, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { parse } from 'parse5';
import { chromium } from 'playwright';
import { digest, publicUrl, previewKey } from './catalog.mjs';

const DAY = 86_400_000;
const MAX_HTML_BYTES = 2_000_000;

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
  const response = await fetchPublic(url);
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

async function usableImage(url) {
  if (!url) return false;
  try {
    const response = await fetchPublic(url, { headers: { Range: 'bytes=0-1023' } });
    const type = response.headers.get('content-type')?.split(';')[0];
    await response.body?.cancel();
    return ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/svg+xml', 'image/avif'].includes(type);
  } catch { return false; }
}

function blockedPage(title, body, status) {
  return status >= 400 || body.trim().length < 35 || /just a moment|attention required|access denied|403 forbidden|404 not found|page not found|checking your browser|verify you are human/i.test(title);
}

export async function collectPreviews(resources, { cacheDir, network = true, refresh = false, screenshots = true, log = console.log, now = Date.now(), discoverUrl = discover, validateImage = usableImage, browserFactory } = {}) {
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
    let error;
    let result;
    try { metadata = await discoverUrl(url); } catch (failure) { error = failure.message; }
    if (metadata.image && await validateImage(metadata.image)) result = { kind: 'image', image: metadata.image, imageAlt: metadata.imageAlt ?? '' };
    if (!result && screenshots) {
      let page;
      try {
        const instance = await getBrowser();
        page = await instance.newPage({ viewport: { width: 1280, height: 800 }, colorScheme: 'light', reducedMotion: 'reduce', acceptDownloads: false });
        // Preview navigation is read-only. Never visit local/private subresources.
        await page.route('**/*', (route) => publicUrl(route.request().url()) ? route.continue() : route.abort());
        let response;
        try { response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 16_000 }); } catch (failure) { error = failure.message.split('\n')[0]; }
        await page.waitForTimeout(1800);
        const rendered = await page.evaluate(() => ({ title: document.title, body: document.body?.innerText ?? '', html: document.documentElement.outerHTML, url: location.href }));
        if (blockedPage(rendered.title, rendered.body, response?.status() ?? 200) || !publicUrl(rendered.url)) throw new Error('Source unavailable or access check');
        const renderedMeta = extractMetadata(rendered.html.slice(0, MAX_HTML_BYTES), rendered.url);
        metadata = { ...metadata, title: metadata.title || renderedMeta.title, description: metadata.description || renderedMeta.description };
        if (renderedMeta.image && await validateImage(renderedMeta.image)) result = { kind: 'image', image: renderedMeta.image, imageAlt: renderedMeta.imageAlt };
        else {
          const file = `screenshots/${digest(url)}.jpg`;
          await page.screenshot({ path: path.join(cacheDir, file), type: 'jpeg', quality: 72, fullPage: false, timeout: 7000, animations: 'disabled' });
          result = { kind: 'screenshot', file, imageAlt: '' };
        }
      } catch (failure) {
        error = failure.message.split('\n')[0];
        if (!browser && !browserWarning) { log('Screenshot browser unavailable; preserving cached previews. Run npm run setup:browsers to enable captures.'); browserWarning = true; }
      } finally { await page?.close().catch(() => {}); }
    }
    updated++;
    if (updated % 10 === 0) log(`Checked ${updated} previews…`);
    if (result) return [url, { ...metadata, ...result, checkedAt: now }];
    // A temporary failure must not erase the last successful image.
    return [url, { ...cached, kind: cached?.kind ?? 'text', title: metadata.title || cached?.title || '', description: metadata.description || cached?.description || '', checkedAt: now, retryAfter: now + DAY, error: error ?? 'No preview image available' }];
  });
  await browser?.close();
  // Removed README URLs do not leave active metadata entries behind.
  manifest.entries = Object.fromEntries(entries);
  await writeFile(path.join(cacheDir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
  return manifest.entries;
}
