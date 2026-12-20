import { Marked, marked } from 'marked';
import { escapeHtml, slug, publicUrl, parseReadme } from './catalog.mjs';

/** Select content by Markdown structure, without maintaining page-specific copies. */
export function readmePages(markdown) {
  const tokens = marked.lexer(markdown);
  const resourceGroups = new Set(parseReadme(markdown).map((group) => group.id));
  const index = [];
  const description = [];
  let inResourceGroup = false;
  let inIntroduction = true;
  for (const token of tokens) {
    if (token.type === 'heading' && token.depth === 2) {
      inResourceGroup = resourceGroups.has(slug(token.text));
    }
    if (token.type === 'hr' || (token.type === 'heading' && token.depth >= 2)) inIntroduction = false;
    if (inIntroduction && token.type === 'paragraph') description.push(token.raw);
    if (inResourceGroup && token.type !== 'hr') index.push(token.raw);
  }
  return { index: renderReadme(index.join('')), about: renderReadme(description.join('\n\n')) };
}

/** Render the README's own content; only add heading anchors and safe link markup. */
export function renderReadme(markdown) {
  const headings = new Map();
  const parser = new Marked({ renderer: {
    heading({ tokens, depth }) {
      const text = this.parser.parseInline(tokens);
      const base = slug(tokens.map((token) => token.text ?? token.raw).join(''));
      const occurrence = headings.get(base) ?? 0;
      headings.set(base, occurrence + 1);
      const id = occurrence ? `${base}-${occurrence}` : base;
      return `<h${depth} id="${escapeHtml(id)}">${text}</h${depth}>\n`;
    },
    html({ text }) { return escapeHtml(text); },
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      if (!href.startsWith('#') && !publicUrl(href)) return text;
      return `<a href="${escapeHtml(href)}"${title ? ` title="${escapeHtml(title)}"` : ''}>${text}</a>`;
    },
  } });
  return parser.parse(markdown);
}
