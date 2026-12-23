/*
 * Home page: pixel character intro + profile photo interaction.
 *
 * Intro (once per browsing session):
 *   run in while dribbling -> turn to the goal behind -> shoot ->
 *   turn to the visitor -> transform into the profile photo.
 * In space (night theme) the character is an astronaut: he hops in
 * like on the moon (low gravity), the goal floats, he misses and the ball flies
 * straight to Mars, Mars explodes in pixel debris (and stays gone), and the kick
 * pushes him away a little (no gravity).
 * Afterwards clicking/tapping the photo swaps it with the idle character
 * (the astronaut at night).
 */
(function () {
  // design tokens from css/tokens.css, for the colours drawn on canvas
  const token = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const avatar = document.querySelector('[data-hero-avatar]');
  if (!avatar) return;

  const root = document.documentElement;
  const hero = avatar.closest('section');
  const photo = avatar.querySelector('.hero-avatar__photo');
  const avatarSprite = avatar.querySelector('.hero-avatar__sprite');
  const layer = hero.querySelector('[data-hero-intro]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const assetBase = new URL('../../images/pixel/', document.currentScript.src).href;
  const SHEETS = {
    character: { url: assetBase + 'character.png?v=2', w: 72, h: 96, count: 43 },
    astronaut: { url: assetBase + 'astronaut.png?v=2', w: 72, h: 96, count: 43 },   // same frames, in a space suit
    ball: { url: assetBase + 'ball.png', w: 10, h: 10, count: 3 },
    goal: { url: assetBase + 'goal.png', w: 64, h: 40, count: 2 },
  };
  // First frame of each animation; the full list is in CONTEXT.md.
  // 16-23 is the walk of the character by day and the moon hop of the astronaut.
  const F = { idle: 0, run: 8, walk: 16, hop: 16, side: 28, front34: 29, back34: 30, back: 31, kick: 32 };
  const SESSION_KEY = 'portfolio-intro-seen';
  const inSpace = () => root.dataset.theme === 'dark';
  const charSheet = () => (inSpace() ? SHEETS.astronaut : SHEETS.character);

  /* ── helpers ── */
  const loadImage = url => new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });

  function spriteScale() {
    const h = photo.getBoundingClientRect().height || 400;
    return Math.max(2, Math.min(5, Math.floor((h * 0.72) / SHEETS.character.h)));
  }

  function setupSprite(el, sheet, scale) {
    el.style.width = sheet.w * scale + 'px';
    el.style.height = sheet.h * scale + 'px';
    el.style.backgroundImage = `url("${sheet.url}")`;
    el.style.backgroundSize = `${sheet.w * sheet.count * scale}px ${sheet.h * scale}px`;
  }

  function showFrame(el, sheet, scale, frame) {
    el.style.backgroundPosition = `${-frame * sheet.w * scale}px 0`;
  }

  /* ── photo <-> pixel mosaic ── */
  function makeMosaic() {
    const canvas = document.createElement('canvas');
    canvas.className = 'hero-avatar__mosaic pixel-sprite';
    canvas.setAttribute('aria-hidden', 'true');
    avatar.appendChild(canvas);
    return canvas;
  }

  // Draw the photo (object-fit: cover) with blocks of `block` CSS pixels.
  function drawMosaic(canvas, block) {
    const box = photo.getBoundingClientRect();
    const w = Math.max(1, Math.round(box.width));
    const h = Math.max(1, Math.round(box.height));
    const sw = Math.max(1, Math.round(w / block));
    const sh = Math.max(1, Math.round(h / block));
    canvas.width = sw;
    canvas.height = sh;
    const ctx = canvas.getContext('2d');
    const nw = photo.naturalWidth, nh = photo.naturalHeight;
    const k = Math.max(w / nw, h / nh);
    const cw = w / k, ch = h / k;
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(photo, (nw - cw) / 2, (nh - ch) / 2, cw, ch, 0, 0, sw, sh);
  }

  /* ── profile photo interaction ── */
  let pixelShown = false;
  let swapping = false;
  let introRunning = false;

  function setAvatarState(isPixel) {
    pixelShown = isPixel;
    avatar.classList.toggle('is-pixel', isPixel);
    avatarSprite.classList.toggle('is-idle', isPixel);
    avatar.setAttribute('aria-pressed', String(isPixel));
    avatar.setAttribute('aria-label', isPixel ? 'Toon mijn foto' : 'Toon mijn pixelpersonage');
  }

  function prepareAvatarSprite() {
    avatar.style.setProperty('--s', spriteScale());
    avatarSprite.classList.add('is-loaded');   // the CSS picks the sheet of the current theme
  }

  async function swapAvatar() {
    if (swapping || introRunning) return;
    swapping = true;
    prepareAvatarSprite();
    const toPixel = !pixelShown;

    if (reduceMotion.matches || !photo.complete) {
      setAvatarState(toPixel);
      swapping = false;
      return;
    }

    const steps = [4, 8, 14, 22];
    const canvas = makeMosaic();
    if (toPixel) {
      for (const b of steps) { drawMosaic(canvas, b); await wait(70); }
      setAvatarState(true);
    } else {
      drawMosaic(canvas, steps[steps.length - 1]);
      setAvatarState(false);
      for (const b of [...steps].reverse()) { drawMosaic(canvas, b); await wait(70); }
    }
    canvas.remove();
    swapping = false;
  }

  avatar.addEventListener('click', swapAvatar);

  // Pause the idle loop when the photo is off screen.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      entries.forEach(e => avatar.classList.toggle('is-offscreen', !e.isIntersecting));
    }).observe(avatar);
  }

  window.addEventListener('resize', () => {
    if (pixelShown) avatar.style.setProperty('--s', spriteScale());
  });

  /* ── intro animation ── */
  let skipped = false;
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

  // Step helper for the intro: resolves after `ms`, or immediately when skipped.
  function beat(ms) {
    return skipped ? Promise.resolve() : wait(ms);
  }

  // Runs `update(t)` with t from 0 to 1 over `ms` milliseconds.
  function tween(ms, update) {
    return new Promise(resolve => {
      const start = performance.now();
      function frame(now) {
        if (skipped) return resolve();
        const t = Math.min(1, (now - start) / ms);
        update(t, now - start);
        if (t < 1) requestAnimationFrame(frame); else resolve();
      }
      requestAnimationFrame(frame);
    });
  }

  function finishIntro() {
    if (!introRunning) return;
    introRunning = false;
    layer.hidden = true;
    layer.querySelectorAll('.is-floating').forEach(el => el.classList.remove('is-floating'));
    layer.querySelectorAll('.hero-intro__boom').forEach(el => el.remove());
    // Mars stays gone after it exploded (it only comes back on a new page visit)
    avatar.querySelectorAll('.hero-avatar__mosaic').forEach(c => c.remove());
    root.classList.remove('intro-pending');
    avatar.style.opacity = '';
    window.removeEventListener('resize', onIntroResize);
  }

  function skipIntro() {
    skipped = true;
    finishIntro();
  }

  function onIntroResize() { skipIntro(); }

  async function playIntro() {
    try { sessionStorage.setItem(SESSION_KEY, '1'); } catch (e) { /* plays again next visit */ }

    const space = inSpace();
    await Promise.all([
      loadImage(charSheet().url), loadImage(SHEETS.ball.url), loadImage(SHEETS.goal.url),
      photo.complete ? Promise.resolve() : new Promise(r => { photo.onload = r; photo.onerror = r; }),
    ]);

    // Only play when the photo is actually on screen.
    const pr = photo.getBoundingClientRect();
    if (pr.bottom < 0 || pr.top > window.innerHeight || pr.width === 0) {
      root.classList.remove('intro-pending');
      return;
    }

    introRunning = true;
    avatar.style.opacity = '0';
    root.classList.remove('intro-pending');
    layer.hidden = false;
    window.addEventListener('resize', onIntroResize);

    const goalEl = layer.querySelector('.hero-intro__goal');
    const charEl = layer.querySelector('.hero-intro__char');
    const ballEl = layer.querySelector('.hero-intro__ball');

    // Layout, relative to the hero section.
    const hr = hero.getBoundingClientRect();
    const s = spriteScale();
    const gs = Math.max(2, s - 1);                       // goal is further away: smaller
    const C = space ? SHEETS.astronaut : SHEETS.character, B = SHEETS.ball, G = SHEETS.goal;
    const photoX = pr.left - hr.left, photoY = pr.top - hr.top;
    const charW = C.w * s, charH = C.h * s;
    const groundY = photoY + pr.height - 6 * s;          // feet line
    const charY = groundY - charH;
    const targetX = Math.round(photoX + pr.width / 2 - charW / 2);
    const startX = -charW - 16;
    const goalW = G.w * gs, goalH = G.h * gs;
    const goalX = Math.round(photoX + pr.width / 2 - goalW / 2);
    const goalY = Math.round(photoY + pr.height * 0.30 - goalH);

    [[goalEl, G, gs], [charEl, C, s], [ballEl, B, s]].forEach(([el, sh, sc]) => setupSprite(el, sh, sc));
    // hidden until they are placed off screen at the start (no flash in the top-left corner)
    charEl.style.visibility = 'hidden';
    ballEl.style.visibility = 'hidden';
    const place = (el, x, y, extra = '') => { el.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px) ${extra}`; };
    const setChar = f => showFrame(charEl, C, s, f);
    const setBall = f => showFrame(ballEl, B, s, f);
    const setGoal = f => showFrame(goalEl, G, gs, f);
    const BALL_X = 44 * s;                                // the ball next to his foot, ready to shoot
    // the rest of the kick while the ball flies: strike, follow through, recover
    const followKick = ms => setChar(ms < 90 ? F.kick + 2 : ms < 260 ? F.kick + 3 : ms < 420 ? F.kick + 4 : F.back);

    // Space: he misses. The ball flies wide of the goal, straight to Mars,
    // and gets tiny on the way (it is far away). The kick pushes him back:
    // no gravity, so he drifts away a little and slowly turns.
    let driftState = null;
    async function spaceMiss(x0, y0) {
      const planet = hero.querySelector('.space-mars');
      const er = planet ? planet.getBoundingClientRect() : null;
      const ex = er && er.width ? er.left - hr.left + er.width / 2 : hr.width * 0.08;
      const ey = er && er.width ? er.top - hr.top + er.height / 2 : hr.height * 0.12;
      const bw = (B.w * s) / 2;
      // pass just outside the post on the planet's side: a clear miss
      const postX = ex < goalX + goalW / 2 ? goalX - 6 * s : goalX + goalW + 6 * s;
      const cx = postX, cy = goalY + goalH * 0.25;
      driftState = { x: charX, y: charY, r: 0 };
      const dir = ex < charX ? 1 : -1;                     // he drifts away from where the ball went
      await tween(1150, (t, ms) => {
        const e = 1 - Math.pow(1 - t, 2.2);
        const u = 1 - e;
        const x = u * u * x0 + 2 * u * e * cx + e * e * ex;   // curve past the post to Mars
        const y = u * u * y0 + 2 * u * e * cy + e * e * ey;
        setBall(Math.floor(ms / 60) % 3);
        place(ballEl, x - bw, y - bw, `scale(${(1 - 0.85 * e).toFixed(3)})`);
        // recoil: he floats away and tilts
        const k = 1 - Math.pow(1 - t, 3);
        driftState.x = charX + dir * 22 * s * k;
        driftState.y = charY - 14 * s * k;
        driftState.r = dir * 9 * k;
        place(charEl, driftState.x, driftState.y, `rotate(${driftState.r.toFixed(2)}deg)`);
        followKick(ms);
      });
      ballEl.style.visibility = 'hidden';
      if (planet && !skipped) explodePlanet(planet, ex, ey);  // runs on while the intro continues
      await beat(300);
    }

    // Mars explodes: a white flash, a pixel shock ring and square debris
    // in the planet's own colours that drifts away slowly (space: no gravity).
    function explodePlanet(planet, ex, ey) {
      const er = planet.getBoundingClientRect();
      const R = er.width / 2 || 16 * s;
      const px = Math.max(2, Math.round(R / 8));        // size of one "planet pixel"
      const canvas = document.createElement('canvas');
      canvas.className = 'hero-intro__boom pixel-sprite';
      canvas.width = Math.round(hr.width); canvas.height = Math.round(hr.height);
      layer.appendChild(canvas);
      const ctx = canvas.getContext('2d');
      const COLORS = ['--color-mars-light', '--color-mars', '--color-mars-mid', '--color-mars-dark', '--color-mars-deep', '--color-cream', '--color-accent', '--color-mars'].map(token);  // Mars palette (css/tokens.css)
      const bits = Array.from({ length: 70 }, () => {
        const a = Math.random() * Math.PI * 2, d = Math.random() * R * 0.9;
        const sp = (0.25 + Math.random() * 0.9) * R * 2.2;      // px per second
        return { x: ex + Math.cos(a) * d, y: ey + Math.sin(a) * d, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
                 size: px * (1 + (Math.random() * 2 | 0)), c: COLORS[Math.random() * COLORS.length | 0], life: 1.4 + Math.random() * 1.4 };
      });
      planet.style.visibility = 'hidden';
      const snap = v => Math.round(v / px) * px;          // keep everything on the pixel grid
      const t0 = performance.now();
      (function frame(now) {
        if (!canvas.isConnected) return;
        const t = (now - t0) / 1000;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // flash + shock ring (in steps, like the rest of the pixel art)
        if (t < 0.18) {
          ctx.fillStyle = t < 0.09 ? token('--color-surface') : token('--color-accent');
          const fr = R * (1 + t * 4);                     // round flash, built from pixels
          for (let y = -fr; y <= fr; y += px) {
            for (let x = -fr; x <= fr; x += px) {
              if (x * x + y * y <= fr * fr) ctx.fillRect(snap(ex + x), snap(ey + y), px, px);
            }
          }
        }
        if (t < 0.9) {
          const rr = R * (1 + t * 3.2), steps = 28;
          ctx.globalAlpha = 1 - t / 0.9;
          ctx.fillStyle = t < 0.3 ? token('--color-surface') : token('--color-mars-light');
          for (let i = 0; i < steps; i++) {
            const a = i / steps * Math.PI * 2;
            ctx.fillRect(snap(ex + Math.cos(a) * rr), snap(ey + Math.sin(a) * rr), px, px);
          }
          ctx.globalAlpha = 1;
        }
        let alive = false;
        for (const p of bits) {
          if (t > p.life) continue;
          alive = true;
          const drag = 1 - Math.min(0.6, t * 0.25);       // slows down a little, never stops
          const x = p.x + p.vx * t * drag, y = p.y + p.vy * t * drag;
          ctx.globalAlpha = Math.min(1, (p.life - t) / 0.6);
          ctx.fillStyle = p.c;
          ctx.fillRect(snap(x), snap(y), p.size, p.size);
        }
        ctx.globalAlpha = 1;
        if (alive || t < 0.9) requestAnimationFrame(frame); else canvas.remove();
      })(t0);
    }

    // 1. goal appears, character runs in while dribbling
    setGoal(0);
    place(goalEl, goalX, goalY);
    goalEl.classList.toggle('is-floating', space);         // in space the goal drifts and tilts
    goalEl.style.opacity = '0';
    const ballY = groundY - B.h * s;
    const distance = targetX - startX;
    let charX = startX;
    setChar(space ? F.hop : F.run);
    setBall(0);
    place(charEl, startX, charY);
    place(ballEl, startX + 60 * s, ballY);
    charEl.style.visibility = '';
    ballEl.style.visibility = '';
    await tween(240, t => { goalEl.style.opacity = String(Math.floor(t * 4) / 4); });

    if (space) {
      // Space: moon hops. He bounces to his spot in a few slow, high jumps
      // (low gravity): push off, a long floaty arc, land, push off again.
      // The ball bounces along in front of him in its own slow arcs.
      const hops = Math.max(2, Math.round(distance / (120 * s)));
      const hopMs = 720;
      const hopH = 24 * s;
      const UP = 0.07, DOWN = 0.8;                       // in the air between these parts of a hop
      const HOP_ENDS = [UP, 0.17, 0.34, 0.5, 0.64, DOWN, 0.9, 1];   // crouch, push off ... land, sink
      await tween(hops * hopMs, (t, ms) => {
        const h = Math.min(hops - 1, Math.floor(ms / hopMs));
        const u = (ms - h * hopMs) / hopMs;              // 0..1 within this hop
        const v = Math.max(0, Math.min(1, (u - UP) / (DOWN - UP)));   // 0..1 in the air
        charX = startX + distance * (h + v) / hops;      // his feet stay put while he crouches
        setChar(F.hop + HOP_ENDS.findIndex(end => u <= end));
        place(charEl, charX, charY - hopH * 4 * v * (1 - v));         // parabola
        // the ball: slower, smaller bounces, half a hop ahead
        const ub = ((ms / (hopMs * 0.9)) + 0.5) % 1;
        const bAir = 4 * ub * (1 - ub);
        setBall(Math.floor(ms / 220) % 3);
        const lead = (h === hops - 1 ? 60 - 16 * u : 60) * s;         // stops at his foot
        const roll = h + Math.min(1, u / DOWN);           // keeps up with him, also at the landing
        place(ballEl, startX + distance * roll / hops + lead, ballY - 14 * s * bAir * Math.min(1, (hops - h - u) * 3));
      });
    } else {
      // The frames follow the distance, so his feet do not slide over the grass.
      const STRIDE = 14 * s, STEP = 9 * s;               // ground per run / walk frame
      const slowDown = STEP * 4;                         // the last four frames he walks
      const runTo = distance - slowDown;
      let lead = 60 * s;                                 // ball ahead of the sprite's left edge
      const dribble = () => {
        setBall(Math.floor((charX - startX + lead) / (4 * s)) % 3);
        place(charEl, charX, charY);
        place(ballEl, charX + lead, ballY);
      };
      await tween(Math.min(2200, Math.max(800, (runTo / (175 * s)) * 1000)), t => {
        const strides = (runTo * t) / STRIDE;
        charX = startX + runTo * t;
        setChar(F.run + Math.floor(strides) % 8);
        // the ball gets a touch once per cycle and rolls ahead, then he catches up
        const u = (strides / 8) % 1;
        lead = (60 + 10 * 4 * u * (1 - u)) * s;
        dribble();
      });
      const lastLead = lead;
      await tween(380, t => {
        charX = startX + runTo + slowDown * t;
        setChar(F.walk + Math.min(3, Math.floor(t * 4)));
        lead = lastLead + (BALL_X - lastLead) * t;
        dribble();
      });
    }
    charX = targetX;
    place(charEl, charX, charY);
    place(ballEl, charX + BALL_X, ballY);

    // 2. turn to the goal behind him
    setChar(F.side); await beat(110);
    setChar(F.back34); await beat(110);
    setChar(F.back); await beat(200);

    // 3. shoot
    setChar(F.kick); await beat(120);
    setChar(F.kick + 1); await beat(130);
    const bx0 = charX + BALL_X, by0 = ballY;
    ballEl.classList.add('is-behind');
    if (space) {
      await spaceMiss(bx0 + (B.w * s) / 2, by0 + (B.h * s) / 2);
    } else {
    const bx1 = goalX + goalW / 2 - (B.w * s) / 2, by1 = goalY + goalH * 0.55 - (B.h * s) / 2;
    await tween(440, (t, ms) => {
      const e = 1 - (1 - t) * (1 - t);                 // ease out
      const x = bx0 + (bx1 - bx0) * e;
      const y = by0 + (by1 - by0) * e - Math.sin(Math.PI * t) * 18 * s;
      followKick(ms);
      setBall(Math.floor(ms / 50) % 3);
      place(ballEl, x, y, `scale(${1 - 0.45 * e})`);
    });
    ballEl.style.visibility = 'hidden';
    setGoal(1);
    await beat(380);
    setGoal(0);
    setChar(F.back); await beat(200);
    }

    // 4. turn towards the visitor (in space he keeps drifting slowly)
    const drift = space ? driftState : null;
    const pose = (f, ms) => {
      setChar(f);
      if (!drift) return beat(ms);
      return tween(ms, t => {
        drift.x -= 0.05 * s; drift.y -= 0.035 * s; drift.r -= 0.02;
        place(charEl, drift.x, drift.y, `rotate(${drift.r.toFixed(2)}deg)`);
      });
    };
    await pose(F.back34, 100);
    await pose(F.side, 90);
    await pose(F.front34, 100);
    for (let f = 0; f < 3; f++) await pose(F.idle + f, 230);

    // 5. transform into the photo
    if (!skipped) {
      const canvas = makeMosaic();
      drawMosaic(canvas, 28);
      avatar.style.opacity = '1';
      const levels = [28, 22, 16, 10, 6, 3];
      await tween(levels.length * 85, t => {
        const i = Math.min(levels.length - 1, Math.floor(t * levels.length));
        drawMosaic(canvas, levels[i]);
        const fade = String(1 - Math.min(1, Math.floor(t * 5) / 4));
        charEl.style.opacity = fade;
        goalEl.style.opacity = fade;
      });
      canvas.remove();
    }
    finishIntro();
  }

  const shouldPlay = root.classList.contains('intro-pending') && !reduceMotion.matches;
  if (shouldPlay) {
    playIntro().catch(() => { skipped = true; introRunning = true; finishIntro(); });
  }
})();
