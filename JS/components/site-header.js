/*
 * <site-header page="home|about|projects|cv" root="../">
 * Header with navigation, the day/night toggle and the mobile sidebar menu.
 * page: marks the current page in the menu. root: path to the site root.
 */
(function () {
  // Logo files are found relative to this script (JS/components/), not to the page,
  // so they load on every page and in any folder on the server.
  const IMG = new URL('../../images/general/', document.currentScript.src).href;
  const LINKS = [
    ['home', 'index.html', 'Home'],
    ['about', 'html/about.html', 'Over Mij'],
    ['projects', 'html/projects.html', 'Projecten'],
    ['cv', 'html/cv.html', 'CV'],
  ];
  const ICONS = `<svg class="icon-moon" viewBox="0 0 8 8" fill="currentColor" aria-hidden="true"><rect x="2" y="0" width="1" height="1"/><rect x="3" y="0" width="1" height="1"/><rect x="4" y="0" width="1" height="1"/><rect x="1" y="1" width="1" height="1"/><rect x="2" y="1" width="1" height="1"/><rect x="5" y="1" width="1" height="1"/><rect x="0" y="2" width="1" height="1"/><rect x="1" y="2" width="1" height="1"/><rect x="0" y="3" width="1" height="1"/><rect x="1" y="3" width="1" height="1"/><rect x="0" y="4" width="1" height="1"/><rect x="1" y="4" width="1" height="1"/><rect x="0" y="5" width="1" height="1"/><rect x="1" y="5" width="1" height="1"/><rect x="1" y="6" width="1" height="1"/><rect x="2" y="6" width="1" height="1"/><rect x="5" y="6" width="1" height="1"/><rect x="2" y="7" width="1" height="1"/><rect x="3" y="7" width="1" height="1"/><rect x="4" y="7" width="1" height="1"/></svg><svg class="icon-sun" viewBox="0 0 8 8" fill="currentColor" aria-hidden="true"><rect x="3" y="0" width="1" height="1"/><rect x="4" y="0" width="1" height="1"/><rect x="2" y="2" width="1" height="1"/><rect x="3" y="2" width="1" height="1"/><rect x="4" y="2" width="1" height="1"/><rect x="5" y="2" width="1" height="1"/><rect x="0" y="3" width="1" height="1"/><rect x="2" y="3" width="1" height="1"/><rect x="3" y="3" width="1" height="1"/><rect x="4" y="3" width="1" height="1"/><rect x="5" y="3" width="1" height="1"/><rect x="7" y="3" width="1" height="1"/><rect x="0" y="4" width="1" height="1"/><rect x="2" y="4" width="1" height="1"/><rect x="3" y="4" width="1" height="1"/><rect x="4" y="4" width="1" height="1"/><rect x="5" y="4" width="1" height="1"/><rect x="7" y="4" width="1" height="1"/><rect x="2" y="5" width="1" height="1"/><rect x="3" y="5" width="1" height="1"/><rect x="4" y="5" width="1" height="1"/><rect x="5" y="5" width="1" height="1"/><rect x="3" y="7" width="1" height="1"/><rect x="4" y="7" width="1" height="1"/></svg>`;

  class SiteHeader extends HTMLElement {
    connectedCallback() {
      if (this.rendered) return;
      this.rendered = true;
      const root = this.getAttribute('root') || '';
      const page = this.getAttribute('page');
      const links = cls => LINKS.map(([key, href, label]) =>
        `<a href="${root}${href}" class="${cls}"${key === page ? ' aria-current="page"' : ''}>${label}</a>`);

      this.innerHTML = `
        <header class="site-header">
          <div class="site-header__inner">
            <a href="${root}index.html" class="site-brand">
              <img class="brand-logo brand-logo--day" src="${IMG}logo.png" alt="" width="26" height="40">
              <img class="brand-logo brand-logo--night" src="${IMG}logo-night.png" alt="" width="26" height="40">
              <span>Arne Van Gorp</span>
            </a>
            <nav class="site-nav" aria-label="Hoofdnavigatie">
              ${links('nav-link').join('')}
              <button type="button" class="theme-toggle" data-theme-toggle>${ICONS}</button>
            </nav>
            <button type="button" class="nav-burger" aria-label="Menu openen" aria-controls="nav-sidebar" aria-expanded="false">
              <span></span><span></span><span></span>
            </button>
          </div>
        </header>
        <div class="nav-backdrop" aria-hidden="true"></div>
        <aside id="nav-sidebar" class="nav-sidebar" aria-label="Menu">
          <div class="nav-sidebar__top">
            <span class="nav-sidebar__title">Menu</span>
            <button type="button" class="nav-sidebar__close" aria-label="Menu sluiten">&#x2715;</button>
          </div>
          <nav aria-label="Hoofdnavigatie mobiel">
            <ul>${links('').map(a => `<li>${a}</li>`).join('')}</ul>
          </nav>
          <button type="button" class="theme-toggle theme-toggle--wide" data-theme-toggle>${ICONS}<span data-theme-label></span></button>
        </aside>`;

      this.setupSidebar();
      this.setupTheme();
    }

    setupSidebar() {
      const body = document.body;
      const burger = this.querySelector('.nav-burger');
      const sidebar = this.querySelector('.nav-sidebar');
      const close = this.querySelector('.nav-sidebar__close');
      const set = (open, returnFocus = true) => {
        body.classList.toggle('nav-open', open);
        burger.setAttribute('aria-expanded', String(open));
        sidebar.inert = !open;
        if (open) close.focus();
        else if (returnFocus) burger.focus();
      };
      sidebar.inert = true;
      burger.addEventListener('click', () => set(true));
      close.addEventListener('click', () => set(false));
      this.querySelector('.nav-backdrop').addEventListener('click', () => set(false));
      sidebar.querySelectorAll('a').forEach(a => a.addEventListener('click', () => set(false, false)));
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && body.classList.contains('nav-open')) set(false);
      });
      window.matchMedia('(min-width: 1024px)').addEventListener('change', e => {
        if (e.matches && body.classList.contains('nav-open')) set(false, false);
      });
    }

    setupTheme() {
      const toggles = this.querySelectorAll('[data-theme-toggle]');
      const update = () => {
        const dark = window.Theme.get() === 'dark';
        toggles.forEach(btn => {
          btn.setAttribute('aria-label', dark ? 'Schakel naar dagmodus' : 'Schakel naar nachtmodus');
          const label = btn.querySelector('[data-theme-label]');
          if (label) label.textContent = dark ? 'Dagmodus' : 'Nachtmodus';
        });
      };
      toggles.forEach(btn => btn.addEventListener('click', () => window.Theme.toggle()));
      document.addEventListener('portfoliothemechange', update);
      update();
    }
  }

  customElements.define('site-header', SiteHeader);
})();
