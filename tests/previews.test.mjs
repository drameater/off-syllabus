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
