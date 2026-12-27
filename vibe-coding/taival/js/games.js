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
  ["scramble", "Sekasana", "Put the letters in order. Trains ä, ö and double letters.", "spelling", "memo"],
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
gameRoute("scramble", el => {
  const pool = playPool({ letters: true, min: 4, max: 10, n: 8, uniqueEn: true });
  if (pool.length < 3) { el.innerHTML = gEmpty("Not enough words to unscramble here."); return; }
  let i = 0, score = 0;
  function show() {
    if (i >= pool.length) { const nb = playBest("scramble", score); el.innerHTML = gEnd(`${score} / ${pool.length * 10} points`, `${nb ? "New best! " : ""}Spelling practice done.`); onAgain(el, render); return; }
    const w = pool[i], W = w.fi.toUpperCase(); let tiles; do { tiles = shuffle([...W]); } while (tiles.join("") === W && W.length > 1 && new Set(W).size > 1);
    let built = [], tries = 0;
    el.innerHTML = `<div class="row between gtop"><span class="gscore">${i + 1} / ${pool.length} · ${score} points</span><div class="row"><button class="btn sm" id="scsay">${icon("spk", "s")} Hear it</button><button class="btn sm" id="scskip">Skip</button></div></div>
      <div class="sch">${picImg(w.fi, "scpic")}<div class="scm">${esc(gloss(w))}</div></div><div class="scslots" id="scs"></div><div class="sctiles" id="sct">${tiles.map((ch, k) => `<button data-k="${k}">${ch}</button>`).join("")}</div>
      <div class="row" style="justify-content:center;margin-top:14px"><button class="btn sm" id="scback">⌫ Undo</button></div><div class="sofb" id="scfb"></div>`;
    const slots = () => {
      $("#scs", el).innerHTML = [...W].map((_, k) => `<span>${built[k] != null ? tiles[built[k]] : ""}</span>`).join("");
      if (built.length < W.length) return;
      const g = built.map(k => tiles[k]).join("");
      if (g === W) { $("#scs", el).classList.add("win"); const pts = tries ? 5 : 10; score += pts; say(w.fi); playCredit(w.fi, true); $("#scfb", el).innerHTML = `<b class="okc">✓ ${esc(w.fi)}</b> +${pts}`; setTimeout(() => { i++; show(); }, 1100); }
      else { tries++; $("#scs", el).classList.add("shake"); setTimeout(() => { $("#scs", el).classList.remove("shake"); built = []; $$("#sct button", el).forEach(b => b.disabled = false); slots(); if (tries >= 2) $("#scfb", el).innerHTML = `Starts with <b>${esc(W.slice(0, Math.ceil(W.length / 3)))}…</b>`; }, 600); }
    };
    $("#sct", el).onclick = e => { const b = e.target.closest("button"); if (!b) return; built.push(+b.dataset.k); b.disabled = true; slots(); };
    $("#scback", el).onclick = () => { const k = built.pop(); if (k != null) $(`#sct [data-k="${k}"]`, el).disabled = false; slots(); };
    $("#scsay", el).onclick = () => say(w.fi);
    $("#scskip", el).onclick = () => { playCredit(w.fi, false); $("#scfb", el).innerHTML = `It was <b>${esc(w.fi)}</b>.`; say(w.fi); setTimeout(() => { i++; show(); }, 1300); };
    slots();
  }
  show();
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
