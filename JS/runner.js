/*
 * 404 page, pixel mode only: a small runner level ("Level 4-0-4").
 * Same look as the About timeline level (sky, clouds, hills, brick ground,
 * gold blocks) and the same pixel character.
 *
 * The character runs by itself. Jump with Space / Arrow Up / W, or by
 * clicking/tapping the level. Brick stacks are solid (you can land on them),
 * running into their side or falling into a pit restarts the level.
 * Reaching the checkpoint flag at the end clears the level.
 *
 * Assets are only loaded once pixel mode is active.
 */
(function () {
  const root = document.querySelector('[data-runner]');
  if (!root) return;

  const canvas = root.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const startPanel = root.querySelector('[data-runner-start]');
  const failPanel = root.querySelector('[data-runner-fail]');
  const clearPanel = root.querySelector('[data-runner-clear]');
  const startBtn = root.querySelector('[data-runner-play]');
  const againBtns = root.querySelectorAll('[data-runner-again]');
  const status = root.querySelector('[data-runner-status]');

  const base = new URL('../images/pixel/', document.currentScript.src).href;
  const SRC = {
    char: base + 'character.png',
    sky: base + 'env/level-sky.png',
    clouds: base + 'env/level-clouds.png',
    hills: base + 'env/level-hills.png',
    ground: base + 'env/level-ground.png',
    block: base + 'env/level-block.png',
    blockOn: base + 'env/level-block-on.png',
    stars: base + 'env/space-stars.png',
  };
  const img = {};

  // ── Level layout (world units = CSS pixels at scale S = 4; scaled down on small screens) ──
  const T = 16;                       // ground tile, in level pixels
  // Each entry is measured in tiles from the start.
  const LEVEL = {
    length: 150,                      // tiles until the flag
    pits: [[22, 2], [48, 2], [83, 2], [112, 2], [131, 2]],              // [start, width]
    bricks: [[14, 1], [34, 1], [40, 2], [60, 1], [61, 1], [72, 2], [96, 1], [104, 2], [122, 1], [140, 2]],  // [tile, height in blocks]
    deco: [6, 28, 54, 78, 100, 126],  // floating gold blocks (decoration)
  };

  const RUN_FRAMES = [2, 3, 4, 5, 6, 7];
  const JUMP_FRAME = 4;
  const CH_W = 56, CH_H = 96;

  let S = 4;                // size of one level pixel in CSS pixels
  let W = 0, H = 0;         // canvas size in CSS pixels
  let groundY = 0;          // top of the ground in CSS pixels
  let state = 'idle';       // idle | play | fail | clear
  let x = 0, y = 0, vy = 0, onGround = true;
  let cam = 0, last = 0, runTime = 0;
  let jumpBuffer = 0, coyote = 0;
  let loaded = false, raf = 0;

  const isPixel = () => document.documentElement.dataset.mode === 'pixel';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ── setup ── */
  function load() {
    if (loaded) return Promise.resolve();
    return Promise.all(Object.entries(SRC).map(([k, src]) => new Promise((res, rej) => {
      const i = new Image();
      i.onload = () => { img[k] = i; res(); };
      i.onerror = rej;
      i.src = src;
    }))).then(() => { loaded = true; });
  }

  function resize() {
    const rect = root.getBoundingClientRect();
    W = Math.round(rect.width);
    S = W >= 640 ? 4 : 3;
    H = 86 * S;                                   // 70 level px sky + 16 ground (room to jump)
    groundY = H - T * S;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;
    if (loaded) draw();
  }

  const tile = () => T * S;
  const speed = () => 70 * S;                     // CSS px per second
  const gravity = () => 560 * S;
  const jumpV = () => 205 * S;
  const levelEnd = () => LEVEL.length * tile();

  function inPit(px) {
    const tx = px / tile();
    return LEVEL.pits.some(([s, w]) => tx >= s && tx < s + w);
  }

  function bricks() {
    // Each stack: x, top, width, height in CSS px
    return LEVEL.bricks.map(([t, h]) => ({ x: t * tile(), w: tile(), h: h * 12 * S, top: groundY - h * 12 * S }));
  }

  function reset() {
    x = 2 * tile(); y = groundY - CH_H; vy = 0; onGround = true;
    cam = 0; runTime = 0; jumpBuffer = 0; coyote = 0;
  }

  /* ── input ── */
  function jump() {
    if (state === 'play') jumpBuffer = 0.12;
  }
  function onKey(e) {
    if (!isPixel()) return;
    if (['Space', 'ArrowUp', 'KeyW'].includes(e.code)) {
      if (state === 'play') { e.preventDefault(); jump(); }
    }
  }
  canvas.addEventListener('pointerdown', e => { if (state === 'play') { e.preventDefault(); jump(); } });
  document.addEventListener('keydown', onKey);

  function show(panel) {
    [startPanel, failPanel, clearPanel].forEach(p => { p.hidden = p !== panel; });
  }

  function start() {
    load().then(() => {
      resize(); reset();
      state = 'play';
      show(null);
      status.textContent = 'Level gestart. Spring met spatie of pijltje omhoog.';
      canvas.focus({ preventScroll: true });
      last = performance.now();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    });
  }

  function fail() {
    state = 'fail';
    show(failPanel);
    status.textContent = 'Au! Probeer opnieuw.';
    failPanel.querySelector('button').focus({ preventScroll: true });
  }

  function clear() {
    state = 'clear';
    show(clearPanel);
    status.textContent = 'Level gehaald!';
    clearPanel.querySelector('a, button').focus({ preventScroll: true });
    draw();
  }

  startBtn.addEventListener('click', start);
  againBtns.forEach(b => b.addEventListener('click', start));

  /* ── game loop ── */
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (state !== 'play') { draw(); return; }
    runTime += dt;

    const prevBottom = y + CH_H;
    x += speed() * dt;
    jumpBuffer = Math.max(0, jumpBuffer - dt);
    coyote = onGround ? 0.08 : Math.max(0, coyote - dt);
    if (jumpBuffer > 0 && (onGround || coyote > 0)) {
      vy = -jumpV(); onGround = false; coyote = 0; jumpBuffer = 0;
    }
    vy += gravity() * dt;
    y += vy * dt;

    // Hitbox: narrower than the sprite
    const hx1 = x + 16, hx2 = x + 40, bottom = y + CH_H;
    onGround = false;

    // Brick stacks: land on top, crash into the side
    for (const b of bricks()) {
      if (hx2 <= b.x || hx1 >= b.x + b.w) continue;
      if (vy >= 0 && prevBottom <= b.top + 2 && bottom >= b.top) {
        y = b.top - CH_H; vy = 0; onGround = true;
      } else if (bottom > b.top + 4) {
        return fail();
      }
    }
    // Ground (unless over a pit)
    const centre = x + CH_W / 2;
    if (!onGround && !inPit(centre) && y + CH_H >= groundY) {
      y = groundY - CH_H; vy = 0; onGround = true;
    }
    if (y > H + 20) return fail();

    // Camera keeps the character at about a third of the screen
    cam = Math.max(0, Math.min(x - W * 0.3, levelEnd() + 4 * tile() - W));

    if (x >= levelEnd() - tile()) { x = levelEnd() - tile(); return clear(); }
    draw();
    raf = requestAnimationFrame(loop);
  }

  /* ── drawing ── */
  function tileRow(image, sw, sh, yPos, factor) {
    const w = sw * S, h = sh * S;
    const off = -((cam * factor) % w);
    for (let px = off - w; px < W + w; px += w) ctx.drawImage(image, 0, 0, sw, sh, Math.round(px), Math.round(yPos), w, h);
  }

  function draw() {
    if (!loaded || !W) return;
    ctx.clearRect(0, 0, W, H);
    // sky
    const night = document.documentElement.dataset.theme === 'dark';
    if (night) {
      // Night: deep-blue space with stars instead of the day sky and clouds
      ctx.fillStyle = '#06222b';
      ctx.fillRect(0, 0, W, groundY);
      const sw = 96 * S, off = -((cam * 0.1) % sw);
      for (let px = off - sw; px < W + sw; px += sw)
        for (let py = 0; py < groundY; py += sw) ctx.drawImage(img.stars, Math.round(px), py, sw, sw);
    } else {
      ctx.drawImage(img.sky, 0, 0, W, groundY);
      tileRow(img.clouds, 96, 20, 6 * S / 2, 0.25);
    }
    tileRow(img.hills, 128, 22, groundY - 22 * S, 0.5);

    // ground with pits
    const tw = tile();
    const first = Math.floor(cam / tw) - 1, lastT = Math.ceil((cam + W) / tw) + 1;
    for (let t = first; t <= lastT; t++) {
      if (t < 0) continue;
      const tx = t;
      if (LEVEL.pits.some(([s, w]) => tx >= s && tx < s + w)) continue;
      ctx.drawImage(img.ground, Math.round(t * tw - cam), groundY, tw, tw);
    }

    // decorative gold blocks
    for (const d of LEVEL.deco) {
      const bx = d * tw - cam;
      if (bx < -tw || bx > W) continue;
      ctx.drawImage(img.block, Math.round(bx), Math.round(groundY - CH_H - 40 - 12 * S), 12 * S, 12 * S);
    }

    // brick stacks (bottom 12 rows of the ground tile = one brick block)
    for (const b of bricks()) {
      const bx = b.x - cam;
      if (bx < -tw || bx > W) continue;
      for (let i = 0; i < b.h / (12 * S); i++) {
        ctx.drawImage(img.ground, 0, 4, 16, 12, Math.round(bx), Math.round(groundY - (i + 1) * 12 * S), tw, 12 * S);
      }
    }

    if (night) {                                // darker hills, ground and bricks at night
      ctx.fillStyle = 'rgba(6, 34, 43, .45)';
      ctx.fillRect(0, groundY - 22 * S, W, H - groundY + 22 * S);
    }
    drawFlag();

    // character
    let frame;
    if (state === 'clear' || state === 'idle') frame = Math.floor(performance.now() / 650) % 2;  // idle 0/1
    else if (!onGround) frame = JUMP_FRAME;
    else frame = RUN_FRAMES[Math.floor(runTime / 0.08) % RUN_FRAMES.length];
    ctx.drawImage(img.char, frame * CH_W, 0, CH_W, CH_H, Math.round(x - cam), Math.round(y), CH_W, CH_H);
  }

  function drawFlag() {
    const fx = levelEnd() - cam;
    if (fx < -60 || fx > W + 60) return;
    const p = S;                                   // one level pixel
    const poleTop = groundY - 40 * p;
    // base block
    ctx.drawImage(state === 'clear' ? img.blockOn : img.block, Math.round(fx - 6 * p), groundY - 12 * p, 12 * p, 12 * p);
    // pole
    ctx.fillStyle = '#2b2730';
    ctx.fillRect(Math.round(fx - p / 2), poleTop, p, 28 * p);
    ctx.fillRect(Math.round(fx - 1.5 * p), poleTop - 2 * p, 3 * p, 2 * p);     // knob
    // flag: gold before, teal once cleared
    const flagY = state === 'clear' ? poleTop + 1 * p : poleTop + 1 * p;
    ctx.fillStyle = state === 'clear' ? '#1a6e6e' : '#d4af37';
    ctx.fillRect(Math.round(fx + p / 2), flagY, 12 * p, 8 * p);
    ctx.fillStyle = state === 'clear' ? '#0f4c5c' : '#b19847';
    ctx.fillRect(Math.round(fx + p / 2), flagY + 7 * p, 12 * p, p);              // shade
    // star on the flag
    ctx.fillStyle = state === 'clear' ? '#ffffff' : '#7c6a32';
    const sx = Math.round(fx + 6 * p), sy = flagY + 2 * p;
    ctx.fillRect(sx, sy, p, 4 * p); ctx.fillRect(sx - p, sy + p, 3 * p, 2 * p); ctx.fillRect(sx - 2 * p, sy + 1.5 * p, 5 * p, p);
  }

  /* ── idle preview + mode handling ── */
  function idleLoop() {
    if (state !== 'idle' && state !== 'clear') return;
    draw();
    if (!reduceMotion.matches) raf = requestAnimationFrame(idleLoop);
  }

  function activate() {
    if (!isPixel()) {
      cancelAnimationFrame(raf);
      if (state === 'play') { state = 'idle'; show(startPanel); }
      return;
    }
    load().then(() => { resize(); if (state === 'idle') { reset(); idleLoop(); } else draw(); });
  }

  window.addEventListener('resize', () => { if (isPixel() && loaded) resize(); });
  document.addEventListener('portfoliomodechange', () => requestAnimationFrame(activate));
  document.addEventListener('portfoliothemechange', () => requestAnimationFrame(draw));
  activate();
})();
