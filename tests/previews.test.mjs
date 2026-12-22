import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { collectPreviews, extractMetadata } from '../scripts/previews.mjs';

test('metadata discovery handles HTML entities, relative images, base URLs, and Twitter fallback', () => {
  const result = extractMetadata('<title>Fallback title</title><base href="/docs/"><meta content="A &amp; B" property="og:title"><meta property="og:image" content="../preview.png?a=1&amp;b=2"><meta name="description" content="Description">', 'https://example.org/start');
  assert.equal(result.title, 'A & B');
  assert.equal(result.image, 'https://example.org/preview.png?a=1&b=2');
  assert.equal(result.description, 'Description');
  assert.equal(extractMetadata('<meta name="twitter:image" content="//cdn.example.org/card.jpg">', 'https://example.org/').image, 'https://cdn.example.org/card.jpg');
  assert.equal(extractMetadata('<meta property="og:image" content="javascript:alert(1)">', 'https://example.org/').image, null);
});

test('new links discover images automatically; fresh cache and offline builds do not fetch again', async () => {
  const cacheDir = await mkdtemp(path.join(os.tmpdir(), 'off-syllabus-previews-'));
  let calls = 0;
  const resource = { url: 'https://example.org/#section' };
  const options = { cacheDir, screenshots: false, now: 1000, log: () => {}, discoverUrl: async (url) => { calls++; assert.equal(url, 'https://example.org/'); return { title: 'Discovered title', image: 'https://example.org/card.png' }; }, validateImage: async () => true };
  try {
    const first = await collectPreviews([resource], options);
    assert.equal(first['https://example.org/'].kind, 'image');
    assert.equal(first['https://example.org/'].title, 'Discovered title');
    await collectPreviews([resource], { ...options, now: 2000 });
    await collectPreviews([resource], { ...options, now: 1e12, network: false });
    assert.equal(calls, 1);
  } finally { await rm(cacheDir, { recursive: true, force: true }); }
});

test('a failed refresh preserves a good preview and removing a README URL prunes its metadata', async () => {
  const cacheDir = await mkdtemp(path.join(os.tmpdir(), 'off-syllabus-stale-'));
  try {
    const url = 'https://example.org/';
    await writeFile(path.join(cacheDir, 'manifest.json'), JSON.stringify({ version: 1, entries: { [url]: { kind: 'image', image: `${url}good.png`, checkedAt: 0 }, 'https://removed.example/': { kind: 'text' } } }));
    const result = await collectPreviews([{ url }], { cacheDir, refresh: true, screenshots: false, now: 1000, log: () => {}, discoverUrl: async () => { throw new Error('Temporary outage'); } });
    assert.equal(result[url].image, `${url}good.png`);
    assert.ok(result[url].retryAfter > 1000);
    assert.ok(!result['https://removed.example/']);
    const rejected = await collectPreviews([{ url }], { cacheDir, refresh: true, screenshots: false, now: 2000, log: () => {}, discoverUrl: async () => ({ image: `${url}broken.png` }), validateImage: async () => false });
    assert.equal(rejected[url].image, `${url}good.png`);
  } finally { await rm(cacheDir, { recursive: true, force: true }); }
});

test('page discovery asks for HTML, so a site that varies its response by Accept header returns its preview image', async () => {
  const cacheDir = await mkdtemp(path.join(os.tmpdir(), 'off-syllabus-accept-'));
  const realFetch = globalThis.fetch;
  // Like chatgpt.com: an HTML request gets the page with metadata; any other request gets an app shell.
  globalThis.fetch = async (url, options = {}) => {
    const wantsHtml = new Headers(options.headers).get('accept')?.includes('text/html');
    return new Response(wantsHtml ? '<title>Pricing</title><meta property="og:image" content="/card.png">' : '<title>App</title>', { headers: { 'content-type': 'text/html' } });
  };
  try {
    const result = await collectPreviews([{ url: 'https://example.org/pricing' }], { cacheDir, screenshots: false, now: 1000, log: () => {}, validateImage: async () => true });
    assert.equal(result['https://example.org/pricing'].kind, 'image');
    assert.equal(result['https://example.org/pricing'].image, 'https://example.org/card.png');
  } finally {
    globalThis.fetch = realFetch;
    await rm(cacheDir, { recursive: true, force: true });
  }
});

test('an image that forbids use on other sites is not used, because browsers will not show it', async () => {
  const cacheDir = await mkdtemp(path.join(os.tmpdir(), 'off-syllabus-corp-'));
  const realFetch = globalThis.fetch;
  const policies = { 'https://example.org/same-origin.png': 'same-origin', 'https://example.org/same-site.png': 'same-site', 'https://example.org/open.png': 'cross-origin', 'https://example.org/plain.png': null };
  globalThis.fetch = async (url) => {
    const page = url.match(/^https:\/\/example\.org\/(\w[\w-]*)$/)?.[1];
    if (page) return new Response(`<meta property="og:image" content="/${page}.png">`, { headers: { 'content-type': 'text/html' } });
    const policy = policies[url];
    return new Response('png', { headers: { 'content-type': 'image/png', ...(policy ? { 'cross-origin-resource-policy': policy } : {}) } });
  };
  const lines = [];
  try {
    const pages = ['same-origin', 'same-site', 'open', 'plain'].map((name) => ({ url: `https://example.org/${name}` }));
    const result = await collectPreviews(pages, { cacheDir, screenshots: false, now: 1000, log: (line) => lines.push(line) });
    assert.equal(result['https://example.org/same-origin'].kind, 'text');
    assert.equal(result['https://example.org/same-site'].kind, 'text');
    assert.equal(result['https://example.org/open'].kind, 'image');
    assert.equal(result['https://example.org/plain'].kind, 'image');
    assert.match(lines.join('\n'), /same-origin — .*Cross-Origin-Resource-Policy: same-origin/);
  } finally {
    globalThis.fetch = realFetch;
    await rm(cacheDir, { recursive: true, force: true });
  }
});

test('the build log names each link without a preview image and gives the reason', async () => {
  const cacheDir = await mkdtemp(path.join(os.tmpdir(), 'off-syllabus-log-'));
  const lines = [];
  const pages = { 'https://blocked.example/': () => { throw new Error('HTTP 403'); }, 'https://plain.example/': () => ({ title: 'Plain' }), 'https://good.example/': () => ({ image: 'https://good.example/card.png' }) };
  try {
    await collectPreviews(Object.keys(pages).map((url) => ({ url })), { cacheDir, screenshots: false, now: 1000, log: (line) => lines.push(line), discoverUrl: async (url) => pages[url](), validateImage: async () => true });
    const log = lines.join('\n');
    assert.match(log, /https:\/\/blocked\.example\/.*HTTP 403/);
    assert.match(log, /https:\/\/plain\.example\/.*no preview image/);
    assert.doesNotMatch(log, /good\.example/);
    // A link that previews.json covers has an image, and an offline build with no cache has checked nothing; neither is a failure to report.
    lines.length = 0;
    await collectPreviews([{ url: 'https://blocked.example/' }], { cacheDir, refresh: true, screenshots: false, now: 2000, log: (line) => lines.push(line), discoverUrl: async () => { throw new Error('HTTP 403'); }, covered: new Set(['https://blocked.example/']) });
    assert.doesNotMatch(lines.join('\n'), /blocked\.example/);
    const emptyCache = await mkdtemp(path.join(os.tmpdir(), 'off-syllabus-empty-'));
    try {
      lines.length = 0;
      await collectPreviews(Object.keys(pages).map((url) => ({ url })), { cacheDir: emptyCache, network: false, log: (line) => lines.push(line) });
      assert.deepEqual(lines, []);
    } finally { await rm(emptyCache, { recursive: true, force: true }); }
  } finally { await rm(cacheDir, { recursive: true, force: true }); }
});

test('missing screenshot files are retried, and an unavailable browser does not fail publication', async () => {
  const cacheDir = await mkdtemp(path.join(os.tmpdir(), 'off-syllabus-capture-'));
  try {
    await mkdir(path.join(cacheDir, 'screenshots'));
    await writeFile(path.join(cacheDir, 'manifest.json'), JSON.stringify({ version: 1, entries: { 'https://example.org/': { kind: 'screenshot', file: 'screenshots/missing.jpg', checkedAt: 1000 } } }));
    const result = await collectPreviews([{ url: 'https://example.org/' }], { cacheDir, now: 1001, log: () => {}, discoverUrl: async () => ({ title: 'Useful title' }), browserFactory: async () => { throw new Error('No browser'); } });
    assert.equal(result['https://example.org/'].kind, 'text');
    assert.equal(result['https://example.org/'].title, 'Useful title');
    assert.equal(JSON.parse(await readFile(path.join(cacheDir, 'manifest.json'), 'utf8')).version, 1);
  } finally { await rm(cacheDir, { recursive: true, force: true }); }
});

test('a nearly empty screenshot is retaken once, and a normal one is not', async () => {
  const cacheDir = await mkdtemp(path.join(os.tmpdir(), 'off-syllabus-blank-'));
  const run = async (sizes) => {
    let shots = 0;
    const page = {
      route: async () => {}, goto: async () => ({ status: () => 200 }), reload: async () => {}, waitForFunction: async () => {}, waitForTimeout: async () => {}, close: async () => {},
      evaluate: async () => ({ title: 'Page', body: 'Visible text that is long enough to count.', html: '<title>Page</title>', url: 'https://example.org/' }),
      screenshot: async ({ path: file }) => { const image = Buffer.alloc(sizes[Math.min(shots++, sizes.length - 1)]); await writeFile(file, image); return image; },
    };
    const result = await collectPreviews([{ url: 'https://example.org/' }], { cacheDir, refresh: true, now: 1000, log: () => {}, discoverUrl: async () => ({}), browserFactory: async () => ({ newPage: async () => page, close: async () => {} }) });
    const entry = result['https://example.org/'];
    return { shots, kind: entry.kind, size: (await readFile(path.join(cacheDir, entry.file))).length };
  };
  try {
    assert.deepEqual(await run([6_757, 46_535]), { shots: 2, kind: 'screenshot', size: 46_535 });
    assert.deepEqual(await run([46_535]), { shots: 1, kind: 'screenshot', size: 46_535 });
    assert.deepEqual(await run([8_935]), { shots: 2, kind: 'screenshot', size: 8_935 });
  } finally { await rm(cacheDir, { recursive: true, force: true }); }
});
