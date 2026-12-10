/*
 * <project-card project="feest-op-tafel">
 * A card in the Projects overview. The whole card is a link to the project page.
 * Data comes from window.PROJECTS (JS/data/projects.js).
 */
(function () {
  const PLACEHOLDER = `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`;
  const ARROW = `<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <line x1="2" y1="12" x2="12" y2="2"/><polyline points="5,2 12,2 12,9"/></svg>`;

  // Shared with the project page.
  window.ProjectUI = {
    badges(p) {
      return [
        p.schoolProject ? '<span class="badge badge-school">Schoolproject</span>' : '',
        p.groepswerk ? '<span class="badge badge-group">Groepswerk</span>' : '<span class="badge badge-solo">Solo</span>',
      ].join('');
    },
    tags(list, kind) {
      return list.map(t => `<span class="tag tag-${kind}">${t}</span>`).join('');
    },
    image(p, cls, alt) {
      return p.image
        ? `<img src="${p.image}" alt="${alt}" class="${cls}" loading="lazy">`
        : `<div class="${cls}-placeholder">${PLACEHOLDER}</div>`;
    },
  };

  class ProjectCard extends HTMLElement {
    connectedCallback() {
      if (this.rendered) return;
      const p = (window.PROJECTS || []).find(x => x.id === this.getAttribute('project'));
      if (!p) return;
      this.rendered = true;
      const ui = window.ProjectUI;
      this.innerHTML = `
        <a class="project-card" href="project.html?p=${p.id}">
          ${ui.image(p, 'card-img', '')}
          <div class="card-body">
            <div class="chip-row"><span class="badge badge-year">${p.year}</span>${ui.badges(p)}</div>
            <h3 class="card-title">${p.title}</h3>
            <p class="card-desc">${p.shortDesc}</p>
            <div class="chip-row card-tags">${ui.tags(p.tools.slice(0, 2), 'tool')}${ui.tags(p.hard.slice(0, 1), 'hard')}</div>
            <div class="card-foot">
              <span class="card-more">Bekijk project</span>
              <span class="card-arrow">${ARROW}</span>
            </div>
          </div>
        </a>`;
    }
  }

  customElements.define('project-card', ProjectCard);
})();
