/*
 * 404 page: "Level 4-0-4", an endless runner in the style of the About
 * timeline level (sky, clouds, hills, brick ground, gold blocks) with the
 * same pixel character.
 *
 * - The character runs by itself. Jump with Space / Arrow Up / W, or by
 *   pressing the level. Hold longer to jump higher.
 * - The level never ends: it is built piece by piece in front of the player.
 *   The further you get, the faster it runs and the closer the obstacles are.
 * - Brick stacks are solid (you can land on them). Running into their side or
 *   falling into a pit ends the run.
 * - Hit a gold block from below for a power-up:
 *     coin       +10 points
 *     star       a few seconds invincible: bricks break when you run into them
 *     super jump a few seconds of much higher jumps
 * - Score = distance + coins + broken bricks. The best score is remembered.
 *
 * Physics run at a fixed 120 steps per second, drawing interpolates between
 * steps, so the run looks equally smooth on every screen.
 */
(function () {
  const root = document.querySelector('[data-runner]');
  if (!root) return;

  const canvas = root.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const startPanel = root.querySelector('[data-runner-start]');
  const overPanel = root.querySelector('[data-runner-over]');
  const scoreText = root.querySelector('[data-runner-score]');
  const bestText = root.querySelector('[data-runner-best]');
  const startBtn = root.querySelector('[data-runner-play]');
  const againBtn = root.querySelector('[data-runner-again]');
  const status = root.querySelector('[data-runner-status]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const base = new URL('../../images/pixel/', document.currentScript.src).href;
  const SRC = {
    sky: base + 'level-sky.png',
    clouds: base + 'level-clouds.png',
    hills: base + 'level-hills.png',
    ground: base + 'level-ground.png',
    block: base + 'level-block.png',
    blockOn: base + 'level-block-on.png',
    stars: base + 'space-stars.png',
  };
  // The character per theme: only the sheet of the current theme is loaded
  const CHAR = { light: base + 'character.png?v=2', dark: base + 'astronaut.png?v=2' };
  const img = {};

  // Colours: the design tokens from css/tokens.css (read once from :root)
  const rootStyle = getComputedStyle(document.documentElement);
  const token = name => rootStyle.getPropertyValue(name).trim();
  const C = {
    gold: token('--color-accent'), goldMid: token('--color-accent-muted'), goldDark: token('--color-accent-text'),
    teal: token('--color-secondary'), tealDark: token('--color-primary'), tealLight: token('--color-highlight'),
    white: token('--color-surface'), outline: token('--color-outline'), night: token('--color-night-deep'),
  };

  const T = 16;                        // ground tile in level pixels
  const BRICK = 12;                    // one brick block in level pixels
  const RUN_FRAMES = [8, 9, 10, 11, 12, 13, 14, 15];
  const RUN_PX = 18;                   // ground covered per run frame, in CSS pixels
  const JUMP_UP = 25, JUMP_PEAK = 26, JUMP_DOWN = 27;
  const IDLE_MS = 240;                 // 8 idle frames (0-7)
  const FLOAT = [4, 5, 6, 7, 8, 7, 6, 5];   // night: height above the ground per idle frame
  const CH_W = 72, CH_H = 96;          // sprite frame in CSS pixels
  const STEP = 1 / 120;                // fixed physics step (seconds)
  const STAR_TIME = 6, SUPER_TIME = 8; // power-up durations (seconds)
  const BEST_KEY = 'portfolio-runner-best';

  let S = 4;                           // one level pixel in CSS pixels
  let W = 0, H = 0, groundY = 0;
  let state = 'idle';                  // idle | play | over
  let loaded = false, raf = 0, last = 0, acc = 0;

  // Player
  let x, y, vy, prevX, prevY, onGround, holdJump, jumpBuffer, coyote, stride;
  // World
  let obstacles, nextTile, cam, prevCam, popups, debris;
  // Score
  let distance, coins, smashed, best, star, superJump;

  try { best = parseInt(localStorage.getItem(BEST_KEY), 10) || 0; } catch (e) { best = 0; }

  /* ── sizes, all derived from S ── */
  const tile = () => T * S;
  const gravity = () => 600 * S;
  const jumpV = () => (superJump > 0 ? 268 : 210) * S;
  // Speed grows with distance: from 72 to 118 level px per second.
  const speed = () => (72 + Math.min(46, distance / 22)) * S;
  const difficulty = () => Math.min(1, distance / 900);                  // 0 … 1
  const score = () => Math.floor(distance) + coins * 10 + smashed * 5;
  // Gold blocks float where a normal jump just reaches them with the head.
  const blockBottom = () => groundY - CH_H - Math.round(jumpHeight(210 * S) * 0.62);
  const jumpHeight = v => (v * v) / (2 * gravity());

  /* ── setup ── */
  const theme = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

  function loadImage(k, src) {
    if (img[k]) return Promise.resolve();
    return new Promise((res, rej) => {
      const i = new Image();
      i.onload = () => { img[k] = i; res(); };
      i.onerror = rej;
      i.src = src;
    });
  }
  const loadChar = () => loadImage(theme(), CHAR[theme()]);

  function load() {
    if (loaded) return Promise.resolve();
    return Promise.all([loadChar(), ...Object.entries(SRC).map(([k, src]) => loadImage(k, src))])
      .then(() => { loaded = true; });
  }

  function resize() {
    W = Math.round(root.getBoundingClientRect().width);
    S = W >= 640 ? 4 : 3;
    H = 96 * S;                                  // room for high (super) jumps
    groundY = H - T * S;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;
    if (loaded) {
      if (state === 'idle') reset();               // stands on the ground of the resized level
      draw(1);
    }
  }

  function reset() {
    x = prevX = 2 * tile(); y = prevY = groundY - CH_H; vy = 0;
    onGround = true; holdJump = false; jumpBuffer = 0; coyote = 0; stride = 0;
    obstacles = []; nextTile = 14; cam = prevCam = 0; popups = []; debris = [];
    distance = 0; coins = 0; smashed = 0; star = 0; superJump = 0;
    build();
  }

  /* ── endless level ── */
  // Adds obstacles until the level reaches well past the right edge of the screen.
  function build() {
    const ahead = (cam + W) / tile() + 12;
    while (nextTile < ahead) {
      const d = difficulty();
      const r = Math.random();
      if (r < 0.38) {                            // pit
        const w = d > 0.55 && Math.random() < 0.5 ? 3 : 2;
        obstacles.push({ type: 'pit', t: nextTile, w });
        nextTile += w;
      } else if (r < 0.8) {                      // brick stack
        const h = d > 0.3 && Math.random() < 0.45 ? 2 : 1;
        const w = Math.random() < 0.25 + d * 0.25 ? 2 : 1;
        obstacles.push({ type: 'brick', t: nextTile, w, h, broken: false });
        nextTile += w;
      } else {                                   // a pair of bricks close together
        obstacles.push({ type: 'brick', t: nextTile, w: 1, h: 1, broken: false });
        obstacles.push({ type: 'brick', t: nextTile + 4, w: 1, h: d > 0.4 ? 2 : 1, broken: false });
        nextTile += 5;
      }
      // Free ground until the next obstacle: shorter the further you get.
      const gap = Math.round(11 - d * 5 + Math.random() * (5 - d * 2));
      // Sometimes a gold block above that free ground.
      if (gap >= 7 && Math.random() < 0.42) {
        const roll = Math.random();
        const item = roll < 0.68 ? 'coin' : roll < 0.86 ? 'super' : 'star';
        obstacles.push({ type: 'gold', t: nextTile + Math.floor(gap / 2), used: false, item, bump: 0 });
      }
      nextTile += gap;
    }
    // Forget what is far behind the camera.
    const behind = cam / tile() - 4;
    obstacles = obstacles.filter(o => o.t + (o.w || 1) > behind);
  }

  function inPit(px) {
    const tx = px / tile();
    return obstacles.some(o => o.type === 'pit' && tx >= o.t && tx < o.t + o.w);
  }

  /* ── input ── */
  function press() { if (state === 'play') { jumpBuffer = 0.12; holdJump = true; } }
  function release() { holdJump = false; }
  const JUMP_KEYS = ['Space', 'ArrowUp', 'KeyW'];
  document.addEventListener('keydown', e => {
    if (state !== 'play' || !JUMP_KEYS.includes(e.code)) return;
    e.preventDefault();
    if (!e.repeat) press();
  });
  document.addEventListener('keyup', e => { if (JUMP_KEYS.includes(e.code)) release(); });
  canvas.addEventListener('pointerdown', e => { if (state === 'play') { e.preventDefault(); press(); } });
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);

  function show(panel) {
    [startPanel, overPanel].forEach(p => { p.hidden = p !== panel; });
  }

  function start() {
    load().then(() => {
      resize(); reset();
      state = 'play';
      show(null);
      status.textContent = 'Level gestart. Spring met spatie of pijltje omhoog.';
      canvas.focus({ preventScroll: true });
      last = performance.now(); acc = 0;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    });
  }

  function gameOver() {
    state = 'over';
    const s = score();
    const record = s > best;
    if (record) {
      best = s;
      try { localStorage.setItem(BEST_KEY, String(best)); } catch (e) { /* not saved */ }
    }
    scoreText.textContent = record ? `Nieuw record: ${s} punten!` : `Score: ${s} punten`;
    bestText.textContent = `Beste score: ${best}`;
    show(overPanel);
    status.textContent = `Game over. ${scoreText.textContent} ${bestText.textContent}.`;
    againBtn.focus({ preventScroll: true });
    draw(1);
  }

  startBtn.addEventListener('click', start);
  againBtn.addEventListener('click', start);

  /* ── physics (fixed step) ── */
  function step(dt) {
    prevX = x; prevY = y; prevCam = cam;
    const prevBottom = y + CH_H;
    const prevTop = y;

    const dx = speed() * dt;
    x += dx; stride += dx;
    distance += dx / tile();
    star = Math.max(0, star - dt);
    superJump = Math.max(0, superJump - dt);

    jumpBuffer = Math.max(0, jumpBuffer - dt);
    coyote = onGround ? 0.09 : Math.max(0, coyote - dt);
    if (jumpBuffer > 0 && (onGround || coyote > 0)) {
      vy = -jumpV(); onGround = false; coyote = 0; jumpBuffer = 0;
    }
    // Short tap = short hop: letting go early cuts the rise.
    if (!holdJump && vy < -jumpV() * 0.45) vy = -jumpV() * 0.45;
    vy += gravity() * dt * (vy > 0 ? 1.25 : 1);  // fall a little faster than you rise
    y += vy * dt;

    const hx1 = x + 24, hx2 = x + 48;            // hitbox is narrower than the sprite
    const bottom = y + CH_H;
    onGround = false;

    for (const o of obstacles) {
      if (o.type === 'brick' && !o.broken) {
        const bx = o.t * tile(), bw = o.w * tile(), top = groundY - o.h * BRICK * S;
        if (hx2 <= bx || hx1 >= bx + bw) continue;
        if (vy >= 0 && prevBottom <= top + 2 && bottom >= top) {
          y = top - CH_H; vy = 0; onGround = true;               // land on it
        } else if (bottom > top + 4) {
          if (star > 0) smash(o);                                // star: run straight through
          else return gameOver();
        }
      } else if (o.type === 'gold') {
        const bx = o.t * tile(), size = BRICK * S, bb = blockBottom(), top = bb - size;
        if (hx2 <= bx || hx1 >= bx + size) continue;
        if (vy < 0 && prevTop >= bb - 2 && y <= bb) {            // head hits it from below
          y = bb; vy = 0;
          if (!o.used) collect(o);
          o.bump = 0.18;
        } else if (vy >= 0 && prevBottom <= top + 2 && bottom >= top) {
          y = top - CH_H; vy = 0; onGround = true;               // stand on it
        }
      }
    }

    if (!onGround && !inPit(x + CH_W / 2) && y + CH_H >= groundY) {
      y = groundY - CH_H; vy = 0; onGround = true;
    }
    if (y > H + 40) return gameOver();

    // The camera keeps the character at about a third of the screen.
    cam = Math.max(0, x - W * 0.3);
    build();

    obstacles.forEach(o => { if (o.bump) o.bump = Math.max(0, o.bump - dt); });
    popups.forEach(p => { p.age += dt; });
    popups = popups.filter(p => p.age < 0.9);
    debris.forEach(d => { d.vy += gravity() * dt; d.x += d.vx * dt; d.y += d.vy * dt; });
    debris = debris.filter(d => d.y < H + 20);
  }

  function collect(o) {
    o.used = true;
    const px = o.t * tile() + BRICK * S / 2, py = blockBottom() - BRICK * S;
    if (o.item === 'coin') {
      coins++;
      popups.push({ x: px, y: py, age: 0, kind: 'coin', text: '+10' });
    } else if (o.item === 'star') {
      star = STAR_TIME;
      popups.push({ x: px, y: py, age: 0, kind: 'star', text: 'Ster!' });
      status.textContent = 'Ster: even onverslaanbaar. Ren door de stenen.';
    } else {
      superJump = SUPER_TIME;
      popups.push({ x: px, y: py, age: 0, kind: 'super', text: 'Superjump!' });
      status.textContent = 'Superjump: je springt even veel hoger.';
    }
  }

  function smash(o) {
    o.broken = true;
    smashed += o.w * o.h;
    const bx = o.t * tile(), top = groundY - o.h * BRICK * S;
    for (let i = 0; i < 6; i++) {
      debris.push({
        x: bx + Math.random() * o.w * tile(), y: top + Math.random() * o.h * BRICK * S,
        vx: (Math.random() * 2 - 0.4) * 60 * S, vy: -(80 + Math.random() * 90) * S,
      });
    }
    popups.push({ x: bx + tile() / 2, y: top - 4 * S, age: 0, kind: 'smash', text: `+${5 * o.w * o.h}` });
  }

  function loop(now) {
    if (state !== 'play') return;
    acc += Math.min(0.1, (now - last) / 1000);
    last = now;
    while (acc >= STEP && state === 'play') { step(STEP); acc -= STEP; }
    if (state === 'play') {
      draw(acc / STEP);
      raf = requestAnimationFrame(loop);
    }
  }

  // Pause when the tab is hidden, so coming back is not an instant game over.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && state === 'play') { last = performance.now(); acc = 0; }
  });

  /* ── drawing ── */
  const lerp = (a, b, k) => a + (b - a) * k;

  function tileRow(image, sw, sh, yPos, cx, factor) {
    const w = sw * S, h = sh * S;
    const off = -((cx * factor) % w);
    for (let px = off - w; px < W + w; px += w) ctx.drawImage(image, 0, 0, sw, sh, Math.round(px), Math.round(yPos), w, h);
  }

  function px(x0, y0, w, h, colour) {               // one block of level pixels
    ctx.fillStyle = colour;
    ctx.fillRect(Math.round(x0), Math.round(y0), Math.round(w * S), Math.round(h * S));
  }

  function drawItem(kind, cx, cy) {
    const p = S, l = cx - 4 * p, t = cy - 4 * p;
    if (kind === 'coin') {
      px(l + 2 * p, t, 4, 8, C.outline);
      px(l + 2.5 * p, t + 0.5 * p, 3, 7, C.gold);
      px(l + 3.5 * p, t + 2 * p, 1, 4, C.goldDark);
    } else if (kind === 'star') {
      px(l + 3 * p, t, 2, 2, C.gold);
      px(l, t + 2 * p, 8, 2, C.gold);
      px(l + 1 * p, t + 4 * p, 6, 2, C.gold);
      px(l + 1 * p, t + 6 * p, 2, 2, C.gold); px(l + 5 * p, t + 6 * p, 2, 2, C.gold);
      px(l + 2.5 * p, t + 2.5 * p, 1, 1, C.outline); px(l + 4.5 * p, t + 2.5 * p, 1, 1, C.outline);
    } else if (kind === 'super') {                   // spring with an arrow up
      px(l + 3 * p, t, 2, 1, C.white);
      px(l + 2 * p, t + p, 4, 1, C.white);
      px(l + 3.5 * p, t + 2 * p, 1, 2, C.white);
      px(l + p, t + 4 * p, 6, 1, C.tealLight);
      px(l + 2 * p, t + 5 * p, 4, 1, C.teal);
      px(l + p, t + 6 * p, 6, 1, C.tealLight);
      px(l, t + 7 * p, 8, 1, C.tealDark);
    }
  }

  function draw(k) {
    if (!loaded || !W) return;
    const c = Math.round(lerp(prevCam, cam, k));
    const cx = lerp(prevX, x, k), cy = lerp(prevY, y, k);
    const night = theme() === 'dark';
    ctx.clearRect(0, 0, W, H);

    // Sky: day sky and clouds, or deep blue space with stars at night
    if (night) {
      ctx.fillStyle = C.night;
      ctx.fillRect(0, 0, W, groundY);
      const sw = 96 * S, off = -((c * 0.1) % sw);
      for (let ix = off - sw; ix < W + sw; ix += sw)
        for (let iy = 0; iy < groundY; iy += sw) ctx.drawImage(img.stars, Math.round(ix), iy, sw, sw);
    } else {
      ctx.drawImage(img.sky, 0, 0, W, groundY);
      tileRow(img.clouds, 96, 20, 4 * S, c, 0.25);
    }
    tileRow(img.hills, 128, 22, groundY - 22 * S, c, 0.5);

    // Ground with pits
    const tw = tile();
    const first = Math.floor(c / tw) - 1, lastT = Math.ceil((c + W) / tw) + 1;
    for (let t = first; t <= lastT; t++) {
      if (t < 0 || inPit(t * tw + 1)) continue;
      ctx.drawImage(img.ground, t * tw - c, groundY, tw, tw);
    }

    // Bricks and gold blocks
    const size = BRICK * S, bb = blockBottom();
    for (const o of obstacles) {
      const ox = o.t * tw - c;
      if (ox < -2 * tw || ox > W + tw) continue;
      if (o.type === 'brick' && !o.broken) {
        for (let i = 0; i < o.w; i++)
          for (let j = 0; j < o.h; j++)
            ctx.drawImage(img.ground, 0, 4, 16, 12, ox + i * tw, groundY - (j + 1) * size, tw, size);
      } else if (o.type === 'gold') {
        const lift = o.bump ? Math.round(Math.sin((o.bump / 0.18) * Math.PI) * 3 * S) : 0;
        ctx.drawImage(o.used ? img.blockOn : img.block, ox, bb - size - lift, size, size);
      }
    }

    if (night) {                                   // darker hills, ground and bricks at night
      ctx.fillStyle = 'rgba(6, 34, 43, .45)';
      ctx.fillRect(0, groundY - 22 * S, W, H - groundY + 22 * S);
    }

    // Brick debris
    ctx.fillStyle = C.goldDark;
    debris.forEach(d => ctx.fillRect(Math.round(d.x - c), Math.round(d.y), 3 * S, 3 * S));

    // Pop-ups: the item rises out of the block, then the points
    ctx.textAlign = 'center';
    ctx.font = `700 ${Math.round(5 * S)}px "Pixelify Sans", monospace`;
    popups.forEach(p => {
      const rise = Math.min(1, p.age / 0.35);
      const ix = p.x - c, iy = p.y - rise * 10 * S;
      ctx.globalAlpha = p.age > 0.6 ? Math.max(0, 1 - (p.age - 0.6) / 0.3) : 1;
      if (p.kind !== 'smash') drawItem(p.kind, ix, iy);
      ctx.fillStyle = night ? C.white : C.tealDark;
      ctx.fillText(p.text, ix, iy - 7 * S);
      ctx.globalAlpha = 1;
    });

    // Character
    let frame, lift = 0;
    if (state !== 'play') {                                                        // idle
      frame = reduceMotion.matches ? 0 : Math.floor(performance.now() / IDLE_MS) % 8;
      if (night && state === 'idle') lift = FLOAT[frame];
    } else if (!onGround) {
      const peak = Math.abs(vy) < 60 * S;                                          // about to turn around
      frame = peak ? JUMP_PEAK : vy < 0 ? JUMP_UP : JUMP_DOWN;
    } else frame = RUN_FRAMES[Math.floor(stride / RUN_PX) % RUN_FRAMES.length];    // feet follow the ground
    const sheet = img[theme()] || img.light || img.dark;                           // the other theme while its sheet loads
    const blink = star > 0 && !reduceMotion.matches && Math.floor(performance.now() / 90) % 2;
    ctx.globalAlpha = blink ? 0.55 : 1;
    ctx.drawImage(sheet, frame * CH_W, 0, CH_W, CH_H, Math.round(cx - c), Math.round(cy) - lift, CH_W, CH_H);
    ctx.globalAlpha = 1;
    if (star > 0) {                                // sparkles around the character
      const tt = performance.now() / 120;
      for (let i = 0; i < 4; i++) {
        const a = tt + i * Math.PI / 2;
        px(cx - c + CH_W / 2 + Math.cos(a) * 34 - S, cy + CH_H / 2 + Math.sin(a) * 46 - S, 2, 2, C.gold);
      }
    }

    if (state !== 'idle') drawHud(night);
  }

  function drawHud(night) {
    const pad = 4 * S;
    const fs = Math.round((S === 4 ? 6 : 5) * S);
    ctx.font = `700 ${fs}px "Pixelify Sans", monospace`;
    ctx.textBaseline = 'top';
    const text = (s, x0, align) => {
      ctx.textAlign = align;
      ctx.fillStyle = night ? 'rgba(6, 34, 43, .6)' : 'rgba(255, 255, 255, .6)';
      const w = ctx.measureText(s).width;
      const left = align === 'right' ? x0 - w : x0;
      ctx.fillRect(Math.round(left - S * 1.5), pad - S, Math.round(w + S * 3), fs + 2 * S);
      ctx.fillStyle = night ? C.white : C.tealDark;
      ctx.fillText(s, x0, pad);
    };
    text(`SCORE ${String(score()).padStart(5, '0')}`, pad, 'left');
    text(`BEST ${String(Math.max(best, score())).padStart(5, '0')}`, W - pad, 'right');

    // Active power-ups with the seconds left
    const active = [];
    if (star > 0) active.push(['star', star]);
    if (superJump > 0) active.push(['super', superJump]);
    active.forEach(([kind, left], i) => {
      const ix = pad + 5 * S + i * 30 * S, iy = pad + fs + 9 * S;
      ctx.fillStyle = night ? 'rgba(6, 34, 43, .6)' : 'rgba(255, 255, 255, .6)';
      ctx.fillRect(ix - 5 * S, iy - 5 * S, 26 * S, 10 * S);
      drawItem(kind, ix, iy);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = night ? C.white : C.tealDark;
      ctx.fillText(`${Math.ceil(left)}s`, ix + 6 * S, iy);
      ctx.textBaseline = 'top';
    });
    ctx.textBaseline = 'alphabetic';
  }

  /* ── idle preview ── */
  function idleLoop() {
    if (state !== 'idle') return;
    draw(1);
    if (!reduceMotion.matches) raf = requestAnimationFrame(idleLoop);
  }

  load().then(() => {
    resize();
    idleLoop();
    if (document.fonts) document.fonts.ready.then(() => draw(1));
  });
  window.addEventListener('resize', () => { if (loaded) resize(); });
  document.addEventListener('portfoliothemechange', () => {
    requestAnimationFrame(() => draw(1));
    loadChar().then(() => draw(1)).catch(() => { /* keeps the other suit */ });
  });
})();
