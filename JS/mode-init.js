/*
 * Runs in <head> before the page paints, so a visitor who chose
 * pixel mode or night mode never sees a flash of the other look.
 */
(function () {
  var mode = 'normal';
  try {
    if (localStorage.getItem('portfolio-mode') === 'pixel') mode = 'pixel';
  } catch (e) { /* storage blocked: stay in normal mode */ }

  document.documentElement.dataset.mode = mode;

  // Night mode: the visitor's choice, or else the system setting.
  var theme = null;
  try { theme = localStorage.getItem('portfolio-theme'); } catch (e) { /* not stored */ }
  if (theme !== 'dark' && theme !== 'light') {
    theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.dataset.theme = theme;

  // Pixel font is only downloaded when pixel mode is actually used.
  window.loadPixelFont = function () {
    if (document.getElementById('pixel-font')) return;
    var link = document.createElement('link');
    link.id = 'pixel-font';
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;700&display=swap';
    document.head.appendChild(link);
  };

  if (mode === 'pixel') {
    window.loadPixelFont();
  } else {
    // Normal mode: the mode button is a "preview" of pixel mode, so it needs the
    // pixel font for its one word only. This subset is just a few KB.
    var sub = document.createElement('link');
    sub.rel = 'stylesheet';
    sub.href = 'https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@700&text=Pixelmodus&display=swap';
    document.head.appendChild(sub);
  }

  // Home page: hide the photo before first paint when the intro is going to play.
  if (document.documentElement.dataset.page === 'home') {
    var seen = false;
    try { seen = sessionStorage.getItem('portfolio-intro-seen') === '1'; } catch (e) { seen = true; }
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!seen && !reduced) document.documentElement.classList.add('intro-pending');
  }
})();
