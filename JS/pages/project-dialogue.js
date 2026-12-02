/*
 * Project page: the pixel character tells about the project in a game-style
 * dialogue box. The lines only repeat the project data, and all of it is also
 * on the page itself, so nobody has to wait for the dialogue.
 */
(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const SHEET = new URL('../../images/pixel/character.png', document.currentScript.src).href;
  const TALK = [16, 17];
  const IDLE = [0, 1];
  const TYPE_MS = 28;

  function listNL(items) {
    if (items.length <= 1) return items.join('');
    return items.slice(0, -1).join(', ') + ' en ' + items[items.length - 1];
  }

  function buildLines(p) {
    const out = [`Dit project heet ${p.title}.`];
    const year = p.year === 2 ? 'tweede' : 'eerste';
    out.push(p.schoolProject ? `Het was een schoolproject in mijn ${year} jaar.` : `Ik maakte het in mijn ${year} jaar.`);
    out.push(p.groepswerk ? 'Ik werkte hieraan samen in een groep.' : 'Dit project maakte ik alleen.');
    if (p.tools.length) out.push(`Tools: ${listNL(p.tools)}.`);
    if (p.hard.length) out.push(`Hard skills: ${listNL(p.hard)}.`);
    if (p.soft.length) out.push(`Soft skills: ${listNL(p.soft)}.`);
    return out;
  }

  function start(p) {
    const scene = document.querySelector('.cutscene');
    if (!scene) return;
    const box = scene.querySelector('.dialogue');
    const visual = scene.querySelector('.dialogue-visual');
    const live = scene.querySelector('[aria-live]');
    const progress = scene.querySelector('.dialogue-progress');
    const nextBtn = scene.querySelector('.dialogue-next');
    const charEl = scene.querySelector('.cutscene-char');
    const lines = buildLines(p);
    let index = 0, typing = false, typeTimer = null, animTimer = null;

    charEl.style.backgroundImage = `url("${SHEET}")`;

    function animate(frames, ms) {
      clearInterval(animTimer);
      let i = 0;
      const show = () => {
        const w = charEl.offsetWidth || 56;     // frame width follows the displayed size
        charEl.style.backgroundPosition = `${-frames[i % frames.length] * w}px 0`;
        i++;
      };
      show();
      if (!reduceMotion.matches) animTimer = setInterval(show, ms);
    }

    function finishTyping() {
      clearInterval(typeTimer);
      typing = false;
      visual.textContent = lines[index];
      animate(IDLE, 650);
    }

    function showLine(n) {
      index = n;
      const text = lines[n];
      const last = n === lines.length - 1;
      progress.textContent = `${n + 1}/${lines.length}`;
      nextBtn.textContent = last ? 'Opnieuw' : 'Volgende';
      nextBtn.setAttribute('aria-label', last ? 'Dialoog opnieuw starten' : 'Volgende zin');
      live.textContent = text;
      clearInterval(typeTimer);
      if (reduceMotion.matches) { visual.textContent = text; typing = false; animate(IDLE, 650); return; }
      typing = true;
      let shown = 0;
      visual.textContent = '';
      animate(TALK, 160);
      typeTimer = setInterval(() => {
        shown++;
        visual.textContent = text.slice(0, shown);
        if (shown >= text.length) finishTyping();
      }, TYPE_MS);
    }

    // First press completes the current line, the next press moves on.
    function advance() {
      if (typing) return finishTyping();
      showLine(index + 1 < lines.length ? index + 1 : 0);
    }

    nextBtn.addEventListener('click', e => { e.stopPropagation(); advance(); });
    box.addEventListener('click', advance);
    box.addEventListener('keydown', e => {
      if (e.target === nextBtn) return;
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); advance(); }
    });
    showLine(0);
  }

  // project.js may have run before or after this file.
  if (window.currentProject) start(window.currentProject);
  else document.addEventListener('project:ready', e => start(e.detail.project), { once: true });
})();
