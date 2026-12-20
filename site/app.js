const { resources, firstSection } = JSON.parse(document.getElementById('catalog-data').textContent);
const resourceById = new Map(resources.map((resource) => [resource.id, resource]));
const sections = [...document.querySelectorAll('.resource-section')];
const links = [...document.querySelectorAll('[data-section-link]')];
const search = document.getElementById('resource-search');
const clearSearch = document.querySelector('.clear-search');
const searchStatus = document.querySelector('.search-status');
const emptyState = document.querySelector('.empty-state');
const panel = document.getElementById('preview-panel');
const menu = document.getElementById('index-menu');
const compact = matchMedia('(max-width: 840px)');
const initialQuery = new URL(location.href).searchParams.get('q') || '';
let selectedSection = firstSection;
let selectedResource;

function watchImage(image, container) {
  const fail = () => container.classList.add('has-no-image');
  image.addEventListener('error', fail, { once: true });
  if (image.complete && !image.naturalWidth) fail();
}
document.querySelectorAll('.resource-thumbnail img').forEach((image) => watchImage(image, image.parentElement));

function closePreview({ restoreFocus = false } = {}) {
  const previous = selectedResource;
  document.querySelectorAll('[data-preview][aria-expanded="true"]').forEach((button) => button.setAttribute('aria-expanded', 'false'));
  panel.hidden = true;
  panel.classList.remove('is-opening');
  selectedResource = undefined;
  if (restoreFocus && previous) document.querySelector(`[data-preview="${previous.id}"]`)?.focus({ preventScroll: true });
}

function openPreview(resource, button, keyboard) {
  closePreview();
  selectedResource = resource;
  const section = document.getElementById(resource.section);
  section.querySelector('.preview-slot').append(panel);
  const figure = panel.querySelector('.expanded-image');
  figure.replaceChildren();
  // A thumbnail that already failed shows the fallback at once; the image still gets one more try.
  figure.classList.toggle('has-no-image', !resource.preview || button.classList.contains('has-no-image'));
  const fallback = document.createElement('span');
  fallback.className = 'preview-fallback';
  fallback.textContent = 'No image available';
  figure.append(fallback);
  if (resource.preview) {
    const image = new Image();
    image.alt = `Website preview for ${resource.title}`;
    image.referrerPolicy = 'no-referrer';
    image.src = resource.preview.src;
    // Shape the image element like the picture. The thumbnail usually knows the shape already, so nothing moves on load.
    const shape = (source) => { if (source?.naturalWidth) image.style.setProperty('--ratio', source.naturalWidth / source.naturalHeight); };
    shape(button.querySelector('img'));
    image.addEventListener('load', () => {
      shape(image);
      figure.classList.remove('has-no-image');
      // A late image can change the panel's height.
      keepCloseInView();
    }, { once: true });
    figure.append(image);
    watchImage(image, figure);
  }
  panel.querySelector('h3').textContent = resource.title;
  panel.querySelector('.expanded-description').textContent = resource.description;
  panel.querySelector('.expanded-domain').textContent = resource.domain;
  panel.querySelector('.primary').href = resource.url;
  const related = panel.querySelector('.related-links');
  related.replaceChildren();
  related.hidden = !resource.related.length;
  for (const item of resource.related) {
    const link = document.createElement('a');
    link.textContent = item.title;
    link.href = item.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    related.append(link);
  }
  panel.hidden = false;
  button.setAttribute('aria-expanded', 'true');
  requestAnimationFrame(() => panel.classList.add('is-opening'));
  revealPanel();
  if (keyboard) {
    panel.querySelector('.close-preview').focus({ preventScroll: true });
    keepCloseInView();
  }
}

function setSection({ focus = false } = {}) {
  closePreview();
  const written = location.hash.length > 1;
  let hash;
  try { hash = decodeURIComponent(location.hash.slice(1)); } catch { hash = ''; }
  if (hash === 'resources') hash = selectedSection;
  const groupMatch = sections.find((section) => section.id.startsWith(`${hash}/`));
  const target = sections.find((section) => section.id === hash) ?? groupMatch ?? document.getElementById(firstSection);
  selectedSection = target.id;
  sections.forEach((section) => {
    section.hidden = section !== target;
    section.querySelectorAll('.resource').forEach((article) => { article.hidden = false; });
    const count = section.querySelectorAll('.resource').length;
    section.querySelector('.resource-count').textContent = `${count} resources`;
  });
  links.forEach((link) => {
    if (decodeURIComponent(link.hash.slice(1)) === selectedSection) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  search.value = '';
  clearSearch.hidden = true;
  searchStatus.hidden = true;
  emptyState.hidden = true;
  // Correct a wrong hash, but add none to a plain address. A hash written during load makes the browser
  // jump to that section, past the header, and start keyboard focus there.
  if (written && target.id !== hash) history.replaceState(null, '', `#${selectedSection}`);
  const url = new URL(location.href);
  url.searchParams.delete('q');
  url.searchParams.delete('variant');
  history.replaceState(null, '', url);
  if (compact.matches) menu.open = false;
  if (focus) {
    revealSectionStart(target);
    target.querySelector('h2').focus({ preventScroll: true });
  }
}

// On wide screens the gallery scrolls inside the frame. On phones the page scrolls.
const gallery = document.getElementById('resources');
const galleryScroller = () => getComputedStyle(gallery).overflowY === 'visible' ? document.scrollingElement : gallery;

// The part of the window that shows the gallery, and the element that scrolls it.
function galleryView() {
  const scroller = galleryScroller();
  const page = scroller === document.scrollingElement;
  const top = page ? 0 : scroller.getBoundingClientRect().top;
  return { scroller, top, height: page ? innerHeight : scroller.clientHeight, padding: parseFloat(getComputedStyle(scroller).scrollPaddingTop) || 0 };
}

// Keep the view where it is. Scroll only if the reader has already scrolled past the section's start.
function revealSectionStart(section) {
  const { scroller, top, padding } = galleryView();
  const offset = section.getBoundingClientRect().top - top;
  if (offset >= 0) return;
  scroller.scrollBy({ top: offset - padding, behavior: 'instant' });
}

// Show the panel with its section heading when both fit. When they do not fit, put the panel at the top
// of the view, so the heading is never cut in half.
function revealPanel() {
  const { scroller, top, height, padding } = galleryView();
  const box = panel.getBoundingClientRect();
  const toSectionStart = panel.closest('.resource-section').getBoundingClientRect().top - top - padding;
  const pastBottom = box.bottom - top - height;
  let distance = box.top - top - 16;
  if (pastBottom <= toSectionStart) distance = toSectionStart < 0 ? toSectionStart : Math.max(0, pastBottom);
  if (distance) scroller.scrollBy({ top: distance, behavior: 'instant' });
}

// After a deep link, Back, or Forward, show the current link in the index. A click needs no help:
// the reader sees the link they click, so choosing a section there scrolls nothing.
function revealCurrentLink() {
  const link = links.find((item) => item.hasAttribute('aria-current'));
  const index = document.querySelector('.index-panel');
  if (!link || getComputedStyle(index).overflowY === 'visible') return;
  const view = index.getBoundingClientRect();
  const box = link.getBoundingClientRect();
  // The first link of a group comes into view together with its group heading.
  const first = !link.closest('li').previousElementSibling;
  const start = first ? link.closest('.index-group').getBoundingClientRect().top - 30 : box.top - 8;
  if (start < view.top) index.scrollBy({ top: start - view.top, behavior: 'instant' });
  else if (box.bottom > view.bottom - 8) index.scrollBy({ top: box.bottom - view.bottom + 8, behavior: 'instant' });
}

// Keyboard focus must stay visible. Scroll only when a focused Close is outside the view.
function keepCloseInView() {
  const close = panel.querySelector('.close-preview');
  if (document.activeElement !== close) return;
  const { top, height } = galleryView();
  const box = close.getBoundingClientRect();
  if (box.top < top || box.bottom > top + height) close.scrollIntoView({ block: 'nearest', behavior: 'instant' });
}

const normalize = (value) => value.normalize('NFKD').replace(/\p{Diacritic}/gu, '').toLowerCase();
const searchable = new Map(resources.map((resource) => [resource.id, normalize([resource.title, resource.description, resource.domain, resource.group, resource.category].join(' '))]));
function filterResources() {
  closePreview();
  const query = search.value.trim();
  const url = new URL(location.href);
  if (query) url.searchParams.set('q', query); else url.searchParams.delete('q');
  history.replaceState(null, '', url);
  clearSearch.hidden = !query;
  if (!query) { setSection(); return; }
  const terms = normalize(query).split(/\s+/);
  let total = 0;
  sections.forEach((section) => {
    let count = 0;
    section.querySelectorAll('.resource').forEach((article) => {
      const match = terms.every((term) => searchable.get(article.dataset.resourceId).includes(term));
      article.hidden = !match;
      if (match) count++;
    });
    total += count;
    section.hidden = !count;
    section.querySelector('.resource-count').textContent = `${count} ${count === 1 ? 'resource' : 'resources'}`;
  });
  links.forEach((link) => link.removeAttribute('aria-current'));
  searchStatus.hidden = false;
  // The empty state says the same thing in view. Keep the status for screen readers only.
  searchStatus.classList.toggle('visually-hidden', total === 0);
  searchStatus.textContent = `${total} ${total === 1 ? 'resource' : 'resources'} found for “${query}”.`;
  emptyState.hidden = total !== 0;
}

document.querySelector('.search-bar').addEventListener('submit', (event) => { event.preventDefault(); filterResources(); });
search.addEventListener('input', filterResources);
function resetSearch() { search.value = ''; filterResources(); search.focus(); }
clearSearch.addEventListener('click', resetSearch);
document.querySelector('[data-reset-search]').addEventListener('click', resetSearch);
document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-preview]');
  if (button) openPreview(resourceById.get(button.dataset.preview), button, event.detail === 0);
  const categoryLink = event.target.closest('[data-section-link],.wordmark a');
  const plainClick = event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
  if (categoryLink && plainClick && categoryLink.origin === location.origin && categoryLink.pathname === location.pathname) {
    // Change the URL without the browser's own jump to the section anchor.
    event.preventDefault();
    const shown = !location.hash && decodeURIComponent(categoryLink.hash.slice(1)) === selectedSection;
    if (categoryLink.hash !== location.hash) history[shown ? 'replaceState' : 'pushState'](null, '', categoryLink.hash);
    setSection({ focus: true });
  }
});
panel.querySelector('.close-preview').addEventListener('click', () => closePreview({ restoreFocus: true }));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !panel.hidden) { event.preventDefault(); closePreview({ restoreFocus: true }); }
});
window.addEventListener('hashchange', () => { setSection({ focus: true }); revealCurrentLink(); });
setSection();
revealCurrentLink();
if (initialQuery) { search.value = initialQuery; filterResources(); }
