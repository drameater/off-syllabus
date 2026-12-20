const menu = document.getElementById('index-menu');
const compact = matchMedia('(max-width: 840px)');
const setMenu = () => { menu.open = !compact.matches; };
compact.addEventListener('change', setMenu);
setMenu();
document.querySelector('.search-bar').hidden = false;

// On wide screens the page itself does not scroll; the main pane scrolls inside the frame.
// With nothing focused, as on first load, send the scroll keys to the main pane.
const main = document.getElementById('resources');
document.addEventListener('keydown', (event) => {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
  if (getComputedStyle(main).overflowY === 'visible' || (document.activeElement && document.activeElement !== document.body)) return;
  const screen = main.clientHeight * 0.875;
  const distance = { ArrowDown: 40, ArrowUp: -40, PageDown: screen, PageUp: -screen, ' ': event.shiftKey ? -screen : screen, Home: -main.scrollHeight, End: main.scrollHeight }[event.key];
  if (distance === undefined) return;
  event.preventDefault();
  main.scrollBy({ top: distance, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
});
