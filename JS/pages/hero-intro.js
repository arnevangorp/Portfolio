/*
 * Home page: pixel character intro + profile photo interaction.
 *
 * Intro (once per browsing session):
 *   run in while dribbling -> turn to the goal behind -> shoot ->
 *   turn to the visitor -> transform into the profile photo.
 * Afterwards clicking/tapping the photo swaps it with the idle character.
 */
(function () {
  const avatar = document.querySelector('[data-hero-avatar]');
  if (!avatar) return;

  const root = document.documentElement;
  const hero = avatar.closest('section');
  const photo = avatar.querySelector('.hero-avatar__photo');
  const avatarSprite = avatar.querySelector('.hero-avatar__sprite');
  const layer = hero.querySelector('[data-hero-intro]');
  const skipBtn = hero.querySelector('[data-intro-skip]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const assetBase = new URL('../../images/pixel/', document.currentScript.src).href;
  const SHEETS = {
    character: { url: assetBase + 'character.png', w: 56, h: 96, count: 26 },
    ball: { url: assetBase + 'ball.png', w: 10, h: 10, count: 3 },
    goal: { url: assetBase + 'goal.png', w: 64, h: 40, count: 2 },
  };
  // Frames 12-25 (walk side/front/back, talk) are used on the About and Projects pages.
  const F = { idleA: 0, idleB: 1, run: [2, 3, 4, 5, 6, 7], side: 8, back: 9, kick0: 10, kick1: 11 };
  const SESSION_KEY = 'portfolio-intro-seen';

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
    avatar.setAttribute('aria-pressed', String(isPixel));
    avatar.setAttribute('aria-label', isPixel ? 'Toon mijn foto' : 'Toon mijn pixelpersonage');
  }

  function prepareAvatarSprite() {
    avatar.style.setProperty('--s', spriteScale());
    avatarSprite.style.backgroundImage = `url("${SHEETS.character.url}")`;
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
    if (document.activeElement === skipBtn) avatar.focus();
    layer.hidden = true;
    skipBtn.hidden = true;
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

    await Promise.all([
      loadImage(SHEETS.character.url), loadImage(SHEETS.ball.url), loadImage(SHEETS.goal.url),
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
    skipBtn.hidden = false;
    skipBtn.addEventListener('click', skipIntro, { once: true });
    window.addEventListener('resize', onIntroResize);

    const goalEl = layer.querySelector('.hero-intro__goal');
    const charEl = layer.querySelector('.hero-intro__char');
    const ballEl = layer.querySelector('.hero-intro__ball');

    // Layout, relative to the hero section.
    const hr = hero.getBoundingClientRect();
    const s = spriteScale();
    const gs = Math.max(2, s - 1);                       // goal is further away: smaller
    const C = SHEETS.character, B = SHEETS.ball, G = SHEETS.goal;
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
    const place = (el, x, y, extra = '') => { el.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px) ${extra}`; };
    const setChar = f => showFrame(charEl, C, s, f);
    const setBall = f => showFrame(ballEl, B, s, f);
    const setGoal = f => showFrame(goalEl, G, gs, f);

    // 1. goal appears, character runs in while dribbling
    setGoal(0);
    place(goalEl, goalX, goalY);
    goalEl.style.opacity = '0';
    await tween(240, t => { goalEl.style.opacity = String(Math.floor(t * 4) / 4); });

    const ballY = groundY - B.h * s;
    const distance = targetX - startX;
    const runMs = Math.min(2200, Math.max(800, (distance / (95 * s)) * 1000));
    let charX = startX;
    await tween(runMs, (t, ms) => {
      charX = startX + distance * t;
      const step = Math.floor(ms / 85);
      setChar(F.run[step % 6]);
      // the ball gets a touch once per cycle and rolls ahead, then he catches up
      const cycle = (ms % 510) / 510;
      const lead = 40 * s + Math.round((1 - cycle) * 7) * s;
      setBall(Math.floor((charX + lead) / (4 * s)) % 3);
      place(charEl, charX, charY);
      place(ballEl, charX + lead, ballY);
    });
    charX = targetX;
    place(charEl, charX, charY);
    place(ballEl, charX + 40 * s, ballY);

    // 2. turn to the goal behind him
    setChar(F.side); await beat(140);
    setChar(F.back);
    place(ballEl, charX + 38 * s, ballY);
    await beat(260);

    // 3. shoot
    setChar(F.kick0); await beat(240);
    setChar(F.kick1);
    ballEl.classList.add('is-behind');
    const bx0 = charX + 40 * s, by0 = charY + 68 * s;
    const bx1 = goalX + goalW / 2 - (B.w * s) / 2, by1 = goalY + goalH * 0.55 - (B.h * s) / 2;
    await tween(440, (t, ms) => {
      const e = 1 - (1 - t) * (1 - t);                 // ease out
      const x = bx0 + (bx1 - bx0) * e;
      const y = by0 + (by1 - by0) * e - Math.sin(Math.PI * t) * 18 * s;
      setBall(Math.floor(ms / 50) % 3);
      place(ballEl, x, y, `scale(${1 - 0.45 * e})`);
    });
    ballEl.style.visibility = 'hidden';
    setGoal(1);
    await beat(380);
    setGoal(0);
    setChar(F.back); await beat(200);

    // 4. turn towards the visitor
    setChar(F.side); await beat(150);
    setChar(F.idleA); await beat(320);
    setChar(F.idleB); await beat(320);
    setChar(F.idleA); await beat(200);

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
