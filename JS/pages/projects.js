/* Projects overview: all projects in one grid, newest year first.
   The year is shown on each card (no sections per school year). */
(function () {
  const main = document.getElementById('main-content');
  if (!main || !window.PROJECTS) return;
  // newest year first; within the same year the order of JS/data/projects.js
  const items = window.PROJECTS.map((p, i) => ({ p, i }))
    .sort((a, b) => (b.p.year - a.p.year) || (a.i - b.i))
    .map(x => x.p);

  main.innerHTML = `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      ${items.map(p => `<project-card project="${p.id}"></project-card>`).join('')}
    </div>`;
})();
