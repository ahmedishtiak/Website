/* Taival views: Today, Path, Learn, Tools, YKI, Me */
"use strict";
const levelChip = l => `<span class="tg lv-${l}">${l}</span>`;
const unitLink = u => `#/path/${u.id}`;
const LANG = () => S.settings.explain || "e";

/* ================= TODAY ================= */
// home-page word builder: one word grows ending by ending. Colours: c case, sp marker (plural -i-,
// past -i-, conditional -isi-), p possessive, k clitic, v person or passive ending.
const BUILDS = [
  [[["talo", ""], "a house"], [["talo", ""], ["ssa", "c"], "in the house"], [["talo", ""], ["ssa", "c"], ["ni", "p"], "in my house"], [["talo", ""], ["ssa", "c"], ["ni", "p"], ["kin", "k"], "in my house too"]],
  [[["puhua", ""], "to speak"], [["puhu", ""], ["n", "v"], "I speak"], [["puhu", ""], ["i", "sp"], ["n", "v"], "I spoke"], [["puhu", ""], ["i", "sp"], ["n", "v"], ["ko", "k"], "did I speak?"]],
  [[["kirja", ""], "a book"], [["kirja", ""], ["sta", "c"], "from the book"], [["kirja", ""], ["sta", "c"], ["si", "p"], "from your book"], [["kirja", ""], ["sta", "c"], ["si", "p"], ["kaan", "k"], "not from your book either"]],
  [[["talo", ""], "a house"], [["talo", ""], ["i", "sp"], ["ssa", "c"], "in the houses"], [["talo", ""], ["i", "sp"], ["ssa", "c"], ["mme", "p"], "in our houses"], [["talo", ""], ["i", "sp"], ["ssa", "c"], ["mme", "p"], ["kin", "k"], "in our houses too"]],
  [[["tulla", ""], "to come"], [["tule", ""], ["n", "v"], "I come"], [["tul", ""], ["isi", "sp"], ["n", "v"], "I would come"], [["tul", ""], ["isi", "sp"], ["n", "v"], ["ko", "k"], "would I come?"]],
  [[["ystävä", ""], "a friend"], [["ystävä", ""], ["ltä", "c"], "from a friend"], [["ystävä", ""], ["ltä", "c"], ["ni", "p"], "from my friend"], [["ystävä", ""], ["ltä", "c"], ["ni", "p"], ["kin", "k"], "from my friend too"]],
  [[["kauppa", ""], "a shop"], [["kaupa", ""], ["ssa", "c"], "in the shop (kpp → p)"], [["kaupa", ""], ["ssa", "c"], ["si", "p"], "in your shop"], [["kaupa", ""], ["ssa", "c"], ["si", "p"], ["han", "k"], "in your shop, of course"]],
  [[["sanoa", ""], "to say"], [["sano", ""], ["i", "sp"], "said"], [["sano", ""], ["i", "sp"], ["t", "v"], "you said"], [["sano", ""], ["i", "sp"], ["t", "v"], ["han", "k"], "you did say, didn't you"]],
  [[["auto", ""], "a car"], [["auto", ""], ["lla", "c"], "by car"], [["auto", ""], ["lla", "c"], ["mme", "p"], "with our car"], [["auto", ""], ["lla", "c"], ["mme", "p"], ["ko", "k"], "with our car?"]],
  [[["suomi", ""], "Finnish"], [["suome", ""], ["ksi", "c"], "in Finnish (i → e)"], [["suome", ""], ["ksi", "c"], ["kin", "k"], "in Finnish too"]],
  [[["kahvi", ""], "coffee"], [["kahvi", ""], ["a", "c"], "some coffee"], [["kahvi", ""], ["a", "c"], ["ko", "k"], "coffee?"]],
  [[["puhua", ""], "to speak"], [["puhu", ""], ["taan", "v"], "people speak · let's speak"], [["puhu", ""], ["ttiin", "v"], "people spoke"], [["puhu", ""], ["ttiin", "v"], ["ko", "k"], "did people speak?"]],
  [[["lapsi", ""], "a child"], [["lapse", ""], ["na", "c"], "as a child (i → e)"], [["lapse", ""], ["na", "c"], ["ni", "p"], "as my child"], [["lapse", ""], ["na", "c"], ["ni", "p"], ["kin", "k"], "as my child too"]],
  [[["käsi", ""], "a hand"], [["käde", ""], ["ssä", "c"], "in the hand (s → d)"], [["käde", ""], ["ssä", "c"], ["ni", "p"], "in my hand"], [["käde", ""], ["ssä", "c"], ["ni", "p"], ["hän", "k"], "in my hand, of course"]]
];
const BUILD_TAG = { c: "case", sp: "marker", p: "possessive", k: "clitic", v: "verb" };
// what each colour means, shown on Today and Me. Tapping an entry opens its grammar chapter.
const COLOR_KEY = [
  ["stem", "talo", "Stem", "the word itself", "vartalot"],
  ["c", "-ssa", "Case ending", "in, from, to, with…", "sijat-yleiskatsaus"],
  ["v", "-n", "Verb ending", "who does it", "preesens"],
  ["p", "-ni", "Possessive", "whose it is", "omistusliitteet"],
  ["k", "-kin", "Clitic", "too, either, a question", "liitepartikkelit"],
  ["sp", "-i-", "Marker", "past, would, plural", "imperfekti"]
];
const colorKey = () => `<div class="row between"><div class="lbl">Colour key · what the colours mean</div><span class="dim ck-hint">Tap one to learn more</span></div>
  <div class="ckey">${COLOR_KEY.map(([c, ex, name, note, ch]) => `<button class="ck ${c === "stem" ? "ck-stem" : c}" data-rule="g:${ch}"><b lang="fi">${ex}</b><span>${name}<small>${note}</small></span></button>`).join("")}</div>
  <div class="dim ck-foot"><span class="sp">Amber</span> also marks spoken Finnish (puhekieli).</div>`;
let buildTimer;
function startBuilder() {
  clearInterval(buildTimer);
  // play every word in turn, starting from a different one each day; hold the finished word a little longer
  let set = new Date().getDate() % BUILDS.length, i = 0, hold = 0;
  const tick = () => {
    const el = $("#word"); if (!el) { clearInterval(buildTimer); return; }
    if (hold > 0) { hold--; return; }
    const steps = BUILDS[set], step = steps[i], parts = step.slice(0, -1), en = step[step.length - 1];
    const prev = i > 0 ? steps[i - 1].slice(0, -1) : [], same = j => prev[j] && prev[j][0] === parts[j][0];
    el.innerHTML = parts.map(([t, c], j) => `<span class="${c}" style="${same(j) ? "animation:none" : ""}">${t}</span>`).join("");
    el.dataset.say = parts.map(p => p[0]).join("");
    $("#wen").textContent = "“" + en + "”";
    $("#wtags").innerHTML = parts.slice(1).map(([t, c]) => `<span class="tg ${c}">-${t}${c === "sp" ? "-" : ""}<small>${BUILD_TAG[c] || ""}</small></span>`).join("");
    if (++i >= steps.length) { i = 0; set = (set + 1) % BUILDS.length; hold = 1; }
  };
  tick(); buildTimer = setInterval(tick, 2100);
}
function sentenceOfDay() {
  const u = currentUnit(); let pool = (UNIT_PHRASES[u.id] || []).filter(p => p.pu);
  if (!pool.length) pool = C.phrases.filter(p => p.pu && lvIdx(p.lvl) <= lvIdx(u.lvl) + 1);
  const n = Math.floor(startOfDay() / DAY); return pool[n % pool.length];
}
route(/^\/today$/, () => {
  const lp = levelProgress(), u = lp.unit, st = SRS.counts(), due = SRS.dueCount(), rec = SRS.recall(30);
  const plan = buildSession(S.settings.minutes);
  const nRev = plan.filter(x => !x.isNew && !x.extra && x.ex !== "drill").length, nNew = plan.filter(x => x.isNew && x.ex !== "drill").length, nG = plan.filter(x => x.ex === "drill").length;
  const sod = sentenceOfDay(); const hr = new Date().getHours();
  const greet = hr < 10 ? "Hyvää huomenta." : hr < 17 ? "Hyvää päivää." : hr < 22 ? "Hyvää iltaa." : "Hyvää yötä.";
  const days = ["sunnuntai", "maanantai", "tiistai", "keskiviikko", "torstai", "perjantai", "lauantai"];
  const fc = SRS.forecast(14), mx = Math.max(4, ...fc);
  const circ = 2 * Math.PI * 80;
  const lvi = lvIdx(lp.lvl), fillPct = (lvi + lp.p) / 6 * 86;
  later(() => {
    startBuilder();
    setTimeout(() => { const a = $("#ringArc"); if (a) a.style.strokeDashoffset = circ * (1 - lp.p); const f = $("#stepFill"); if (f) f.style.width = fillPct + "%"; }, 120);
    const h = $("#heat"); if (h) { const t0 = startOfDay() - (24 * 7 - 1) * DAY; let html = ""; for (let i = 0; i < 24 * 7; i++) { const d = S.log[dayKey(t0 + i * DAY)]; const r = d ? d.r : 0; html += `<i style="${r ? `background:rgba(61,245,176,${Math.min(1, .25 + r / 60)});border-color:transparent` : ""}" title="${dayKey(t0 + i * DAY)}: ${r} reviews"></i>`; } h.innerHTML = html; }
  });
  return `<div class="bento">
    <div class="tile hero rise d1">
      <div><div class="lbl">${days[new Date().getDay()]} · ${streak() ? "Day " + streak() + " of your streak" : "Let's start a streak"} · Unit ${u.id}</div>
        <h1>${greet}<br><span class="grad">Let's build Finnish.</span></h1>
        <p>Finnish stacks meaning onto the end of a word. Tap it to hear it, then start today's ${S.settings.minutes}-minute session.</p>
        <div class="builder"><button class="word" id="word" data-say="talo" aria-label="Listen"></button><div class="wmeta"><div class="en" id="wen"></div><div class="chips" id="wtags" style="margin-top:8px"></div></div><a class="rc" href="#/play/blocks" style="margin-top:10px;display:inline-flex">Build words like this ${icon("arr", "s")}</a></div></div>
      <div><div class="row" style="margin-top:26px"><a class="gbtn" href="#/practice/session"><span>${icon("play")}Start session · ${S.settings.minutes} min</span></a><a class="btn" style="height:52px;border-radius:16px" href="#/practice/session/5">Quick 5 min</a></div>
        <div class="mix"><span><i style="background:var(--red)"></i>${nRev} reviews</span><span><i style="background:var(--green)"></i>${nNew} new</span><span><i style="background:var(--blue)"></i>${nG} grammar</span><span><i style="background:var(--amber)"></i>listening</span><span><i style="background:var(--violet)"></i>shadowing</span></div></div>
    </div>
    <a class="tile t-ring rise d2" href="${unitLink(u)}">
      <svg class="ringsvg" viewBox="0 0 200 200"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3DF5B0"/><stop offset="1" stop-color="#5B86FF"/></linearGradient></defs>
        <circle cx="100" cy="100" r="80" stroke="var(--stroke2)" stroke-width="12" fill="none"/>
        <circle id="ringArc" class="arc" cx="100" cy="100" r="80" stroke="url(#rg)" stroke-width="12" fill="none" stroke-linecap="round" transform="rotate(-90 100 100)" stroke-dasharray="${circ}" stroke-dashoffset="${circ}" style="filter:drop-shadow(0 0 10px rgba(61,245,176,.5))"/>
        <text x="100" y="100" text-anchor="middle" fill="var(--ink)" style="font:800 38px Unbounded,sans-serif;letter-spacing:-2px">${Math.round(lp.p * 100)}%</text>
        <text x="100" y="124" text-anchor="middle" fill="var(--ink3)" style="font:500 11px 'Geist Mono',monospace;letter-spacing:2px">LEVEL ${lp.lvl}</text></svg>
      <div style="font-weight:600;margin-top:8px">${lp.left} unit${lp.left === 1 ? "" : "s"} left in ${lp.lvl}</div>
      <div class="dim" style="font-size:13px">Now: ${esc(u.t)}</div></a>
    <div class="tile t-12 pad rise d3">${colorKey()}</div>
    <div class="tile t-s2 rise d3"><div class="lbl">Streak</div><div class="num" style="color:var(--amber)">${streak()}</div><div class="dim" style="font-size:13px">days</div></div>
    <div class="tile t-s2 rise d3"><div class="lbl">Recall</div><div class="num" style="color:var(--green)">${rec ? Math.round(rec * 100) + "%" : "—"}</div><div class="dim" style="font-size:13px">${st.words} words</div></div>
    <div class="tile t-8 pad rise d4">
      <div class="row between"><div class="lbl">The road to C2</div><a class="tg" href="#/path" style="text-decoration:none">Unit ${u.id} · open path →</a></div>
      <div class="steps"><div class="fill" id="stepFill"></div>
        ${LV.map((l, i) => `<a class="st ${i < lvi ? "done" : i === lvi ? "here" : ""}" href="#/path#${l}"><div class="d">${l}</div><small${i === lvi ? ' style="color:var(--ink)"' : ""}>${LEVEL_CAN[l]}</small></a>`).join("")}</div>
    </div>
    ${sod ? `<a class="tile t-4 pad rise d4" href="#/learn/phrases/${sod.id}" style="display:flex;flex-direction:column;justify-content:space-between;gap:12px">
      <div><div class="lbl">Sentence of the day</div><div class="fi-line" style="font-size:22px;margin-top:10px">${morphText(sod.fi, false)}</div><div class="mono sp" style="font-size:13px;margin-top:6px">${esc(sod.pu)}</div><div class="dim" style="font-size:13px;margin-top:4px">${tr(sod.en, "in")}</div></div>
      <div class="row between">${playBtn(sod.fi)}<span class="muted" style="font-size:13px">Explore ${icon("arr", "s")}</span></div></a>` : ""}
    <div class="tile t-4 pad rise d5"><div class="lbl">Today's route</div><div style="margin-top:8px">
      ${[["01", "Review", nRev + " cards due", "var(--red)", "var(--redA)"], ["02", "New", nNew + " words and phrases", "var(--green)", "var(--greenA)"], ["03", "Grammar", (u.g[0] && GBY[u.g[0]] ? GBY[u.g[0]].te.split(" — ")[0] : "Drills"), "var(--blue)", "var(--blueA)"], ["04", "Listening", "Dictation", "var(--amber)", "var(--amberA)"], ["05", "Speaking", "Shadow a line", "var(--violet)", "var(--violetA)"]]
        .map(([n, t, s, c, bg]) => `<div class="rt"><span class="ic" style="background:${bg};color:${c}">${n}</span><div><b>${t}</b><small>${esc(s)}</small></div><span class="m"></span></div>`).join("")}</div></div>
    <div class="tile t-4 pad rise d5"><div class="row between"><div class="lbl">Reviews ahead · 14 days</div><span class="tg">${due} today</span></div>
      <div class="bars">${fc.map((v, i) => `<i class="${i === 0 ? "today" : ""}" style="height:${Math.max(2, v / mx * 100)}%;animation-delay:${.3 + i * .04}s" title="${v} due"></i>`).join("")}</div>
      <div class="axis"><span>today</span><span>+7</span><span>+13</span></div></div>
    <div class="tile t-4 pad rise d6"><div class="row between"><div class="lbl">Activity · 24 weeks</div><span class="tg">${st.n} cards</span></div><div class="heat" id="heat"></div><div class="heat-k" aria-hidden="true">less<i></i>${[.3, .55, .8, 1].map(a => `<i style="background:rgba(61,245,176,${a});border-color:transparent"></i>`).join("")}more reviews</div></div>
  </div>`;
});

/* ================= PATH ================= */
route(/^\/path(?:#(\w+))?$/, () => {
  const cu = currentUnit();
  later(() => { const t = location.hash.split("#")[2]; if (t) { const el = document.getElementById("lv-" + t); el && el.scrollIntoView({ behavior: "smooth" }); } });
  return ph(`Your <span class="grad">path</span> to C2`, "Thirty units from your first sound to literary Finnish. Each unit has grammar, words, phrases and a checkpoint. Pass the checkpoint at 80% to move on, or jump anywhere you like.", `<a class="btn" href="#/practice/placement">${icon("target")} Find my level</a>`) +
    LV.map(l => `<section class="lvl-block rise" id="lv-${l}"><div class="lvl-head"><div class="lvl-badge lv-${l}">${l}</div><div><h2>${({ A0: "Starting from zero", A1: "Beginner", A2: "Elementary", B1: "Intermediate", B2: "Upper intermediate", C1: "Advanced", C2: "Mastery" })[l]}</h2><div class="dim" style="font-size:13px">${LEVEL_CAN[l]}</div></div></div>
      <div class="grid gauto">${UNITS.filter(u => u.lvl === l).map(u => { const s = unitStats(u); const skipped = UNIT_BY[S.start] && u.i < UNIT_BY[S.start].i && !s.passed;
        return `<a class="tile unit ${u === cu ? "cur" : ""} ${s.passed ? "passed" : ""}" href="${unitLink(u)}">
          <div class="row between"><span class="tg">${u.id}</span>${s.passed ? `<span class="tg c">${icon("check", "s")} passed</span>` : u === cu ? `<span class="tg" style="color:var(--blue)">current</span>` : skipped ? `<span class="tg dim">placed above</span>` : ""}</div>
          <div class="ut">${esc(u.t)}</div><div class="uc">${esc(u.can)}</div>
          <div style="margin-top:auto"><div class="row between dim" style="font:500 11px var(--fm);margin-bottom:6px"><span>${s.chapters} chapters · ${s.items} items</span><span>${pct(s.p)}</span></div><div class="pbar"><i style="width:${s.p * 100}%"></i></div></div></a>`; }).join("")}</div></section>`).join("");
});
route(/^\/path\/([\w.]+)$/, id => {
  const u = UNIT_BY[id]; if (!u) return ph("Unit not found", "");
  const s = unitStats(u), words = UNIT_WORDS[u.id], phr = UNIT_PHRASES[u.id];
  const sits = (u.sit || []).map(x => C.situations.find(s => s.id === x)).filter(Boolean);
  const sps = (u.sp || []).map(x => SPOKEN_BY[x]).filter(Boolean);
  const rds = (u.r || []).map(x => ADV.readers.find(r => r.id === x)).filter(Boolean);
  const learnedW = words.filter(w => SRS.status("w:" + w.fi) !== "new").length;
  const best = (S.passed[u.id] && S.passed[u.id].score) || 0;
  return ph(esc(u.t), esc(u.can), `<div class="row"><a class="btn" href="#/practice/unit/${u.id}">${icon("bolt")} Study this unit</a><a class="gbtn" href="#/practice/check/${u.id}"><span>${icon("target")} Checkpoint${best ? " · best " + best + "%" : ""}</span></a></div>`, `<a href="#/path">Path</a> / ${u.lvl} / ${u.id}`) +
    `<div class="tile pad rise d1" style="margin-bottom:14px"><div class="row between"><span class="lbl">Unit progress</span><span class="mono">${pct(s.p)}</span></div><div class="pbar" style="margin-top:10px"><i style="width:${s.p * 100}%"></i></div>
      <div class="row dim" style="margin-top:10px;font-size:13px;gap:18px"><span>${s.read}/${s.chapters} chapters studied</span><span>${learnedW}/${words.length} words started</span><span>${s.known} items known</span><span>${s.passed ? "Checkpoint passed" : "Checkpoint not yet passed"}</span></div></div>
    <h2 class="sec">Grammar</h2><div class="grid gauto">${u.g.filter(x => GBY[x]).map(x => chapterCard(GBY[x])).join("")}</div>
    ${words.length ? `<h2 class="sec">Words · ${words.length}</h2><div class="grid gauto">${words.slice(0, 12).map(wordCard).join("")}</div>${words.length > 12 ? `<a class="btn" style="margin-top:12px" href="#/learn/words/unit/${u.id}">See all ${words.length} words ${icon("arr")}</a>` : ""}` : ""}
    ${phr.length ? `<h2 class="sec">Phrases · ${phr.length}</h2><div class="list">${phr.slice(0, 6).map(p => sentenceRow(p)).join("")}</div>${phr.length > 6 ? `<a class="btn" style="margin-top:12px" href="#/learn/phrases/unit/${u.id}">See all ${phr.length} phrases ${icon("arr")}</a>` : ""}` : ""}
    ${sits.length ? `<h2 class="sec">Dialogues</h2><div class="grid gauto">${sits.map(sitCard).join("")}</div>` : ""}
    ${sps.length ? `<h2 class="sec">Spoken Finnish</h2><div class="grid gauto">${sps.map(spCard).join("")}</div>` : ""}
    ${rds.length ? `<h2 class="sec">Reading</h2><div class="grid gauto">${rds.map(readerCard).join("")}</div>` : ""}
    ${u.idioms ? `<h2 class="sec">Idioms</h2><a class="btn" href="#/learn/idioms/${u.idioms}">Idioms at level ${u.idioms} ${icon("arr")}</a>` : ""}`;
});

/* ================= LEARN HUB ================= */
const HUB = [
  ["grammar", "book", "Grammar", () => GRAMMAR.length + " chapters, A0 to C2", "var(--green)"],
  ["words", "cards", "Words", () => VOCAB.length.toLocaleString() + " words with examples", "var(--blue)"],
  ["phrases", "quote", "Phrases", () => (C.phrases.length + C.sentences.length) + " sentences with spoken forms", "var(--violet)"],
  ["comparison", "layers", "Comparison", () => window.TV_COMPARE.reduce((n, g) => n + g.rows.length, 0) + " words like hyvä, parempi, paras", "var(--green)"],
  ["dialogues", "chat", "Dialogues", () => C.situations.length + " real-life situations", "var(--pink)"],
  ["spoken", "mic", "Spoken Finnish", () => C.spoken.length + " lessons on puhekieli", "var(--amber)"],
  ["reading", "read", "Reading", () => (ADV.readers.length + C.yki.reading.length) + " graded texts, tap any word", "var(--green)"],
  ["finland", "globe", "Finland", () => "Symbols, nature, history, holidays and a quiz", "var(--blue)"],
  ["idioms", "star", "Idioms", () => C.idioms.length + " idioms and sayings", "var(--violet)"]
];
const TOOLS = [["tools/inflect", "layers", "Inflector", "Every case and tense for 750 words"], ["tools/xray", "scan", "Word X-ray", "Split any word into stem and endings"], ["tools/numbers", "hash", "Number lab", "Read, hear and type numbers"], ["yki", "exam", "YKI exam", "Reading, listening, writing, speaking"]];
route(/^\/learn$/, () => ph(`Learn <span class="grad">anything</span>`, "Everything in Taival, in one place. The daily session pulls from all of it, but you can always explore on your own.") +
  `<div class="grid g3">${HUB.map(([id, ic, t, sub, c], i) => `<a class="tile pad rise d${i % 6 + 1}" href="#/learn/${id}" style="min-height:150px;display:flex;flex-direction:column;gap:10px"><span class="ib" style="color:${c}">${icon(ic)}</span><div style="font:700 20px var(--fd);letter-spacing:-.03em">${t}</div><div class="muted" style="font-size:14px">${sub()}</div></a>`).join("")}</div>
  <h2 class="sec">Tools and exam</h2><div class="grid g4">${TOOLS.map(([h, ic, t, s], i) => `<a class="tile pad rise d${i + 1}" href="#/${h}" style="display:flex;flex-direction:column;gap:8px"><span class="ib">${icon(ic)}</span><b>${t}</b><span class="muted" style="font-size:13px">${s}</span></a>`).join("")}</div>`);

/* ================= GRAMMAR ================= */
function chapterCard(c) {
  const read = S.read[c.id];
  return `<a class="tile chapcard" href="#/learn/grammar/${c.id}"><div class="row between"><span class="tg lv-${c.lvl}">${c.lvl} · ${c.n}</span>${read ? `<span class="tg c">${icon("check", "s")} studied</span>` : ""}</div><div class="t">${twoLines(c.te)}</div><div class="h">${twoLines(c.he)}</div></a>`;
}
let gFilter = "all";
route(/^\/learn\/grammar$/, () => {
  const lv = gFilter;
  const list = GRAMMAR.filter(c => lv === "all" || c.lvl === lv);
  return ph("Grammar", `${GRAMMAR.length} chapters in the order you'll need them. Each one ends with drills that join your reviews.`, "", `<a href="#/learn">Learn</a> / Grammar`) +
    `<div class="filters rise"><div class="seg" data-gfilter>${["all", "A1", "A2", "B1", "B2", "C1", "C2"].map(l => `<button class="${lv === l ? "on" : ""}" data-v="${l}">${l === "all" ? "All" : l}</button>`).join("")}</div><span class="dim" style="font-size:13px">${Object.keys(S.read).length} studied</span></div>
    <div class="grid gauto">${list.map(chapterCard).join("")}</div>`;
});
const TONE = { key: "The rule", tip: "Shortcut", warn: "Watch out", yki: "For the YKI exam", spoken: "In speech" };
/* table columns that hold translations, by their English heading: they are shown under the Finnish, not beside it */
const TR_HEAD = /^(Meaning|Feel|English|In English|Englanniksi|Translation)$/;
/* the column a translation goes under: the word or sentence that it translates */
function trUnder(head, i) { return /^(Word|Sentence|Finnish)$/.test(head[0]) || head[i - 1] === "Question" ? 0 : i - 1; }
const enLine = html => `<div class="ten">${html}</div>`;
/* a cell is a text, {f, e} in two languages, or [Finnish, English], also a list of such pairs */
function cell(x, lang) { if (x == null) return ""; if (Array.isArray(x)) return (Array.isArray(x[0]) ? x : [x]).map(([f, e]) => `<div>${star(f)}${e ? enLine(tr(e)) : ""}</div>`).join(""); if (typeof x === "string") return twoLines(x, star); return twoLines(lang === "f" ? (x.f || x.e) : (x.e || x.f), star); }
function renderBlock(b, lang, ci) {
  const t = x => lang === "f" ? (x.f || x.e || "") : (x.e || x.f || "");
  switch (b.k) {
    case "p": return `<p>${esc(t(b))}</p>`;
    case "h": return `<h3 id="h-${ci}">${esc(t(b))}</h3>`;
    case "box": return `<div class="box ${b.tone || ""}"><span class="lbl">${TONE[b.tone] || "Note"}</span>${esc(t(b))}</div>`;
    case "table": {
      const head = (b.head || []).map(h => lang === "f" ? h : (C.headEn[h] || h)), he = (b.head || []).map(h => fe(C.headEn[h] || h));
      const under = he.map((h, i) => i && TR_HEAD.test(h) ? trUnder(he, i) : -1), keep = he.map((h, i) => i).filter(i => under[i] < 0);
      const enOf = (r, i) => r.map((x, j) => { let k = under[j]; while (k > 0 && r[k] === "-") k--; return under[j] >= 0 && k === i && x !== "-" && cell(x, lang) ? enLine(lang === "e" ? trH(cell(x, lang)) : cell(x, lang)) : ""; }).join("");
      const say = x => Array.isArray(x) ? x[0] : x;
      return `<div class="tblw"><table class="tbl">${b.ce || b.cf ? `<caption>${esc(lang === "f" ? (b.cf || b.ce) : (b.ce || b.cf))}</caption>` : ""}<thead><tr>${keep.map(i => `<th>${twoLines(fe(head[i]))}</th>`).join("")}</tr></thead>
        <tbody>${b.rows.map(r => `<tr>${keep.map(i => { const x = r[i], w = i === 0 && typeof say(x) === "string" ? say(x) : ""; return `<td class="${w ? "fi" : ""}">${w ? star(w) : cell(x, lang)}${w && w.length < 30 ? " " + spk(w.replace(/\*/g, "")) : ""}${w && Array.isArray(x) ? enLine(tr(x[1])) : ""}${enOf(r, i)}</td>`; }).join("")}</tr>`).join("")}</tbody></table>
        ${b.ne || b.nf ? `<div class="tnote">${twoLines(lang === "f" ? (b.nf || b.ne) : (b.ne || b.nf))}</div>` : ""}</div>`;
    }
    case "ex": return `<div class="exl">${b.items.map(x => `<div class="exi">${playBtn(x.f, "", { wave: false })}<div><div class="f">${morphText(x.f)}</div><div class="e">${tr(x.e)}</div>${x.n ? `<div class="n">${twoLines(x.n)}</div>` : ""}</div></div>`).join("")}</div>`;
    case "pair": { const words = b.items.every(p => !/\s/.test(p.a)); /* single words carry a translation, sentences an explanation */ return `${b.ce ? `<div class="lbl">${esc(lang === "f" ? b.cf : b.ce)}</div>` : ""}<div class="pairs">${b.items.map(p => `<div class="pairc"><b>${esc(p.a)}</b>${spk(p.a)}<span>${lang === "f" ? esc(p.af) : words ? tr(p.ae) : esc(p.ae)}</span><span></span><b>${esc(p.b)}</b>${spk(p.b)}<span>${lang === "f" ? esc(p.bf) : words ? tr(p.be) : esc(p.be)}</span></div>`).join("")}</div>`; }
    case "steps": return `${b.ce ? `<div class="lbl">${esc(lang === "f" ? b.cf : b.ce)}</div>` : ""}<div class="stepl">${b.items.map(s => `<div class="stepi"><div><div>${esc(t(s))}</div>${s.ex ? `<div class="x">${esc(s.ex)}</div>` : ""}</div></div>`).join("")}</div>`;
    case "wheel": return `<div class="vh"><div><b class="c">a o u</b><span class="muted">back vowels → endings with a: talossa</span></div><div><b class="v">ä ö y</b><span class="muted">front vowels → endings with ä: kylässä</span></div><div><b>e i</b><span class="muted">neutral → if alone, front: tiellä</span></div></div>`;
    case "tree": return `<div class="tblw"><table class="tbl"><caption>The six verb types</caption><thead><tr><th>Type</th><th>Ending</th><th>Model</th><th>I …</th></tr></thead><tbody>${(C.verbTypes || []).filter(v => v.vt <= 6).slice(0, 6).map(v => `<tr><td class="fi">${v.vt}</td><td>${esc((v.te || "").split("—")[1] || v.te)}</td><td class="fi">${esc(v.model)} ${spk(v.model)}</td><td>${esc(v.pres ? v.pres.min : "")}</td></tr>`).join("")}</tbody></table></div>`;
    case "grid": return `<div class="lgrid"><span></span><span class="h">where</span><span class="h">from where</span><span class="h">to where</span>
      <span class="h">inner</span><div class="cell"><b class="c">-ssa</b><span>in</span></div><div class="cell"><b class="c">-sta</b><span>out of</span></div><div class="cell"><b class="c">-Vn / -hVn</b><span>into</span></div>
      <span class="h">outer</span><div class="cell"><b class="c">-lla</b><span>on, at</span></div><div class="cell"><b class="c">-lta</b><span>off, from</span></div><div class="cell"><b class="c">-lle</b><span>onto, to</span></div></div>`;
    default: return "";
  }
}
function drillHTML(d, ci, i) {
  const id = `${ci}:${i}`;
  let inner = "";
  if (d.t === "mc") inner = `<div class="q-opts">${shuffle(d.opts.map((o, j) => [o, j])).map(([o, j], k) => `<button class="opt" data-drill="${id}" data-ans="${j}"><kbd>${k + 1}</kbd>${esc(o)}</button>`).join("")}</div>`;
  else if (d.t === "tf") inner = `<div class="q-opts">${["True", "False"].map((o, j) => `<button class="opt" data-drill="${id}" data-ans="${j === 0}">${o}</button>`).join("")}</div>`;
  else inner = `<div class="inrow" style="margin-top:12px"><div class="field"><input class="input" data-drillin="${id}" placeholder="Type your answer" autocomplete="off" spellcheck="false"></div><button class="btn" data-drillcheck="${id}">Check</button></div>`;
  return `<div class="drill" id="dr-${i}"><div class="row between"><span class="lbl">Drill ${i + 1} · ${({ mc: "choose", tf: "true or false", type: "type it", trans: "translate" })[d.t]}</span>${spk(d.q)}</div><div class="q" style="margin-top:6px">${twoLines(d.q)}</div>${inner}<div data-drillfb></div></div>`;
}
function drillAnswer(ci, i, given) {
  const c = GBY[ci], d = c.drills[i], box = $(`#dr-${i}`); let ok;
  if (d.t === "mc") ok = +given === d.a; else if (d.t === "tf") ok = String(given) === String(d.a);
  else { const r = compare(given, d.a); ok = r.ok !== "no"; if (r.msg) d._msg = r.msg; }
  if (d.t === "mc" || d.t === "tf") $$(`[data-drill="${ci}:${i}"]`, box).forEach(b => { b.disabled = true; const v = b.dataset.ans; const right = d.t === "mc" ? +v === d.a : String(v) === String(d.a); if (right) b.classList.add("right"); else if (v === String(given)) b.classList.add("wrong"); });
  const ans = d.t === "mc" ? d.opts[d.a] : d.t === "tf" ? (d.a ? "True" : "False") : [].concat(d.a)[0];
  $("[data-drillfb]", box).innerHTML = `<div class="fbx ${ok ? "ok" : "bad"}"><b class="${ok ? "okc" : "badc"}">${ok ? "Oikein." : "Not quite."}</b> ${ok ? "" : "Answer: <b>" + esc(ans) + "</b>. "}${ok ? "" : "<br>"}${twoLines(LANG() === "f" ? (d.xf || d.xe) : (d.xe || d.xf || ""))}${d._msg ? "<br>" + d._msg : ""}</div>`;
  const id = `g:${ci}:${i}`; if (!SRS.has(id)) SRS.add(id);
  SRS.grade(id, ok ? 3 : 1);
}
route(/^\/learn\/grammar\/([\w-]+)$/, id => {
  const c = GBY[id]; if (!c) return ph("Chapter not found", "");
  const lang = LANG(), idx = GRAMMAR.indexOf(c), prev = GRAMMAR[idx - 1], next = GRAMMAR[idx + 1];
  const heads = c.body.map((b, i) => b.k === "h" ? [i, lang === "f" ? (b.f || b.e) : (b.e || b.f)] : null).filter(Boolean);
  const see = (c.see || []).map(x => GBY[x]).filter(Boolean);
  return `<div class="ph rise"><div><div class="crumbs"><a href="#/learn">Learn</a> / <a href="#/learn/grammar">Grammar</a> / ${c.lvl} · Chapter ${c.n}</div><h1>${twoLines(lang === "f" ? c.tf : c.te)}</h1><p>${twoLines(lang === "f" ? c.hf : c.he)}</p></div>
      <div class="seg" data-explain><button class="${lang === "e" ? "on" : ""}" data-v="e">Explain in English</button><button class="${lang === "f" ? "on" : ""}" data-v="f">Selitä suomeksi</button></div></div>
    <div class="chap"><article class="tile chap-body rise d1">${c.body.map((b, i) => renderBlock(b, lang, i)).join("")}
      ${c.me || c.mf ? `<div class="memo"><span class="lbl" style="color:var(--violet)">Remember</span><div style="font:600 18px/1.45 var(--fs);margin-top:6px">${esc(lang === "f" ? (c.mf || c.me) : (c.me || c.mf))}</div></div>` : ""}
      ${(c.drills || []).length ? `<h3 id="drills">Drills</h3><p class="muted" style="font-size:14px">Answers you get wrong come back in your reviews. Press the number keys to answer multiple choice.</p>${c.drills.map((d, i) => drillHTML(d, c.id, i)).join("")}` : ""}
      ${(() => { const m = SRS.chapterMastery(c.id); return m && m.seen ? `<div class="mbar" style="margin-top:22px"><span class="lbl">Mastery</span><div class="pbar"><i style="width:${m.m * 100}%"></i></div><span class="dim" style="font-size:12px">${pct(m.m)} · ${m.seen}/${m.total} drills in review</span></div>` : ""; })()}
      <div class="row" style="margin-top:26px">${S.read[c.id] ? `<span class="tg c">${icon("check", "s")} Studied</span>` : `<button class="btn ok" data-markread="${c.id}">${icon("check")} Mark as studied</button>`}
        ${prev ? `<a class="btn" href="#/learn/grammar/${prev.id}">${icon("back")} ${esc(prev.te.split(" — ")[0])}</a>` : ""}${next ? `<a class="btn" href="#/learn/grammar/${next.id}">${esc(next.te.split(" — ")[0])} ${icon("arr")}</a>` : ""}</div>
    </article>
    <aside class="toc rise d2"><div class="tile pad"><div class="lbl">In this chapter</div><div style="margin-top:8px">${heads.map(([i, t]) => `<a href="javascript:void(0)" data-jump="h-${i}">${esc(t)}</a>`).join("")}${(c.drills || []).length ? `<a href="javascript:void(0)" data-jump="drills">Drills · ${c.drills.length}</a>` : ""}</div></div>
      ${c.unit ? `<a class="tile pad" href="#/path/${c.unit}"><div class="lbl">Part of unit</div><div style="font-weight:600;margin-top:6px">${c.unit} · ${esc(UNIT_BY[c.unit].t)}</div></a>` : ""}
      ${c.id === "vertailu" ? `<a class="tile pad" href="#/learn/comparison"><div class="lbl">Word list and practice</div><div style="font-weight:600;margin-top:6px">hyvä – parempi – paras</div></a>` : ""}
      ${see.length ? `<div class="tile pad"><div class="lbl">Related</div><div class="chips" style="margin-top:10px">${see.map(s => `<a class="rc" href="#/learn/grammar/${s.id}"><b>${s.lvl}·${s.n}</b>${esc(s.te.split(" — ")[0])}</a>`).join("")}</div></div>` : ""}
      <div class="tile pad"><div class="lbl">Colour key</div><div style="margin-top:8px;font-size:13px;display:grid;gap:4px"><span><b class="c">-ssa</b> case ending</span><span><b class="v">-n</b> verb person</span><span><b class="p">-ni</b> possessive</span><span><b class="k">-kin</b> clitic</span></div></div></aside></div>`;
});

/* ================= WORDS ================= */
function wordCard(w) {
  const st = SRS.status("w:" + w.fi);
  return `<div class="tile wcard" data-word="${esc(w.fi)}" style="cursor:pointer"><div class="row between"><span class="st-dot ${st}" title="${st}"></span>${levelChip(w.lvl)}</div>
    ${PICS[w.fi] ? picImg(w.fi, "wcpic") : `<span class="wcpic wcmono lv-${w.lvl}" aria-hidden="true">${esc(w.fi.charAt(0).toUpperCase())}</span>`}<div class="row between" style="flex-wrap:nowrap"><div class="w">${esc(w.fi)}</div>${spk(w.fi)}</div><div class="m">${trq(w.en, CUR.startsWith("/learn/words") ? wf.q : "", "in")}</div>${stemChips(w.fi, { max: 2 }) ? `<div class="wcstem">${stemChips(w.fi, { max: 2 })}</div>` : ""}${w.exf ? `<div class="ex">${esc(w.exf)}</div>` : ""}</div>`;
}
let wf = { lvl: "all", t: "all", q: "", st: "all", n: 60 };
/* topic tiles, shown while nothing is filtered */
const TOPIC_PIC = { greet: "raised_hand", small: "label", q: "red_question_mark", num: "abacus", time: "alarm_clock", days: "spiral_calendar", months: "hourglass_not_done", abc: "pencil", col: "artist_palette", adj: "rainbow", verb: "person_running",
  fam: "people_hugging", body: "ear", feel: "red_heart", person: "smiling_face_with_sunglasses", med: "thermometer", health2: "health_worker", free: "soccer_ball", hol: "party_popper", food: "fork_and_knife_with_plate", fruit: "red_apple", veg: "carrot", drink: "hot_beverage",
  home: "house", furn: "couch_and_lamp", appl: "electric_plug", cloth: "coat", shop: "shopping_cart", city: "cityscape", dir: "world_map", trans: "bus", travel: "luggage", serv: "bank", land: "swan", cult: "performing_arts", hist: "scroll", seas: "sun_behind_small_cloud", nat: "evergreen_tree", plant: "seedling", anim: "bear", bird: "owl", fish: "fish",
  work: "briefcase", prof: "construction_worker", edu: "graduation_cap", fin: "euro_banknote", tech: "laptop", soc: "newspaper", media: "microphone", pol: "classical_building", eco: "office_building", env: "recycling_symbol", law: "balance_scale",
  abst: "light_bulb", verb2: "high_voltage", deriv: "building_construction", discourse: "speaking_head", nuance: "thinking_face", acad: "books", lit: "writing_hand", colloq: "smiling_face_with_smiling_eyes" };
function topicTiles() {
  const by = {}; VOCAB.forEach(w => { const x = by[w.t] = by[w.t] || { n: 0, s: 0 }; x.n++; if (SRS.status("w:" + w.fi) !== "new") x.s++; });
  return `<div class="topics rise d1">${TOPIC_GROUPS.map(([t, ids]) => `<section><h2 class="lbl">${t}</h2><div class="topic-g">${ids.filter(id => by[id]).map(id => `<button class="topic" data-topic="${id}"><img src="img/w/${TOPIC_PIC[id]}.png" alt="" loading="lazy" draggable="false"><span><b>${TOPICS[id]}</b><small>${by[id].n} words${by[id].s ? ` · ${by[id].s} started` : ""}</small></span></button>`).join("")}</div></section>`).join("")}</div>`;
}
route(/^\/learn\/words(?:\/unit\/([\w.]+))?$/, uid => {
  const u = uid && UNIT_BY[uid];
  let list = u ? UNIT_WORDS[u.id] : VOCAB;
  if (!u) list = list.filter(w => (wf.lvl === "all" || w.lvl === wf.lvl) && (wf.t === "all" || w.t === wf.t));
  if (wf.q) { const q = norm(wf.q); list = list.filter(w => norm(w.fi).includes(q) || norm(w.en).includes(q)); }
  if (wf.st !== "all") list = list.filter(w => wf.st === "added" ? w.added : SRS.status("w:" + w.fi) === wf.st);
  const plain = !u && !wf.q && wf.lvl === "all" && wf.t === "all" && wf.st === "all", added = VOCAB.filter(w => w.added).length;
  const shown = list.slice(0, wf.n);
  later(() => { const i = $("#wq"); if (i && wf.q) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } });
  return ph(u ? `Words · ${esc(u.t)}` : "Words", `${list.length.toLocaleString()} words. Tap a card for its forms and examples; add the ones you want into your reviews.`, `<button class="btn pri" data-addwords="${u ? u.id : ""}">${icon("plus")} Add ${Math.min(10, list.filter(w => !SRS.has("w:" + w.fi)).length)} new to review</button>`, `<a href="#/learn">Learn</a> / Words${u ? " / " + u.id : ""}`) +
    `<div class="filters rise">${u ? "" : `<div class="seg" data-wf="lvl">${["all", "A1", "A2", "B1", "B2", "C1", "C2"].map(l => `<button class="${wf.lvl === l ? "on" : ""}" data-v="${l}">${l === "all" ? "All" : l}</button>`).join("")}</div>
      <select class="input" style="width:auto;min-width:180px" data-wf="t"><option value="all">All topics</option>${Object.keys(TOPICS).filter(t => VOCAB.some(w => w.t === t)).map(t => `<option value="${t}" ${wf.t === t ? "selected" : ""}>${TOPICS[t]}</option>`).join("")}</select>`}
      <select class="input" style="width:auto" data-wf="st"><option value="all">Any status</option><option value="new" ${wf.st === "new" ? "selected" : ""}>Not started</option><option value="learning" ${wf.st === "learning" ? "selected" : ""}>Learning</option><option value="known" ${wf.st === "known" ? "selected" : ""}>Known</option><option value="added" ${wf.st === "added" ? "selected" : ""}>Newly added · ${added}</option></select>
      <div class="field" style="max-width:320px"><input class="input" id="wq" placeholder="Search Finnish or English" value="${esc(wf.q)}" data-wf="q"></div></div>
    ${plain ? topicTiles() + `<h2 class="sec">All words</h2>` : !u && wf.t !== "all" ? `<div class="row topic-now rise"><button class="btn sm" data-topic="all">${icon("arr", "s flip")} All topics</button><b>${TOPICS[wf.t]}</b></div>` : ""}
    <div class="grid gauto">${shown.map(wordCard).join("")}</div>
    ${list.length > shown.length ? `<div style="text-align:center;margin-top:18px"><button class="btn" data-more="words">Show more · ${list.length - shown.length} left</button></div>` : ""}
    ${!list.length ? `<div class="empty">No words match. Try another search.</div>` : ""}`;
});

/* ================= PHRASES ================= */
let pf = { cat: "all", lvl: "all", q: "", n: 12, src: "ph", qt: "all" };
/* question sentences, sorted by the kind of question */
const QTYPES = [
  ["what", "What · which", /^(ent[aä]|mik[aä]|mit[aä]s?|mitk[aä]|mink[aä]|millainen|millaista|millaisen)$/],
  ["where", "Where", /^(miss[aä]|mist[aä]s?|mihin|minne|mill[aä]\b.*paikka)$/],
  ["who", "Who", /^(kuka|ket[aä]|kenen|kenelle|kenelt[aä]|keit[aä]|kenet)$/],
  ["when", "When", /^(milloin|koska)$/],
  ["much", "How much · many", /^(paljonko|montako|kuinka-paljon|kuinka-monta|kuinka-kauan|mit[aä]-maksaa)$/],
  ["how", "How", /^(miten|kuinka|mill[aä])$/],
  ["why", "Why", /^(miksi|miks)$/],
  ["polite", "Can you · may I", /^(voi|voisi|saa|saisi|sais|vois)\w*(ko|kö)$/],
  ["yesno", "Yes / no · -ko, -kö", /(ko|kö)$/],
];
function qType(fi) {
  const w = norm(fi).replace(/[^a-zåäö\s-]/g, " ").split(/\s+/).filter(Boolean);
  const pairs = w.map((x, i) => x + "-" + (w[i + 1] || ""));
  for (const [id, , rx] of QTYPES) {
    if (id === "much" ? pairs.some(p => rx.test(p)) || w.some(x => rx.test(x)) : id === "polite" || id === "yesno" ? w.some(x => rx.test(x)) : w.some(x => rx.test(x))) return id;
  }
  return "other";
}
const isQuestion = p => /\?\s*["”»]?\s*$/.test(p.fi);
let QLIST = null;
const questionList = () => QLIST || (QLIST = C.phrases.filter(isQuestion).concat(C.sentences.filter(isQuestion).map(s => Object.assign({}, s, { id: "c" + s.id, sid: "c" + s.id }))).map(p => Object.assign(p, { qt: qType(p.fi) })));
route(/^\/learn\/phrases\/(FI-\d+|FX-\d+|FY-\d+|c\d+)$/, id => {
  const s = sentenceOf(id); if (!s) return ph("Phrase not found", "");
  const o = sentObj(s); o.big = true;
  const u = UNIT_BY[PHRASE_UNIT[id]];
  const sim = C.phrases.filter(p => p.cat === s.cat && p.id !== s.id).slice(0, 4);
  return ph("Phrase", "", "", `<a href="#/learn">Learn</a> / <a href="#/learn/phrases">Phrases</a>${s.cl ? " / " + esc(s.cl) : ""}`) + `<div class="rise d1">${sentenceCard(o)}</div>${u ? `<a class="rc" style="margin-top:12px" href="#/path/${u.id}"><b>${u.id}</b>${esc(u.t)}</a>` : ""}
    ${sim.length ? `<h2 class="sec">More like this</h2><div class="list">${sim.map(p => sentenceRow(p)).join("")}</div>` : ""}`;
});
route(/^\/learn\/phrases(?:\/unit\/([\w.]+))?$/, uid => {
  const u = uid && UNIT_BY[uid];
  let list = u ? UNIT_PHRASES[u.id] : pf.src === "q" ? questionList() : pf.src === "ph" ? C.phrases : C.sentences.map(s => Object.assign({}, s, { id: "c" + s.id, sid: "c" + s.id }));
  if (!u && pf.src === "q" && pf.qt !== "all") list = list.filter(p => p.qt === pf.qt);
  if (!u) list = list.filter(p => (pf.cat === "all" || pf.src !== "ph" || p.cat === pf.cat) && (pf.lvl === "all" || p.lvl === pf.lvl));
  if (pf.q) { const q = norm(pf.q); list = list.filter(p => norm(p.fi).includes(q) || norm(p.en).includes(q)); }
  const shown = list.slice(0, pf.n);
  return ph(u ? `Phrases · ${esc(u.t)}` : "Phrases", "Every phrase shows how it's written, how people actually say it, and the grammar rule behind it. Tap any word.", "", `<a href="#/learn">Learn</a> / Phrases`) +
    `<div class="filters rise">${u ? "" : `<div class="seg" data-pf="src"><button class="${pf.src === "ph" ? "on" : ""}" data-v="ph">Everyday phrases</button><button class="${pf.src === "core" ? "on" : ""}" data-v="core">Grammar sentences</button><button class="${pf.src === "q" ? "on" : ""}" data-v="q">Questions</button></div>
      ${pf.src === "ph" ? `<select class="input" style="width:auto" data-pf="cat"><option value="all">All situations</option>${Object.keys(PHRASE_CATS).map(k => `<option value="${k}" ${pf.cat === k ? "selected" : ""}>${esc(PHRASE_CATS[k])}</option>`).join("")}</select>` : ""}
      <div class="seg" data-pf="lvl">${["all", "A1", "A2", "B1", "B2", "C1", "C2"].map(l => `<button class="${pf.lvl === l ? "on" : ""}" data-v="${l}">${l === "all" ? "All" : l}</button>`).join("")}</div>`}
      <div class="field" style="max-width:300px"><input class="input" placeholder="Search" value="${esc(pf.q)}" data-pf="q"></div></div>
    ${!u && pf.src === "q" ? (() => { const all = questionList(), n = id => all.filter(p => p.qt === id).length, types = QTYPES.concat([["other", "Other"]]).filter(([id]) => n(id));
      return `<div class="filters rise d1" style="margin-top:-6px"><div class="seg qseg" data-pf="qt"><button class="${pf.qt === "all" ? "on" : ""}" data-v="all">All ${all.length}</button>${types.map(([id, t]) => `<button class="${pf.qt === id ? "on" : ""}" data-v="${id}">${t} <span class="dim">${n(id)}</span></button>`).join("")}</div></div>
      <div class="note rise d1" style="margin-bottom:16px">Two ways to ask in Finnish: start with a question word (<b>mikä, missä, kuka, milloin, miten, miksi</b>), or put <b class="k">-ko / -kö</b> on the first word to make a yes/no question: <i>Puhut suomea → Puhut<b class="k">ko</b> suomea?</i> <button class="rc" data-rule="g:kysymykset" style="margin-left:6px">${icon("book", "s")}<b>${GBY.kysymykset ? GBY.kysymykset.lvl + "·" + GBY.kysymykset.n : ""}</b>Asking questions</button></div>`; })() : ""}
    <div class="stack">${shown.map(p => sentenceCard(sentObj(p))).join("")}</div>
    ${list.length > shown.length ? `<div style="text-align:center;margin-top:18px"><button class="btn" data-more="phrases">Show more · ${list.length - shown.length} left</button></div>` : ""}
    ${!list.length ? `<div class="empty">No phrases match.</div>` : ""}`;
});

/* ================= DIALOGUES ================= */
const SIT_CAT = { arki: "Everyday", terveys: "Health", asuminen: "Housing", "työ": "Work", asiointi: "Errands", matkailu: "Getting around", perhe: "Family", opiskelu: "Study", yhteiskunta: "Society" };
function sitCard(s) { return `<a class="tile pad" href="#/learn/dialogues/${s.id}" style="display:flex;flex-direction:column;gap:8px;min-height:140px"><div class="row between"><span class="tg">${SIT_CAT[s.cat] || s.cat}</span>${levelChip(s.lvl)}</div><b style="font-size:17px">${esc(s.te)}</b><span class="muted" style="font-size:13px">${esc(s.tf)}</span></a>`; }
route(/^\/learn\/dialogues$/, () => ph("Dialogues", `${C.situations.length} real situations in Finland, from the supermarket till to a salary negotiation, a Kela appeal and a radio debate. Listen, read the spoken version, then practise your part.`, "", `<a href="#/learn">Learn</a> / Dialogues`) +
  LV.filter(l => C.situations.some(s => s.lvl === l)).map(l => `<h2 class="sec">${levelChip(l)} ${({ A1: "Beginner", A2: "Elementary", B1: "Intermediate", B2: "Upper intermediate", C1: "Advanced", C2: "Mastery" })[l]}</h2><div class="grid gauto">${C.situations.filter(s => s.lvl === l).map(sitCard).join("")}</div>`).join(""));
let dlg = { pu: true, mask: false };
route(/^\/learn\/dialogues\/([\w-]+)$/, id => {
  const s = C.situations.find(x => x.id === id); if (!s) return ph("Dialogue not found", "");
  const me = s.turns[1] ? s.turns[1].w : "B";
  return ph(esc(s.te), esc(s.se), `<div class="row" id="dlgctl" data-sit="${id}">${dlgControls()}</div>`, `<a href="#/learn">Learn</a> / <a href="#/learn/dialogues">Dialogues</a> / ${s.lvl}`) +
    `<div class="filters rise"><button class="btn sm" data-dlg="pu">${dlg.pu ? icon("check", "s") : ""} Spoken forms</button><button class="btn sm ${dlg.mask ? "pri" : ""}" data-dlg="mask">${icon("mic", "s")} Practise my part</button></div>
    <div class="tile pad-l rise d1"><div class="chat">${s.turns.map((t, i) => `<div class="bub ${t.w === me ? "me mine" : "them"} ${dlg.mask && t.w === me ? "masked" : ""}" data-turn="${i}"><div class="who"><span>${esc(t.r)}</span>${spk(t.f)}</div><div class="f">${morphText(t.f)}</div>${dlg.pu && t.pu && norm(t.pu) !== norm(t.f) ? `<div class="pu">${esc(t.pu)} <button class="mini-spk" data-say="${esc(t.pu)}" aria-label="Listen to spoken">${icon("mic")}</button></div>` : ""}<div class="e">${tr(t.e)}</div></div>`).join("")}</div></div>
    ${dlg.mask ? `<p class="dim" style="text-align:center;margin-top:10px;font-size:13px">Say your line out loud, then tap the blurred bubble to check. With Play all, the audio pauses on your lines so you can speak, then reveals them.</p>` : ""}
    ${(s.key || []).length ? `<h2 class="sec">Key phrases</h2><div class="stack">${s.key.map(k => sentenceCard({ fi: k.f, en: k.e, pu: k.pu, lit: k.lit, note: k.ne || k.nf, lvl: s.lvl })).join("")}</div>` : ""}
    ${s.ne ? `<h2 class="sec">Good to know</h2><div class="tile pad muted" style="line-height:1.7">${esc(s.ne)}</div>` : ""}`;
});

/* ================= SPOKEN ================= */
function spCard(p) { return `<a class="tile pad" href="#/learn/spoken/${p.id}" style="display:flex;flex-direction:column;gap:8px;min-height:130px"><span class="tg sp">${icon("mic", "s")} puhekieli</span><b style="font-size:17px">${esc(p.te)}</b><span class="mono sp" style="font-size:13px">${esc((p.pairs || []).slice(0, 3).map(x => x.k + " → " + x.p).join(" · "))}</span></a>`; }
route(/^\/learn\/spoken$/, () => ph(`Spoken <span class="grad">Finnish</span>`, "Written Finnish and spoken Finnish are noticeably different. These lessons show you exactly how, so you can understand people in real life.", "", `<a href="#/learn">Learn</a> / Spoken`) + `<div class="grid gauto">${C.spoken.map(spCard).join("")}</div>`);
route(/^\/learn\/spoken\/([\w-]+)$/, id => {
  const p = SPOKEN_BY[id]; if (!p) return ph("Lesson not found", "");
  return ph(esc(p.te), "", "", `<a href="#/learn">Learn</a> / <a href="#/learn/spoken">Spoken Finnish</a>`) +
    `<div class="chap"><div class="stack"><div class="tile chap-body rise d1"><p>${esc(p.re)}</p></div>
      <div class="tile pad rise d2"><div class="lbl">Written → spoken</div><div class="tblw" style="margin-top:12px"><table class="tbl"><thead><tr><th>Written</th><th>Spoken</th></tr></thead><tbody>${(p.pairs || []).map(x => `<tr><td class="fi">${esc(x.k)} ${spk(x.k)}</td><td class="fi sp">${esc(x.p)} ${spk(x.p)}${enLine(tr(x.e))}</td></tr>`).join("")}</tbody></table></div></div>
      <div class="tile pad rise d3"><div class="lbl">In sentences</div><div class="exl" style="margin-top:12px">${(p.exs || []).map(x => `<div class="exi">${playBtn(x.p, "", { spoken: true, wave: false })}<div><div class="f sp">${esc(x.p)}</div><div class="e">${esc(x.k)} ${spk(x.k)}</div><div class="n">${tr(x.e)}</div></div></div>`).join("")}</div></div></div>
    <aside class="toc"><div class="tile pad"><div class="lbl">All spoken lessons</div><div style="margin-top:8px">${C.spoken.map(s => `<a href="#/learn/spoken/${s.id}" style="${s.id === id ? "color:var(--spoken)" : ""}">${esc(s.te)}</a>`).join("")}</div></div></aside></div>`;
});

/* ================= IDIOMS ================= */
let idf = "all", idTh = "all", idTy = "all";
const ID_TYPE = { idiom: "Idiom", proverb: "Proverb", simile: "Simile", expr: "Expression" };
const ID_TYPE_COL = { idiom: "var(--blue)", proverb: "var(--violet)", simile: "var(--green)", expr: "var(--amber)" };
route(/^\/learn\/idioms(?:\/(\w+))?$/, lvl => {
  if (lvl) { if (LV.includes(lvl)) idf = lvl; else idTh = lvl; }
  const list = C.idioms.filter(i => (idf === "all" || i.lvl === idf) && (idTh === "all" || i.th === idTh) && (idTy === "all" || i.type === idTy))
    .sort((x, y) => lvIdx(x.lvl) - lvIdx(y.lvl));
  const lvls = ["all"].concat(LV.filter(l => C.idioms.some(i => i.lvl === l)));
  return ph("Idioms", `${C.idioms.length} idioms, proverbs, similes and everyday expressions, from A1 to C2, with literal meanings so they stick.`, "", `<a href="#/learn">Learn</a> / Idioms`) +
    `<div class="filters rise"><div class="seg" data-idf>${lvls.map(l => `<button class="${idf === l ? "on" : ""}" data-v="${l}">${l === "all" ? "All levels" : l}</button>`).join("")}</div>
      <div class="seg" data-idty>${["all", "idiom", "proverb", "simile", "expr"].map(t => `<button class="${idTy === t ? "on" : ""}" data-v="${t}">${t === "all" ? "All types" : ID_TYPE[t] + "s"}</button>`).join("")}</div>
      <select class="input" style="width:auto" data-idft><option value="all">All themes</option>${C.idiomThemes.map(t => `<option value="${t[0]}" ${idTh === t[0] ? "selected" : ""}>${esc(t[2])}</option>`).join("")}</select>
      <span class="dim" style="font-size:13px">${list.length} shown</span></div>
    <div class="grid g2">${list.map(i => `<div class="tile pad" style="display:flex;flex-direction:column;gap:8px"><div class="row between"><div class="chips">${levelChip(i.lvl)}<span class="tg" style="color:${ID_TYPE_COL[i.type] || "inherit"}">${ID_TYPE[i.type] || i.type}</span>${i.reg === "col" ? '<span class="tg sp">colloquial</span>' : ""}</div>${playBtn(i.fi, "", { wave: false })}</div>
      <div class="fi-line" style="font-size:22px">${esc(i.fi)}</div>${i.mf ? `<div class="muted" style="font-size:13px;font-style:italic">${esc(i.mf)}</div>` : ""}<div class="mono dim" style="font-size:12px">LIT. ${tr(i.lit)}</div><div>${trH(`${esc(i.en)}${i.eq && i.eq !== i.en ? ` <span class="dim">· ≈ ${esc(i.eq)}</span>` : ""}`)}</div>
      ${i.ex ? `<div class="exr" style="margin-top:4px"><div><b style="font-size:15px">${morphText(i.ex.f)}</b><span>${tr(i.ex.e)}</span></div>${spk(i.ex.f)}</div>` : ""}${i.ne ? `<div class="dim" style="font-size:13px">${twoLines(i.ne)}</div>` : ""}</div>`).join("")}</div>
    ${!list.length ? '<div class="empty">No idioms match these filters.</div>' : ""}`;
});

/* ================= READING ================= */
function readerCard(r) { return `<a class="tile pad" href="#/learn/reading/${r.id}" style="display:flex;flex-direction:column;gap:8px;min-height:140px"><div class="row between">${levelChip(r.lvl)}${(S.texts || {})[r.id] ? `<span class="tg c">${icon("check", "s")} read</span>` : ""}</div><b style="font-size:18px">${esc(r.t || r.tf)}</b><span class="muted" style="font-size:13px">${tr(r.te, "in")}</span>${r.genre ? `<span class="tg" style="align-self:flex-start;margin-top:auto">${esc(r.genre)}</span>` : ""}</a>`; }
const YKI_READ = () => C.yki.reading.map(r => ({ id: "yki-" + r.id, lvl: r.lvl, t: r.tf, te: r.te + " · YKI", text: r.text.split(/\n\n+/), gloss: {}, qs: r.qs.filter(q => q.t === "mc" || !q.t), yki: true }));
route(/^\/learn\/reading$/, () => ph("Reading", "Graded texts from A1 to C2. Tap any word for its meaning and parts. Listen paragraph by paragraph.", "", `<a href="#/learn">Learn</a> / Reading`) +
  LV.filter(l => ADV.readers.some(r => r.lvl === l)).map((l, i) => `<h2 class="sec"${i ? "" : ' style="margin-top:0"'}>${levelChip(l)} ${({ A1: "Beginner", A2: "Elementary", B1: "Intermediate", B2: "Upper intermediate", C1: "Advanced", C2: "Mastery" })[l]}</h2><div class="grid gauto">${ADV.readers.filter(r => r.lvl === l).map(readerCard).join("")}</div>`).join("") + `<h2 class="sec">YKI reading texts</h2><div class="grid gauto">${YKI_READ().map(readerCard).join("")}</div>`);
let READ_GLOSS = {};
route(/^\/learn\/reading\/([\w-]+)$/, id => {
  const r = ADV.readers.find(x => x.id === id) || YKI_READ().find(x => x.id === id); if (!r) return ph("Text not found", "");
  READ_GLOSS = r.gloss || {};
  const tapP = p => esc(p).replace(/[A-Za-zÅÄÖåäöšž-]+/g, w => `<span class="w-tap${READ_GLOSS[w.toLowerCase()] ? " known" : ""}" data-w="${w}">${w}</span>`).replace(/\n/g, "<br>");
  return ph(esc(r.t), tr(r.te), `<div class="row">${playBtn(r.text.join(" "), "Listen to all")}${playBtn(r.text.join(" "), "Slow", { rate: 0.7, wave: false })}</div>`, `<a href="#/learn">Learn</a> / <a href="#/learn/reading">Reading</a> / ${r.lvl}`) +
    `<div class="chap"><article class="tile chap-body reader rise d1">${r.text.map(p => `<div class="row" style="align-items:flex-start;flex-wrap:nowrap;gap:12px"><div style="padding-top:4px">${spk(p)}</div><p>${tapP(p)}</p></div>`).join("")}
      ${(r.qs || []).length ? `<h3>Check your understanding</h3>${r.qs.map((q, i) => `<div class="drill" id="rq-${i}"><div class="q">${esc(q.q)}</div><div class="q-opts">${shuffle((q.opts || []).map((o, j) => [o, j])).map(([o, j]) => `<button class="opt" data-rq="${i}" data-ans="${j}" data-a="${q.a}">${esc(o)}</button>`).join("")}</div>${q.xe ? `<div class="dim hidden" style="margin-top:8px;font-size:13px" data-rqx>${twoLines(q.xe)}</div>` : ""}</div>`).join("")}` : ""}
      <div class="row" style="margin-top:20px"><button class="btn ok" data-readdone="${r.id}">${icon("check")} Done reading</button></div></article>
    <aside class="toc"><div class="tile pad"><div class="lbl">Glossary</div><div style="margin-top:10px;display:grid;gap:6px;font-size:13px">${Object.entries(READ_GLOSS).slice(0, 40).map(([k, v]) => `<div><b>${esc(k)}</b><div class="dim">${trH(twoLines(v.replace(/^\((.* = .*)\)$/, "$1")))}</div></div>`).join("") || `<span class="dim">Tap any word in the text.</span>`}</div></div></aside></div>`;
});

/* ================= TOOLS ================= */
const ALL_INFL = () => C.inflection.nouns.map(x => [x, "noun"]).concat(C.inflection.adjectives.map(x => [x, "adjective"]), C.inflection.verbs.map(x => [x, "verb"]));
const CASE_ORDER = ["nom", "gen", "par", "ine", "ela", "ill", "ade", "abl", "all", "ess", "tra", "abe", "com", "ins"];
const first = v => String(v).split(",")[0];
function coloured(f, cs, num) { f = first(f); let rx = CASE_RX[cs]; if (num === "pl" && cs === "gen") rx = PL_GEN; if (num === "pl" && cs === "par") rx = PL_PAR; if (cs === "nom") rx = num === "pl" ? /(t)$/ : null; const e = endingOf(f, rx); return e && e.length < f.length ? esc(f.slice(0, -e.length)) + `<span class="c">${esc(e)}</span>` : esc(f); }
const vcol = (f, i) => { f = first(f); const e = endingOf(f, PERS_RX[i]); return e && e.length < f.length ? esc(f.slice(0, -e.length)) + `<span class="v">${esc(e)}</span>` : esc(f); };
const alt = v => { const a = String(v).split(","); return a.length > 1 ? ` <span class="dim" style="font-size:12px">· also ${esc(a.slice(1).join(", "))}</span>` : ""; };
const VT_NAME = { 1: "Verb type 1 · -Va/-Vä", 2: "Verb type 2 · -da/-dä", 3: "Verb type 3 · -lla, -nna, -rra, -sta", 4: "Verb type 4 · -ata, -ota, -uta", 5: "Verb type 5 · -ita/-itä", 6: "Verb type 6 · -eta/-etä" };
const POS_NAME = { noun: "Noun", adjective: "Adjective", verb: "Verb" };
const POS_COL = { noun: "var(--green)", adjective: "var(--violet)", verb: "var(--blue)" };
function typeKey(x, kind) { return kind === "verb" ? (x.irr ? "irr" : "v" + x.vt) : "n" + x.kt; }
function typeName(x, kind) {
  if (kind === "verb") return x.irr ? "Irregular verb (type " + x.vt + " pattern)" : VT_NAME[x.vt];
  return `Type ${x.kt} · like ${INFL.NTYPE[x.kt] || x.ty || ""}`;
}
function typeRule(x, kind) { return kind === "verb" ? (x.irr ? "This verb has irregular forms that must be learned on their own." : INFL.VTYPE_RULE[x.vt]) : INFL.NTYPE_RULE[x.kt] || ""; }
function gradeText(x) { return x.gr || ""; }
function siblings(x, kind) { const k = typeKey(x, kind); return ALL_INFL().filter(([y, kd]) => y !== x && typeKey(y, kd) === k && (kind === "verb" ? kd === "verb" : kd !== "verb")).map(([y]) => y).sort((a, b) => (a.gr === x.gr ? 0 : 1) - (b.gr === x.gr ? 0 : 1)); }
function suffixLen(a, b) { let n = 0; while (n < a.length && n < b.length && a[a.length - 1 - n] === b[b.length - 1 - n]) n++; return n; }
function similarWords(w, kindPref) {
  return ALL_INFL().filter(([, k]) => !kindPref || (kindPref === "verb" ? k === "verb" : k !== "verb"))
    .map(([x, k]) => { const same = k === "verb" ? x.vt === INFL.verbType(w) && looksLikeVerb(w) : x.kt === INFL.guessNominal(w) && looksLikeVerb(w) < 2; return [suffixLen(w, x.w) + (same ? 3 : 0) + (x.irr ? -2 : 0), x, k]; })
    .sort((a, b) => b[0] - a[0]).slice(0, 6);
}
/* is the unknown word more likely a verb or a nominal? */
function looksLikeVerb(w) {
  if (/(d[aä]|ll[aä]|nn[aä]|rr[aä]|st[aä]|[aeiouyäö]t[aä])$/.test(w)) return 2;
  if (/(ua|yä|oa|öä|ia|iä|aa|ää)$/.test(w)) return 2;
  if (/(ea|eä)$/.test(w)) return 1; return 0;
}
function predict(w) {
  const vScore = looksLikeVerb(w), out = [];
  const nt = INFL.guessNominal(w), ng = INFL.guessGrade(w, nt);
  const nom = INFL.nominal(w, nt, ng, {});
  const vt = INFL.verbType(w);
  let vg = "";
  if (vt === 1) vg = INFL.guessGrade(w.slice(0, -1), 10) || "";
  else if (vt === 3 || vt === 4 || vt === 6) { // inverse gradation: the weak consonant of the basic form strengthens in the present
    const c = w.slice(0, -2), m = c.match(/([aeiouyäöhlr])(t|k|p|d|v|mm|nn)([aeiouyäö]+[lnrs]?)$/);
    if (m) { const k = m[2]; vg = k === "t" ? "C" : k === "k" ? "A" : k === "p" ? "B" : k === "d" ? "F" : k === "mm" ? "H" : k === "nn" ? "J" : (k === "v" && vt !== 3 ? "E" : ""); if (vt === 3 && !["C", "H", "J"].includes(vg)) vg = ""; }
  }
  if (vScore) out.push({ kind: "verb", x: Object.assign(INFL.verb(w, { vt, g: vg }), { w, vt, en: "", lvl: "", gr: INFL.GRADE_TEXT(vg), predicted: true }) });
  if (vScore < 2 && nom) out.push({ kind: "noun", x: Object.assign(nom, { w, kt: nt, ty: INFL.NTYPE[nt], en: "", lvl: "", gr: INFL.GRADE_TEXT(ng), predicted: true }) });
  return out;
}
const exH = (x, ex) => !ex || (x.predicted && ex.src === "pattern") ? "" : IEX.html(ex);
function inflBody(x, kind) {
  if (kind !== "verb") return `<div class="infl">${["sg", "pl"].map(num => `<div class="tile pad"><div class="lbl">${num === "sg" ? "Singular" : "Plural"}</div><div class="tblw" style="margin-top:10px"><table class="tbl"><tbody>${CASE_ORDER.filter(c => x[num] && x[num][c]).map(c => `<tr><td class="dim" style="font-size:13px">${CASE_LABEL[c]}</td><td class="fi">${coloured(x[num][c], c, num)}${alt(x[num][c])}${exH(x, IEX.nominal(x, kind, num, c))}</td><td>${spk(first(x[num][c]))}</td></tr>`).join("")}</tbody></table></div></div>`).join("")}</div>
    ${x.cmp ? `<div class="tile pad" style="margin-top:14px"><div class="row between"><span class="lbl">Comparison</span><a class="rc" href="#/learn/comparison">All comparison words</a></div><div class="grid g3" style="margin-top:10px;gap:18px">${[["basic", x.w, null], ["comparative · more", x.cmp, "cmp"], ["superlative · most", x.sup, "sup"]].map(([l, v, k]) => { v = v && v.sg ? v.sg.nom : v; return `<div><div class="dim" style="font-size:12px">${l}</div><div class="fi-line">${esc(first(v))} ${spk(first(v))}</div>${k ? exH(x, IEX.comparison(x, k)) : ""}</div>`; }).join("")}</div></div>` : ""}`;
  const T = (t, arr, fn, slot) => `<div class="tile pad"><div class="lbl">${t}</div><div class="tblw" style="margin-top:10px"><table class="tbl"><tbody>${arr.map((f, i) => `<tr><td class="dim" style="font-size:13px">${["minä", "sinä", "hän", "me", "te", "he"][i]}</td><td class="fi">${fn ? fn(f, i) : esc(first(f))}${slot ? exH(x, IEX.verbSlot(x, slot, i)) : ""}</td><td>${spk(first(f))}</td></tr>`).join("")}</tbody></table></div></div>`;
  const neg = ["en", "et", "ei", "emme", "ette", "eivät"], nut = first(x.nut[0]), nutPl = first(x.nut[1]);
  const perf = ["olen " + nut, "olet " + nut, "on " + nut, "olemme " + nutPl, "olette " + nutPl, "ovat " + nutPl];
  const row = (o, slots) => Object.entries(o).map(([k, v], j) => `<tr><td class="dim">${k}</td><td class="fi">${esc(first(v))}${slots ? exH(x, IEX.verbSlot(x, slots[j], 0)) : ""}</td><td>${spk(first(v))}</td></tr>`).join("");
  return `<div class="grid g2">${T("Present", x.pres, vcol, "pres")}${T("Negative", neg.map(n => n + " " + first(x.neg)), null, "neg")}${T("Past", x.past, vcol, "past")}${T("Perfect", perf, null, "perf")}${T("Conditional", x.cond, vcol, "cond")}${T("Potential (formal)", x.pot, null, "pot")}</div>
    <div class="grid g2" style="margin-top:14px"><div class="tile pad"><div class="lbl">Imperative</div><div class="tblw" style="margin-top:10px"><table class="tbl"><tbody>${row({ "sinä!": x.imp[0], "te!": x.imp[3], "let's (formal)": x.imp[2], "let him/her": x.imp[1], "don't (sinä)": "älä " + first(x.neg), "don't (te)": "älkää " + first(x.impn) }, ["imp0", "imp3", "imp2", "imp1", "impn0", "impn3"])}</tbody></table></div></div>
    <div class="tile pad"><div class="lbl">Passive</div><div class="tblw" style="margin-top:10px"><table class="tbl"><tbody>${row({ present: x.pass.pres, negative: "ei " + first(x.pass.neg), past: x.pass.past, perfect: "on " + first(x.pass.tu), conditional: x.pass.cond }, ["ppres", "pneg", "ppast", "pperf", "pcond"])}</tbody></table></div></div>
    <div class="tile pad"><div class="lbl">Infinitives</div><div class="tblw" style="margin-top:10px"><table class="tbl"><tbody>${row({ "basic form": x.inf.i1, "in order to": x.inf.i1l, "while …ing": x.inf.i2, "by …ing (manner)": x.inf.i2i, "is …ing": x.inf.i3ine, "from …ing": x.inf.i3ela, "(going) to …": x.inf.i3ill, "by …ing": x.inf.i3ade, "without …ing": x.inf.i3abe, "the act of": x.inf.i4, "about to": x.inf.i5 }, ["i1", "i1l", "i2", "i2i", "i3ine", "i3ela", "i3ill", "i3ade", "i3abe", "i4", "i5"])}</tbody></table></div></div>
    <div class="tile pad"><div class="lbl">Participles</div><div class="tblw" style="margin-top:10px"><table class="tbl"><tbody>${row({ "present active": x.part.va, "present passive": x.part.tava, "past active": x.part.nut, "past passive": x.part.tu, "agent": x.part.ma, "negative": x.part.maton }, ["va", "tava", "nut", "tu", "ma", "maton"])}</tbody></table></div></div></div>`;
}
function inflHeader(x, kind) {
  const sib = siblings(x, kind).slice(0, 10);
  return `<div class="row between" style="margin:6px 0 14px;align-items:flex-end"><div class="row" style="gap:16px;flex-wrap:nowrap">${x.predicted ? "" : picImg(x.w, "ihpic")}<div><div class="fi-big">${esc(x.w)}</div><div class="muted" style="margin-top:4px">${tr(x.en)}</div></div></div><div class="row" style="gap:10px"><button class="btn sm" data-iextoggle aria-pressed="${localStorage.getItem("taival.iex") !== "off"}">${localStorage.getItem("taival.iex") === "off" ? "Show" : "Hide"} examples</button>${playBtn(x.w)}</div></div>
    <div class="chips" style="margin-bottom:12px"><span class="tg" style="color:${POS_COL[kind]}">${POS_NAME[kind]}</span><span class="tg">${esc(typeName(x, kind))}</span>${gradeText(x) ? `<span class="tg">Gradation ${esc(gradeText(x))}</span>` : `<span class="tg dim">No gradation</span>`}${x.lvl ? levelChip(x.lvl) : ""}${x.predicted ? `<span class="tg" style="color:var(--amber)">Predicted</span>` : ""}</div>
    ${stemsOf(x.w).length ? `<div class="tile pad" style="margin-bottom:14px">${stemBlock(x.w)}</div>` : ""}
    <div class="tile pad" style="margin-bottom:14px"><div class="lbl">The rule for this type</div><p style="margin-top:6px">${esc(typeRule(x, kind))}${gradeText(x) ? ` Consonant gradation ${esc(gradeText(x))}: the strong form appears in open syllables, the weak one in closed syllables (${kind === "verb" ? esc(first(x.pres[2]) + " → " + first(x.pres[0])) : esc(first(x.sg.nom) + " → " + first(x.sg.gen))}).` : ""}</p>
      ${sib.length ? `<div class="lbl" style="margin-top:14px">Other words that follow this pattern</div><div class="chips" style="margin-top:8px">${sib.map(y => `<a class="rc" href="#/tools/inflect/${encodeURIComponent(y.w)}">${esc(y.w)}${y.gr ? ` <b>${esc(y.gr)}</b>` : ""}</a>`).join("")}</div>` : ""}</div>`;
}
function inflBrowser() {
  const all = ALL_INFL(), groups = {};
  all.forEach(([x, k]) => { const key = k === "verb" ? typeKey(x, k) : "n" + x.kt; (groups[key] = groups[key] || { k, x, items: [] }).items.push([x, k]); });
  const nom = Object.keys(groups).filter(k => k[0] === "n").sort((a, b) => +a.slice(1) - +b.slice(1));
  const vb = ["v1", "v2", "v3", "v4", "v5", "v6", "irr"].filter(k => groups[k]);
  const grades = {}; all.forEach(([x, k]) => { if (x.gr) (grades[x.gr] = grades[x.gr] || []).push(x.w); });
  const counts = { noun: all.filter(a => a[1] === "noun").length, adjective: all.filter(a => a[1] === "adjective").length, verb: all.filter(a => a[1] === "verb").length };
  const card = (title, sub, items) => `<div class="tile pad" style="display:flex;flex-direction:column;gap:8px"><div class="row between"><b>${title}</b><span class="tg">${items.length}</span></div><div class="muted" style="font-size:13px">${esc(sub)}</div><div class="chips">${items.slice(0, 12).map(([x, k]) => `<a class="rc" href="#/tools/inflect/${encodeURIComponent(x.w)}" style="${k === "adjective" ? "color:var(--violet)" : ""}">${esc(x.w)}</a>`).join("")}${items.length > 12 ? `<span class="dim" style="font-size:12px">+${items.length - 12}</span>` : ""}</div></div>`;
  return `<div class="grid g3" style="margin-bottom:6px">${["noun", "adjective", "verb"].map(k => `<div class="tile stat"><div class="lbl">${POS_NAME[k]}s</div><div class="num" style="color:${POS_COL[k]}">${counts[k]}</div></div>`).join("")}</div>
    <h2 class="sec">Verbs by type</h2><div class="grid g3">${vb.map(k => card(k === "irr" ? "Irregular verbs" : VT_NAME[k.slice(1)], k === "irr" ? "olla, tehdä, nähdä, käydä, juosta" : INFL.VTYPE_RULE[k.slice(1)], groups[k].items)).join("")}</div>
    <h2 class="sec">Nouns and adjectives by type</h2><p class="muted" style="margin:-6px 0 14px">Types follow the numbering of the Finnish standard dictionary (Kielitoimiston sanakirja). Adjectives are shown in violet.</p>
    <div class="grid g3">${nom.map(k => card(`Type ${k.slice(1)} · ${INFL.NTYPE[k.slice(1)] || ""}`, INFL.NTYPE_RULE[k.slice(1)] || "", groups[k].items)).join("")}</div>
    <h2 class="sec">Consonant gradation</h2><p class="muted" style="margin:-6px 0 14px">k, p and t change between strong and weak forms: katu → kadun, ottaa → otan.</p>
    <div class="grid g3">${Object.entries(grades).sort((a, b) => b[1].length - a[1].length).map(([g, ws]) => `<div class="tile pad"><div class="row between"><b>${esc(g)}</b><span class="tg">${ws.length}</span></div><div class="chips" style="margin-top:10px">${ws.slice(0, 10).map(w => `<a class="rc" href="#/tools/inflect/${encodeURIComponent(w)}">${esc(w)}</a>`).join("")}</div></div>`).join("")}</div>`;
}
function inflSearchResults(q) {
  q = norm(q); if (!q) return [];
  const all = ALL_INFL(), out = [], seen = new Set();
  const push = (x, k, why) => { if (!seen.has(x.w)) { seen.add(x.w); out.push([x, k, why]); } };
  all.forEach(([x, k]) => { if (norm(x.w).startsWith(q)) push(x, k, ""); });
  const f = FORMS.get(q); if (f) f.forEach(h => { const hit = all.find(([x]) => x.w === h.lemma); if (hit) push(hit[0], hit[1], `${q} = ${h.label}`); });
  all.forEach(([x, k]) => { if (norm(x.w).includes(q) || norm(x.en || "").includes(q)) push(x, k, ""); });
  return out.slice(0, 12);
}
route(/^\/tools\/inflect(?:\/(.+))?$/, w => {
  const all = ALL_INFL(); w = w ? w.trim().toLowerCase() : "";
  let hit = w ? all.find(([x]) => x.w === w) : null, body = "", note = "";
  if (w && !hit) { const f = FORMS.get(w); const l = f && f.map(h => all.find(([x]) => x.w === h.lemma)).find(Boolean); if (l) { hit = l; note = `<div class="note" style="margin-bottom:14px"><b>${esc(w)}</b> is a form of <b>${esc(l[0].w)}</b>: ${esc(f[0].label)}.</div>`; } }
  if (hit) body = note + inflHeader(hit[0], hit[1]) + inflBody(hit[0], hit[1]);
  else if (w) {
    const sims = similarWords(w), pred = predict(w);
    body = `<div class="tile pad-l" style="margin-bottom:14px"><div class="lbl" style="color:var(--amber)">Not in the word list</div><div class="fi-big" style="margin-top:8px">${esc(w)}</div>
      <p class="muted" style="margin-top:8px">“${esc(w)}” isn't one of the ${all.length} words with checked tables. Here are words that end the same way and probably follow the same pattern, and a predicted table built from that pattern. Predictions are usually right for regular words, but check them in a dictionary such as Kielitoimiston sanakirja.</p>
      <div class="lbl" style="margin-top:16px">Similar words</div><div class="chips" style="margin-top:8px">${sims.map(([n, x, k]) => `<a class="rc" href="#/tools/inflect/${encodeURIComponent(x.w)}"><b>${POS_NAME[k]}</b>${esc(x.w)} · ${esc(k === "verb" ? "type " + x.vt : "type " + x.kt)}</a>`).join("")}</div></div>
      ${pred.map(p => `<div style="margin-top:22px">${inflHeader(p.x, p.kind)}${inflBody(p.x, p.kind)}</div>`).join("")}`;
  }
  later(() => { const i = $("#iq"); if (i && !w) i.focus(); });
  return backBtn() + ph("Inflector", `Search any word, or a form like <i>kadulla</i>, to see every form with the endings coloured, its word type and the rule it follows. ${all.length} words with full tables.`, "", `<a href="#/learn">Learn</a> / Tools / Inflector`) +
    `<div class="tile pad rise" style="margin-bottom:16px;position:relative"><div class="inrow" style="margin-top:0"><div class="field big"><input id="iq" value="${esc(w)}" placeholder="Search: talo, kadulla, puhua, to speak…" autocomplete="off" spellcheck="false" aria-label="Search for a word"></div><button class="btn pri" style="height:58px" data-iqgo>${icon("search")} Show</button>${w ? `<a class="btn" style="height:58px" href="#/tools/inflect">All types</a>` : ""}</div>
      <div id="iqres" class="list" style="margin-top:10px"></div></div>
    ${body || inflBrowser()}`;
});

const xrayHTML = a => `<div class="xray-out">${a.parts.map(p => `<div class="morph"><b class="${p.k ? ({ case: "c", verb: "v", poss: "p", clit: "k" })[p.k] : ""}">${esc(p.t)}</b><span>${esc(p.k ? (p.label || p.k).split(" · ")[0] : "vartalo")}${p.k ? "" : "<br>stem"}</span></div>`).join(`<div style="align-self:center;color:var(--ink3)">+</div>`)}</div>
  ${(() => { const h = a.hits[0]; if (!h || !stemsOf(h.lemma).length) return ""; const o = stemOfForm(a.word, h.lemma); return `<div class="tile pad" style="margin-top:14px">${o && a.word !== h.lemma.toLowerCase() ? `<p style="margin-bottom:10px"><b>${esc(a.word)}</b> uses the ${esc(o.en)} <b>${esc(o.st)}-</b> of <b>${esc(h.lemma)}</b>.</p>` : ""}${stemBlock(h.lemma)}</div>`; })()}
  <div style="margin-top:18px">${a.hits.length ? a.hits.slice(0, 4).map(h => `<div class="exr"><div><b>${esc(h.lemma)}</b><span>${tr(h.en)} · ${esc(h.label || "")}</span></div>${spk(h.lemma)}</div>`).join("") : `<p class="muted">Not in the dictionary. The split above is a best guess from the endings.</p>`}</div>
  ${a.guess ? `<p class="dim" style="font-size:13px;margin-top:10px">This analysis is a guess based on common endings. Words that happen to end like a case ending (kissa, Helsinki) can fool it.</p>` : ""}`;
route(/^\/tools\/xray(?:\/(.+))?$/, w => {
  const words = w ? String(w).trim().split(/\s+/).filter(Boolean) : [];
  const lx = words.length > 1 ? LEX.get(String(w).trim().toLowerCase()) : null;
  return backBtn() + ph("Word X-ray", "Type any Finnish word or phrase. Taival splits each word into its stem and endings and tells you what each part does.", "", `<a href="#/learn">Learn</a> / Tools / X-ray`) +
    `<div class="tile pad-l rise"><div class="inrow" style="margin-top:0"><div class="field big"><input id="xin" value="${esc(w || "")}" placeholder="talossanikin" autocomplete="off" spellcheck="false"></div><button class="btn pri" style="height:58px" data-xray>${icon("scan")} X-ray</button></div>
      ${lx ? `<p class="muted" style="margin-top:16px"><b>${esc(lx.fi)}</b><br>${tr(lx.en)}</p>` : ""}
      ${words.length ? words.map((x, i) => `${words.length > 1 ? `<div class="lbl" style="margin-top:${i ? 28 : 18}px">Word ${i + 1} · ${esc(x)}</div>` : ""}${xrayHTML(analyze(x))}`).join("") :
      `<div class="chips" style="margin-top:16px">${["talossanikin", "kirjastakaan", "autollammeko", "kaupungissa", "puhuimme", "kahvia"].map(x => `<a class="rc" href="#/tools/xray/${x}">${x}</a>`).join("")}</div>`}</div>`;
});
/* numbers */
const N1 = ["nolla", "yksi", "kaksi", "kolme", "neljä", "viisi", "kuusi", "seitsemän", "kahdeksan", "yhdeksän"];
function numFi(n) {
  n = Math.floor(n); if (n < 10) return N1[n];
  if (n < 20) return n === 10 ? "kymmenen" : N1[n - 10] + "toista";
  if (n < 100) return N1[Math.floor(n / 10)] + "kymmentä" + (n % 10 ? N1[n % 10] : "");
  if (n < 1000) return (n < 200 ? "sata" : N1[Math.floor(n / 100)] + "sataa") + (n % 100 ? numFi(n % 100) : "");
  if (n < 1e6) return (n < 2000 ? "tuhat" : numFi(Math.floor(n / 1000)) + "tuhatta") + (n % 1000 ? " " + numFi(n % 1000) : "");
  if (n < 1e9) return (n < 2e6 ? "miljoona" : numFi(Math.floor(n / 1e6)) + " miljoonaa") + (n % 1e6 ? " " + numFi(n % 1e6) : "");
  return String(n);
}
/* ordinals: every part of a compound ordinal is itself ordinal (sadaskahdeskymmenesviides).
   Inside a multiplier, 1 and 2 take the short forms yhdes / kahdes (kahdestuhannes). */
const ORD_U = ["nollas", "ensimmäinen", "toinen", "kolmas", "neljäs", "viides", "kuudes", "seitsemäs", "kahdeksas", "yhdeksäs"];
const ORD_M = ["", "yhdes", "kahdes", "kolmas", "neljäs", "viides", "kuudes", "seitsemäs", "kahdeksas", "yhdeksäs"];
function ordFi(n, inner = false) {
  n = Math.floor(n);
  if (n < 10) return inner ? (ORD_M[n] || ORD_U[n]) : ORD_U[n];
  if (n === 10) return "kymmenes";
  if (n < 20) return ORD_M[n - 10] + "toista";
  if (n < 100) return ORD_M[Math.floor(n / 10)] + "kymmenes" + (n % 10 ? ordFi(n % 10, inner) : "");
  if (n < 1000) { const h = Math.floor(n / 100); return (h === 1 ? "sadas" : ORD_M[h] + "sadas") + (n % 100 ? ordFi(n % 100, inner) : ""); }
  if (n < 1e6) { const k = Math.floor(n / 1000); return (k === 1 ? "tuhannes" : ordFi(k, true) + "tuhannes") + (n % 1000 ? " " + ordFi(n % 1000, inner) : ""); }
  if (n < 1e9) { const m = Math.floor(n / 1e6); return (m === 1 ? "miljoonas" : ordFi(m, true) + " miljoonas") + (n % 1e6 ? " " + ordFi(n % 1e6, inner) : ""); }
  return String(n) + ".";
}
const ORD = Array.from({ length: 32 }, (_, i) => i ? ordFi(i) : "");
const MONTHS_GEN = ["tammikuun", "helmikuun", "maaliskuun", "huhtikuun", "toukokuun", "kesäkuun", "heinäkuun", "elokuun", "syyskuun", "lokakuun", "marraskuun", "joulukuun"];
let numQ = null;
route(/^\/tools\/numbers$/, () => {
  later(() => { const i = $("#nin"); i && i.dispatchEvent(new Event("input")); });
  const d = new Date(), today = `Tänään on ${MONTHS_GEN[d.getMonth()]} ${ordFi(d.getDate())} päivä.`;
  return ph("Number lab", "Numbers are one of the hardest things to catch in real speech. Convert any number to its cardinal and ordinal form, then train your ear.", "", `<a href="#/learn">Learn</a> / Tools / Numbers`) +
    `<div class="grid g2"><div class="tile pad-l rise d1"><div class="lbl">Convert</div><div class="field big" style="margin-top:12px"><input id="nin" type="number" min="0" max="999999999" value="2026"></div>
      <div class="lbl" style="margin-top:20px">Cardinal · how many</div>
      <div class="fi-big" id="nout" style="margin-top:8px;word-break:break-word"></div><div class="mono sp" id="nsp" style="margin-top:6px"></div><div class="row" style="margin-top:12px" id="nplay"></div>
      <div class="lbl" style="margin-top:22px">Ordinal · which one <span id="nordnum" style="color:var(--ink2)"></span></div>
      <div class="fi-big" id="nord" style="margin-top:8px;word-break:break-word;color:var(--verb)"></div><div class="row" style="margin-top:12px" id="nordplay"></div></div>
    <div class="tile pad-l rise d2"><div class="lbl">Listening drill</div><p class="muted" style="margin:10px 0 16px">Hear a number, type it in digits.</p>
      <div class="row"><select class="input" style="width:auto" id="nmode"><option value="card">Cardinal · kaksikymmentä</option><option value="ord">Ordinal · kahdeskymmenes</option></select>
        <select class="input" style="width:auto" id="nrange"><option value="20">0–20</option><option value="100" selected>0–100</option><option value="1000">0–1 000</option><option value="100000">0–100 000</option></select></div>
      <div class="row" style="margin-top:10px"><button class="btn pri" data-numq>${icon("play")} New number</button><button class="btn" data-numrep>Repeat slowly</button></div>
      <div class="inrow"><div class="field"><input class="input" id="nans" type="number" placeholder="digits"></div><button class="btn" data-numcheck>Check</button></div><div id="nfb"></div></div></div>
    <div class="tile pad rise d3" style="margin-top:14px"><div class="row between"><div class="lbl">Ordinals 1–31 · for dates</div><span class="muted" style="font-size:13px">In writing, an ordinal is a number with a full stop: 4. = neljäs</span></div>
      <div class="chips" style="margin-top:12px">${ORD.slice(1).map((o, i) => `<button class="rc" data-say="${o}"><b>${i + 1}.</b>${o}</button>`).join("")}</div>
      <div class="chips" style="margin-top:10px">${[40, 50, 100, 200, 1000].map(n => `<button class="rc" data-say="${ordFi(n)}"><b>${n}.</b>${ordFi(n)}</button>`).join("")}</div>
      <div class="exr" style="margin-top:14px"><div><b>${esc(today)}</b><span>Today's date, as Finns say it: month in the genitive + ordinal + päivä</span></div>${spk(today)}</div></div>`;
});
function spokenNum(s) { return s.replace(/kymmentä/g, "kyt").replace(/toista/g, "toist").replace(/^yksi/, "yks").replace(/kaksi/g, "kaks").replace(/viisi/g, "viis").replace(/kuusi/g, "kuus").replace(/seitsemän/g, "seittemän").replace(/kahdeksan/g, "kaheksan").replace(/yhdeksän/g, "yheksän"); }

/* ================= YKI ================= */
route(/^\/yki$/, () => ph(`YKI <span class="grad">exam</span> practice`, "Practice for the Finnish National Certificate of Language Proficiency, intermediate level (B1–B2).", "", `<a href="#/learn">Learn</a> / YKI`) +
  `<div class="grid g4">${[["reading", "read", "Reading", C.yki.reading.length], ["listening", "spk", "Listening", C.yki.listening.length], ["writing", "quote", "Writing", C.yki.writing.length], ["speaking", "mic", "Speaking", C.yki.speaking.length]].map(([k, ic, t, n], i) => `<a class="tile pad rise d${i + 1}" href="#/yki/${k}" style="display:flex;flex-direction:column;gap:8px"><span class="ib">${icon(ic)}</span><b style="font-size:17px">${t}</b><span class="muted" style="font-size:13px">${n} tasks</span></a>`).join("")}</div>
  <h2 class="sec">About the exam</h2><div class="tile chap-body">${C.yki.about.map(b => renderBlock(b, LANG(), 0)).join("")}</div>`);
route(/^\/yki\/(reading|listening|writing|speaking)$/, kind => {
  const list = C.yki[kind];
  return ph("YKI · " + kind[0].toUpperCase() + kind.slice(1), "", "", `<a href="#/yki">YKI</a> / ${kind}`) + `<div class="grid gauto">${list.map(t => `<a class="tile pad" href="${kind === "reading" ? "#/learn/reading/yki-" + t.id : "#/yki/" + kind + "/" + t.id}" style="display:flex;flex-direction:column;gap:8px;min-height:120px"><div class="row between">${levelChip(t.lvl)}${t.kind ? `<span class="tg">${esc(t.kind)}</span>` : ""}</div><b>${esc(t.te)}</b><span class="muted" style="font-size:13px">${esc(t.tf)}</span></a>`).join("")}</div>`;
});
route(/^\/yki\/listening\/(\w+)$/, id => {
  const t = C.yki.listening.find(x => x.id === id); if (!t) return ph("Task not found", "");
  return ph(esc(t.te), "Listen up to twice, then answer. Reveal the transcript afterwards.", "", `<a href="#/yki">YKI</a> / <a href="#/yki/listening">Listening</a>`) +
    `<div class="tile pad-l rise"><div class="row">${playBtn(t.script, "Play recording")}${playBtn(t.script, "Slower", { rate: 0.8, wave: false })}<button class="btn" data-reveal="script">${icon("eye")} Transcript</button></div>
    <div class="hidden note" id="script" style="margin-top:16px;white-space:pre-line">${esc(t.script)}</div>
    ${t.qs.map((q, i) => `<div class="drill" id="rq-${i}" style="margin-top:14px"><div class="q">${esc(q.q)}</div>${q.opts ? `<div class="q-opts">${shuffle(q.opts.map((o, j) => [o, j])).map(([o, j]) => `<button class="opt" data-rq="${i}" data-ans="${j}" data-a="${q.a}">${esc(o)}</button>`).join("")}</div>` : ""}${q.xe ? `<div class="dim hidden" style="margin-top:8px;font-size:13px" data-rqx>${twoLines(q.xe)}</div>` : ""}</div>`).join("")}</div>`;
});
route(/^\/yki\/writing\/(\w+)$/, id => {
  const t = C.yki.writing.find(x => x.id === id); if (!t) return ph("Task not found", "");
  const key = "yki-w-" + id;
  return ph(esc(t.te), "", "", `<a href="#/yki">YKI</a> / <a href="#/yki/writing">Writing</a>`) +
    `<div class="chap"><div class="tile pad-l rise"><div class="box key"><span class="lbl">Tehtävä</span>${esc(t.pf)}</div><p class="muted" style="margin-top:12px">${tr(t.pe)}</p>
      <textarea class="input" id="ytext" style="margin-top:16px" data-store="${key}" placeholder="Kirjoita tähän…">${esc(localStorage.getItem(key) || "")}</textarea>
      <div class="row between" style="margin-top:8px"><span class="dim" id="wc">0 words</span><span class="dim">Target: ${esc(t.words || "")}</span></div>
      <div class="row" style="margin-top:16px"><button class="btn" data-reveal="cl">${icon("check")} Checklist</button><button class="btn" data-reveal="model">${icon("eye")} Model answer</button></div>
      <div class="hidden" id="cl" style="margin-top:14px">${(t.checklist || []).map(c => `<div class="exr"><div><b style="font-size:15px">${esc(c.f)}</b><span>${tr(c.e)}</span></div></div>`).join("")}</div>
      <div class="hidden note" id="model" style="margin-top:14px;white-space:pre-line">${esc(typeof t.model === "string" ? t.model : (t.model && (t.model.f || t.model.text)) || "")}</div></div>
    <aside class="toc"><div class="tile pad"><div class="lbl">Tips</div><p class="muted" style="font-size:13px;margin-top:8px">Write first, then open the checklist. Your text is saved in this browser while you work.</p></div></aside></div>`;
});
route(/^\/yki\/speaking\/(\w+)$/, id => {
  const t = C.yki.speaking.find(x => x.id === id); if (!t) return ph("Task not found", "");
  return ph(esc(t.te), "", "", `<a href="#/yki">YKI</a> / <a href="#/yki/speaking">Speaking</a>`) +
    `<div class="chap"><div class="tile pad-l rise"><div class="box key"><span class="lbl">Tehtävä</span>${esc(t.pf)} ${spk(t.pf)}</div><p class="muted" style="margin-top:12px">${tr(t.pe)}</p>
      <div class="row between" style="margin-top:22px"><div><div class="lbl" id="tlabel">Ready</div><div class="timer" id="timer">${t.prep || 60}s</div></div>
      <div class="row"><button class="btn pri" data-yspeak="${t.prep || 60},${t.talk || 90}">${icon("clock")} Start: prepare, then speak</button>${SR ? `<button class="btn" data-ytrans>${icon("mic")} Transcribe me</button>` : ""}</div></div>
      <div class="note hidden" id="ytr" style="margin-top:16px"></div></div>
    <aside class="toc"><div class="tile pad"><div class="lbl">Useful phrases</div>${(t.hints || []).map(h => `<div class="exr"><div><b style="font-size:14px">${esc(h.f)}</b><span>${tr(h.e)}</span></div>${spk(h.f)}</div>`).join("")}</div></aside></div>`;
});

/* ================= ME / PROGRESS ================= */
function cardLabel(id) {
  const [t, ...r] = id.split(":"), k = r.join(":");
  if (t === "w") { const w = LEX.get(k.toLowerCase()); return [k, w ? w.en : ""]; }
  if (t === "s") { const s = sentenceOf(k); return s ? [s.fi, s.en] : [k, ""]; }
  if (t === "g") { const c = GBY[r[0]], d = c && c.drills && c.drills[+r[1]]; return [d ? d.q : id, c ? c.te.split(" — ")[0] : ""]; }
  return [id, ""];
}
function memoryHTML() {
  const fit = S.fit, logN = (S.revlog || []).length, cal = SRS.calibration().filter(b => b.n >= 5);
  const k = fit ? fit.k : 1, gain = fit && fit.loss1 ? (1 - fit.lossK / fit.loss1) * 100 : 0;
  const fitTxt = !fit ? `Taival is using the FSRS-5 defaults. After ${SRS.MIN_FIT} real reviews (you have ${logN}), it fits the model to your own memory.`
    : k > 1.08 ? `Your memories last about <b>${Math.round((k - 1) * 100)}% longer</b> than the average learner's, so your intervals are stretched to match.`
    : k < 0.92 ? `Your memories fade about <b>${Math.round((1 - k) * 100)}% faster</b> than the average learner's, so reviews come a little sooner.`
    : `Your memory closely matches the average learner's model, so intervals stay close to the defaults.`;
  const lc = SRS.leeches(), weak = SRS.weakChapters(6);
  return `<h2 class="sec">Memory model</h2>
  <div class="grid g2"><div class="tile pad rise"><div class="row between"><span class="lbl">Personal fit · FSRS-5</span><span class="tg">${fit ? "k = " + k.toFixed(2) + " · " + fit.n + " reviews" : logN + " / " + SRS.MIN_FIT + " reviews"}</span></div>
      <p class="muted" style="margin-top:10px;font-size:14px;line-height:1.65">${fitTxt}${fit && gain > 0.05 ? ` Prediction error dropped by ${gain.toFixed(1)}% after fitting.` : ""}</p>
      ${cal.length ? `<div class="lbl" style="margin-top:16px">Predicted vs actual recall</div>${cal.map(b => `<div class="mbar"><span class="mono" style="font-size:12px">${Math.round(b.pred * 100)}%</span><div class="pbar"><i style="width:${b.act * 100}%"></i></div><span class="dim" style="font-size:12px;white-space:nowrap">${Math.round(b.act * 100)}% · ${b.n}</span></div>`).join("")}<p class="dim" style="font-size:12px;margin-top:6px">Left: what the model predicted. Bar and right: how often you actually remembered. Close numbers mean the schedule fits you.</p>` : ""}</div>
    <div class="tile pad rise"><div class="row between"><span class="lbl">Grammar mastery · weakest first</span><a class="tg" href="#/learn/grammar" style="text-decoration:none">All chapters</a></div>
      ${weak.length ? weak.map(([c, m]) => `<a class="mbar" href="#/learn/grammar/${c.id}" style="text-decoration:none;color:inherit"><span class="lv-${c.lvl}" style="min-width:64px">${c.lvl}·${c.n}</span><div style="flex:1;min-width:0"><div style="font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(c.te.split(" — ")[0])}</div><div class="pbar" style="margin-top:4px"><i style="width:${m.m * 100}%"></i></div></div><span class="dim" style="font-size:12px;white-space:nowrap">${pct(m.m)}${m.acc != null ? " · " + pct(m.acc) + " right" : ""}</span></a>`).join("")
        : `<p class="muted" style="margin-top:10px;font-size:14px">Study a grammar chapter and do its drills. Each chapter's mastery is the share of its drills you'd recall right now, and the daily session adds extra practice for chapters below 60%.</p>`}</div></div>
  <div class="tile pad rise" style="margin-top:14px"><div class="row between"><span class="lbl">Leeches · forgotten ${SRS.LEECH}+ times</span><span class="tg">${lc.length}</span></div>
    ${lc.length ? `<p class="muted" style="margin-top:8px;font-size:14px">Repeating a leech rarely fixes it. Taival re-teaches these before testing. You can also start one again from scratch, or set it aside for now.</p>${lc.slice(0, 30).map(id => { const c = SRS.get(id), [a, b] = cardLabel(id); return `<div class="set"><div><b>${esc(a)}</b><small>${id[0] === "g" ? esc(b) : tr(b)} · ${c.lapses} lapses${c.susp ? " · set aside" : ""}</small></div><div class="row"><button class="btn sm" data-relearn="${esc(id)}">${icon("refresh", "s")} Learn again</button><button class="btn sm" data-suspend="${esc(id)}">${c.susp ? "Bring back" : "Set aside"}</button></div></div>`; }).join("")}`
      : `<p class="muted" style="margin-top:8px;font-size:14px">No leeches. A card becomes a leech when you forget it ${SRS.LEECH} times in real reviews.</p>`}</div>`;
}
document.addEventListener("click", e => {
  const rl = e.target.closest("[data-relearn]"); if (rl) { SRS.relearn(rl.dataset.relearn); toast("Reset. It'll come back as a new item."); const y = scrollY; render(); scrollTo(0, y); return; }
  const sp = e.target.closest("[data-suspend]"); if (sp) { const c = SRS.get(sp.dataset.suspend); SRS.suspend(sp.dataset.suspend, !c.susp); toast(c.susp ? "Set aside. It won't come up in reviews." : "Back in your reviews."); const y = scrollY; render(); scrollTo(0, y); }
});
route(/^\/me$/, () => {
  const st = SRS.counts(), fc = SRS.forecast(30), mx = Math.max(4, ...fc);
  const hist = []; for (let i = 29; i >= 0; i--) { const d = S.log[dayKey(Date.now() - i * DAY)]; hist.push(d ? d.r : 0); } const hm = Math.max(4, ...hist);
  const totalR = Object.values(S.log).reduce((a, d) => a + (d.r || 0), 0);
  return ph(`Your <span class="grad">progress</span>`, "Everything is stored in this browser. Export a backup now and then.", `<a class="btn" href="#/practice/placement">${icon("target")} Retake placement</a>`) +
    `<div class="grid g4">${[["Streak", streak() + " days", "var(--amber)"], ["Words in memory", st.words, "var(--green)"], ["Known for 3+ weeks", st.known, "var(--blue)"], ["Recall · 30 days", st.n ? Math.round(SRS.recall(30) * 100) + "%" : "—", "var(--violet)"]].map(([l, v, c], i) => `<div class="tile stat rise d${i + 1}"><div class="lbl">${l}</div><div class="num" style="color:${c}">${v}</div></div>`).join("")}</div>
    <div class="tile pad rise" style="margin-top:14px">${colorKey()}</div>
    <div class="grid g2" style="margin-top:14px"><div class="tile pad rise"><div class="row between"><span class="lbl">Reviews per day · last 30 days</span><span class="tg">${totalR} total</span></div><div class="chart" style="margin-top:14px">${hist.map(v => `<i class="g" style="height:${Math.max(1, v / hm * 100)}%" title="${v}"></i>`).join("")}</div><div class="axis"><span>30 days ago</span><span>today</span></div></div>
      <div class="tile pad rise"><div class="row between"><span class="lbl">Reviews ahead · next 30 days</span><span class="tg">${fc.reduce((a, b) => a + b, 0)} due</span></div><div class="chart" style="margin-top:14px">${fc.map(v => `<i style="height:${Math.max(1, v / mx * 100)}%" title="${v}"></i>`).join("")}</div><div class="axis"><span>today</span><span>+30</span></div></div></div>
    <div class="tile pad rise" style="margin-top:14px"><div class="lbl">Mastery by level</div>${LV.map(l => { const us = UNITS.filter(u => u.lvl === l); const p = us.reduce((a, u) => a + unitStats(u).p, 0) / us.length; return `<div class="mbar"><span class="lv-${l}">${l}</span><div class="pbar"><i style="width:${p * 100}%"></i></div><span class="dim">${pct(p)}</span></div>`; }).join("")}</div>
    ${memoryHTML()}
    <h2 class="sec">Settings</h2><div class="tile pad rise">
      ${typeof installHTML === "function" ? installHTML() : ""}
      ${typeof audioOfflineHTML === "function" ? audioOfflineHTML() : ""}
      ${typeof windowBarHTML === "function" ? windowBarHTML() : ""}
      <div class="set"><div><b>Theme</b><small>Dark aurora or light.</small></div><div class="seg" data-set="theme"><button class="${S.settings.theme === "dark" ? "on" : ""}" data-v="dark">Dark</button><button class="${S.settings.theme === "light" ? "on" : ""}" data-v="light">Light</button></div></div>
      <div class="set"><div><b>Animated background</b><small>Northern lights and flowing ribbons of light. Turn off to save battery.</small></div><div class="seg" data-set="bgAnim"><button class="${S.settings.bgAnim !== false ? "on" : ""}" data-v="on">On</button><button class="${S.settings.bgAnim === false ? "on" : ""}" data-v="off">Off</button></div></div>
      <div class="set"><div><b>Daily session</b><small>How long the Start button plans for.</small></div><div class="seg" data-set="minutes">${[5, 10, 15, 20, 30].map(m => `<button class="${S.settings.minutes === m ? "on" : ""}" data-v="${m}">${m} min</button>`).join("")}</div></div>
      <div class="set"><div><b>New items per day</b><small>Words and phrases introduced each day. 10 is a steady pace.</small></div><div class="seg" data-set="newPerDay">${[5, 10, 15, 20, 30].map(m => `<button class="${S.settings.newPerDay === m ? "on" : ""}" data-v="${m}">${m}</button>`).join("")}</div></div>
      <div class="set"><div><b>Target recall</b><small>Higher means more reviews but fewer lapses. 90% is the research-backed default.</small></div><div class="seg" data-set="retention">${[0.85, 0.9, 0.95].map(m => `<button class="${S.settings.retention === m ? "on" : ""}" data-v="${m}">${Math.round(m * 100)}%</button>`).join("")}</div></div>
      <div class="set"><div><b>English translations</b><small>Hidden until you tap them, or always shown. The EN button at the top and the E key do the same.</small></div><div class="seg" data-set="en"><button class="${enHidden() ? "on" : ""}" data-v="hide">Tap to show</button><button class="${enHidden() ? "" : "on"}" data-v="show">Always show</button></div></div>
      <div class="set"><div><b>Sentence display</b><small>Default view for sentence cards.</small></div><div class="seg" data-set="gloss"><button class="${S.settings.gloss === "all" ? "on" : ""}" data-v="all">Full</button><button class="${S.settings.gloss === "nog" ? "on" : ""}" data-v="nog">No gloss</button><button class="${S.settings.gloss === "clean" ? "on" : ""}" data-v="clean">Written only</button></div></div>
      <div class="set"><div><b>Speech speed</b><small>Normal speed for all audio.</small></div><div class="seg" data-set="rate">${[0.8, 0.95, 1.1].map(m => `<button class="${S.settings.rate === m ? "on" : ""}" data-v="${m}">${m === 0.8 ? "Slower" : m === 0.95 ? "Normal" : "Faster"}</button>`).join("")}</div></div>
      <div class="set"><div><b>Voice</b><small>${esc(voiceNote())}</small></div><div class="row"><div class="seg" data-set="voiceGender"><button class="${(S.settings.voiceGender || "female") === "female" ? "on" : ""}" data-v="female">Female</button><button class="${S.settings.voiceGender === "male" ? "on" : ""}" data-v="male">Male</button></div>${VOICES.length > 1 ? `<select class="input" style="width:auto" data-setvoice><option value="">Best available</option>${VOICES.map(v => `<option value="${esc(v.name)}" ${S.settings.voice === v.name ? "selected" : ""}>${esc(v.name.replace(/^Microsoft |^Google /, "").replace(/ - Finnish.*$/, ""))}${voiceGender(v) ? " · " + voiceGender(v) : ""}</option>`).join("")}</select>` : ""}<button class="btn sm" data-say="Hei! Tervetuloa oppimaan suomea.">Test</button></div></div>
      <div class="set"><div><b>Backup</b><small>Download or restore all your progress as a file.</small></div><div class="row"><button class="btn sm" data-export>${icon("download", "s")} Export</button><label class="btn sm" style="cursor:pointer">${icon("upload", "s")} Import<input type="file" accept=".json" data-import hidden></label><button class="btn sm danger" data-reset>Reset</button></div></div></div>`;
});

/* ================= SITE MENU, FOOTER, LEGAL ================= */
const COPY_YEAR = "2026", COPY_HOLDER = "Ishtiak Ahmed", COPY_MAIL = "ahmedishtiak293@gmail.com", APP_NAME = "Taival";
const SITE_MENU = [
  ["Start", [["Today", "#/today", "home"], ["Your path A0–C2", "#/path", "path"], ["Practice", "#/practice", "bolt"], ["Play: word games", "#/play", "game"], ["Daily session", "#/practice/session", "play"], ["Placement test", "#/practice/placement", "target"], ["Listening sprint", "#/practice/listening", "spk"]]],
  ["Learn", [["Grammar", "#/learn/grammar", "book"], ["Words", "#/learn/words", "cards"], ["Phrases", "#/learn/phrases", "quote"], ["Comparison", "#/learn/comparison", "layers"], ["Dialogues", "#/learn/dialogues", "chat"], ["Spoken Finnish", "#/learn/spoken", "mic"], ["Reading", "#/learn/reading", "read"], ["Idioms", "#/learn/idioms", "star"], ["Finland", "#/learn/finland", "globe"], ["All learning", "#/learn", "grid"]]],
  ["Tools and exam", [["Inflector", "#/tools/inflect", "layers"], ["Word X-ray", "#/tools/xray", "scan"], ["Number lab", "#/tools/numbers", "hash"], ["YKI exam practice", "#/yki", "exam"]]],
  ["You", [["Progress", "#/me", "chart"], ["Settings and backup", "#/me", "gear"], ["Copyright and terms", "#/legal", "eye"]]]
];
function menuHTML() {
  const here = "#" + CUR;
  return `<div class="brand" style="font-size:20px"><div class="mark"></div>taival</div>
    <p class="muted" style="font-size:13px;margin-top:8px">Every part of the course. Tip: press <kbd>Ctrl K</kbd> or <kbd>/</kbd> to search.</p>
    ${SITE_MENU.map(([sec, items]) => `<div class="menu-sec"><div class="lbl">${sec}</div><div class="menu-grid">${items.map(([t, h, ic]) => `<a class="mi${here === h ? " on" : ""}" href="${h}" data-menulink>${icon(ic, "s")}${esc(t)}</a>`).join("")}</div></div>`).join("")}
    <div class="row" style="margin-top:24px"><button class="btn sm" id="themeBtn2">${icon(S.settings.theme === "dark" ? "sun" : "moon", "s")} ${S.settings.theme === "dark" ? "Light mode" : "Dark mode"}</button><button class="btn sm" id="enBtn2">${icon("eye", "s")} ${enHidden() ? "Show all English" : "Hide English"}</button></div>
    <p class="dim" style="font-size:12px;margin-top:20px">© ${COPY_YEAR} ${esc(COPY_HOLDER)}. All rights reserved.</p>`;
}
function footerHTML() {
  const col = i => `<div><h4>${SITE_MENU[i][0]}</h4>${SITE_MENU[i][1].map(([t, h]) => `<a href="${h}">${esc(t)}</a>`).join("")}</div>`;
  return `<div class="foot-cols"><div><div class="brand" style="font-size:16px"><div class="mark" style="width:24px;height:24px;border-radius:8px"></div>taival</div><p style="margin-top:10px;max-width:300px;line-height:1.6">A Finnish course from your first sound to C2, built on spaced repetition, colour-coded grammar and spoken Finnish.</p></div>${col(0)}${col(1)}${col(2)}${col(3)}</div>
    <div class="foot-bottom"><span>© ${COPY_YEAR} ${esc(COPY_HOLDER)} · ${APP_NAME}. All rights reserved.</span><span>Independent study material. Not affiliated with YKI, the Finnish National Agency for Education or any authority. <a href="#/legal">Copyright and terms</a></span></div>`;
}
route(/^\/legal$/, () => {
  const lang = LANG(), t = (f, e) => esc(lang === "f" ? f : e);
  const sec = (nf, ne, ps) => `<section class="tile pad-l legal rise" style="margin-top:14px"><h2>${t(nf, ne)}</h2>${ps.map(([f, e]) => `<p>${t(f, e)}</p>`).join("")}</section>`;
  return `<div class="ph rise"><div><div class="crumbs">${t("Oikeudelliset tiedot", "Legal")}</div><h1>${t("Tekijänoikeus ja ehdot", "Copyright and terms")}</h1><p>${t("Päivitetty 4. joulukuuta 2026.", "Last updated 4 December 2026.")}</p></div>
      <div class="seg" data-explain><button class="${lang === "e" ? "on" : ""}" data-v="e">English</button><button class="${lang === "f" ? "on" : ""}" data-v="f">Suomeksi</button></div></div>
    <div class="box key rise"><span class="lbl">${t("Tekijänoikeus", "Copyright")}</span><div style="font:600 17px var(--fs)">© ${COPY_YEAR} ${esc(COPY_HOLDER)}. ${t("Kaikki oikeudet pidätetään.", "All rights reserved.")}</div></div>` +
    sec("Käyttöoikeus", "Permitted use", [
      ["Tämä sivusto ja sen sisältö – tekstit, kieliopin selitykset, harjoitukset, sanastot, dialogit, lukutekstit ja ohjelmakoodi – ovat tekijänoikeudella suojattuja.", "This site and everything in it — the text, grammar explanations, exercises, word lists, dialogues, reading texts and the code itself — are protected by copyright."],
      ["Saat käyttää sivustoa maksutta omaan opiskeluusi ja opetukseesi. Sisällön kopiointi, levittäminen, julkaiseminen uudelleen, muokkaaminen tai kaupallinen käyttö ilman kirjallista lupaa ei ole sallittua.", "You're welcome to use the site for your own study and teaching, at no cost. Copying, redistributing, republishing, adapting or making commercial use of the content requires written permission from the copyright holder."]
    ]) +
    sec("Vastuuvapauslauseke", "Disclaimer", [
      ["Sivusto on tarkoitettu opiskelumateriaaliksi. Sisältö on laadittu huolella, mutta virheitä voi silti olla, eikä sisällön oikeellisuudesta, täydellisyydestä tai ajantasaisuudesta anneta takuuta. Sisältö tarjotaan sellaisenaan.", "This site is study material. The content has been prepared with care, but it may still contain errors, and no guarantee is given that it is accurate, complete or up to date. It is provided as is, without warranty of any kind."],
      ["Sivusto ei korvaa opettajaa, oppikirjaa, virallista ohjeistusta eikä oikeudellista tai viranomaisneuvontaa. Tekijä ei vastaa vahingosta, joka aiheutuu sivuston käytöstä tai siihen luottamisesta.", "It is not a substitute for a teacher, a textbook, official guidance, or legal or administrative advice. The author accepts no liability for any loss arising from the use of the site or from reliance on it."],
      ["Taival arvioi tasosi ja muistisi automaattisesti. Arviot ovat suuntaa antavia eivätkä virallisia todistuksia kielitaidosta.", "Taival estimates your level and memory automatically. These estimates are indicative only and are not official certificates of language proficiency."],
      ["Puhe tuotetaan laitteesi puhesynteesillä, joten ääntäminen voi poiketa luonnollisesta puheesta. Puheentunnistus on suuntaa antava.", "Audio is produced by your device's speech synthesis, so pronunciation may differ from natural speech. Speech recognition feedback is indicative only."]
    ]) +
    sec("Riippumattomuus ja kolmannet osapuolet", "Independence and third parties", [
      ["Sivusto on riippumaton yksityinen hanke. Se ei ole minkään viranomaisen, oppilaitoksen tai tutkinnon järjestäjän tuottama, hyväksymä tai tukema.", "This is an independent, privately made project. It is not produced, approved or endorsed by, or otherwise connected with, any authority, educational institution or examination body."],
      ["Yleiset kielitutkinnot (YKI) ovat Opetushallituksen vastuulla ja Jyväskylän yliopiston toteuttamia. Tämän sivuston YKI-harjoitukset ovat epävirallisia, tätä sivustoa varten kirjoitettuja tehtäviä, eivät virallisia koetehtäviä. Tarkista ajantasaiset tiedot kokeen järjestäjältä.", "The National Certificates of Language Proficiency (YKI) are the responsibility of the Finnish National Agency for Education and are run by the University of Jyväskylä. The YKI practice here is unofficial and was written for this site; it is not real examination material. Always check current details with the examination organiser."],
      ["Dialogeissa ja teksteissä mainitaan todellisia organisaatioita, kuten Kela, HSL, DVV ja TE-palvelut, jotta tilanteet olisivat aitoja. Nimet ja tavaramerkit kuuluvat omistajilleen, eikä mainitseminen tarkoita yhteyttä tai hyväksyntää. Käytännöt, hinnat ja säännöt muuttuvat – tarkista ne virallisista lähteistä.", "Real organisations such as Kela, HSL, DVV and the employment services are named in dialogues and texts so the situations feel real. Those names and marks belong to their owners, and mentioning them implies no connection or endorsement. Procedures, prices and rules change, so check them with the official source before relying on them."],
      ["Sivusto käyttää avoimen lähdekoodin FSRS-kertausalgoritmia (Open Spaced Repetition) sekä Google Fontsin kirjasimia Unbounded, Geist ja Geist Mono, jotka on lisensoitu SIL Open Font License -lisenssillä.", "The site uses the open-source FSRS spaced-repetition algorithm (Open Spaced Repetition) and the typefaces Unbounded, Geist and Geist Mono from Google Fonts, licensed under the SIL Open Font License."],
      ["Sanojen kuvat ovat Microsoftin Fluent Emoji -kokoelmasta (© Microsoft Corporation), joka on lisensoitu MIT-lisenssillä. Lisenssiteksti on tiedostossa img/w/LICENSE.txt.", "Word pictures come from Fluent Emoji by Microsoft (© Microsoft Corporation), licensed under the MIT License. The licence text is in img/w/LICENSE.txt."]
    ]) +
    sec("Yksityisyys", "Privacy", [
      ["Sivusto ei kerää käyttäjätietoja. Tilejä, analytiikkaa, seurantaa tai evästeitä ei ole, eikä palvelimelle lähetetä mitään.", "The site collects nothing about you. There are no accounts, analytics, tracking or cookies, and nothing you do is sent to a server."],
      ["Edistymisesi tallentuu vain selaimesi omaan muistiin (localStorage). Jos tyhjennät selaimen tiedot, edistyminen katoaa – vie se tiedostoon kohdasta Me › Varmuuskopio.", "Your progress is stored only in your own browser (local storage). Clearing your browser data erases it, so export a backup from Me › Backup if you want to keep it."],
      ["Kirjasimet ladataan Google Fontsista, joten selaimesi ottaa yhteyden Googlen palvelimeen sivua avatessa. Puhe tuotetaan selaimen tai käyttöjärjestelmän puhesynteesillä; jotkin selaimet käsittelevät osan äänistä tai puheentunnistuksesta omilla palvelimillaan.", "The typefaces load from Google Fonts, so your browser contacts a Google server when the page opens. Speech is produced by your browser or operating system; some browsers process certain voices, and speech recognition, on their own servers."]
    ]) +
    sec("Yhteystiedot", "Contact", [
      ["Palaute, virheilmoitukset ja lupapyynnöt: " + COPY_MAIL, "Feedback, error reports and permission requests: " + COPY_MAIL]
    ]);
});
