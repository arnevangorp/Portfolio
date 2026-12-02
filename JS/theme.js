/*
 * Day / night theme. Used by <site-header> (the toggle) and the black hole.
 * Fires "portfoliothemechange" so canvases (the 404 runner) can redraw.
 */
window.Theme = (function () {
  const root = document.documentElement;

  function get() {
    return root.dataset.theme === 'dark' ? 'dark' : 'light';
  }

  function set(theme) {
    root.dataset.theme = theme;
    try { localStorage.setItem('portfolio-theme', theme); } catch (e) { /* still switches */ }
    document.dispatchEvent(new CustomEvent('portfoliothemechange', { detail: { theme } }));
  }

  return { get, set, toggle: () => set(get() === 'dark' ? 'light' : 'dark') };
})();
