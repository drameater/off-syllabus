import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, mkdtemp, mkdir, writeFile, cp, symlink, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { parseReadme, previewKey, publicUrl } from '../scripts/catalog.mjs';
import { build, ROOT } from '../scripts/build.mjs';
import { renderReadme, readmePages } from '../scripts/readme.mjs';
import { marked } from 'marked';
import { parseFragment } from 'parse5';

test('the Markdown renderer preserves source text and links', async () => {
  const markdown = await readFile(path.join(ROOT, 'README.md'), 'utf8');
  const text = (node) => node.nodeName === '#text' ? node.value : (node.childNodes ?? []).map(text).join('');
  const links = (node) => [...(node.tagName === 'a' ? [node.attrs.find((attribute) => attribute.name === 'href')?.value] : []), ...(node.childNodes ?? []).flatMap(links)];
  const expected = parseFragment(marked.parse(markdown));
  const actual = parseFragment(renderReadme(markdown));
  assert.equal(text(actual).replace(/\s+/g, ' ').trim(), text(expected).replace(/\s+/g, ' ').trim());
  assert.deepEqual(links(actual), links(expected));
  assert.match(renderReadme(markdown), /id="reference--documentation"/);
  assert.match(renderReadme('## Repeated\n## Repeated\n<script>bad()</script>'), /id="repeated-1"/);
  assert.ok(!renderReadme('<script>bad()</script>').includes('<script>'));
});

test('Index and About select Markdown sections without relying on heading names or copied prose', () => {
  const markdown = `# Any project name

The **current description** with [a link](https://example.org/about).

Another introductory paragraph.

---
## Jump around
- [A group](#making-things)

## Making Things
### A topic
Context for this topic.
- [A resource](https://example.org/) - A **useful** annotation.
  - [Related resource](https://example.net/)

---
## Contributing
Instructions that aren't part of the index.
`;
  const pages = readmePages(markdown);
  assert.match(pages.about, /<strong>current description<\/strong>/);
  assert.match(pages.about, /Another introductory paragraph/);
  assert.ok(!pages.about.includes('Making Things'));
  assert.match(pages.index, /<h2 id="making-things">Making Things<\/h2>/);
  assert.match(pages.index, /Context for this topic/);
  assert.match(pages.index, /<strong>useful<\/strong>/);
  assert.match(pages.index, /Related resource/);
  for (const excluded of ['Any project name', 'current description', 'Jump around', 'Contributing', '<hr']) assert.ok(!pages.index.includes(excluded));
  assert.match(readmePages(markdown.replace('current description', 'updated description')).about, /updated description/);
});

test('README groups, category order, annotations, and see-also links are preserved', () => {
  const catalog = parseReadme(`## Computer Science
### Reference & Documentation
- https://example.org/reference
### Learning & Roadmaps
- https://example.org/learn
### Tools & Utilities
- [Dangit, Git!](https://dangitgit.com/) - Plain-English fixes for common Git mistakes.
  - See also: [Oh Shit, Git!?](https://ohshitgit.com/)
### Interesting Reading
- https://example.org/read
## Cybersecurity
### Learning & Training
- https://example.org/cyber
`);
  assert.deepEqual(catalog.map((group) => group.title), ['Computer Science', 'Cybersecurity']);
  assert.deepEqual(catalog[0].sections.map((section) => section.title), ['Reference & Documentation', 'Learning & Roadmaps', 'Tools & Utilities', 'Interesting Reading']);
  const resources = catalog.flatMap((group) => group.sections.flatMap((section) => section.resources));
  assert.equal(resources.length, 5);
  const dangit = resources.find((resource) => resource.title === 'Dangit, Git!');
  assert.match(dangit.description, /Plain-English fixes/);
  assert.deepEqual(dangit.related, [{ title: 'Oh Shit, Git!?', url: 'https://ohshitgit.com/' }]);
});

test('a bare link is enough; named links, parentheses, Unicode, and new categories also work', () => {
  const catalog = parseReadme('## New group\n### A new category\n- https://example.org/\n- [A title](https://example.net/a_(b)) - A short **annotation**.\n- <https://example.edu/>\n### More links\n- [Café](https://example.com/)\n');
  const entries = catalog[0].sections[0].resources;
  assert.equal(entries[0].title, null);
  assert.equal(entries[0].url, 'https://example.org/');
  assert.equal(entries[1].url, 'https://example.net/a_(b)');
  assert.equal(entries[1].description, 'A short annotation.');
  assert.equal(entries[2].url, 'https://example.edu/');
  assert.equal(catalog[0].sections[1].resources[0].title, 'Café');
});

test('internal navigation and unsafe schemes are not resource cards; IDs stay unique', () => {
  const catalog = parseReadme('## Table of Contents\n- [Index](#index)\n## Group\n### Index\n- [Local](#local)\n- [Bad](javascript:alert(1))\n- [A](https://example.org/)\n- [Again](https://example.org/)\n');
  assert.equal(catalog.length, 1);
  const entries = catalog[0].sections[0].resources;
  assert.equal(entries.length, 2);
  assert.notEqual(entries[0].id, entries[1].id);
  assert.equal(previewKey('https://example.org/#one'), previewKey('https://example.org/#two'));
  assert.equal(publicUrl('http://127.0.0.1/private'), null);
  assert.equal(publicUrl('https://user:secret@example.org'), null);
});

test('an offline build derives navigation from README, escapes source text, and uses project-relative assets', async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'off-syllabus-build-'));
  try {
    await mkdir(path.join(root, 'site'));
    await cp(path.join(ROOT, 'site'), path.join(root, 'site'), { recursive: true });
    await symlink(path.join(ROOT, 'node_modules'), path.join(root, 'node_modules'), 'dir');
    await writeFile(path.join(root, 'README.md'), '## Fresh group\n### Fresh category\n- [A <script> title](https://example.org/) - A & B\n- https://example.net/\n');
    // previews.json sets the image for a link, even when the build has its own preview, such as a tiny share icon.
    await writeFile(path.join(root, 'previews.json'), JSON.stringify({ 'https://example.org/': 'https://example.org/share.png', 'https://removed.example/': 'https://removed.example/share.png' }));
    await mkdir(path.join(root, '.cache', 'previews'), { recursive: true });
    await writeFile(path.join(root, '.cache', 'previews', 'manifest.json'), JSON.stringify({ version: 1, entries: { 'https://example.org/': { kind: 'image', image: 'https://example.org/icon.png', checkedAt: 0 } } }));
    const lines = [];
    const result = await build({ root, network: false, log: (line) => lines.push(line) });
    const html = await readFile(path.join(root, 'dist', 'index.html'), 'utf8');
    assert.deepEqual(result.resources[0].preview, { kind: 'image', src: 'https://example.org/share.png' });
    assert.match(html, /<img src="https:\/\/example\.org\/share\.png"/);
    assert.equal(result.resources[1].preview, null);
    assert.match(lines.join('\n'), /previews\.json.*https:\/\/removed\.example\//);
    assert.doesNotMatch(lines.join('\n'), /previews\.json.*https:\/\/example\.org\//);
    assert.equal(result.resources.length, 2);
    assert.match(html, /Fresh category/);
    assert.match(html, /href="#fresh-group\/fresh-category"/);
    assert.match(html, /src="\.\/app.js"/);
    assert.ok(!html.includes('A <script> title'));
    assert.ok(!html.includes('{{CONTENT}}'));
    assert.equal(result.resources[1].title, 'example.net');
    const index = await readFile(path.join(root, 'dist', 'index', 'index.html'), 'utf8');
    const about = await readFile(path.join(root, 'dist', 'about', 'index.html'), 'utf8');
    const selectedReadme = readmePages(await readFile(path.join(root, 'README.md'), 'utf8'));
    assert.ok(index.includes(selectedReadme.index));
    assert.match(index, /href="\.\.\/styles.css"/);
    assert.match(index, /href="\.\.\/#fresh-group\/fresh-category"/);
    assert.ok(about.includes(selectedReadme.about));
    assert.ok(!about.includes('<p>2 resources.</p>'));
    assert.ok(!about.includes('catalog-data'));
    for (const page of [html, index, about]) {
      assert.ok(!page.includes('{{'));
      assert.ok(!page.includes('<footer'));
      assert.ok(!page.includes('Read the original index'));
      assert.ok(!page.includes('__prototype'));
    }
  } finally { await rm(root, { recursive: true, force: true }); }
});
