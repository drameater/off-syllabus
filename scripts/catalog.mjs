import { createHash } from 'node:crypto';
import { marked } from 'marked';

export const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
export const slug = (value) => value.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
export const digest = (value) => createHash('sha256').update(value).digest('hex').slice(0, 20);

export function publicUrl(value, base) {
  try {
    const url = new URL(value, base);
    const host = url.hostname.toLowerCase().replace(/^\[|\]$/g, '');
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) return null;
    if (host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local') || host === '::1' || host.includes(':')) return null;
    if (/^(0|10|127)\.|^169\.254\.|^192\.168\.|^172\.(1[6-9]|2\d|3[01])\./.test(host)) return null;
    return url.href;
  } catch { return null; }
}

export function previewKey(url) {
  const parsed = new URL(url);
  parsed.hash = '';
  return parsed.href;
}

function plain(tokens = []) {
  return tokens.map((token) => token.tokens ? plain(token.tokens) : token.type === 'html' ? '' : token.text ?? token.raw ?? '').join('').trim();
}

function linksIn(tokens = []) {
  return tokens.flatMap((token) => token.type === 'link' && publicUrl(token.href) ? [{ title: plain(token.tokens) || token.text, url: publicUrl(token.href) }] : linksIn(token.tokens ?? token.items?.flatMap((item) => item.tokens) ?? []));
}

/** Only top-level list items beneath ## / ### headings become resource cards. */
export function parseReadme(markdown) {
  const groups = [];
  let group;
  let section;
  const seen = new Map();
  for (const token of marked.lexer(markdown, { gfm: true })) {
    if (token.type === 'heading' && token.depth === 2) {
      group = { title: plain(token.tokens), id: slug(plain(token.tokens)), sections: [] };
      section = undefined;
      groups.push(group);
    } else if (token.type === 'heading' && token.depth === 3 && group) {
      const title = plain(token.tokens);
      section = { title, id: `${group.id}/${slug(title)}`, description: '', resources: [] };
      group.sections.push(section);
    } else if (token.type === 'paragraph' && section && !section.resources.length) {
      section.description = [section.description, plain(token.tokens)].filter(Boolean).join('\n');
    } else if (token.type === 'list' && section) {
      for (const item of token.items) {
        const paragraph = item.tokens.find((part) => ['text', 'paragraph'].includes(part.type));
        const inline = paragraph?.tokens ?? [];
        const linkIndex = inline.findIndex((part) => part.type === 'link' && publicUrl(part.href));
        if (linkIndex < 0) continue;
        const link = inline[linkIndex];
        const url = publicUrl(link.href);
        const label = plain(link.tokens) || link.text;
        const title = label === url || label === link.href ? null : label;
        const description = plain(inline.slice(linkIndex + 1)).replace(/^\s*[-–—:]\s*/, '');
        const identity = `${section.id}\0${url}`;
        const occurrence = seen.get(identity) ?? 0;
        seen.set(identity, occurrence + 1);
        section.resources.push({ id: `resource-${digest(`${identity}\0${occurrence}`)}`, url, title, description, related: linksIn(item.tokens.filter((part) => part.type === 'list')) });
      }
    }
  }
  const catalog = groups.map((entry) => ({ ...entry, sections: entry.sections.filter((entry) => entry.resources.length) })).filter((entry) => entry.sections.length);
  if (!catalog.length) throw new Error('README.md has no resource lists beneath ## group and ### category headings.');
  return catalog;
}
