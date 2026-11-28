/*
 * About page timeline: a small version of the pixel character walks along the
 * timeline to the milestone the visitor hovers (mouse) or taps (touch), then idles.
 * Purely decorative: the timeline content works without it.
 */
(function () {
  const timeline = document.querySelector('[data-timeline]');
  if (!timeline) return;

  const walker = timeline.querySelector('.timeline-walker');
  const line = timeline.querySelector('.timeline-line');
  const steps = [...timeline.querySelectorAll('.timeline-step')];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const SHEET = new URL('../images/pixel/character.png', document.currentScript.src).href;
  const FRAME_W = 56, FRAME_H = 96;
  const WALK_DOWN = [18, 19, 20, 21];      // towards the viewer
  const WALK_UP = [22, 23, 24, 25];        // away from the viewer
  const SPEED = 140;                       // px per second
  const STEP_MS = 140;                     // time per walking frame

  let current = 0;
  let y = 0;
  let walkId = 0;
  let started = false;

  const dotOf = i => steps[i].querySelector('.tl-marker');

  function lineX() {
    const l = line.getBoundingClientRect();
    const t = timeline.getBoundingClientRect();
    return Math.round(l.left - t.left + l.width / 2 - FRAME_W / 2);
  }

  // Top of an element inside the timeline, from layout (ignores hover transforms).
  function offsetTop(el) {
    let top = 0;
    for (let n = el; n && n !== timeline; n = n.offsetParent) top += n.offsetTop;
    return top;
  }

  // Feet rest on top of the milestone marker.
  function stopY(i) {
    return offsetTop(dotOf(i)) - FRAME_H + 6;
  }

  function place() {
    walker.style.transform = `translate(${lineX()}px, ${Math.round(y)}px)`;
  }

  function showFrame(frame) {
    walker.style.backgroundPosition = `${-frame * FRAME_W}px 0`;
  }

  function setIdle(on) {
    walker.classList.toggle('is-idle', on && !reduceMotion.matches);
    if (on) showFrame(0);
  }

  function markCurrent(i) {
    steps.forEach((s, n) => s.classList.toggle('is-current', n === i));
  }

  function walkTo(i) {
    if (!started) return;
    const id = ++walkId;
    const from = y;
    const to = stopY(i);
    markCurrent(i);

    if (reduceMotion.matches || Math.abs(to - from) < 2) {
      y = to; current = i; place(); setIdle(true);
      return;
    }

    const frames = to > from ? WALK_DOWN : WALK_UP;
    const duration = Math.max(260, (Math.abs(to - from) / SPEED) * 1000);
    const start = performance.now();
    setIdle(false);

    function tick(now) {
      if (id !== walkId) return;                         // a newer walk took over
      const t = Math.min(1, (now - start) / duration);
      y = from + (to - from) * t;
      showFrame(frames[Math.floor((now - start) / STEP_MS) % frames.length]);
      place();
      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        current = i;
        setIdle(true);
      }
    }
    requestAnimationFrame(tick);
  }

  function start() {
    if (started) return;
    started = true;
    walker.style.backgroundImage = `url("${SHEET}")`;
    y = stopY(current);
    place();
    setIdle(true);
    markCurrent(current);
  }

  steps.forEach((step, i) => {
    step.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') walkTo(i); });
    step.addEventListener('click', () => walkTo(i));
  });

  // Keep the character on its milestone when the layout changes
  // (resizing, fonts loading, switching between normal and pixel mode).
  function snap() {
    if (!started) return;
    walkId++;
    y = stopY(current);
    place();
    setIdle(true);
  }
  if ('ResizeObserver' in window) new ResizeObserver(snap).observe(timeline);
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
