/*
 * Project detail page: html/project.html?p=<id>
 * Fills the page from window.PROJECTS. Unknown id -> friendly message.
 */
(function () {
  const page = document.getElementById('project-page');
  if (!page || !window.PROJECTS) return;
  const list = window.PROJECTS;
  const id = new URLSearchParams(location.search).get('p');
  const index = list.findIndex(p => p.id === id);
  const ui = window.ProjectUI;

  if (index < 0) {
    document.title = 'Project niet gevonden — Arne Van Gorp';
    page.innerHTML = `
      <section class="pixel-panel project-missing">
        <h1 class="page-title">Project niet gevonden</h1>
        <p>Dit project bestaat niet (meer). Bekijk alle projecten in het overzicht.</p>
        <a class="cta-btn" href="projects.html">Naar alle projecten</a>
      </section>`;
    return;
  }

  const p = list[index];
  const prev = list[(index - 1 + list.length) % list.length];
  const next = list[(index + 1) % list.length];
  const yearText = p.year === 2 ? '2de jaar — 2025–2026' : '1ste jaar — 2024–2025';
  document.title = `${p.title} — Projecten — Arne Van Gorp`;

  const section = (title, body) => body ? `
    <section class="pixel-panel project-block">
      <h2 class="project-block__title">${title}</h2>
      ${body}
    </section>` : '';

  const links = p.links ? [
    p.links.github ? `<a class="cta-btn" href="${p.links.github}" target="_blank" rel="noopener">GitHub-repository</a>` : '',
    p.links.demo ? `<a class="cta-btn" href="${p.links.demo}" target="_blank" rel="noopener">Live demo</a>` : '',
  ].join('') : '';

  page.innerHTML = `
    <a class="back-link" href="projects.html">&larr; Alle projecten</a>

    <article class="project-detail" aria-labelledby="project-title">
      <header class="pixel-panel project-hero">
        <div class="project-hero__media">${ui.image(p, 'project-hero__img', `Afbeelding van ${p.title}`)}</div>
        <div class="project-hero__text">
          <div class="chip-row">${ui.badges(p)}</div>
          <p class="eyebrow">${yearText}</p>
          <h1 id="project-title" class="page-title">${p.title}</h1>
          <div class="divider"></div>
          <p class="lead">${p.shortDesc}</p>
        </div>
      </header>

      <!-- The pixel character tells about the project (JS/pages/project-dialogue.js) -->
      <section class="cutscene pixel-panel" aria-label="Dialoog over dit project">
        <span class="cutscene-char pixel-sprite" aria-hidden="true"></span>
        <div class="dialogue" tabindex="0">
          <p class="dialogue-text">
            <span class="dialogue-visual" aria-hidden="true"></span>
            <span class="sr-only" aria-live="polite"></span>
          </p>
          <div class="dialogue-controls">
            <span class="dialogue-progress"></span>
            <button type="button" class="dialogue-next">Volgende</button>
          </div>
        </div>
      </section>

      <div class="project-blocks">
        ${section('Over het project', `<p>${p.fullDesc}</p>`)}
        ${section('Tools &amp; technologieën', p.tools.length ? `<div class="chip-row">${ui.tags(p.tools, 'tool')}</div>` : '')}
        ${section('Hard skills', p.hard.length ? `<div class="chip-row">${ui.tags(p.hard, 'hard')}</div>` : '')}
        ${section('Soft skills', p.soft.length ? `<div class="chip-row">${ui.tags(p.soft, 'soft')}</div>` : '')}
        ${section('Links', links ? `<div class="btn-row">${links}</div>` : '')}
      </div>
    </article>

    <nav class="project-pager" aria-label="Andere projecten">
      <a class="cta-btn" href="project.html?p=${prev.id}" rel="prev">&larr; ${prev.title}</a>
      <a class="cta-btn" href="project.html?p=${next.id}" rel="next">${next.title} &rarr;</a>
    </nav>`;

  window.currentProject = p;
  document.dispatchEvent(new CustomEvent('project:ready', { detail: { project: p } }));
})();
