 /*
     * ─────────────────────────────────────────────────────────────
     *  PROJECT DATA — pas dit aan voor elk nieuw project
     *
     *  image        : relatief pad naar afbeelding, bv. "../img/project1.jpg"
     *                 of null als er geen afbeelding is
     *  schoolProject: true  → toont "Schoolproject"-badge
     *  groepswerk   : true  → "Groepswerk" | false → "Solo"
     * ─────────────────────────────────────────────────────────────
     */
    const projects = [
      {
        year: 2,
        title: "Feest Op Tafel",
        shortDesc: " Eeen online Webshov voor een een dessertenwinkeltje van een leerkracht. gebouwd in PHP.",
        fullDesc: "Als groep hebben we samen moeten werken om voor de leerkracht een online webshop te bouwen. deze online webshop bevat een productcatalogus, winkelwagen en betalingsfunctionaliteit. Er kunnen ook restjes besteld worden en ingeschreven worden voor workshops",
        image: "../images/Feest.png",
        schoolProject: true,
        groepswerk: true,
        tools: ["PHP", "MySQL", "GitHub"],
        hard: ["PHP","Authenticatie"],
        soft: ["Samenwerking", "Agile / Scrum", "Communicatie"]
      },
      {
        year: 2,
        title: "Kvv Rauw Sport Mol",
        shortDesc: "Voor dit project hebben we een protoype moeten maken voor een aanwezigheidssysteem.",
        fullDesc: "Voor dit project hebben we het prototype moeten maken in Figma, maar voordat we begonnen, hebben we eerst in StarUML een klassediagram en een usecasediagram moeten maken.",
        image: "../images/Mol.png",
        schoolProject: true,
        groepswerk: true,
        tools: ["Figma", "StarUML"],
        hard: ["StarUML"],
        soft: ["Samenwerking met klant", "Technische documentatie"]
      },
      
      {
        year: 1,
title: "MathQuest",
shortDesc: "Een bordspel waarbij een Orange Pi wordt gebruikt als dobbelsteen en een fysiek bord",
fullDesc: "In dit project hebben we een bordspel gemaakt waarbij een Orange Pi wordt gebruikt als dobbelsteen en een fysiek bord. Het spel is ontworpen om kinderen te helpen bij het leren van wiskunde op een leuke en interactieve manier. We hebben Python gebruikt om de logica van het spel te programmeren en Visual Studio Code als onze ontwikkelomgeving.",
image: "../images/MathQuest.png",
schoolProject: true,
groepswerk: true,
tools: ["Visual Studio Code", "Orange Pi"],
hard: ["Python"],
soft: ["Scrum- en sprint samenwerking", "Nauwkeurigheid", "Creativiteit"]
      },
      {
        year: 1,
        title: "bella-cucina-antwerp",
        shortDesc: "een online pagina voor een fictief Italiaans restaurant in Antwerpen, volledig gebouwd met HTML, CSS en JavaScript.",
        fullDesc: "Voor dit project heb ik een website gemaakt voor een Italiaans restaurant in Antwerpen. De website bevatte een menukaart, een reserveringsformulier en een contactpagina. Ik heb ook JavaScript gebruikt om interactieve elementen toe te voegen, zoals een diavoorstelling van gerechten en een dynamische menukaart.",
        image: null,
        schoolProject: true,
        groepswerk: false,
        tools: ["HTML", "CSS", "JavaScript", "VS Code", "GitHub", "Python"],
        hard: ["Responsive design", "Git basics"],
        soft: ["Creativiteit", "Zelfstandig werken", "Probleemoplossend denken"]
      },
      
    ];

    const imgPlaceholderSVG = `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0f4c5c" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" style="opacity:.3">
      <rect x="3" y="3" width="18" height="18" rx="2"/>
      <circle cx="8.5" cy="8.5" r="1.5"/>
      <polyline points="21 15 16 10 5 21"/>
    </svg>`;

    const arrowSVG = `<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#0f4c5c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <line x1="2" y1="12" x2="12" y2="2"/><polyline points="5,2 12,2 12,9"/>
    </svg>`;

    function imgOrPlaceholder(src, imgCls, placeholderCls, alt = 'Project afbeelding') {
      return src
        ? `<img src="${src}" alt="${alt}" class="${imgCls}" loading="lazy">`
        : `<div class="${placeholderCls}">${imgPlaceholderSVG}</div>`;
    }

    function makeBadges(p) {
      let out = '';
      if (p.schoolProject) out += `<span class="badge badge-school">Schoolproject</span>`;
      out += p.groepswerk
        ? `<span class="badge badge-group">Groepswerk</span>`
        : `<span class="badge badge-solo">Solo</span>`;
      return out;
    }

    function makeTags(arr, cls) {
      return arr.map(t => `<span class="tag ${cls}">${t}</span>`).join('');
    }

    function buildCard(p, idx) {
      const div = document.createElement('div');
      div.className = 'project-card';
      div.setAttribute('role', 'button');
      div.setAttribute('tabindex', '0');
      div.setAttribute('aria-label', `Open project: ${p.title}`);
      div.innerHTML = `
        ${imgOrPlaceholder(p.image, 'card-img', 'card-img-placeholder', '')}
        <div class="card-body">
          <div style="display:flex;flex-wrap:wrap;gap:5px;">${makeBadges(p)}</div>
          <p style="font-weight:700;font-size:15px;color:#0f4c5c;line-height:1.3;margin:0;">${p.title}</p>
          <p style="font-size:13px;color:#2d6060;line-height:1.6;font-weight:300;flex:1;margin:0;">${p.shortDesc}</p>
          <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:2px;">
            ${p.tools.slice(0,2).map(t=>`<span class="tag tag-tool">${t}</span>`).join('')}
            ${p.hard.slice(0,1).map(t=>`<span class="tag tag-hard">${t}</span>`).join('')}
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-top:6px;">
            <span style="font-size:12px;color:#1a6e6e;font-weight:600;">Meer info</span>
            <div class="card-arrow">${arrowSVG}</div>
          </div>
        </div>
      `;
      div.addEventListener('click', () => openModal(idx));
      div.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(idx); }
      });
      return div;
    }

    const overlay = document.getElementById('modal-overlay');
    const modalBox = document.getElementById('modal-box');
    let lastFocus = null;

    function openModal(idx) {
      const p = projects[idx];
      lastFocus = document.activeElement;
      document.getElementById('m-eyebrow').textContent = p.year === 2 ? '2de jaar — 2025–2026' : '1ste jaar — 2024–2025';
      document.getElementById('m-title').textContent = p.title;
      document.getElementById('m-desc').textContent = p.fullDesc;
      document.getElementById('m-badges').innerHTML = makeBadges(p);
      document.getElementById('m-img-wrap').innerHTML = imgOrPlaceholder(p.image, 'modal-img', 'modal-img-placeholder', `Afbeelding van ${p.title}`);
      document.getElementById('m-tools').innerHTML = makeTags(p.tools, 'tag-tool');
      document.getElementById('m-hard').innerHTML = makeTags(p.hard, 'tag-hard');
      document.getElementById('m-soft').innerHTML = makeTags(p.soft, 'tag-soft');
      overlay.classList.remove('closing');
      overlay.classList.add('open');
      document.body.classList.add('modal-open');
      modalBox.scrollTop = 0;
      document.getElementById('modal-close').focus();
      document.dispatchEvent(new CustomEvent('projectmodal:open', { detail: { project: p } }));
    }

    function closeModal() {
      if (!overlay.classList.contains('open') || overlay.classList.contains('closing')) return;
      const finish = () => {
        overlay.classList.remove('open', 'closing');
        document.body.classList.remove('modal-open');
        document.dispatchEvent(new CustomEvent('projectmodal:close'));
        if (lastFocus) lastFocus.focus();
      };
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return finish();
      overlay.classList.add('closing');
      setTimeout(finish, 180);
    }

    // Keep keyboard focus inside the open popup.
    function trapFocus(e) {
      const focusable = [...modalBox.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])')]
        .filter(el => !el.hidden && el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }

    document.getElementById('modal-close').addEventListener('click', closeModal);
    overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
    document.addEventListener('keydown', e => {
      if (!overlay.classList.contains('open')) return;
      if (e.key === 'Escape') closeModal();
      if (e.key === 'Tab') trapFocus(e);
    });

    /* ── Render years newest first ── */
    const yearLabels = { 1: '1ste jaar — 2024–2025', 2: '2de jaar — 2025–2026' };
    const years = [...new Set(projects.map(p => p.year))].sort((a, b) => b - a);
    const main = document.getElementById('main-content');

    years.forEach(yr => {
      const section = document.createElement('section');
      section.innerHTML = `
        <p class="text-xs font-semibold tracking-[.2em] uppercase text-[#7c6a32] mb-1">Schooljaar</p>
        <h2 class="font-display text-3xl font-black text-[#0f4c5c] mb-2">${yearLabels[yr]}</h2>
        <div class="w-10 h-0.5 bg-gradient-to-r from-[#d4af37] to-transparent rounded mb-8"></div>
      `;
      const grid = document.createElement('div');
      grid.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5';
      projects
        .map((p, i) => ({ p, i }))
        .filter(({ p }) => p.year === yr)
        .forEach(({ p, i }) => grid.appendChild(buildCard(p, i)));
      section.appendChild(grid);
      main.appendChild(section);
    });