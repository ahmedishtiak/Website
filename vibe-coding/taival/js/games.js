/* Taival play: word games (flashcards, crossword, word search, memory, ending sort, scramble, listening, rush) */
"use strict";

/* ---------- pictures ---------- */
const PICS = typeof TV_PICS !== "undefined" ? TV_PICS : {};
const picSrc = fi => PICS[fi] ? "img/w/" + PICS[fi] + ".png" : "";
const picImg = (fi, cls = "gpic") => PICS[fi] ? `<img class="${cls}" src="${picSrc(fi)}" alt="" loading="lazy" draggable="false">` : "";

/* ---------- settings, pool, scoring ---------- */
const PLAY_KEY = "taival.play";
const PLAY = Object.assign({ lvl: "", t: "all", best: {}, plays: 0, flashMode: "auto" }, (() => { try { return JSON.parse(localStorage.getItem(PLAY_KEY)) || {}; } catch (e) { return {}; } })());
const playSave = () => localStorage.setItem(PLAY_KEY, JSON.stringify(PLAY));
const playLvl = () => PLAY.lvl || (currentUnit().lvl === "A0" ? "A1" : currentUnit().lvl);
const LETTERS_RX = /^[a-zåäö]+$/i;

/* words for a game. opts: pics, letters, min, max, n, uniqueEn */
function playPool(o = {}) {
  const L = lvIdx(playLvl()), seen = new Set(), img = new Set(), en = new Set();
  let list = VOCAB.filter(w => lvIdx(w.lvl) <= L && (PLAY.t === "all" || w.t === PLAY.t));
  if (o.pics) list = list.filter(w => PICS[w.fi]);
  if (o.letters) list = list.filter(w => LETTERS_RX.test(w.fi) && w.fi.length >= (o.min || 3) && w.fi.length <= (o.max || 10));
  // studied words first (half of the round when there are enough), the rest random
  const started = shuffle(list.filter(w => SRS.has("w:" + w.fi))), rest = shuffle(list.filter(w => !SRS.has("w:" + w.fi)));
  const order = started.slice(0, Math.ceil((o.n || 10) / 2)).concat(shuffle(started.slice(Math.ceil((o.n || 10) / 2)).concat(rest)));
  const out = [];
  for (const w of order) {
    const k = w.fi.toLowerCase(), e = gloss(w);
    if (seen.has(k)) continue;
    if (o.pics && img.has(PICS[w.fi])) continue;
    if (o.uniqueEn && en.has(e)) continue;
    seen.add(k); if (PICS[w.fi]) img.add(PICS[w.fi]); en.add(e); out.push(w);
    if (o.n && out.length >= o.n) break;
  }
  return out;
}
const gloss = w => String(w.en).replace(/\s*\(.*?\)\s*/g, " ").split(/[;,/]/)[0].trim();
/* a correct or wrong answer nudges the review memory of words already in reviews */
function playCredit(fi, ok) {
  const id = "w:" + fi, c = SRS.get(id);
  if (!c || !c.reps) return;
  if (ok && c.due <= Date.now()) SRS.grade(id, 3);
  if (!ok) SRS.grade(id, 1);
}
function playBest(game, score) { const b = PLAY.best[game] || 0, nb = score > b; if (nb) PLAY.best[game] = score; PLAY.plays++; playSave(); return nb; }

const GAMES = [
  ["flash", "Flashcards", "Picture → word, Finnish ↔ English, with spaced repetition.", "recall · memory", "books"],
  ["cross", "Ristikko", "A crossword built from your words. Pictures or meanings are the clues.", "spelling", "pencil"],
  ["search", "Sanahaku", "Find the hidden words in a grid of letters.", "recognition", "magnifying_glass_tilted_left"],
  ["memory", "Muistipeli", "Turn over cards and match pictures or meanings to words.", "memory", "brain"],
  ["sort", "Pääte-lajittelu", "Sort word forms by their ending: cases and verb types.", "endings · grammar", "card_file_box"],
  ["scramble", "Sekasana", "See the English word and click letters to build it in Finnish. Five steps, easy to hard.", "spelling", "memo"],
  ["listen", "Kuuntele", "Hear a word and tap the right picture or meaning.", "listening", "headphone"],
  ["rush", "Pikakierros", "60 seconds. Pick the right meaning as fast as you can.", "speed", "high_voltage"],
];
const GAME_BY = Object.fromEntries(GAMES.map(g => [g[0], g]));

function playControls() {
  const L = playLvl(), mine = PLAY.lvl === "";
  const L_i = lvIdx(L);
  const topics = Object.keys(TOPICS).filter(t => VOCAB.filter(w => w.t === t && lvIdx(w.lvl) <= L_i).length >= 6);
  return `<div class="filters rise"><div class="seg" data-playlvl><button class="${mine ? "on" : ""}" data-v="">My level · ${currentUnit().lvl === "A0" ? "A1" : currentUnit().lvl}</button>${["A1", "A2", "B1", "B2", "C1", "C2"].map(l => `<button class="${!mine && PLAY.lvl === l ? "on" : ""}" data-v="${l}">${l}</button>`).join("")}</div>
    <select class="input" style="width:auto;min-width:190px" data-playtopic><option value="all">All topics</option>${topics.map(t => `<option value="${t}" ${PLAY.t === t ? "selected" : ""}>${esc(TOPICS[t])}${VOCAB.some(w => w.t === t && PICS[w.fi]) ? " 🖼" : ""}</option>`).join("")}</select>
    <span class="dim" style="font-size:12.5px">Words up to ${L}${PLAY.t !== "all" ? " · " + esc(TOPICS[PLAY.t]) : ""}</span></div>`;
}
function bindPlayControls(rerender) {
  $$("[data-playlvl] button").forEach(b => b.onclick = () => { PLAY.lvl = b.dataset.v; const L = lvIdx(playLvl()); if (PLAY.t !== "all" && VOCAB.filter(w => w.t === PLAY.t && lvIdx(w.lvl) <= L).length < 6) PLAY.t = "all"; playSave(); rerender(); });
  const s = $("[data-playtopic]"); if (s) s.onchange = () => { PLAY.t = s.value; playSave(); rerender(); };
}

/* ---------- hub ---------- */
route(/^\/play$/, () => {
  later(() => bindPlayControls(render));
  const nPic = playPool({ pics: true }).length, nAll = playPool().length;
  return ph(`Play <span class="grad">with words</span>`, "Games that use the course's own words at your level. Answers count: words already in your reviews get a little stronger when you get them right.", "", `<a href="#/practice">Practice</a> / Play`) +
    playControls() +
    `<div class="ghub">${GAMES.map(([id, t, d, sk, ic], i) => `<a class="tile gtile rise d${Math.min(6, i + 1)}" href="#/play/${id}">${PLAY.best[id] ? `<span class="gbest">best ${PLAY.best[id]}</span>` : ""}<div class="gic"><img src="img/w/${ic}.png" alt=""></div><h3>${t}</h3><p>${d}</p><div class="gsk">${sk}</div></a>`).join("")}</div>
    <p class="dim" style="font-size:12.5px;margin-top:16px">${nAll.toLocaleString()} words in play, ${nPic} with pictures. Pictures: Fluent Emoji by Microsoft (MIT licence).</p>`;
});

/* ---------- game page shell ---------- */
function gamePage(id, body, right = "") {
  const g = GAME_BY[id];
  return `<div class="ph rise gph"><div><div class="crumbs"><a href="#/practice">Practice</a> / <a href="#/play">Play</a> / ${g[1]}</div><h1><img class="ghi" src="img/w/${g[4]}.png" alt="">${g[1]}</h1><p>${g[2]}</p></div>${right}</div>${playControls()}<div class="tile gstage rise" id="gstage">${body}</div>`;
}
const gameRoute = (id, build) => route(new RegExp("^\\/play\\/" + id + "$"), () => { later(() => { bindPlayControls(render); build($("#gstage")); }); return gamePage(id, ""); });
const gEmpty = (msg) => `<div class="empty" style="padding:40px 10px">${msg}<br><span class="dim" style="font-size:13px">Try another topic or a higher level above.</span></div>`;
const gEnd = (title, sub, again = "Play again") => `<div class="gend rise"><div class="big grad">${title}</div><p class="muted" style="margin-top:10px">${sub}</p><div class="row" style="justify-content:center;margin-top:18px"><button class="btn pri" data-gagain>${again}</button><a class="btn" href="#/play">All games</a></div></div>`;
function onAgain(el, fn) { const b = $("[data-gagain]", el); if (b) b.onclick = fn; }
const stillOn = path => CUR === path;

/* ---------- 1. flashcards ---------- */
gameRoute("flash", el => {
  const due = SRS.due().filter(id => id.startsWith("w:") && LEX.has(id.slice(2).toLowerCase())).map(id => LEX.get(id.slice(2).toLowerCase())).filter(Boolean);
  const L = lvIdx(playLvl());
  const dueOk = due.filter(w => lvIdx(w.lvl) <= L && (PLAY.t === "all" || w.t === PLAY.t)).slice(0, 8);
  const deck = dueOk.concat(playPool({ n: 12 }).filter(w => !dueOk.some(d => d.fi === w.fi))).slice(0, 12);
  if (!deck.length) { el.innerHTML = gEmpty("No words here yet."); return; }
  let i = 0, flipped = false, ok = 0;
  const mode = w => { const m = PLAY.flashMode; if (m === "pic") return PICS[w.fi] ? "pic" : "fien"; if (m === "auto") return PICS[w.fi] ? "pic" : (Math.random() < .5 ? "fien" : "enfi"); return m; };
  let cur;
  const modes = [["auto", "Mixed"], ["pic", "Picture → Finnish"], ["fien", "Finnish → English"], ["enfi", "English → Finnish"]];
  function show() {
    if (i >= deck.length) { const nb = playBest("flash", ok); el.innerHTML = gEnd(`${deck.length} cards done`, `You knew ${ok} of ${deck.length}. Every card went into your review schedule.${nb ? " New best!" : ""}`, "New deck"); onAgain(el, render); return; }
    const w = deck[i], m = mode(w); cur = { w, m }; flipped = false;
    const front = m === "pic" ? `${picImg(w.fi, "fcimg")}<div class="fcq">What is this in Finnish?</div>` : m === "fien" ? `<div class="fcw">${esc(w.fi)}</div><div class="fcq">What does it mean?</div>` : `<div class="fcw sm">${esc(w.en)}</div><div class="fcq">Say it in Finnish</div>`;
    const back = `${picImg(w.fi, "fcimg sm")}<div class="fcw">${esc(w.fi)}</div><div class="fcm">${esc(w.en)}</div>${w.exf ? `<div class="fcex">${esc(w.exf)}<span>${esc(w.exe || "")}</span></div>` : ""}<div class="row" style="justify-content:center">${spk(w.fi)}${w.exf ? spk(w.exf) : ""}</div>`;
    const pv = SRS.preview("w:" + w.fi);
    el.innerHTML = `<div class="row between gtop"><div class="seg sm" data-fmode>${modes.map(([k, t]) => `<button class="${PLAY.flashMode === k ? "on" : ""}" data-v="${k}">${t}</button>`).join("")}</div><span class="gscore">${i + 1} / ${deck.length}</span></div>
      <div class="fc-stage"><div class="fc" id="fc"><div class="fcf front">${front}<div class="fch">Tap or press space to flip</div></div><div class="fcf back">${back}</div></div></div>
      <div class="fcgrade" id="fcg">${GRADE_NAMES.map((g, k) => `<button class="btn${k === 2 ? " pri" : ""}" data-fg="${k + 1}">${g}<small>${pv[k]}</small></button>`).join("")}</div>
      <p class="dim gnote">${SRS.has("w:" + w.fi) && SRS.get("w:" + w.fi).reps ? "In your reviews." : "New word: grading adds it to your reviews."} Keys: space flips, 1–4 grade.</p>`;
    $("#fc", el).onclick = e => { if (e.target.closest("[data-say]")) return; flip(); };
    $$("[data-fg]", el).forEach(b => b.onclick = () => grade(+b.dataset.fg));
    $$("[data-fmode] button", el).forEach(b => b.onclick = () => { PLAY.flashMode = b.dataset.v; playSave(); show(); });
    if (m === "fien") setTimeout(() => say(w.fi), 250);
  }
  function flip() { flipped = !flipped; $("#fc", el).classList.toggle("flip", flipped); $("#fcg", el).classList.toggle("on", true); if (flipped && cur.m !== "fien") say(cur.w.fi); }
  function grade(g) { if (!flipped) { flip(); return; } SRS.grade("w:" + cur.w.fi, g); if (g > 2) ok++; i++; show(); }
  const key = e => { if (!stillOn("/play/flash")) { document.removeEventListener("keydown", key); return; } if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return; if (e.code === "Space") { e.preventDefault(); flip(); } else if (/^[1-4]$/.test(e.key) && flipped) grade(+e.key); };
  document.addEventListener("keydown", key);
  show();
});

/* ---------- 2. crossword ---------- */
function buildCross(words) {
  const tryOnce = order => {
    const grid = new Map(), dirAt = new Map(), placed = [];
    const put = (w, r, c, d) => { [...w.W].forEach((ch, k) => { const key = (r + (d === "d" ? k : 0)) + "," + (c + (d === "a" ? k : 0)); grid.set(key, ch); dirAt.set(key, (dirAt.get(key) || "") + d); }); placed.push({ w, r, c, d }); };
    const fits = (W, r, c, d) => {
      const dr = d === "d" ? 1 : 0, dc = d === "a" ? 1 : 0; let cross = 0;
      if (grid.has((r - dr) + "," + (c - dc)) || grid.has((r + dr * W.length) + "," + (c + dc * W.length))) return -1;
      for (let k = 0; k < W.length; k++) {
        const rr = r + dr * k, cc = c + dc * k, key = rr + "," + cc, g = grid.get(key);
        if (g) { if (g !== W[k] || (dirAt.get(key) || "").includes(d)) return -1; cross++; }
        else if (grid.has((rr + dc) + "," + (cc + dr)) || grid.has((rr - dc) + "," + (cc - dr))) return -1;
      }
      return cross;
    };
    put(order[0], 0, 0, "a");
    for (const w of order.slice(1)) {
      let best = null;
      for (const p of placed) for (let a = 0; a < p.w.W.length; a++) for (let b = 0; b < w.W.length; b++) {
        if (p.w.W[a] !== w.W[b]) continue;
        const d = p.d === "a" ? "d" : "a";
        const r = p.d === "a" ? p.r - b : p.r + a, c = p.d === "a" ? p.c + a : p.c - b;
        const x = fits(w.W, r, c, d); if (x < 1) continue;
        const score = x * 10 - Math.abs(r) - Math.abs(c) + Math.random();
        if (!best || score > best.score) best = { r, c, d, score };
      }
      if (best) put(w, best.r, best.c, best.d);
    }
    return { grid, placed };
  };
  let best = null;
  for (let t = 0; t < 40; t++) { const res = tryOnce(t ? shuffle(words) : words.slice().sort((a, b) => b.W.length - a.W.length)); if (!best || res.placed.length > best.placed.length) best = res; if (best.placed.length >= Math.min(8, words.length)) break; }
  const keys = [...best.grid.keys()].map(k => k.split(",").map(Number));
  const r0 = Math.min(...keys.map(k => k[0])), c0 = Math.min(...keys.map(k => k[1]));
  const R = Math.max(...keys.map(k => k[0])) - r0 + 1, Cc = Math.max(...keys.map(k => k[1])) - c0 + 1;
  const placed = best.placed.map(p => Object.assign({}, p, { r: p.r - r0, c: p.c - c0 }));
  const starts = [...new Set(placed.map(p => p.r * 1000 + p.c))].sort((a, b) => a - b);
  placed.forEach(p => p.n = starts.indexOf(p.r * 1000 + p.c) + 1);
  return { R, C: Cc, placed };
}
gameRoute("cross", el => {
  const pool = playPool({ letters: true, min: 3, max: 9, n: 10, uniqueEn: true });
  if (pool.length < 4) { el.innerHTML = gEmpty("Not enough words for a crossword here."); return; }
  const X = buildCross(pool.map(w => ({ w, W: w.fi.toUpperCase() })));
  const sol = {}, num = {};
  X.placed.forEach(p => { [...p.w.W].forEach((ch, k) => { sol[(p.r + (p.d === "d" ? k : 0)) + "," + (p.c + (p.d === "a" ? k : 0))] = ch; }); num[p.r + "," + p.c] = p.n; });
  let showEn = !X.placed.every(p => PICS[p.w.w.fi]);
  const clue = (p, i) => `<div class="cclue" data-ci="${i}"><b>${p.n}</b>${picImg(p.w.w.fi, "cpic")}<span class="cen${PICS[p.w.w.fi] ? " opt" : ""}">${esc(gloss(p.w.w))}</span><em>${p.w.W.length}</em></div>`;
  const list = d => X.placed.map((p, i) => [p, i]).filter(([p]) => p.d === d).sort((a, b) => a[0].n - b[0].n).map(([p, i]) => clue(p, i)).join("");
  el.innerHTML = `<div class="row between gtop"><span class="gscore" id="cws">0 / ${X.placed.length} words</span><div class="row"><label class="chk"><input type="checkbox" id="cwen" ${showEn ? "checked" : ""}> Show English clues</label><button class="btn sm" id="cwchk">Check</button><button class="btn sm" id="cwrev">Show answers</button><button class="btn sm" id="cwnew">New puzzle</button></div></div>
    <div class="cwrap"><div class="cw" style="grid-template-columns:repeat(${X.C},minmax(0,1fr));max-width:${Math.min(560, X.C * 46)}px">${Array.from({ length: X.R * X.C }, (_, j) => { const r = j / X.C | 0, c = j % X.C, k = r + "," + c; return sol[k] ? `<div class="cc" data-k="${k}">${num[k] ? `<i>${num[k]}</i>` : ""}<input maxlength="1" autocomplete="off" autocapitalize="characters" spellcheck="false" data-r="${r}" data-c="${c}" aria-label="row ${r + 1} column ${c + 1}"></div>` : `<div class="cx"></div>`; }).join("")}</div>
    <div class="cclues ${showEn ? "en" : ""}"><div><div class="lbl">Across →</div>${list("a")}</div><div><div class="lbl">Down ↓</div>${list("d")}</div></div></div>
    <p class="dim gnote">Type in the boxes; the arrow keys move between them. Tap a clue to jump to its word.</p>`;
  const cell = (r, c) => $(`.cw input[data-r="${r}"][data-c="${c}"]`, el);
  let dir = "a", done = new Set();
  function check(mark) {
    X.placed.forEach((p, i) => {
      const cells = [...p.w.W].map((_, k) => cell(p.r + (p.d === "d" ? k : 0), p.c + (p.d === "a" ? k : 0)));
      const good = cells.every((x, k) => x.value.toUpperCase() === p.w.W[k]);
      if (good && !done.has(i)) { done.add(i); say(p.w.w.fi); playCredit(p.w.w.fi, true); }
      if (good) cells.forEach(x => x.parentNode.classList.add("ok"));
      $(`[data-ci="${i}"]`, el).classList.toggle("done", good);
      if (mark) cells.forEach((x, k) => x.parentNode.classList.toggle("bad", !!x.value && x.value.toUpperCase() !== p.w.W[k]));
    });
    $("#cws", el).textContent = `${done.size} / ${X.placed.length} words`;
    if (done.size === X.placed.length && !check.won) { check.won = 1; const nb = playBest("cross", X.placed.length); $("#cws", el).innerHTML = `Solved! ${nb ? "· new best" : ""}`; confetti && confetti($(".cw", el)); }
  }
  $(".cw", el).addEventListener("input", e => {
    const t = e.target; t.value = t.value.slice(-1); t.parentNode.classList.remove("bad"); check(false); if (!t.value) return;
    const r = +t.dataset.r, c = +t.dataset.c, nx = dir === "a" ? cell(r, c + 1) : cell(r + 1, c);
    (nx || (dir === "a" ? cell(r + 1, c) : cell(r, c + 1)))?.focus();
  });
  $(".cw", el).addEventListener("keydown", e => {
    const t = e.target; if (!t.dataset.r) return; const r = +t.dataset.r, c = +t.dataset.c;
    const m = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0] }[e.key];
    if (m) { dir = m[0] ? "d" : "a"; cell(r + m[0], c + m[1])?.focus(); e.preventDefault(); }
    if (e.key === "Backspace" && !t.value) { (dir === "a" ? cell(r, c - 1) : cell(r - 1, c))?.focus(); }
  });
  $(".cw", el).addEventListener("focusin", e => { const t = e.target, r = +t.dataset.r, c = +t.dataset.c; const ac = !!(sol[r + "," + (c + 1)] || sol[r + "," + (c - 1)]), dn = !!(sol[(r + 1) + "," + c] || sol[(r - 1) + "," + c]); if (ac && !dn) dir = "a"; else if (dn && !ac) dir = "d"; });
  $$(".cclue", el).forEach(x => x.onclick = () => { const p = X.placed[+x.dataset.ci]; dir = p.d; cell(p.r, p.c).focus(); say(p.w.w.fi); });
  $("#cwen", el).onchange = e => $(".cclues", el).classList.toggle("en", e.target.checked);
  $("#cwchk", el).onclick = () => check(true);
  $("#cwrev", el).onclick = () => { X.placed.forEach(p => [...p.w.W].forEach((ch, k) => { const x = cell(p.r + (p.d === "d" ? k : 0), p.c + (p.d === "a" ? k : 0)); if (x.value.toUpperCase() !== ch) { x.value = ch; x.parentNode.classList.add("shown"); } })); check.won = 1; check(false); };
  $("#cwnew", el).onclick = render;
});

/* ---------- 3. word search ---------- */
gameRoute("search", el => {
  const adv = lvIdx(playLvl()) >= lvIdx("B1");
  const pool = playPool({ letters: true, min: 3, max: 10, n: 8, uniqueEn: true });
  if (pool.length < 4) { el.innerHTML = gEmpty("Not enough words for a word search here."); return; }
  const N = Math.max(10, Math.min(12, Math.max(...pool.map(w => w.fi.length)) + 1));
  const dirs = adv ? [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [1, -1]] : [[0, 1], [1, 0], [1, 1]];
  let grid, placed, words;
  for (let t = 0; t < 30; t++) {
    grid = Array.from({ length: N }, () => Array(N).fill("")); placed = []; words = [];
    for (const w of pool) {
      const W = w.fi.toUpperCase(); let ok = false;
      for (let k = 0; k < 300 && !ok; k++) {
        const [dr, dc] = dirs[Math.random() * dirs.length | 0], r0 = Math.random() * N | 0, c0 = Math.random() * N | 0;
        const cells = [...W].map((_, i) => [r0 + dr * i, c0 + dc * i]);
        if (cells.every(([r, c], i) => r >= 0 && r < N && c >= 0 && c < N && (!grid[r][c] || grid[r][c] === W[i]))) { cells.forEach(([r, c], i) => grid[r][c] = W[i]); placed.push(cells); words.push(w); ok = true; }
      }
    }
    if (words.length >= Math.min(pool.length, 7)) break;
  }
  const AB = "AAAAEEEIIIKKLLLMNNNOOPRSSSTTTUUVYÄÄÖHJ";
  grid.forEach(row => row.forEach((x, c) => { if (!x) row[c] = AB[Math.random() * AB.length | 0]; }));
  const t0 = Date.now();
  el.innerHTML = `<div class="row between gtop"><span class="gscore" id="wss">0 / ${words.length} found</span><div class="row"><button class="btn sm" id="wshint">Hint</button><button class="btn sm" id="wsnew">New grid</button></div></div>
    <div class="wsw"><div class="ws" style="grid-template-columns:repeat(${N},1fr)">${grid.flatMap((row, r) => row.map((ch, c) => `<span data-r="${r}" data-c="${c}">${ch}</span>`)).join("")}</div>
    <div class="wsl">${words.map((w, i) => `<div class="wsi" id="wsi${i}">${picImg(w.fi, "wspic")}<div><b>${PICS[w.fi] ? "?" : esc(w.fi)}</b><span>${PICS[w.fi] ? esc(gloss(w)) : tr(gloss(w))}</span></div></div>`).join("")}</div></div>
    <p class="dim gnote">Click the first letter, then the last letter (or drag across the word). Words run ${adv ? "in any direction, backwards too" : "across, down or diagonally"}.${words.some(w => PICS[w.fi]) ? " Words with a picture are hidden: find them from the picture and meaning." : ""}</p>`;
  const sp = (r, c) => $(`.ws [data-r="${r}"][data-c="${c}"]`, el);
  let a = null, found = new Set(), hints = 0;
  function pick(r, c) {
    if (!a) { a = [r, c]; sp(r, c).classList.add("sel"); return; }
    const [r0, c0] = a; a = null; $$(".ws .sel", el).forEach(x => x.classList.remove("sel"));
    if (r0 === r && c0 === c) return;
    const i = placed.findIndex(p => { const s = p[0], e = p[p.length - 1]; return (s[0] === r0 && s[1] === c0 && e[0] === r && e[1] === c) || (e[0] === r0 && e[1] === c0 && s[0] === r && s[1] === c); });
    if (i < 0 || found.has(i)) { const x = sp(r, c); x.classList.add("no"); setTimeout(() => x.classList.remove("no"), 400); return; }
    found.add(i); placed[i].forEach(([rr, cc]) => sp(rr, cc).classList.add("found", "f" + (i % 6)));
    const w = words[i], it = $("#wsi" + i, el); it.classList.add("done"); $("b", it).textContent = w.fi;
    say(w.fi); playCredit(w.fi, true);
    $("#wss", el).textContent = `${found.size} / ${words.length} found`;
    if (found.size === words.length) { const s = Math.max(1, Math.round(1000 / Math.max(10, (Date.now() - t0) / 1000)) - hints * 5); const nb = playBest("search", s); $("#wss", el).innerHTML = `All found in ${Math.round((Date.now() - t0) / 1000)} s · ${s} points${nb ? " · new best" : ""}`; }
  }
  let down = null;
  $(".ws", el).addEventListener("pointerdown", e => { const s = e.target.closest("span"); if (!s) return; down = [+s.dataset.r, +s.dataset.c]; if (a && (a[0] !== down[0] || a[1] !== down[1])) return; e.preventDefault(); });
  $(".ws", el).addEventListener("pointerup", e => {
    const s = document.elementFromPoint(e.clientX, e.clientY)?.closest(".ws span"); if (!s || !down) return;
    const up = [+s.dataset.r, +s.dataset.c];
    if (up[0] !== down[0] || up[1] !== down[1]) { if (!a) pick(down[0], down[1]); else { $$(".ws .sel", el).forEach(x => x.classList.remove("sel")); a = null; pick(down[0], down[1]); } pick(up[0], up[1]); }
    else pick(up[0], up[1]);
    down = null;
  });
  $("#wshint", el).onclick = () => { const i = words.findIndex((_, k) => !found.has(k)); if (i < 0) return; hints++; const [r, c] = placed[i][0]; const x = sp(r, c); x.classList.add("hint"); setTimeout(() => x.classList.remove("hint"), 1600); };
  $("#wsnew", el).onclick = render;
});

/* ---------- 4. memory ---------- */
gameRoute("memory", el => {
  const picPool = playPool({ pics: true, n: 6, uniqueEn: true });
  const usePics = picPool.length >= 6;
  const pool = usePics ? picPool : playPool({ n: 6, uniqueEn: true });
  if (pool.length < 4) { el.innerHTML = gEmpty("Not enough words for a memory game here."); return; }
  const cards = shuffle(pool.flatMap(w => [{ w, t: "w" }, { w, t: usePics ? "p" : "e" }]));
  el.innerHTML = `<div class="row between gtop"><span class="gscore" id="mms">0 / ${pool.length} pairs · 0 moves</span><button class="btn sm" id="mmnew">New cards</button></div>
    <div class="mem">${cards.map((x, i) => `<button class="mc" data-i="${i}" aria-label="card ${i + 1}"><div><b></b><em class="${x.t}">${x.t === "p" ? picImg(x.w.fi, "mpic") : x.t === "e" ? esc(gloss(x.w)) : esc(x.w.fi)}</em></div></button>`).join("")}</div>
    <p class="dim gnote">Find each ${usePics ? "picture" : "meaning"} and its Finnish word.</p>`;
  let open = [], pairs = 0, moves = 0, lock = false;
  $(".mem", el).onclick = e => {
    const m = e.target.closest(".mc"); if (!m || lock || m.classList.contains("open") || m.classList.contains("match")) return;
    m.classList.add("open"); open.push(m); const x = cards[+m.dataset.i]; if (x.t === "w") say(x.w.fi);
    if (open.length < 2) return;
    moves++; const [a, b] = open, A = cards[+a.dataset.i], B = cards[+b.dataset.i]; lock = true;
    if (A.w.fi === B.w.fi) { setTimeout(() => { a.classList.add("match"); b.classList.add("match"); open = []; lock = false; pairs++; playCredit(A.w.fi, true); upd(); }, 380); }
    else setTimeout(() => { a.classList.remove("open"); b.classList.remove("open"); open = []; lock = false; upd(); }, 950);
    upd();
  };
  function upd() {
    $("#mms", el).textContent = `${pairs} / ${pool.length} pairs · ${moves} moves`;
    if (pairs === pool.length && !upd.won) { upd.won = 1; const s = Math.max(1, 100 - (moves - pool.length) * 6); const nb = playBest("memory", s); setTimeout(() => { el.insertAdjacentHTML("beforeend", gEnd("All pairs found", `${moves} moves · ${s} points${nb ? " · new best" : ""}`)); onAgain(el, render); }, 500); }
  }
  $("#mmnew", el).onclick = render;
});

/* ---------- 5. ending sort ---------- */
const SORT_SETS = [
  { id: "in", t: "Inside places", min: "A1", bins: [["ine", "Missä?", "in · -ssa / -ssä"], ["ill", "Mihin?", "into · -Vn, -hVn, -seen"], ["ela", "Mistä?", "out of · -sta / -stä"]] },
  { id: "on", t: "Surfaces and people", min: "A2", bins: [["ade", "Millä?", "on, at · -lla / -llä"], ["all", "Mille?", "onto, to · -lle"], ["abl", "Miltä?", "off, from · -lta / -ltä"]] },
  { id: "base", t: "Basic forms", min: "A2", bins: [["nom", "Perusmuoto", "nominative · kuka? mikä?"], ["gen", "Genetiivi", "genitive · -n · kenen? minkä?"], ["par", "Partitiivi", "partitive · -a, -ta, -tta"]] },
  { id: "more", t: "Becoming and being", min: "B1", bins: [["ess", "Essiivi", "as · -na / -nä"], ["tra", "Translatiivi", "becoming · -ksi"], ["abe", "Abessiivi", "without · -tta / -ttä"]] },
  { id: "vt", t: "Verb types", min: "A2", verbs: true },
];
gameRoute("sort", el => {
  const L = lvIdx(playLvl());
  const sets = SORT_SETS.filter(s => lvIdx(s.min) <= Math.max(L, 1));
  let set = sets.find(s => s.id === PLAY.sortSet) || sets[0];
  const nouns = C.inflection.nouns.filter(x => x.sg && lvIdx(x.lvl || "A1") <= Math.max(L, 2));
  function round() {
    let chips = [], bins;
    if (set.verbs) {
      const vs = shuffle(C.inflection.verbs.filter(v => v.vt && lvIdx(v.lvl || "A1") <= Math.max(L, 3)));
      const types = [1, 2, 3, 4, 5].filter(t => vs.some(v => v.vt === t));
      bins = types.map(t => { const vt = (C.verbTypes || []).find(x => x.vt === t); return [t, "Tyyppi " + t, ["-a/-ä after a vowel · puhua", "-da/-dä · syödä", "-la, -na, -ra, -sta · tulla", "-ata, -ota, -uta · haluta", "-ita/-itä · tarvita"][t - 1]]; });
      types.forEach(t => vs.filter(v => v.vt === t).slice(0, 2).forEach(v => chips.push({ f: v.w, b: t, lemma: v.w, en: v.en })));
    } else {
      bins = set.bins;
      const ns = shuffle(nouns);
      bins.forEach(([k]) => ns.splice(0, 3).forEach(n => { const f = String(n.sg[k] || "").split(",")[0]; if (f) chips.push({ f, b: k, lemma: n.w, en: n.en }); }));
    }
    chips = shuffle(chips);
    let sel = null, ok = 0, miss = 0;
    el.innerHTML = `<div class="row between gtop"><div class="seg sm" data-sset>${sets.map(s => `<button class="${s === set ? "on" : ""}" data-v="${s.id}">${s.t}</button>`).join("")}</div><span class="gscore" id="sos">0 / ${chips.length}</span></div>
      <div class="sopool">${chips.map((x, i) => `<button class="chip" data-i="${i}">${picImg(x.lemma, "chpic")}${esc(x.f)}</button>`).join("")}</div>
      <div class="sobins" style="grid-template-columns:repeat(${Math.min(bins.length, 5)},minmax(0,1fr))">${bins.map(([k, h, s]) => `<div class="sobin" data-b="${k}"><h4>${esc(h)}</h4><small>${esc(s)}</small><div class="sogot"></div></div>`).join("")}</div>
      <div class="sofb" id="sofb">Tap a word, then the box it belongs in.</div>`;
    $$("[data-sset] button", el).forEach(b => b.onclick = () => { set = sets.find(s => s.id === b.dataset.v); PLAY.sortSet = set.id; playSave(); round(); });
    $(".sopool", el).onclick = e => { const c = e.target.closest(".chip"); if (!c || c.classList.contains("ok")) return; $$(".sopool .on", el).forEach(x => x.classList.remove("on")); sel = c; c.classList.add("on"); say(chips[+c.dataset.i].f); };
    $(".sobins", el).onclick = e => {
      const b = e.target.closest(".sobin"); if (!b || !sel) return; const c = sel, x = chips[+c.dataset.i]; sel = null; c.classList.remove("on");
      if (String(x.b) === b.dataset.b) { c.classList.add("ok"); $(".sogot", b).appendChild(c); ok++; $("#sos", el).textContent = `${ok} / ${chips.length}`; $("#sofb", el).innerHTML = `<b class="okc">✓ ${esc(x.f)}</b> · ${esc(x.lemma)} = ${esc(x.en || "")}`; }
      else { miss++; c.classList.add("bad"); setTimeout(() => c.classList.remove("bad"), 450); const right = bins.find(([k]) => String(k) === String(x.b)); $("#sofb", el).innerHTML = `<b class="noc">Not quite.</b> <b>${esc(x.f)}</b> goes in <b>${esc(right[1])}</b>: ${esc(right[2])}.`; }
      if (ok === chips.length) { const s = Math.max(0, chips.length * 10 - miss * 5); const nb = playBest("sort", s); el.insertAdjacentHTML("beforeend", gEnd(miss ? "Sorted!" : "Perfect sort!", `${miss} mistake${miss === 1 ? "" : "s"} · ${s} points${nb ? " · new best" : ""}`, "Next round")); onAgain(el, round); }
    };
  }
  if (!nouns.length) { el.innerHTML = gEmpty("No inflection tables at this level."); return; }
  round();
});

/* ---------- 6. scramble ---------- */
/* The English word is the question. The Finnish word never shows at the start: the easy steps have a button that reveals it
   (see = its label, clue = which letters it shows), the hard ones bring longer words and letters that don't belong. */
const LTR_STEPS = [
  { len: [3, 5], t: "Short words. You can look at the Finnish word if you need it.", see: "See the word", clue: () => true },
  { len: [4, 6], t: "You can look at half of the letters if you need them.", see: "See half the letters", clue: k => k % 2 === 0 },
  { len: [4, 8], t: "Longer words." },
  { len: [5, 10], t: "Longer words, and one letter doesn't belong.", extra: 1 },
  { len: [6, 12], t: "The longest words, and three letters don't belong.", extra: 3 },
];
const LTR_MIX = { a: "ä", ä: "a", o: "ö", ö: "o", u: "y", y: "u", t: "d", d: "t", k: "g", g: "k", p: "b", b: "p", i: "e", e: "i", s: "z", v: "f", n: "m", m: "n", l: "r", r: "l" };
/* letters that don't belong: easily mixed-up ones (a/ä, t/d) and doubles of the word's own letters */
function ltrExtra(W, n) { return shuffle([...new Set(W.flatMap(ch => [LTR_MIX[ch], ch]).filter(Boolean))]).slice(0, n); }
const LTR_SIZES = [["10", "10 words"], ["20", "20 words"], ["50", "50 words"]];
const mmss = s => `${s / 60 | 0}:${String(s % 60).padStart(2, "0")}`;
gameRoute("scramble", el => {
  const size = LTR_SIZES.some(([k]) => k === PLAY.ltrSize) ? PLAY.ltrSize : "20";
  const pool = playPool({ letters: true, min: 3, max: 12, n: 0, uniqueEn: true });
  if (pool.length < 3) { el.innerHTML = gEmpty("Not enough words to build here."); return; }
  let set, i, score, secs, paused, over, next, run = 0, step = Math.min(LTR_STEPS.length, Math.max(1, PLAY.ltrStep | 0)), news = "";

  /* words: a fixed list to practise again, or nothing for new words that are picked as the step changes */
  function start(words) {
    clearTimeout(next);
    set = words ? words.map(w => ({ w, keep: true })) : Array.from({ length: Math.min(+size, pool.length) }, () => ({}));
    i = 0; score = 0; secs = 0; paused = false; over = false; run = 0; show();
  }
  function pickWord() {
    const [lo, hi] = LTR_STEPS[step - 1].len, used = new Set(set.map(q => q.w)), off = w => Math.max(0, lo - w.fi.length, w.fi.length - hi);
    return pool.filter(w => !used.has(w)).reduce((a, w) => a && off(a) <= off(w) ? a : w, null);
  }
  function deal(q) {
    q.w = q.w || pickWord(); q.step = step; q.W = [...q.w.fi.toLowerCase()];
    const st = LTR_STEPS[step - 1], all = q.W.concat(st.extra ? ltrExtra(q.W, st.extra) : []);
    do q.tiles = shuffle(all); while (q.tiles.join("") === q.W.join("") && new Set(q.W).size > 1);
    q.slots = q.W.map(() => null); q.fix = null; q.help = 0; q.heard = q.seen = false; q.wait = false; q.done = ""; q.pts = 0;
  }
  function setStep(n) { step = Math.min(LTR_STEPS.length, Math.max(1, n)); run = 0; PLAY.ltrStep = step; playSave(); }
  function go(k) { clearTimeout(next); i = (k + set.length) % set.length; show(); }
  function nextOpen() { for (let k = 1; k <= set.length; k++) if (!set[(i + k) % set.length].done) return go(i + k); end(); }

  function clueHTML(q) {
    const w = q.w, c = LTR_STEPS[q.step - 1].clue;
    return `${picImg(w.fi, "scpic")}<div class="ltr-q" lang="en">${esc(w.en)}</div>
      ${q.done ? `<div class="ltr-ans ${q.done}" lang="fi">${q.done === "ok" ? icon("check") : ""}${esc(w.fi)}${q.pts ? ` <small>+${q.pts}</small>` : ""}</div>${w.exf ? `<p class="muted" lang="fi">${esc(w.exf)}</p>` : ""}`
        : c && q.seen ? `<div class="ltr-hint" lang="fi" aria-label="Clue">${q.W.map((ch, k) => c(k) ? `<b>${ch}</b>` : `<i aria-label="hidden letter"></i>`).join("")}</div>` : ""}`;
  }
  function show() {
    const q = set[i]; if (!q.W) deal(q);
    const n = q.W.length, nt = q.tiles.length, cols = x => x > 7 ? Math.min(6, Math.ceil(x / 2)) : x;
    el.innerHTML = `<div class="ltr${paused ? " paused" : ""}" style="--n:${n};--m:${cols(n)};--nt:${nt};--mt:${cols(nt)}">
      <div class="row between gtop"><span class="gscore" id="ltrt" aria-label="Time">${mmss(secs)}</span>
        <div class="seg sm" data-ltrstep role="group" aria-label="Step, from easy to hard"><span class="ltr-lab">Step</span>${LTR_STEPS.map((st, k) => `<button class="${k + 1 === q.step ? "on" : ""}" data-v="${k + 1}" title="${st.t}" aria-label="Step ${k + 1}. ${st.t}" aria-pressed="${k + 1 === q.step}">${k + 1}</button>`).join("")}</div>
        <span class="gscore" id="ltrs" aria-label="Points">${icon("check", "s")} ${score}</span></div>
      <div class="ltr-play"><div class="ltr-clue" id="ltrc">${clueHTML(q)}</div>
        <div class="ltr-tiles" id="ltrb">${q.tiles.map((ch, k) => `<button data-k="${k}">${ch}</button>`).join("")}</div>
        <div class="ltr-slots" id="ltra">${q.W.map((_, k) => `<button data-s="${k}"></button>`).join("")}</div>
        <div class="sofb" id="ltrf" role="status">${news || (q.done ? "" : LTR_STEPS[q.step - 1].t)}</div>
        <div class="row ltr-help"><button class="btn sm" id="ltrundo">⌫ Undo</button>${LTR_STEPS[q.step - 1].see ? `<button class="btn sm" id="ltrsee">${icon("eye", "s")} ${LTR_STEPS[q.step - 1].see}</button>` : ""}<button class="btn sm" id="ltrhint">${icon("bulb", "s")} Hint</button><button class="btn sm" id="ltrgive">Show answer</button></div></div>
      <div class="ltr-pause"><button class="bigplay" id="ltrres" aria-label="Continue">${icon("play")}</button><b>Paused</b></div>
      <div class="ltr-bar"><button class="ib" id="ltrp" aria-label="${paused ? "Continue" : "Pause"}">${icon(paused ? "play" : "pause")}</button>
        <div class="row ltr-nav"><button class="ib" id="ltrprev" aria-label="Previous word">${icon("arr", "flip")}</button><span class="mono">${i + 1} of ${set.length}</span><button class="ib" id="ltrnext" aria-label="Next word">${icon("arr")}</button></div>
        <div class="row"><button class="ib" id="ltrsay" aria-label="Hear it" title="Hear it">${icon("spk")}</button>${document.fullscreenEnabled ? `<button class="ib" id="ltrfs" aria-label="Full screen" title="Full screen"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${document.fullscreenElement === el ? FS_ICON.show : FS_ICON.hide}</svg></button>` : ""}</div></div></div>
      <p class="dim gnote">Click the letters in order, or type them. Click a placed letter to take it back. Three words in a row without help take you to the next step, and Show answer takes you one step back. Harder steps give more points; mistakes and help, such as seeing or hearing the word first, give fewer.</p>
      <div class="row between ltr-foot"><div class="seg sm" data-ltrsize role="group" aria-label="Words in a round">${LTR_SIZES.map(([k, t]) => `<button class="${k === size ? "on" : ""}" data-v="${k}">${t}</button>`).join("")}</div><button class="btn sm" id="ltrend">Finish now</button></div>`;
    news = "";
    const on = (id, f) => $("#" + id, el).onclick = f;
    $("#ltrb", el).onclick = e => { const b = e.target.closest("button"); if (b) place(+b.dataset.k); };
    $("#ltra", el).onclick = e => { const b = e.target.closest("button"); if (b) take(+b.dataset.s); };
    $$("[data-ltrsize] button", el).forEach(b => b.onclick = () => { PLAY.ltrSize = b.dataset.v; playSave(); clearTimeout(next); render(); });
    $$("[data-ltrstep] button", el).forEach(b => b.onclick = () => { if (paused) return; setStep(+b.dataset.v); if (q.done) nextOpen(); else { if (!q.keep) q.w = null; deal(q); show(); } });
    on("ltrundo", undo); on("ltrhint", hint); if ($("#ltrsee", el)) on("ltrsee", see); on("ltrgive", () => finish("shown"));
    on("ltrp", () => pause(!paused)); on("ltrres", () => pause(false));
    on("ltrprev", () => go(i - 1)); on("ltrnext", () => go(i + 1)); on("ltrsay", () => { if (paused) return; if (!q.done && !q.heard) { q.heard = true; q.help++; } say(q.w.fi); });
    on("ltrend", end);
    if ($("#ltrfs", el)) on("ltrfs", () => document.fullscreenElement === el ? document.exitFullscreen() : el.requestFullscreen().catch(() => toast("Full screen isn't available here")));
    paint();
  }
  /* letters move without rebuilding the page, so keyboard focus and animations survive */
  function paint() {
    const q = set[i], locked = !!q.done || paused;
    $$("#ltrb button", el).forEach((b, k) => { const used = q.slots.includes(k); b.classList.toggle("used", used); b.disabled = used || locked; b.setAttribute("aria-label", "Letter " + q.tiles[k]); });
    $$("#ltra button", el).forEach((b, s) => { const k = q.slots[s]; b.textContent = k == null ? "" : q.tiles[k]; b.classList.toggle("full", k != null); b.classList.toggle("ok", !!q.done || !!(q.fix && q.fix[s])); b.disabled = locked || k == null || !!(q.fix && q.fix[s]); b.setAttribute("aria-label", k == null ? `Empty place ${s + 1}` : `Take back ${q.tiles[k]}`); });
    ["ltrundo", "ltrhint", "ltrgive"].forEach(id => $("#" + id, el).disabled = locked);
    if ($("#ltrsee", el)) $("#ltrsee", el).disabled = locked || q.seen;
  }
  const busy = () => paused || over || !!set[i].done || !!set[i].wait;
  function place(k) {
    const q = set[i], s = q.slots.indexOf(null); if (busy() || s < 0 || q.slots.includes(k)) return;
    q.slots[s] = k; paint(); if (!q.slots.includes(null)) check();
  }
  function take(s) { const q = set[i]; if (busy() || (q.fix && q.fix[s])) return; q.slots[s] = null; paint(); }
  function undo() { const q = set[i]; for (let s = q.W.length - 1; s >= 0; s--) if (q.slots[s] != null && !(q.fix && q.fix[s])) return take(s); }
  function check() {
    const q = set[i]; if (q.slots.every((k, s) => q.tiles[k] === q.W[s])) return finish("ok");
    // letters already in the right place stay, the others go back
    q.help++; q.wait = true; q.fix = q.slots.map((k, s) => q.tiles[k] === q.W[s]);
    const box = $("#ltra", el); box.classList.add("shake"); paint();
    $("#ltrf", el).innerHTML = `<b class="noc">Not quite.</b> ${q.fix.some(Boolean) ? "The green letters are in the right place." : "Try another order."}`;
    setTimeout(() => { q.wait = false; q.slots = q.slots.map((k, s) => q.fix[s] ? k : null); box.classList.remove("shake"); if (el.isConnected && !over && set[i] === q) paint(); }, 700);
  }
  function see() { const q = set[i]; if (busy() || q.seen) return; q.seen = true; q.help++; $("#ltrc", el).innerHTML = clueHTML(q); paint(); }
  function hint() {
    const q = set[i]; if (busy()) return;
    const s = q.W.findIndex((ch, x) => q.slots[x] == null || q.tiles[q.slots[x]] !== ch); if (s < 0) return;
    q.help++; q.fix = q.fix || q.W.map(() => false);
    q.slots = q.slots.map((k, x) => x < s ? k : q.fix[x] ? k : null);   // clear what comes after the first wrong letter
    for (let x = 0; x < s; x++) q.fix[x] = true;
    q.slots[s] = q.tiles.findIndex((ch, k) => ch === q.W[s] && !q.slots.includes(k)); q.fix[s] = true;
    paint(); if (!q.slots.includes(null)) check();
  }
  function finish(how) {
    const q = set[i]; if (busy()) return;
    if (how === "shown") { const free = new Set(q.tiles.keys()); q.slots = q.W.map(ch => { const k = [...free].find(x => q.tiles[x] === ch); free.delete(k); return k; }); }
    q.done = how; q.pts = how === "ok" ? [10, 5, 2][Math.min(q.help, 2)] * q.step : 0; score += q.pts;
    if (how === "shown") playCredit(q.w.fi, false); else if (!q.help) playCredit(q.w.fi, true);
    $("#ltrc", el).innerHTML = clueHTML(q);
    $("#ltrs", el).innerHTML = `${icon("check", "s")} ${score}`; $("#ltrf", el).textContent = "";
    if (how === "shown") { if (q.step === step && step > 1) { setStep(step - 1); news = `<b>Back to step ${step}.</b> ${LTR_STEPS[step - 1].t}`; } else run = 0; }
    else if (q.help) run = 0;
    else if (++run >= 3 && step < LTR_STEPS.length) { setStep(step + 1); news = `<b class="okc">Step ${step}!</b> ${LTR_STEPS[step - 1].t}`; }
    paint(); say(q.w.fi);
    clearTimeout(next); next = setTimeout(() => { if (el.isConnected && !paused) nextOpen(); }, how === "ok" ? 2400 : 3500);
  }
  function pause(p) { if (over) return; paused = p; clearTimeout(next); if (!p && set[i].done) nextOpen(); else show(); }
  function end() {
    clearTimeout(next); over = true;
    const ok = set.filter(q => q.done === "ok"), again = set.filter(q => q.w && (q.done !== "ok" || q.help)), nb = score > 0 && playBest("scramble", score);
    el.innerHTML = gEnd(`${score} points`, `${ok.length} of ${set.length} words built in ${mmss(secs)}. You are on step ${step} of ${LTR_STEPS.length}.${nb ? " New best!" : ""}`, "New words") +
      (again.length ? `<div class="ltr-again"><div class="lbl">Worth another look</div><div class="chips">${again.map(q => `<span class="tg" lang="fi">${esc(q.w.fi)}</span>`).join("")}</div><button class="btn" id="ltrre">Practise these ${again.length === 1 ? "again" : again.length + " again"}</button></div>` : "");
    onAgain(el, render); const r = $("#ltrre", el); if (r) r.onclick = () => start(again.map(q => q.w));
  }

  const tick = setInterval(() => {
    if (!el.isConnected) { clearInterval(tick); clearTimeout(next); window.removeEventListener("keydown", key, true); document.removeEventListener("fullscreenchange", fs); return; }
    if (paused || over || document.hidden) return;
    secs++; const t = $("#ltrt", el); if (t) t.textContent = mmss(secs);
  }, 1000);
  const fs = () => { if (el.isConnected && !over && !set[i].wait) show(); };
  document.addEventListener("fullscreenchange", fs);
  /* typed letters belong to the game here, before the app's one-letter shortcuts (E, F) see them */
  const key = e => {
    if (!el.isConnected || over || e.ctrlKey || e.metaKey || e.altKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (["#modal", "#sheet", "#pal"].some(id => $(id).classList.contains("on"))) return;
    const ch = e.key.toLowerCase(), q = set[i];
    if (/^[a-zåäö]$/.test(ch)) { const k = q.tiles.findIndex((x, n) => x === ch && !q.slots.includes(n)); if (k >= 0) place(k); }
    else if (e.key === "Backspace") undo();
    else if (e.key === "ArrowLeft") go(i - 1);
    else if (e.key === "ArrowRight") go(i + 1);
    else return;
    e.preventDefault(); e.stopImmediatePropagation();
  };
  window.addEventListener("keydown", key, true);
  // on the installed app a click on empty space toggles the window bar; not in the middle of a game
  el.addEventListener("click", e => { if (!e.target.closest("a,[data-say]")) e.stopPropagation(); });
  start();
});

/* ---------- 7. listening ---------- */
gameRoute("listen", el => {
  const picPool = playPool({ pics: true, n: 30, uniqueEn: true });
  const usePics = picPool.length >= 8;
  const pool = usePics ? picPool : playPool({ n: 30, uniqueEn: true });
  if (pool.length < 4) { el.innerHTML = gEmpty("Not enough words for listening here."); return; }
  const rounds = pickN(pool, Math.min(10, pool.length));
  let i = 0, score = 0, first = true;
  el.innerHTML = `<div class="gstart"><button class="bigplay" id="lsgo">${icon("play")}</button><div><b>Ready?</b><p class="muted">You'll hear ${rounds.length} words. Tap the ${usePics ? "picture" : "meaning"} that matches each one.</p></div></div>`;
  $("#lsgo", el).onclick = show;
  function show() {
    if (i >= rounds.length) { const nb = playBest("listen", score); el.innerHTML = gEnd(`${score} / ${rounds.length}`, `${nb ? "New best! " : ""}Listening round done.`); onAgain(el, render); return; }
    const w = rounds[i], opts = shuffle([w].concat(pickN(pool.filter(x => x.fi !== w.fi), 3)));
    first = true;
    el.innerHTML = `<div class="row between gtop"><span class="gscore">${i + 1} / ${rounds.length} · ${score} right</span><div class="row"><button class="btn sm" id="lsslow">${icon("slow", "s")} Slower</button></div></div>
      <div class="lshead"><button class="bigplay" id="lsplay">${icon("spk")}</button><span class="muted">Play it as often as you like.</span></div>
      <div class="lsopts ${usePics ? "pics" : ""}">${opts.map(o => `<button data-fi="${esc(o.fi)}">${usePics ? picImg(o.fi, "lspic") : esc(gloss(o))}</button>`).join("")}</div><div class="sofb" id="lsfb"></div>`;
    $("#lsplay", el).onclick = () => say(w.fi); $("#lsslow", el).onclick = () => say(w.fi, 0.6);
    setTimeout(() => say(w.fi), 200);
    $(".lsopts", el).onclick = e => {
      const b = e.target.closest("button"); if (!b || b.disabled) return;
      if (b.dataset.fi === w.fi) { b.classList.add("ok"); if (first) { score++; playCredit(w.fi, true); } $("#lsfb", el).innerHTML = `<b class="okc">✓ ${esc(w.fi)}</b> · ${esc(gloss(w))}`; $$(".lsopts button", el).forEach(x => x.disabled = true); setTimeout(() => { i++; show(); }, 1100); }
      else { b.classList.add("bad"); b.disabled = true; if (first) playCredit(w.fi, false); first = false; const o = pool.find(x => x.fi === b.dataset.fi); $("#lsfb", el).innerHTML = `That one is <b>${esc(o.fi)}</b>. Listen again.`; say(w.fi); }
    };
  }
});

/* ---------- 8. rush ---------- */
gameRoute("rush", el => {
  const pool = playPool({ n: 200, uniqueEn: true });
  if (pool.length < 8) { el.innerHTML = gEmpty("Not enough words for a rush here."); return; }
  const both = lvIdx(playLvl()) >= lvIdx("A2");
  el.innerHTML = `<div class="gstart"><button class="bigplay" id="rsgo">${icon("bolt")}</button><div><b>60 seconds.</b><p class="muted">Pick the right ${both ? "meaning or Finnish word" : "meaning"}. Three right in a row doubles your points. Keys 1–4 work too.${PLAY.best.rush ? ` Your best: ${PLAY.best.rush}.` : ""}</p></div></div>`;
  $("#rsgo", el).onclick = start;
  function start() {
    let score = 0, streak = 0, right = 0, n = 0, end = Date.now() + 60e3, q = shuffle(pool), qi = 0, cur;
    el.innerHTML = `<div class="row between gtop"><span class="gscore" id="rss">0 points</span><span class="rstreak" id="rsk"></span><span class="rtime" id="rst">60</span></div><div class="rbar"><i id="rsb"></i></div><div id="rsq"></div>`;
    const tick = setInterval(() => {
      if (!stillOn("/play/rush")) { clearInterval(tick); document.removeEventListener("keydown", key); return; }
      const left = Math.max(0, end - Date.now()); $("#rst", el).textContent = Math.ceil(left / 1000); $("#rsb", el).style.width = (left / 600) + "%";
      if (!left) { clearInterval(tick); document.removeEventListener("keydown", key); const nb = playBest("rush", score); el.innerHTML = gEnd(`${score} points`, `${right} of ${n} right.${nb ? " New best!" : PLAY.best.rush ? ` Best: ${PLAY.best.rush}.` : ""}`); onAgain(el, start); }
    }, 100);
    const key = e => { if (/^[1-4]$/.test(e.key)) { const b = $$("#rsq .ropt", el)[+e.key - 1]; b && b.click(); } };
    document.addEventListener("keydown", key);
    function next() {
      const w = q[qi++ % q.length], rev = both && Math.random() < .4, opts = shuffle([w].concat(pickN(pool.filter(x => x.fi !== w.fi && gloss(x) !== gloss(w)), 3)));
      cur = w; n++;
      $("#rsq", el).innerHTML = `<div class="rq">${rev ? `<span class="lbl">In Finnish?</span><div class="rw sm">${esc(gloss(w))}</div>` : `<span class="lbl">Meaning?</span><div class="rw">${esc(w.fi)}</div>`}</div><div class="ropts">${opts.map((o, k) => `<button class="ropt" data-fi="${esc(o.fi)}"><kbd>${k + 1}</kbd>${esc(rev ? o.fi : gloss(o))}</button>`).join("")}</div>`;
      $$(".ropt", el).forEach(b => b.onclick = () => {
        if (b.dataset.fi === cur.fi) { streak++; right++; score += streak >= 3 ? 2 : 1; b.classList.add("ok"); playCredit(cur.fi, true); }
        else { streak = 0; b.classList.add("bad"); $(`.ropt[data-fi="${CSS.escape(cur.fi)}"]`, el)?.classList.add("ok"); playCredit(cur.fi, false); }
        $("#rss", el).textContent = score + " points"; $("#rsk", el).textContent = streak >= 3 ? `×2 streak ${streak}` : "";
        $$(".ropt", el).forEach(x => x.disabled = true); setTimeout(() => { if (Date.now() < end) next(); }, b.classList.contains("ok") ? 250 : 900);
      });
    }
    next();
  }
});
