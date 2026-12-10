/* Projects overview: all projects in one grid, newest year first, with a
   filter on year and on kind of project (group work or solo).
   States:
   - loading: the page HTML shows "Projecten laden…" until this script runs;
   - empty:   no project matches the filter -> message + "Wis de filters";
   - error:   the project data did not load -> message + "Herlaad de pagina".
   The chosen filter is kept in the URL (?jaar=2026&soort=solo). */
(function () {
  const main = document.getElementById('main-content');
  if (!main) return;

  // ── error state: no project data ──
  if (!Array.isArray(window.PROJECTS) || !window.PROJECTS.length) {
    main.innerHTML = `
      <div class="filter-message filter-message--error" role="alert">
        <p class="filter-message__title">De projecten konden niet geladen worden.</p>
        <p>Controleer je internetverbinding en probeer het opnieuw.</p>
        <button type="button" class="filter-btn filter-btn--action" data-reload>Herlaad de pagina</button>
      </div>`;
    main.querySelector('[data-reload]').addEventListener('click', () => location.reload());
    return;
  }

  // newest year first; within the same year the order of JS/data/projects.js
  const all = window.PROJECTS.map((p, i) => ({ p, i }))
    .sort((a, b) => (b.p.year - a.p.year) || (a.i - b.i))
    .map(x => x.p);
  const years = [...new Set(all.map(p => String(p.year)))];

  const KINDS = [['groep', 'Groepswerk'], ['solo', 'Solo']];
  const params = new URLSearchParams(location.search);
  const state = {
    jaar: years.includes(params.get('jaar')) ? params.get('jaar') : 'alle',
    soort: KINDS.some(([k]) => k === params.get('soort')) ? params.get('soort') : 'alle',
  };

  const button = (group, value, label) =>
    `<button type="button" class="filter-btn" data-group="${group}" data-value="${value}" aria-pressed="false">${label}</button>`;

  main.innerHTML = `
    <div class="project-filter" role="group" aria-labelledby="filter-title">
      <p class="project-filter__title" id="filter-title">Filter de projecten</p>
      <div class="project-filter__row" role="group" aria-labelledby="filter-year">
        <span class="project-filter__label" id="filter-year">Jaar</span>
        ${button('jaar', 'alle', 'Alle jaren')}
        ${years.map(y => button('jaar', y, y)).join('')}
      </div>
      <div class="project-filter__row" role="group" aria-labelledby="filter-kind">
        <span class="project-filter__label" id="filter-kind">Soort</span>
        ${button('soort', 'alle', 'Alle soorten')}
        ${KINDS.map(([k, label]) => button('soort', k, label)).join('')}
      </div>
      <p class="project-filter__status" role="status" aria-live="polite" data-status></p>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" data-grid></div>
    <div class="filter-message" data-empty hidden>
      <p class="filter-message__title">Geen projecten gevonden.</p>
      <p data-empty-text></p>
      <button type="button" class="filter-btn filter-btn--action" data-clear>Wis de filters</button>
    </div>`;

  const grid = main.querySelector('[data-grid]');
  const status = main.querySelector('[data-status]');
  const empty = main.querySelector('[data-empty]');
  const emptyText = main.querySelector('[data-empty-text]');
  const buttons = [...main.querySelectorAll('.filter-btn[data-group]')];

  const kindLabel = () => (KINDS.find(([k]) => k === state.soort) || [])[1];
  const describe = () => [state.jaar !== 'alle' ? `uit ${state.jaar}` : '', kindLabel() ? `met de soort ${kindLabel()}` : '']
    .filter(Boolean).join(' en ');

  function render() {
    const list = all.filter(p =>
      (state.jaar === 'alle' || String(p.year) === state.jaar) &&
      (state.soort === 'alle' || (state.soort === 'groep') === Boolean(p.groepswerk)));

    buttons.forEach(b => b.setAttribute('aria-pressed', String(state[b.dataset.group] === b.dataset.value)));
    grid.innerHTML = list.map(p => `<project-card project="${p.id}"></project-card>`).join('');
    grid.hidden = !list.length;
    empty.hidden = list.length > 0;
    emptyText.textContent = list.length ? '' : `Er is geen project ${describe()}. Kies een ander jaar of een andere soort.`;
    const filtered = state.jaar !== 'alle' || state.soort !== 'alle';
    status.textContent = `${list.length} ${list.length === 1 ? 'project' : 'projecten'}${filtered ? ' ' + describe() : ''}`;

    // keep the filter in the URL, so a link or the back button shows the same list
    const q = new URLSearchParams();
    if (state.jaar !== 'alle') q.set('jaar', state.jaar);
    if (state.soort !== 'alle') q.set('soort', state.soort);
    history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : ''));
  }

  buttons.forEach(b => b.addEventListener('click', () => {
    state[b.dataset.group] = b.dataset.value;
    render();
  }));
  main.querySelector('[data-clear]').addEventListener('click', () => {
    state.jaar = 'alle';
    state.soort = 'alle';
    render();
    buttons[0].focus();
  });

  render();
})();
