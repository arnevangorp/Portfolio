/*
 * Shared behaviour for every page:
 *  - mobile/tablet sidebar navigation
 *  - switching between normal and pixel mode
 *  - switching between day and night mode
 */
(function () {
  const root = document.documentElement;
  const body = document.body;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ── SIDEBAR NAVIGATION ── */
  const burger = document.querySelector('.nav-burger');
  const sidebar = document.getElementById('nav-sidebar');
  const backdrop = document.querySelector('.nav-backdrop');

  function setSidebar(open, returnFocus = true) {
    if (!sidebar || !burger) return;
    body.classList.toggle('nav-open', open);
    burger.setAttribute('aria-expanded', String(open));
    sidebar.inert = !open;
    if (open) {
      sidebar.querySelector('.nav-sidebar__close').focus();
    } else if (returnFocus) {
      burger.focus();
    }
  }

  if (sidebar && burger) {
    sidebar.inert = true;
    burger.addEventListener('click', () => setSidebar(true));
    sidebar.querySelector('.nav-sidebar__close').addEventListener('click', () => setSidebar(false));
    backdrop.addEventListener('click', () => setSidebar(false));
    sidebar.querySelectorAll('a').forEach(link =>
      link.addEventListener('click', () => setSidebar(false, false))
    );
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && body.classList.contains('nav-open')) setSidebar(false);
    });
    // Close the sidebar when the screen grows to desktop size.
    window.matchMedia('(min-width: 1024px)').addEventListener('change', e => {
      if (e.matches && body.classList.contains('nav-open')) setSidebar(false, false);
    });
  }

  /* ── MODE SWITCHING ── */
  const toggles = document.querySelectorAll('[data-mode-toggle]');
  const labels = { normal: 'Pixelmodus', pixel: 'Normale modus' };

  function currentMode() {
    return root.dataset.mode === 'pixel' ? 'pixel' : 'normal';
  }

  function updateToggles() {
    const mode = currentMode();
    toggles.forEach(btn => {
      btn.textContent = labels[mode];
      btn.setAttribute('aria-label', mode === 'pixel' ? 'Schakel naar normale modus' : 'Schakel naar pixelmodus');
    });
  }

  // Remember which element sits in the middle of the screen, so the
  // visitor stays at the same section after fonts and sizes change.
  function captureAnchor() {
    const el = document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2);
    const anchor = el && (el.closest('section, main, footer, .site-header') || el);
    return anchor ? { anchor, top: anchor.getBoundingClientRect().top } : null;
  }

  function restoreAnchor(saved) {
    if (!saved || !document.contains(saved.anchor)) return;
    const diff = saved.anchor.getBoundingClientRect().top - saved.top;
    if (Math.abs(diff) > 1) window.scrollBy(0, diff);
  }

  function waitForPixelFont() {
    window.loadPixelFont();
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    const timeout = new Promise(resolve => setTimeout(resolve, 1200));
    return Promise.race([document.fonts.load('700 1em "Pixelify Sans"'), timeout]).catch(() => {});
  }

  function applyMode(mode) {
    const saved = captureAnchor();
    root.dataset.mode = mode;
    try { localStorage.setItem('portfolio-mode', mode); } catch (e) { /* not saved, still switches */ }
    updateToggles();
    restoreAnchor(saved);
    document.dispatchEvent(new CustomEvent('portfoliomodechange', { detail: { mode } }));
  }

  let switching = false;

  async function switchMode() {
    if (switching) return;
    switching = true;
    const next = currentMode() === 'pixel' ? 'normal' : 'pixel';
    const fontReady = next === 'pixel' ? waitForPixelFont() : Promise.resolve();

    if (reduceMotion.matches) {
      await fontReady;
      applyMode(next);
      switching = false;
      return;
    }

    const overlay = document.createElement('div');
    overlay.className = 'mode-transition is-in';
    overlay.setAttribute('aria-hidden', 'true');
    body.appendChild(overlay);

    await Promise.all([fontReady, new Promise(r => overlay.addEventListener('animationend', r, { once: true }))]);
    applyMode(next);
    overlay.classList.replace('is-in', 'is-out');
    overlay.addEventListener('animationend', () => {
      overlay.remove();
      switching = false;
    }, { once: true });
  }

  toggles.forEach(btn => btn.addEventListener('click', switchMode));
  updateToggles();

  /* ── NIGHT MODE ── */
  const themeToggles = document.querySelectorAll('[data-theme-toggle]');

  function currentTheme() {
    return root.dataset.theme === 'dark' ? 'dark' : 'light';
  }

  function updateThemeToggles() {
    const dark = currentTheme() === 'dark';
    themeToggles.forEach(btn => {
      btn.setAttribute('aria-label', dark ? 'Schakel naar dagmodus' : 'Schakel naar nachtmodus');
      const label = btn.querySelector('[data-theme-label]');
      if (label) label.textContent = dark ? 'Dagmodus' : 'Nachtmodus';
    });
  }

  function applyTheme(theme) {
    const saved = captureAnchor();
    root.dataset.theme = theme;
    try { localStorage.setItem('portfolio-theme', theme); } catch (e) { /* not saved, still switches */ }
    updateThemeToggles();
    restoreAnchor(saved);
    document.dispatchEvent(new CustomEvent('portfoliothemechange', { detail: { theme } }));
  }

  themeToggles.forEach(btn => btn.addEventListener('click', () => applyTheme(currentTheme() === 'dark' ? 'light' : 'dark')));
  updateThemeToggles();

  // Used by the black hole on the Home page.
  window.portfolio = { applyMode, applyTheme };

  /* ── PAUSE PIXEL ENVIRONMENT ANIMATIONS OFF SCREEN ── */
  const envParts = document.querySelectorAll('[data-env]');
  if (envParts.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => e.target.classList.toggle('env-offscreen', !e.isIntersecting));
    }, { rootMargin: '100px 0px' });
    envParts.forEach(el => io.observe(el));
  }
})();
