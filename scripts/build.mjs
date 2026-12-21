import { readFile, writeFile, mkdir, rm, cp, copyFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseReadme, escapeHtml as e, previewKey, publicUrl } from './catalog.mjs';
import { collectPreviews } from './previews.mjs';
import { readmePages } from './readme.mjs';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const external = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>';

/** previews.json maps a README link to its preview image, for sites that block automated visitors. The build uses it only when it finds no preview itself. */
async function manualPreviews(root) {
  let entries;
  try { entries = JSON.parse(await readFile(path.join(root, 'previews.json'), 'utf8')); } catch (error) { if (error.code === 'ENOENT') return new Map(); throw new Error(`previews.json: ${error.message}`); }
  return new Map(Object.entries(entries).map(([link, image]) => {
    if (!publicUrl(link) || !publicUrl(image)) throw new Error(`previews.json: ${link} must map a public link to a public image URL.`);
    return [previewKey(link), publicUrl(image)];
  }));
}

// Keep the arrow on the line of the title's last word, so it never wraps alone. A very long last word stays free to break.
function titleHtml(title) {
  const start = title.lastIndexOf(' ') + 1;
  const last = title.slice(start);
  if (last.length > 20) return `${e(title)}${external}`;
  return `${e(title.slice(0, start))}<span class="title-end">${e(last)}${external}</span>`;
}

function previewHtml(resource) {
  const fallback = '<span class="preview-fallback" aria-hidden="true">No image available</span>';
  return `${fallback}${resource.preview ? `<img src="${e(resource.preview.src)}" alt="" width="640" height="400" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : ''}`;
}

export async function build({ network = true, refresh = false, screenshots = true, log = console.log, root = ROOT } = {}) {
  const output = path.join(root, 'dist');
  const cacheDir = path.join(root, '.cache', 'previews');
  const readme = await readFile(path.join(root, 'README.md'), 'utf8');
  const groups = parseReadme(readme);
  const originals = groups.flatMap((group) => group.sections.flatMap((section) => section.resources));
  log(`Building ${originals.length} resources from README.md${network ? '' : ' (cached previews only)'}…`);
  const manual = await manualPreviews(root);
  const metadata = await collectPreviews(originals, { cacheDir, network, refresh, screenshots, log, covered: new Set(manual.keys()) });
  const resources = [];
  for (const group of groups) for (const section of group.sections) {
    section.resources = section.resources.map((entry) => {
      const preview = metadata[previewKey(entry.url)];
      const manualImage = preview?.kind === 'image' || preview?.kind === 'screenshot' ? undefined : manual.get(previewKey(entry.url));
      if (manualImage) manual.delete(previewKey(entry.url));
      const resource = {
        ...entry,
        title: entry.title || preview?.title || new URL(entry.url).hostname,
        description: entry.description || preview?.description || '',
        domain: new URL(entry.url).hostname.replace(/^www\./, ''),
        group: group.title,
        category: section.title,
        section: section.id,
        preview: preview?.kind === 'image' ? { kind: 'image', src: preview.image } : preview?.kind === 'screenshot' ? { kind: 'screenshot', src: `./previews/${path.basename(preview.file)}` } : manualImage ? { kind: 'image', src: manualImage } : null,
      };
      resources.push(resource);
      return resource;
    });
  }
  for (const url of manual.keys()) log(`previews.json: ${url} is unused. The link is not in README.md, or the build found its own preview.`);
  const firstSection = groups[0].sections[0].id;
  const navigation = (home) => groups.map((group) => `<div class="index-group"><h2>${e(group.title)}</h2><ul>${group.sections.map((section) => `<li><a href="${home}#${e(section.id)}" data-section-link><span>${e(section.title)}</span></a></li>`).join('')}</ul></div>`).join('');
  const content = groups.map((group) => group.sections.map((section) => `<section class="resource-section" id="${e(section.id)}" aria-labelledby="heading-${e(section.id.replaceAll('/', '-'))}"><header class="section-heading"><h2 id="heading-${e(section.id.replaceAll('/', '-'))}" tabindex="-1">${e(section.title)}</h2><p class="resource-count">${section.resources.length} resources</p></header>${section.description ? `<p class="section-description">${e(section.description)}</p>` : ''}<div class="preview-slot"></div><div class="resource-grid">${section.resources.map((resource) => `<article class="resource" id="${resource.id}" data-resource-id="${resource.id}"><button type="button" class="resource-thumbnail${resource.preview ? '' : ' has-no-image'}" data-preview="${resource.id}" aria-label="Preview ${e(resource.title)}" aria-expanded="false" aria-controls="preview-panel">${previewHtml(resource)}<span class="thumbnail-action" aria-hidden="true">Preview</span></button><div class="resource-heading"><h3><a href="${e(resource.url)}" target="_blank" rel="noopener noreferrer">${titleHtml(resource.title)}</a></h3><span class="resource-domain" title="${e(resource.domain)}">${e(resource.domain)}</span></div>${resource.description ? `<p class="resource-description">${e(resource.description)}</p>` : ''}</article>`).join('')}</div></section>`).join('')).join('');
  const repository = process.env.GITHUB_REPOSITORY || 'drameater/off-syllabus';
  const source = `https://github.com/${repository}`;
  const template = await readFile(path.join(root, 'site', 'index.html'), 'utf8');
  const previewPanel = await readFile(path.join(root, 'site', 'preview.html'), 'utf8');
  const gallery = `<p class="search-status" role="status" aria-live="polite" hidden></p><div class="empty-state" hidden><h2>No resources found.</h2><p>Try another term, or return to the full index.</p><button class="button" type="button" data-reset-search>Clear search</button></div><noscript><p class="noscript-note">Browse the full index below.</p></noscript>${content}`;
  const readmeContent = readmePages(readme);
  const pages = [
    { file: 'index.html', title: 'Off Syllabus — computer science, AI, cybersecurity, and design resources', content: gallery, kind: 'gallery' },
    { file: 'index/index.html', title: 'Index — Off Syllabus', content: `<article class="readme-document"><h1>Index</h1>${readmeContent.index}</article>`, kind: 'index' },
    { file: 'about/index.html', title: 'About — Off Syllabus', content: `<article class="about-document"><h1>About</h1>${readmeContent.about}</article>`, kind: 'about' },
  ];
  const renderedPages = pages.map((page) => {
    const galleryPage = page.kind === 'gallery';
    const base = galleryPage ? './' : '../';
    const values = {
      NAVIGATION: navigation(galleryPage ? '' : '../'), CONTENT: page.content, FIRST_SECTION: e(firstSection), SOURCE: e(source),
      ASSETS: base, HOME: base, TITLE: e(page.title), WORDMARK_TAG: galleryPage ? 'h1' : 'div',
      INDEX_CURRENT: page.kind === 'index' ? 'aria-current="page"' : '', ABOUT_CURRENT: page.kind === 'about' ? 'aria-current="page"' : '',
      PAGE_SCRIPT: galleryPage ? `<script src="./app.js" type="module"></script>` : '',
      PAGE_EXTRAS: galleryPage ? `${previewPanel}<script id="catalog-data" type="application/json">${JSON.stringify({ resources, firstSection }).replaceAll('<', '\\u003c')}</script>` : '',
    };
    return { ...page, html: template.replace(/\{\{([A-Z_]+)\}\}/g, (match, key) => values[key] ?? match) };
  });
  // Assemble separately so a failed fetch or parser never clears a working output.
  const staging = path.join(root, '.cache', 'site-build');
  await rm(staging, { recursive: true, force: true });
  await mkdir(path.join(staging, 'previews'), { recursive: true });
  for (const file of ['styles.css', 'app.js', 'theme.js', 'navigation.js', 'favicon.svg']) await copyFile(path.join(root, 'site', file), path.join(staging, file));
  await mkdir(path.join(staging, 'fonts'), { recursive: true });
  for (const [packageName, filename, outName] of [
    ['manrope', 'manrope-latin-wght-normal.woff2', 'manrope.woff2'],
  ]) {
    const base = path.join(root, 'node_modules', '@fontsource-variable', packageName);
    await copyFile(path.join(base, 'files', filename), path.join(staging, 'fonts', outName));
    await copyFile(path.join(base, 'LICENSE'), path.join(staging, 'fonts', `${packageName}-LICENSE.txt`));
  }
  for (const preview of Object.values(metadata)) if (preview.kind === 'screenshot') await copyFile(path.join(cacheDir, preview.file), path.join(staging, 'previews', path.basename(preview.file)));
  for (const page of renderedPages) {
    await mkdir(path.dirname(path.join(staging, page.file)), { recursive: true });
    await writeFile(path.join(staging, page.file), page.html);
  }
  await writeFile(path.join(staging, '.nojekyll'), '');
  await rm(output, { recursive: true, force: true });
  await cp(staging, output, { recursive: true });
  const counts = { image: 0, screenshot: 0, text: 0 };
  for (const resource of resources) counts[resource.preview?.kind ?? 'text']++;
  log(`Built dist/: ${counts.image} source images, ${counts.screenshot} screenshots, ${counts.text} text fallbacks.`);
  return { groups, resources, counts };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  build({ network: !process.argv.includes('--offline'), refresh: process.argv.includes('--refresh'), screenshots: !process.argv.includes('--no-screenshots') }).catch((error) => { console.error(error.message); process.exitCode = 1; });
}
