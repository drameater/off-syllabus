// Apply the saved preference before styles paint; system is the first-visit default.
(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const storageKey = 'off-syllabus-appearance';
  let preference = 'system';
  try {
    const saved = localStorage.getItem(storageKey);
    if (['light', 'dark', 'system'].includes(saved)) preference = saved;
  } catch { /* Appearance still works when browser storage is unavailable. */ }

  function apply() {
    const theme = preference === 'system' ? (system.matches ? 'dark' : 'light') : preference;
    root.dataset.theme = theme;
    root.dataset.appearance = preference;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#17221b' : '#fbfdfb';
    document.querySelectorAll('button[data-appearance]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.appearance === preference));
    });
  }
  apply();
  system.addEventListener('change', apply);
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('button[data-appearance]').forEach((button) => {
      button.addEventListener('click', () => {
        preference = button.dataset.appearance;
        try { localStorage.setItem(storageKey, preference); } catch { /* Session-only preference. */ }
        apply();
      });
    });
    apply();
    document.querySelector('.appearance-control').hidden = false;
  });
})();
