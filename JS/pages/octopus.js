/*
 * Home, deep water (light theme): an octopus.
 * Most of the time he swims around in short pushes (tentacles: closed ->
 * half open -> open -> half open -> closed), now and then he sinks to the
 * seabed, stands there for a few seconds wiggling his tentacles, and swims
 * off again.
 * He never swims through the text: he stays left or right of the title, text
 * and buttons, and to get to the other side he goes underneath them, just
 * above the sand. On narrow screens (text over the full width) he stays below
 * the text.
 * Sprite: images/pixel/octopus.png (5 frames of 20 x 20 environment pixels:
 * swim closed, swim open, stand A, stand B, swim half open).
 * At night the deep-water decoration is hidden (space theme), so he is too.
 */
(function () {
  const oct = document.querySelector('.env-octopus');
  const section = oct && oct.closest('.env-deep');
  const content = section && section.querySelector('.env-content');
  if (!oct || !section) return;

  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const FRAME = { closed: 0, open: 1, standA: 2, standB: 3, half: 4 };
  const SIZE = 20;                       // sprite size in environment pixels

  const px = () => parseFloat(getComputedStyle(root).getPropertyValue('--px')) || 3;
  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const showFrame = f => { oct.style.backgroundPosition = `${-f * SIZE * px()}px 0`; };

  // The area the text really covers (title, line, text, buttons), relative to the section
  function textBox() {
    const sr = section.getBoundingClientRect();
    let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
    const add = rect => {
      if (!rect.width && !rect.height) return;
      l = Math.min(l, rect.left); t = Math.min(t, rect.top); r = Math.max(r, rect.right); b = Math.max(b, rect.bottom);
    };
    if (content) {
      [...content.children].forEach(el => {
        const er = el.getBoundingClientRect();
        if (el.children.length && getComputedStyle(el).display.includes('flex')) {
          [...el.children].forEach(c => add(c.getBoundingClientRect()));   // the buttons
        } else if (er.height < 8) {
          add(er);                                                         // the small gold line
        } else {
          const range = document.createRange();                           // only the text itself, not the full-width block
          range.selectNodeContents(el);
          add(range.getBoundingClientRect());
        }
      });
    }
    if (l === Infinity) return null;
    return { l: l - sr.left, t: t - sr.top, r: r - sr.left, b: b - sr.top };
  }

  // Free zones: left of the text, right of the text, and the band below it
  function zones() {
    const p = px(), size = SIZE * p, m = 6 * p;
    const w = section.clientWidth, h = section.clientHeight;
    const floor = h - 13 * p - size;                 // feet on the sand, like the seaweed
    const minX = w * 0.03, maxX = w * 0.97 - size, minY = h * 0.1;
    const tb = textBox() || { l: w / 2, r: w / 2, t: h / 2, b: h / 2 };
    const z = { size, floor, minX, maxX, below: Math.min(floor, tb.b + m) };
    if (tb.l - m - size >= minX) z.left = { x0: minX, x1: tb.l - m - size, y0: minY, y1: floor };
    if (tb.r + m <= maxX) z.right = { x0: tb.r + m, x1: maxX, y0: minY, y1: floor };
    z.bottom = { x0: minX, x1: maxX, y0: z.below, y1: floor };
    return z;
  }
  const inZone = (zone, x, y) => zone && x >= zone.x0 - 1 && x <= zone.x1 + 1 && y >= zone.y0 - 1 && y <= zone.y1 + 1;
  const pick = zone => ({ x: rand(zone.x0, zone.x1), y: rand(zone.y0, zone.y1) });

  let x = 0, y = 0, tilt = 0;
  const place = () => { oct.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0) rotate(${tilt.toFixed(1)}deg)`; };

  // A route that never crosses the text: change sides only below it
  function route(to, z) {
    const sideOf = (sx, sy) => inZone(z.left, sx, sy) ? 'left' : inZone(z.right, sx, sy) ? 'right' : 'bottom';
    const from = sideOf(x, y), dest = sideOf(to.x, to.y);
    const fromLow = y >= z.below, toLow = to.y >= z.below;
    if (from === dest || (fromLow && toLow)) return [to];
    const lowY = Math.max(z.below, Math.min(z.floor, (z.below + z.floor) / 2));
    return [{ x, y: Math.max(y, lowY) }, { x: to.x, y: Math.max(lowY, Math.min(to.y, z.floor)) }, to];
  }

  // ── behaviour ──
  let step = null, stepStart = 0, running = false, visible = false;

  function nextStep() {
    const z = zones();
    if (step && step.land) {
      step = { type: 'stand', until: rand(2600, 5200) };
    } else {
      let target;
      if (step && step.type === 'swim' && Math.random() < 0.3) {
        target = { x: rand(z.minX, z.maxX), y: z.floor };            // now and then: to the bottom
      } else {
        const options = [z.left, z.right, z.left, z.right, z.bottom].filter(Boolean);
        target = pick(options[Math.floor(Math.random() * options.length)]);
      }
      step = { type: 'swim', path: route(target, z), land: target.y >= z.floor - 1, pulse: -1 };
    }
    stepStart = performance.now();
  }

  const PULSE = 950;                     // one push: open, then glide with the tentacles closed

  function swimFrame(u) {
    if (u < 0.07) return FRAME.half;     // opening
    if (u < 0.22) return FRAME.open;     // pushing
    if (u < 0.32) return FRAME.half;     // closing
    return FRAME.closed;                 // gliding
  }

  function frame(now) {
    if (!running) return;
    const t = now - stepStart;
    if (step.type === 'stand') {
      showFrame(Math.floor(t / 480) % 2 ? FRAME.standB : FRAME.standA);
      tilt *= 0.9;
      place();
      if (t > step.until) nextStep();
    } else {
      const pulse = Math.floor(t / PULSE);
      const u = (t % PULSE) / PULSE;
      if (pulse !== step.pulse) {          // a new push towards the next point of the route
        step.pulse = pulse;
        let wp = step.path[0];
        while (step.path.length > 1 && Math.hypot(wp.x - x, wp.y - y) < 2) { step.path.shift(); wp = step.path[0]; }
        const dx = wp.x - x, dy = wp.y - y, dist = Math.hypot(dx, dy);
        const reach = Math.min(dist, 34 * px());
        step.x0 = x; step.y0 = y;
        step.x1 = x + (dist ? dx / dist * reach : 0);
        step.y1 = y + (dist ? dy / dist * reach : 0);
        step.done = dist < 2 && step.path.length === 1;
        // head first: swimming sideways he turns a full 90 degrees (on his side),
        // otherwise he leans into the direction he swims, never upside down
        step.tilt = Math.abs(dx) > Math.abs(dy) * 1.2 && Math.abs(dx) > 2
          ? Math.sign(dx) * 90
          : clamp(Math.atan2(dx, -dy) * 180 / Math.PI * (dy < 0 ? 1 : 0.4), -35, 35);
      }
      if (step.done) {
        if (step.land) { tilt = 0; showFrame(FRAME.standA); }
        nextStep();
      } else {
        const e = 1 - Math.pow(1 - u, 3);  // fast push, slow glide
        x = step.x0 + (step.x1 - step.x0) * e;
        y = step.y0 + (step.y1 - step.y0) * e;
        tilt += (step.tilt * (step.land && step.path.length === 1 && u > 0.5 ? 0.3 : 1) - tilt) * 0.08;
        showFrame(swimFrame(u));
        place();
      }
    }
    requestAnimationFrame(frame);
  }

  function start() {
    if (running || !visible || root.dataset.theme === 'dark' || reduceMotion.matches) return;
    running = true;
    requestAnimationFrame(frame);
  }
  function stop() { running = false; }

  // first position: standing on the sand, left of the text if there is room
  function reset() {
    const z = zones();
    x = z.left ? (z.left.x0 + z.left.x1) / 2 : z.minX + 10;
    y = z.floor; tilt = 0;
    showFrame(FRAME.standA);
    place();
    step = { type: 'stand', until: rand(1200, 2400) };
    stepStart = performance.now();
  }
  reset();

  // only animate while the deep water is on screen, in the light theme
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => entries.forEach(e => {
      visible = e.isIntersecting;
      if (visible) start(); else stop();
    })).observe(section);
  } else { visible = true; start(); }

  document.addEventListener('portfoliothemechange', () => {
    if (root.dataset.theme === 'dark') stop(); else start();
  });
  let rz;
  window.addEventListener('resize', () => {
    clearTimeout(rz);
    rz = setTimeout(() => {                // the text moved: start again from the sand
      stop(); reset(); start();
    }, 200);
  });
})();
