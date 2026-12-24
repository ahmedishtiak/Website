/* Taival living background: revontulet (aurora) curtains, a slow star field and abstract
   ribbons of fine light lines that twist and unfold. One canvas behind everything,
   about 30 frames a second, paused when the tab is hidden, a single still frame when the system asks for reduced motion or the setting is off. */
(function () {
  const cv = document.createElement("canvas");
  cv.className = "skycv"; cv.setAttribute("aria-hidden", "true");
  document.body.prepend(cv);
  const ctx = cv.getContext("2d");
  // the aurora is painted small and scaled up, which softens its edges and costs less
  const au = document.createElement("canvas"), ax = au.getContext("2d"), AS = 6;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  // S is a top-level "let" in core.js, so it is not on window
  const on = () => !(typeof S !== "undefined" && S && S.settings && S.settings.bgAnim === false) && !reduce.matches;
  const light = () => document.documentElement.dataset.theme === "light";
  let W = 0, H = 0, stars = [], raf = 0, last = 0, t = Math.random() * 1000;

  function size() {
    const d = Math.min(window.devicePixelRatio || 1, 1.5);
    W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * d); cv.height = Math.round(H * d); ctx.setTransform(d, 0, 0, d, 0, 0);
    au.width = Math.ceil(W / AS); au.height = Math.ceil(H / AS);
    const n = Math.round(W * H / 9000);
    stars = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H * .75, r: Math.random() * 1.1 + .2, p: Math.random() * 6.28, s: .6 + Math.random() * 1.6 }));
  }

  // one abstract ribbon: many thin lines strung between two slow waves. Where the waves cross, the
  // lines draw together and the ribbon seems to twist; the colour runs from hue h1 to h2 along it.
  function ribbon(baseY, amp, spread, speed, phase, h1, h2, alpha, L) {
    const lines = W < 700 ? 16 : 28, step = Math.max(6, W / 80), q = t * speed + phase;
    const sat = L ? "70%,42%" : "90%,70%", g = ctx.createLinearGradient(0, 0, W, 0);
    g.addColorStop(0, `hsla(${h1},${sat},0)`);
    g.addColorStop(.25, `hsla(${h1},${sat},1)`);
    g.addColorStop(.75, `hsla(${h2},${sat},1)`);
    g.addColorStop(1, `hsla(${h2},${sat},0)`);
    ctx.strokeStyle = g; ctx.lineWidth = 1;
    // on a narrow screen show less of the wave and flatten it, so it stays calm behind text
    const n = Math.min(1, W / 1100), f = .4 + .6 * n, turn = 6.28 * (.55 + .45 * n);
    amp *= f; spread *= f;
    const mid = [], half = [];
    for (let x = -step; x <= W + step; x += step) {
      const u = x / W * turn;
      mid.push(baseY + Math.sin(u * .8 + q) * amp + Math.sin(u * 1.7 - q * .7) * amp * .4);
      half.push(Math.sin(u * .65 - q * .8 + phase) * spread + Math.sin(u * 1.3 + q * .5) * spread * .35);
    }
    for (let i = 0; i < lines; i++) {
      const k = i / (lines - 1) * 2 - 1;                 // -1 … 1 across the ribbon
      ctx.globalAlpha = alpha * (.35 + .65 * Math.abs(k)); // brighter edges give it depth
      ctx.beginPath();
      for (let j = 0; j < mid.length; j++) {
        const x = (j - 1) * step, y = mid[j] + half[j] * k + Math.sin((j - 1) * step / W * turn * 2 + q + k * 2.2) * spread * .16;
        j ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  // one aurora curtain: a wavy ribbon whose light fades upward, like real revontulet
  function curtain(baseY, amp, len, speed, hue, alpha, thick) {
    for (let c = 0; c < au.width; c++) {
      const x = c * AS;
      const y = (baseY + Math.sin(x / len + t * speed) * amp + Math.sin(x / (len * .37) - t * speed * 1.7) * amp * .35) / AS;
      const h = thick * (0.65 + 0.35 * Math.sin(x / (len * .6) + t * speed * 2.3)) / AS, foot = thick * .22 / AS;
      const gr = ax.createLinearGradient(0, y - h, 0, y + foot), m = h / (h + foot);
      gr.addColorStop(0, `hsla(${hue},90%,62%,0)`);
      gr.addColorStop(m * .7, `hsla(${hue},90%,62%,${alpha * .55})`);
      gr.addColorStop(m, `hsla(${hue + 20},95%,70%,${alpha})`);
      gr.addColorStop(1, `hsla(${hue + 20},95%,70%,0)`);
      ax.fillStyle = gr; ax.fillRect(c, y - h, 1, h + foot);
    }
  }

  function draw(now) {
    raf = 0;
    const dt = Math.min(.1, (now - last) / 1000 || 0); last = now; t += dt;
    const L = light();
    ctx.clearRect(0, 0, W, H);
    // stars (dark theme only)
    if (!L) for (const s of stars) {
      const a = .25 + .55 * (0.5 + 0.5 * Math.sin(t * s.s + s.p));
      ctx.fillStyle = `rgba(220,230,255,${a * .55})`; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.28); ctx.fill();
    }
    // aurora: green, teal and violet curtains, the app's own colours
    ax.clearRect(0, 0, au.width, au.height);
    ax.globalCompositeOperation = L ? "source-over" : "lighter";
    const k = L ? .45 : 1;
    curtain(H * .30, H * .06, W * .22, .18, 152, .16 * k, H * .30);
    curtain(H * .22, H * .05, W * .30, -.12, 205, .11 * k, H * .24);
    curtain(H * .38, H * .04, W * .18, .09, 265, .08 * k, H * .20);
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(au, 0, 0, au.width * AS, au.height * AS);
    // abstract ribbons, slow enough not to pull the eye from the text
    ribbon(H * .62, H * .11, H * .17, .11, 0, 160, 215, L ? .20 : .38, L);
    ribbon(H * .74, H * .09, H * .13, -.08, 2.4, 225, 285, L ? .17 : .32, L);
    if (on() && !document.hidden) raf = requestAnimationFrame(frame);
  }
  // about 30 fps is plenty for a slow background and halves the battery cost
  function frame(now) { if (now - last < 32) { raf = requestAnimationFrame(frame); return; } draw(now); }
  function start() { if (!raf) raf = requestAnimationFrame(frame); }
  function stillFrame() { cancelAnimationFrame(raf); raf = 0; last = performance.now(); draw(last); cancelAnimationFrame(raf); raf = 0; }
  function sync() { document.documentElement.classList.toggle("sky-anim", on()); on() && !document.hidden ? start() : stillFrame(); }

  window.skySync = sync;
  addEventListener("resize", () => { size(); sync(); });
  document.addEventListener("visibilitychange", sync);
  reduce.addEventListener && reduce.addEventListener("change", sync);
  new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  size(); sync();
})();
