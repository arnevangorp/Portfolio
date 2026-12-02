/*
 * Runs in <head> before the page paints:
 *  - day/night theme (visitor's choice, else the system setting), so there is no flash
 *  - hides the Home photo while the intro is about to play
 */
(function () {
  var root = document.documentElement;
  var theme = null;
  try { theme = localStorage.getItem('portfolio-theme'); } catch (e) { /* not stored */ }
  if (theme !== 'dark' && theme !== 'light') {
    theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  root.dataset.theme = theme;

  if (root.dataset.page === 'home') {
    var seen = false;
    try { seen = sessionStorage.getItem('portfolio-intro-seen') === '1'; } catch (e) { seen = true; }
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!seen && !reduced) root.classList.add('intro-pending');
  }
})();
