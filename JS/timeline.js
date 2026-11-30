/*
 * About page timeline: the pixel character runs to the milestone the visitor
 * clicks / taps, or selects with the keyboard (Tab / Enter), then idles.
 * (No hover: it reacted too easily while moving the mouse over the page.)
 *
 * Normal mode: vertical timeline, the character walks up and down the line.
 *              All milestone cards are always visible.
 * Pixel mode:  a horizontal level. The character runs under the chosen block
 *              and jumps against it; the block bumps, turns teal and only that
 *              milestone's card appears below the level.
 *
 * Purely decorative movement: with reduced motion the result is shown at once.
 */
(function () {
  const timeline = document.querySelector('[data-timeline]');
  if (!timeline) return;

  const walker = timeline.querySelector('.timeline-walker');
  const track = timeline.querySelector('.timeline-track');
  const steps = [...timeline.querySelectorAll('.timeline-step')];
  const cards = steps.map(s => s.querySelector('.timeline-card'));
  const controls = timeline.querySelector('.timeline-controls');
  const prevBtn = timeline.querySelector('[data-tl-prev]');
  const nextBtn = timeline.querySelector('[data-tl-next]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const SHEET = new URL('../images/pixel/character.png', document.currentScript.src).href;
  const FRAME_W = 56, FRAME_H = 96;
  const WALK_DOWN = [18, 19, 20, 21];      // towards the viewer
  const WALK_UP = [22, 23, 24, 25];        // away from the viewer
  const RUN = [2, 3, 4, 5, 6, 7];          // side run (faces right; mirrored for left)
  const JUMP_FRAME = 4;                    // mid-stride run frame, used in the air
  const SPEED = 420;                       // px per second (3x the old walk)
  const STEP_MS = 90;                      // time per animation frame while moving
  const JUMP_UP_MS = 170, JUMP_DOWN_MS = 190;
  const HEAD_TOP = 4;                      // empty rows above the hair in the sprite

  let current = 0;
  let x = 0, y = 0;
  let facingLeft = false;
  let walkId = 0;
  let started = false;

  const isPixel = () => document.documentElement.dataset.mode === 'pixel';
  const host = () => (isPixel() ? track : timeline);
  const markerOf = i => steps[i].querySelector('.tl-marker');

  // Position of an element inside the host, from layout (ignores hover transforms).
  function offsetIn(el, root) {
    let top = 0, left = 0;
    for (let n = el; n && n !== root; n = n.offsetParent) { top += n.offsetTop; left += n.offsetLeft; }
    return { top, left };
  }

  function target(i) {
    const root = host();
    if (isPixel()) {
      const sky = parseFloat(getComputedStyle(track).getPropertyValue('--tl-sky')) || 224;
      const s = steps[i];
      return {
        x: Math.round(s.offsetLeft + s.offsetWidth / 2 - FRAME_W / 2),   // right under the block
        y: Math.round(sky - FRAME_H + 2),                                 // feet on the grass
      };
    }
    const line = timeline.querySelector('.timeline-line');
    const l = offsetIn(line, root);
    return {
      x: Math.round(l.left + line.offsetWidth / 2 - FRAME_W / 2),
      y: offsetIn(markerOf(i), root).top - FRAME_H + 6,   // feet on the marker
    };
  }

  // How high the jump goes: until the top of the hair touches the block.
  function jumpHeight(i) {
    const m = markerOf(i);
    const blockBottom = m.offsetTop + m.offsetHeight;
    return Math.max(12, target(i).y + HEAD_TOP - blockBottom);
  }

  function place() {
    walker.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)` + (facingLeft ? ' scaleX(-1)' : '');
  }

  function showFrame(frame) {
    walker.style.backgroundPosition = `${-frame * FRAME_W}px 0`;
  }

  function setIdle(on) {
    walker.classList.toggle('is-idle', on && !reduceMotion.matches);
    if (on) { facingLeft = false; showFrame(0); place(); }
  }

  function markCurrent(i) {
    steps.forEach((s, n) => s.classList.toggle('is-current', n === i));
    if (prevBtn) prevBtn.disabled = i === 0;
    if (nextBtn) nextBtn.disabled = i === steps.length - 1;
  }

  // Pixel mode: show only this milestone's card (and let the block bump).
  function reveal(i, bump) {
    steps.forEach((s, n) => s.classList.toggle('is-revealed', n === i));
    markCurrent(i);
    if (bump) {
      const m = markerOf(i);
      m.classList.remove('is-bumped');
      void m.offsetWidth;                      // restart the bump animation
      m.classList.add('is-bumped');
    }
  }
  function hideCards() {
    steps.forEach(s => s.classList.remove('is-revealed'));
  }

  // Keep the level tall enough for the tallest card, so nothing jumps around.
  function sizeCards() {
    if (!isPixel()) { track.style.removeProperty('--tl-card-h'); return; }
    const h = Math.max(...cards.map(c => c.offsetHeight));
    track.style.setProperty('--tl-card-h', h + 'px');
  }

  // Animate from the current position to (tx, ty); calls done() at the end.
  function move(id, tx, ty, frames, done) {
    const fromX = x, fromY = y;
    const dist = Math.hypot(tx - fromX, ty - fromY);
    if (dist < 2) { x = tx; y = ty; done(); return; }
    facingLeft = Math.abs(tx - fromX) > Math.abs(ty - fromY) && tx < fromX;
    const duration = Math.max(180, (dist / SPEED) * 1000);
    const start = performance.now();
    walker.classList.remove('is-idle');
    function tick(now) {
      if (id !== walkId) return;               // a newer selection took over from here
      const t = Math.min(1, (now - start) / duration);
      x = fromX + (tx - fromX) * t;
      y = fromY + (ty - fromY) * t;
      showFrame(frames[Math.floor((now - start) / STEP_MS) % frames.length]);
      place();
      if (t < 1) requestAnimationFrame(tick); else done();
    }
    requestAnimationFrame(tick);
  }

  // Jump straight up against block i, then land.
  function jump(id, i, done) {
    const ground = y;
    const peak = ground - jumpHeight(i);
    const start = performance.now();
    let hit = false;
    walker.classList.remove('is-idle');
    showFrame(JUMP_FRAME);
    function tick(now) {
      if (id !== walkId) return;
      const t = now - start;
      if (t < JUMP_UP_MS) {
        const k = t / JUMP_UP_MS;
        y = ground - (ground - peak) * (1 - (1 - k) * (1 - k));          // ease out
      } else {
        if (!hit) { hit = true; reveal(i, true); }                         // head hits the block
        const k = Math.min(1, (t - JUMP_UP_MS) / JUMP_DOWN_MS);
        y = peak + (ground - peak) * k * k;                                // ease in
      }
      place();
      if (t < JUMP_UP_MS + JUMP_DOWN_MS) requestAnimationFrame(tick);
      else { y = ground; done(); }
    }
    requestAnimationFrame(tick);
  }

  function walkTo(i) {
    if (!started || i < 0 || i >= steps.length) return;
    const id = ++walkId;                       // interrupts any run or jump in progress
    const to = target(i);
    current = i;

    if (!isPixel()) {
      markCurrent(i);
      if (reduceMotion.matches) { x = to.x; y = to.y; setIdle(true); return; }
      const frames = to.y > y ? WALK_DOWN : WALK_UP;
      move(id, to.x, to.y, frames, () => setIdle(true));
      return;
    }

    // Pixel mode
    if (reduceMotion.matches) {
      x = to.x; y = to.y; setIdle(true); reveal(i, false);
      return;
    }
    hideCards();
    move(id, to.x, to.y, RUN, () => jump(id, i, () => setIdle(true)));
  }

  // Put the walker in the right container for the current mode and snap it in place.
  function snap() {
    if (!started) return;
    walkId++;
    const root = host();
    if (walker.parentElement !== root) root.prepend(walker);
    sizeCards();
    updateControls();
    const t = target(current);
    x = t.x; y = t.y;
    setIdle(true);
    if (isPixel()) reveal(current, false); else steps.forEach(s => s.classList.remove('is-revealed'));
  }

  function updateControls() {
    if (!controls) return;
    controls.hidden = !(isPixel() && track.scrollWidth > track.clientWidth + 1);
  }

  function start() {
    if (started) return;
    started = true;
    steps.forEach((s, i) => s.style.setProperty('--col', i));
    track.classList.add('is-live');
    walker.style.backgroundImage = `url("${SHEET}")`;
    snap();
    markCurrent(current);
  }

  steps.forEach((step, i) => {
    step.addEventListener('click', e => {
      if (isPixel() && e.target.closest('.timeline-card')) return;   // reading the card is not a new jump
      walkTo(i);
    });
    step.addEventListener('focus', () => { if (current !== i) walkTo(i); });
    step.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); walkTo(i); }
    });
  });
  if (prevBtn) prevBtn.addEventListener('click', () => walkTo(current - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => walkTo(current + 1));

  // Keep the character on its milestone when the layout changes
  // (resizing, fonts loading, switching between normal and pixel mode).
  if ('ResizeObserver' in window) new ResizeObserver(() => snap()).observe(timeline);
  document.addEventListener('portfoliomodechange', () => requestAnimationFrame(snap));

  // Only load the sprite when the timeline comes into view; pause the idle loop off screen.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) start();
        walker.classList.toggle('is-offscreen', !e.isIntersecting);
      });
    }, { rootMargin: '200px 0px' }).observe(timeline);
  } else {
    start();
  }
})();
