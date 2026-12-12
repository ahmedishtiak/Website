/* Taival living background: revontulet (aurora) curtains, a slow star field and a few drifting
   Finnish endings. One canvas behind everything, about 30 frames a second, paused when the tab is
   hidden, a single still frame when the system asks for reduced motion or the setting is off. */
(function () {
  const cv = document.createElement("canvas");
  cv.className = "skycv"; cv.setAttribute("aria-hidden", "true");
  document.body.prepend(cv);
  const ctx = cv.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const on = () => !(window.S && S.settings && S.settings.bgAnim === false) && !reduce.matches;
  const light = () => document.documentElement.dataset.theme === "light";
  let W = 0, H = 0, stars = [], glyphs = [], raf = 0, last = 0, t = Math.random() * 1000;
  const GL = ["ä", "ö", "-ssa", "-lla", "-sta", "-kin", "-ko", "y", "-mme", "kk", "-ssä", "-lle"];

  function size() {
    const d = Math.min(window.devicePixelRatio || 1, 1.5);
    W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * d); cv.height = Math.round(H * d); ctx.setTransform(d, 0, 0, d, 0, 0);
    const n = Math.round(W * H / 9000);
    stars = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H * .75, r: Math.random() * 1.1 + .2, p: Math.random() * 6.28, s: .6 + Math.random() * 1.6 }));
    const g = W < 700 ? 6 : 11;
    glyphs = Array.from({ length: g }, () => newGlyph(true));
  }
  function newGlyph(anywhere) {
    return { s: GL[Math.floor(Math.random() * GL.length)], x: Math.random() * W, y: anywhere ? Math.random() * H : H + 40,
      v: 6 + Math.random() * 10, size: 14 + Math.random() * 22, a: .05 + Math.random() * .07, w: Math.random() * 6.28 };
  }

  // one aurora curtain: a wavy ribbon whose light fades upward, like real revontulet
  function curtain(baseY, amp, len, speed, hue, alpha, thick) {
    const step = Math.max(6, W / 140);
    for (let x = -20; x <= W + 20; x += step) {
      const y = baseY + Math.sin(x / len + t * speed) * amp + Math.sin(x / (len * .37) - t * speed * 1.7) * amp * .35;
      const h = thick * (0.65 + 0.35 * Math.sin(x / (len * .6) + t * speed * 2.3));
      const gr = ctx.createLinearGradient(0, y - h, 0, y + 12);
      gr.addColorStop(0, `hsla(${hue},90%,62%,0)`);
      gr.addColorStop(.7, `hsla(${hue},90%,62%,${alpha * .55})`);
      gr.addColorStop(1, `hsla(${hue + 20},95%,70%,${alpha})`);
      ctx.fillStyle = gr; ctx.fillRect(x, y - h, step + 1, h + 12);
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
    ctx.globalCompositeOperation = L ? "multiply" : "lighter";
    const k = L ? .45 : 1;
    curtain(H * .30, H * .06, W * .22, .18, 152, .16 * k, H * .30);
    curtain(H * .22, H * .05, W * .30, -.12, 205, .11 * k, H * .24);
    curtain(H * .38, H * .04, W * .18, .09, 265, .08 * k, H * .20);
    ctx.globalCompositeOperation = "source-over";
    // drifting endings
    ctx.textAlign = "center";
    for (const g of glyphs) {
      g.y -= g.v * dt; g.x += Math.sin(t * .4 + g.w) * 6 * dt;
      if (g.y < -40) Object.assign(g, newGlyph(false));
      ctx.font = `700 ${g.size}px "Unbounded", system-ui, sans-serif`;
      ctx.fillStyle = L ? `rgba(40,50,110,${g.a * .8})` : `rgba(190,215,255,${g.a})`;
      ctx.fillText(g.s, g.x, g.y);
    }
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
