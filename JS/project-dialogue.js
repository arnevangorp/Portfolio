/*
 * Pixel mode: when a project popup opens, the pixel character tells the visitor
 * about the project in a game-style dialogue box below the project information.
 * The lines only repeat information from the project data, and everything stays
 * readable in the popup itself, so nobody has to wait for the dialogue.
 */
(function () {
  const cutscene = document.getElementById('m-cutscene');
  if (!cutscene) return;

  const root = document.documentElement;
  const box = cutscene.querySelector('.dialogue');
  const visual = cutscene.querySelector('.dialogue-visual');
  const live = cutscene.querySelector('[aria-live]');
  const progress = cutscene.querySelector('.dialogue-progress');
  const nextBtn = cutscene.querySelector('.dialogue-next');
  const charEl = cutscene.querySelector('.cutscene-char');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const SHEET = new URL('../images/pixel/character.png', document.currentScript.src).href;
  const TALK = [16, 17];
  const IDLE = [0, 1];
  const TYPE_MS = 28;              // per character

  let lines = [];
  let index = 0;
  let typing = false;
  let typeTimer = null;
  let animTimer = null;
  let project = null;

  const isPixel = () => root.dataset.mode === 'pixel';

  function listNL(items) {
    if (items.length <= 1) return items.join('');
    return items.slice(0, -1).join(', ') + ' en ' + items[items.length - 1];
  }

  // Built only from the project data in java.js.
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

  // Character animation: talking while text appears, idle otherwise.
  function animate(frames, ms) {
    clearInterval(animTimer);
    let i = 0;
    // Frame width follows the displayed size (56px on small screens, 112px on larger ones).
    const show = () => {
      const w = charEl.offsetWidth || 56;
      charEl.style.backgroundPosition = `${-frames[i % frames.length] * w}px 0`;
      i++;
    };
    show();
    if (!reduceMotion.matches) animTimer = setInterval(show, ms);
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

    if (reduceMotion.matches) {
      visual.textContent = text;
      typing = false;
      animate(IDLE, 650);
      return;
    }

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

  function finishTyping() {
    clearInterval(typeTimer);
    typing = false;
    visual.textContent = lines[index];
    animate(IDLE, 650);
  }

  // First press completes the current line, the next press moves on.
  function advance() {
    if (!lines.length) return;
    if (typing) return finishTyping();
    showLine(index + 1 < lines.length ? index + 1 : 0);
  }

  function start(p) {
    project = p;
    if (!isPixel()) return stop();
    lines = buildLines(p);
    cutscene.hidden = false;
    charEl.style.backgroundImage = `url("${SHEET}")`;
    showLine(0);
  }

  function stop() {
    clearInterval(typeTimer);
    clearInterval(animTimer);
    typing = false;
    cutscene.hidden = true;
  }

  nextBtn.addEventListener('click', e => { e.stopPropagation(); advance(); });
  box.addEventListener('click', advance);
  box.addEventListener('keydown', e => {
    if (e.target === nextBtn) return;
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); advance(); }
  });

  document.addEventListener('projectmodal:open', e => start(e.detail.project));
  document.addEventListener('projectmodal:close', () => { stop(); project = null; });
  document.addEventListener('portfoliomodechange', () => {
    if (!project) return;
    if (isPixel()) start(project); else stop();
  });
})();
