/*
 * Home page, night + pixel mode only: the black hole.
 * Clicking it pulls the whole page into the hole (it spirals and shrinks
 * towards it), the screen goes deep blue, and the site comes back in
 * normal mode — still at night ("the real version").
 * With reduced motion it is a short fade instead.
 */
(function () {
  const hole = document.querySelector('[data-black-hole]');
  if (!hole) return;
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let busy = false;

  function cover(duration) {
    const veil = document.createElement('div');
    veil.className = 'black-hole-veil';
    veil.setAttribute('aria-hidden', 'true');
    root.appendChild(veil);                    // outside <body>, so it is not pulled in
    const anim = veil.animate([{ opacity: 0 }, { opacity: 1 }], { duration, fill: 'forwards', easing: 'ease-in' });
    return { veil, done: anim.finished };
  }

  function arrive(veil) {
    window.portfolio.applyMode('normal');      // night mode stays on
    window.scrollTo(0, 0);
    const out = veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, fill: 'forwards', easing: 'ease-out' });
    out.finished.then(() => { veil.remove(); busy = false; });
  }

  hole.addEventListener('click', async () => {
    if (busy || !window.portfolio) return;
    busy = true;

    if (reduceMotion.matches) {
      const { veil, done } = cover(250);
      await done;
      return arrive(veil);
    }

    // Pull the page towards the centre of the black hole.
    const r = hole.getBoundingClientRect();
    const cx = r.left + r.width / 2 + window.scrollX;
    const cy = r.top + r.height / 2 + window.scrollY;
    const body = document.body;
    body.style.transformOrigin = `${cx}px ${cy}px`;
    hole.classList.add('is-active');
    const pull = body.animate([
      { transform: 'none', filter: 'none' },
      { transform: 'rotate(-200deg) scale(.35)', offset: .6 },
      { transform: 'rotate(-540deg) scale(0)' },
    ], { duration: 1200, easing: 'cubic-bezier(.55, 0, .85, .35)', fill: 'forwards' });

    await new Promise(res => setTimeout(res, 850));
    const { veil, done } = cover(400);
    await Promise.all([pull.finished, done]);
    pull.cancel();
    body.style.transformOrigin = '';
    hole.classList.remove('is-active');
    arrive(veil);
  });
})();
