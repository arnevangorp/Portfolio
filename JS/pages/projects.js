/* Projects overview: one section per school year, newest first. */
(function () {
  const main = document.getElementById('main-content');
  if (!main || !window.PROJECTS) return;
  const yearLabels = { 1: '1ste jaar — 2024–2025', 2: '2de jaar — 2025–2026' };
  const years = [...new Set(window.PROJECTS.map(p => p.year))].sort((a, b) => b - a);

  main.innerHTML = years.map(yr => `
    <section>
      <p class="text-xs font-semibold tracking-[.2em] uppercase text-[#7c6a32] mb-1">Schooljaar</p>
      <h2 class="font-display text-3xl font-black text-[#0f4c5c] mb-2">${yearLabels[yr]}</h2>
      <div class="w-10 h-0.5 bg-gradient-to-r from-[#d4af37] to-transparent rounded mb-8"></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        ${window.PROJECTS.filter(p => p.year === yr).map(p => `<project-card project="${p.id}"></project-card>`).join('')}
      </div>
    </section>`).join('');
})();
