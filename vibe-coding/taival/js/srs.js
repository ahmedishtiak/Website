/* Taival spaced repetition: FSRS-5 scheduler, personal calibration, leeches, grammar mastery + daily session planner */
"use strict";
const SRS = (() => {
  // FSRS-5 default parameters (open-spaced-repetition, trained on millions of real reviews)
  const W = [0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575, 0.1192, 1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655, 0.6621];
  const DECAY = -0.5, FACTOR = 19 / 81, LEECH = 6, LOG_MAX = 6000;
  const K = () => (S.fit && S.fit.k) || 1;                       // personal stability multiplier, fitted to your own reviews
  const R = (t, s, k = K()) => Math.pow(1 + FACTOR * t / (s * k), DECAY);
  const interval = s => Math.max(1, Math.round(s * K() / FACTOR * (Math.pow(S.settings.retention, 1 / DECAY) - 1)));
  const D0raw = g => W[4] - Math.exp(W[5] * (g - 1)) + 1;
  const D0 = g => clamp(D0raw(g), 1, 10);
  const nextD = (d, g) => { const d2 = d - W[6] * (g - 3) * (10 - d) / 9; return clamp(W[7] * D0raw(4) + (1 - W[7]) * d2, 1, 10); };
  const sRecall = (d, s, r, g) => s * (Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) * (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1) + 1);
  const sForget = (d, s, r) => W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r));
  const sShort = (s, g) => s * Math.exp(W[17] * (g - 3 + W[18]));  // same-day review
  const get = id => S.cards[id];
  const has = id => !!S.cards[id];
  function add(id) { if (!S.cards[id]) { S.cards[id] = { s: 0, d: 0, due: Date.now(), last: 0, reps: 0, lapses: 0, added: Date.now() }; save(); } return S.cards[id]; }
  function remove(id) { delete S.cards[id]; save(); }
  function retr(c, now = Date.now()) { if (!c || !c.reps) return 0; return R(Math.max(0, (now - c.last) / DAY), c.s); }
  function simulate(c, g, now = Date.now()) {
    const n = Object.assign({}, c), el = c.reps ? (now - c.last) / DAY : 0;
    if (!c.reps) { n.s = W[g - 1]; n.d = D0(g); }
    else if (el < 1) { n.d = nextD(c.d, g); n.s = sShort(c.s, g); }
    else { const r = retr(c, now); n.d = nextD(c.d, g); n.s = g === 1 ? Math.min(c.s, sForget(c.d, c.s, r)) : sRecall(c.d, c.s, r, g); }
    n.s = Math.max(0.1, n.s);
    let days = g === 1 ? 0 : interval(n.s);
    if (g === 2 && !c.reps) days = 1;
    if (days > 2) days = Math.round(days * (0.95 + Math.random() * 0.1));   // fuzz so reviews don't clump
    n.due = g === 1 ? now + 10 * 60e3 : startOfDay(now) + days * DAY + 4 * 3600e3;
    n.ivl = days; n.last = now; n.reps = (c.reps || 0) + 1;
    const lapse = !!(g === 1 && c.reps && el >= 0.5);                   // forgot a real review, not an in-session retry
    n.lapses = (c.lapses || 0) + (lapse ? 1 : 0);
    if (lapse && n.lapses >= LEECH && !c.leech) { n.leech = true; n.leechAt = now; }
    return n;
  }
  function grade(id, g) {
    const c = add(id), isNew = !c.reps, now = Date.now(), el = c.reps ? (now - c.last) / DAY : 0;
    if (c.reps && el >= 1) {                                            // keep real reviews for calibration
      S.revlog = S.revlog || [];
      S.revlog.push([now, id, g, +el.toFixed(2), +c.s.toFixed(3)]);
      if (S.revlog.length > LOG_MAX) S.revlog.splice(0, S.revlog.length - LOG_MAX);
    }
    if (id.startsWith("g:")) { const ch = id.split(":")[1]; S.gstats = S.gstats || {}; const st = S.gstats[ch] || (S.gstats[ch] = { n: 0, ok: 0 }); st.n++; if (g > 1) st.ok++; }
    const n = simulate(c, g, now);
    S.cards[id] = n; logToday("r"); if (g > 1) logToday("ok"); if (isNew) logToday("n"); save();
    if (n.leech && !c.leech) toast("This one keeps slipping, so it's now a leech. Taival will re-teach it before testing it. See Me › Memory.");
    return n;
  }
  const fmt = d => d === 0 ? "10 min" : d === 1 ? "1 day" : d < 31 ? d + " days" : d < 365 ? Math.round(d / 30) + " mo" : (d / 365).toFixed(1) + " yr";
  function preview(id) { const c = S.cards[id] || { s: 0, d: 0, reps: 0 }; return [1, 2, 3, 4].map(g => fmt(simulate(c, g).ivl)); }
  function status(id) { const c = S.cards[id]; if (!c || !c.reps) return "new"; return c.s * K() >= 21 ? "known" : "learning"; }
  function due(now = Date.now()) { return Object.keys(S.cards).filter(id => S.cards[id].reps && !S.cards[id].susp && S.cards[id].due <= now).sort((a, b) => retr(S.cards[a], now) - retr(S.cards[b], now)); }
  const endOfToday = () => startOfDay() + DAY - 1;
  function dueCount() { return due(endOfToday()).length; }
  function forecast(days = 14) { const out = Array(days).fill(0), t0 = startOfDay(); for (const id in S.cards) { const c = S.cards[id]; if (!c.reps || c.susp) continue; const k = Math.max(0, Math.floor((c.due - t0) / DAY)); if (k < days) out[k]++; } return out; }
  function counts() { let n = 0, learning = 0, known = 0, words = 0; for (const id in S.cards) { const st = status(id); if (st === "new") continue; n++; if (st === "known") known++; else learning++; if (id.startsWith("w:")) words++; } return { n, learning, known, words }; }
  function recall(days = 30) { let r = 0, ok = 0; const t0 = Date.now() - days * DAY; for (const k in S.log) { if (new Date(k).getTime() >= t0) { r += S.log[k].r || 0; ok += S.log[k].ok || 0; } } return r ? ok / r : 0; }

  /* ---- leeches: cards forgotten LEECH times. Drilling them harder rarely helps; re-teaching does. ---- */
  const leeches = () => Object.keys(S.cards).filter(id => S.cards[id].leech).sort((a, b) => (S.cards[b].lapses || 0) - (S.cards[a].lapses || 0));
  function suspend(id, on = true) { const c = S.cards[id]; if (c) { c.susp = on; save(); } }
  function relearn(id) { const c = S.cards[id]; if (!c) return; Object.assign(c, { s: 0, d: 0, reps: 0, lapses: 0, due: Date.now(), last: 0, leech: false, susp: false, relearned: (c.relearned || 0) + 1 }); save(); }

  /* ---- personal calibration: one-parameter maximum-likelihood fit ----
     FSRS's defaults describe an average learner. We fit k so that R(t, k·S) best predicts
     your own pass/fail history (log loss), with a weak prior pulling k toward 1. */
  const MIN_FIT = 100;
  function logLoss(k, log) { let L = 0; for (const x of log) { const p = clamp(R(x[3], x[4], k), 1e-4, 1 - 1e-4); L -= x[2] > 1 ? Math.log(p) : Math.log(1 - p); } return L / log.length; }
  function fit() {
    const log = (S.revlog || []).filter(x => x[4] > 0);
    const fails = log.filter(x => x[2] === 1).length;
    if (log.length < MIN_FIT || !fails || fails === log.length) return S.fit || null;
    const obj = lk => logLoss(Math.exp(lk), log) + 10 * lk * lk / log.length;   // prior on ln k worth ~10 reviews, fades as data grows
    let a = Math.log(0.25), b = Math.log(4); const gr = (Math.sqrt(5) - 1) / 2;
    let c = b - gr * (b - a), d = a + gr * (b - a), fc = obj(c), fd = obj(d);
    for (let i = 0; i < 40; i++) { if (fc < fd) { b = d; d = c; fd = fc; c = b - gr * (b - a); fc = obj(c); } else { a = c; c = d; fc = fd; d = a + gr * (b - a); fd = obj(d); } }
    const k = Math.exp((a + b) / 2);
    S.fit = { k: +k.toFixed(3), n: log.length, at: Date.now(), loss1: +logLoss(1, log).toFixed(4), lossK: +logLoss(k, log).toFixed(4) };
    save(); return S.fit;
  }
  // predicted vs actual recall, binned by predicted probability (uses the current personal fit)
  function calibration() {
    const log = (S.revlog || []).filter(x => x[4] > 0), bins = [[0, .7], [.7, .8], [.8, .85], [.85, .9], [.9, .95], [.95, 1.01]];
    return bins.map(([lo, hi]) => { const xs = log.filter(x => { const p = R(x[3], x[4]); return p >= lo && p < hi; }); return { lo, hi, n: xs.length, pred: xs.length ? xs.reduce((a, x) => a + R(x[3], x[4]), 0) / xs.length : 0, act: xs.length ? xs.filter(x => x[2] > 1).length / xs.length : 0 }; });
  }

  /* ---- grammar mastery: share of a chapter's drills you'd recall right now ---- */
  function chapterMastery(ch, now = Date.now()) {
    const c = GBY[ch]; if (!c || !c.drills || !c.drills.length) return null;
    const ids = c.drills.map((_, i) => `g:${ch}:${i}`), seen = ids.filter(id => S.cards[id] && S.cards[id].reps);
    const st = S.gstats && S.gstats[ch];
    if (!seen.length) return { m: 0, seen: 0, total: ids.length, acc: null };
    const m = ids.reduce((a, id) => a + retr(S.cards[id], now), 0) / ids.length;
    return { m, seen: seen.length, total: ids.length, acc: st && st.n ? st.ok / st.n : null };
  }
  function weakChapters(n = 5) { return GRAMMAR.map(c => [c, chapterMastery(c.id)]).filter(([, x]) => x && x.seen).sort((a, b) => a[1].m - b[1].m).slice(0, n); }

  return { add, remove, get, has, grade, preview, status, due, dueCount, forecast, counts, recall, retr, leeches, suspend, relearn, fit, calibration, chapterMastery, weakChapters, MIN_FIT, LEECH };
})();

/* ---------- session planner ---------- */
/* item: {id, ex, isNew} where ex is the exercise type */
function exerciseFor(id, isNew) {
  const c = SRS.get(id) || { s: 0, reps: 0 }, s = c.s || 0, r = Math.random();
  if (id.startsWith("w:")) {
    if (isNew) return "intro";
    if (s < 2.5) return r < 0.7 ? "mc" : "listen-mc";
    if (s < 12) return r < 0.75 ? "type" : "mc-rev";
    return r < 0.5 ? "type" : "dictate";
  }
  if (id.startsWith("s:")) {
    if (isNew) return "intro-s";
    if (s < 3) return "order";
    if (s < 12) return r < 0.6 ? "cloze" : "order";
    return r < 0.5 ? "listen-sent" : "cloze"; // "dictate" is word-only; sentences use listen-sent
  }
  return "drill";
}
function resolvable(id) {
  if (id.startsWith("w:")) return LEX.has(id.slice(2).toLowerCase());
  if (id.startsWith("s:")) return !!sentenceOf(id.slice(2));
  if (id.startsWith("g:")) { const [, ch, i] = id.split(":"); return !!(GBY[ch] && GBY[ch].drills && GBY[ch].drills[+i]); }
  return false;
}
function buildSession(minutes, opts = {}) {
  minutes = minutes || S.settings.minutes;
  const scale = minutes / 15;
  const maxRev = Math.round(40 * scale);
  const due = SRS.due(startOfDay() + DAY - 1).filter(resolvable);
  // leeches are re-taught (shown again with example) before they're tested
  const reviews = due.slice(0, maxRev).map(id => SRS.get(id).leech && !id.startsWith("g:") ? { id, ex: id.startsWith("w:") ? "intro" : "intro-s", leech: true } : { id, ex: exerciseFor(id, false), leech: !!SRS.get(id).leech });
  const todayNew = (S.log[dayKey()] || {}).n || 0;
  let newN = Math.max(0, Math.round(S.settings.newPerDay * Math.min(1, scale + 0.2)) - todayNew);
  if (due.length > maxRev) newN = Math.min(newN, 2);
  if (opts.reviewOnly) newN = 0;
  const u = currentUnit(), fresh = [];
  // items you queued yourself (Add words, Mark as studied, Learn again) come first: they're in the deck but never reviewed
  if (!opts.reviewOnly) {
    const queued = Object.keys(S.cards).filter(id => !S.cards[id].reps && !S.cards[id].susp && resolvable(id)).sort((a, b) => (S.cards[a].added || 0) - (S.cards[b].added || 0));
    const qWS = queued.filter(id => !id.startsWith("g:")).slice(0, newN), qG = queued.filter(id => id.startsWith("g:")).slice(0, Math.max(1, Math.round(2 * scale)));
    qWS.forEach(id => fresh.push({ id, ex: id.startsWith("w:") ? "intro" : "intro-s", isNew: true }));
    qG.forEach(id => fresh.push({ id, ex: "drill", isNew: true }));
    newN = Math.max(0, newN - qWS.length);
  }
  const pool = UNITS.slice(u.i, u.i + 2);
  const words = pool.flatMap(x => UNIT_WORDS[x.id]).filter(w => !SRS.has("w:" + w.fi));
  const phr = pool.flatMap(x => UNIT_PHRASES[x.id]).filter(p => !SRS.has("s:" + (p.sid || p.id)));
  const nW = Math.ceil(newN * 0.7), nP = newN - nW, f0 = fresh.length;
  words.slice(0, nW).forEach(w => fresh.push({ id: "w:" + w.fi, ex: "intro", isNew: true }));
  phr.slice(0, nP).forEach(p => fresh.push({ id: "s:" + (p.sid || p.id), ex: "intro-s", isNew: true }));
  const got = fresh.length - f0;
  if (got < newN) words.slice(nW, nW + newN - got).forEach(w => fresh.push({ id: "w:" + w.fi, ex: "intro", isNew: true }));
  // grammar: two drills from the current unit's chapters
  const gram = [];
  if (!opts.reviewOnly) {
    const cands = [];
    u.g.forEach(ch => (GBY[ch] && GBY[ch].drills || []).forEach((d, i) => { const id = `g:${ch}:${i}`; if (!SRS.has(id)) cands.push(id); }));
    cands.slice(0, Math.max(1, Math.round(2 * scale))).forEach(id => gram.push({ id, ex: "drill", isNew: true }));
    // targeted practice: one ungraded drill from your weakest studied chapter (below 60% mastery)
    const dueSet = new Set(due);
    SRS.weakChapters(3).filter(([, m]) => m.m < 0.6).slice(0, Math.max(1, Math.round(scale))).forEach(([c]) => {
      const ids = c.drills.map((_, i) => `g:${c.id}:${i}`).filter(id => SRS.has(id) && !dueSet.has(id));
      if (ids.length) gram.push({ id: pickN(ids, 1)[0], ex: "drill", extra: true, weak: true });
    });
  }
  // interleave: reviews shuffled, new items spread, grammar in the middle, listening near the end
  const q = shuffle(reviews);
  const step = Math.max(2, Math.floor((q.length + fresh.length) / Math.max(1, fresh.length)));
  fresh.forEach((f, i) => q.splice(Math.min(q.length, i * step + 1), 0, f));
  gram.forEach((g, i) => q.splice(Math.floor(q.length / 2) + i, 0, g));
  if (!opts.reviewOnly && q.length) {
    const known = Object.keys(S.cards).filter(id => id.startsWith("s:") && SRS.status(id) !== "new");
    const src = known.length ? sentenceOf(pickN(known, 1)[0].slice(2)) : (UNIT_PHRASES[u.id][0] || null);
    if (src) q.push({ id: "x:dict:" + (src.sid || src.id), ex: "listen-sent", extra: true });
    const sh = pickN(UNIT_PHRASES[u.id].filter(p => p.pu), 1)[0];
    if (sh) q.push({ id: "x:shadow:" + (sh.sid || sh.id), ex: "shadow", extra: true });
  }
  return q;
}
