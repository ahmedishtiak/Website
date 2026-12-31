/* Taival practice: daily session, exercises, checkpoint, placement */
"use strict";
let SES = null;
const GRADE_NAMES = ["Again", "Hard", "Good", "Easy"];

/* ---------- hub ---------- */
route(/^\/practice$/, () => {
  const due = SRS.dueCount(), u = currentUnit();
  return ph(`Practice`, "One button does it all: the daily session mixes reviews, new material, grammar, listening and speaking. Or pick something specific.") +
    `<div class="grid g2"><a class="tile pad-l rise d1" href="#/practice/session" style="min-height:220px;display:flex;flex-direction:column;justify-content:space-between">
      <div><span class="lbl">Recommended</span><div style="font:800 30px/1.05 var(--fd);letter-spacing:-.04em;margin-top:10px">Daily session</div><p class="muted" style="margin-top:8px">${S.settings.minutes} minutes · ${due} due · new items from ${u.id}</p></div>
      <span class="gbtn" style="align-self:flex-start"><span>${icon("play")} Start</span></span></a>
    <div class="grid" style="gap:14px">
      <a class="tile pad rise d2 row between" href="#/practice/review" style="flex-wrap:nowrap"><div><b>Reviews only</b><div class="muted" style="font-size:13px">${due} cards due today</div></div>${icon("refresh")}</a>
      <a class="tile pad rise d3 row between" href="#/practice/unit/${u.id}" style="flex-wrap:nowrap"><div><b>Study unit ${u.id}</b><div class="muted" style="font-size:13px">${esc(u.t)}</div></div>${icon("bolt")}</a>
      <a class="tile pad rise d4 row between" href="#/practice/check/${u.id}" style="flex-wrap:nowrap"><div><b>Checkpoint ${u.id}</b><div class="muted" style="font-size:13px">12 questions · pass at 80%</div></div>${icon("target")}</a>
      <a class="tile pad rise d5 row between" href="#/play" style="flex-wrap:nowrap"><div><b>Play: word games</b><div class="muted" style="font-size:13px">Flashcards, crossword, word search, memory and more</div></div>${icon("game")}</a>
      <a class="tile pad rise d5 row between" href="#/practice/listening" style="flex-wrap:nowrap"><div><b>Listening sprint</b><div class="muted" style="font-size:13px">10 sentences, type what you hear</div></div>${icon("spk")}</a>
      <a class="tile pad rise d6 row between" href="#/practice/placement" style="flex-wrap:nowrap"><div><b>Placement test</b><div class="muted" style="font-size:13px">Find your level in about 5 minutes</div></div>${icon("path")}</a></div></div>
    <div class="tile pad rise" style="margin-top:14px"><div class="lbl">How Taival schedules your memory</div><p class="muted" style="margin-top:8px;font-size:14px;line-height:1.7">Taival uses FSRS-5, a modern spaced-repetition model, and then fits it to your own reviews. Each card has a stability (how long you'll remember it) and a difficulty. Every answer updates both, and the next review is set for when your recall would drop to your target (${Math.round(S.settings.retention * 100)}%). Exercises get harder as a card gets stronger: recognition first, then typing, then listening. New items are interleaved with reviews, because mixing topics produces stronger long-term memory than practising one thing at a time.</p></div>`;
});

/* ---------- session boot ---------- */
function startSession(queue, opts = {}) {
  SES = { q: queue, i: 0, n: 0, ok: 0, t0: Date.now(), title: opts.title || "Daily session", requeued: new Set(), mode: opts.mode || "srs", results: [], onEnd: opts.onEnd };
  if (!queue.length) { $("#main").innerHTML = emptySession(); return; }
  renderItem();
}
function emptySession() {
  return `<div class="focus"><div class="tile done-hero rise"><div class="big grad">All caught up.</div><p class="muted" style="margin-top:12px">Nothing is due right now and you've reached today's new-item limit. That's the plan working.</p>
    <div class="row" style="justify-content:center;margin-top:20px"><a class="btn" href="#/learn">Explore lessons</a><a class="btn pri" href="#/practice/unit/${currentUnit().id}">Learn more from ${currentUnit().id}</a></div></div></div>`;
}
route(/^\/practice\/session(?:\/(\d+))?$/, m => { later(() => startSession(buildSession(m ? +m : S.settings.minutes))); return `<div class="focus"><div class="tile pcard"></div></div>`; });
route(/^\/practice\/review$/, () => { later(() => startSession(buildSession(S.settings.minutes, { reviewOnly: true }), { title: "Reviews" })); return ""; });
route(/^\/practice\/unit\/([\w.]+)$/, id => {
  const u = UNIT_BY[id];
  later(() => {
    const q = [];
    UNIT_WORDS[u.id].filter(w => !SRS.has("w:" + w.fi)).slice(0, 7).forEach(w => q.push({ id: "w:" + w.fi, ex: "intro", isNew: true }));
    UNIT_PHRASES[u.id].filter(p => !SRS.has("s:" + (p.sid || p.id))).slice(0, 3).forEach(p => q.push({ id: "s:" + (p.sid || p.id), ex: "intro-s", isNew: true }));
    u.g.forEach(ch => (GBY[ch] && GBY[ch].drills || []).forEach((d, i) => { const id = `g:${ch}:${i}`; if (!SRS.has(id) && q.filter(x => x.ex === "drill").length < 4) q.push({ id, ex: "drill", isNew: true }); }));
    const rev = SRS.due().filter(id => resolvable(id) && (id.startsWith("w:") && WORD_UNIT[id.slice(2)] === u.id)).slice(0, 10).map(id => ({ id, ex: exerciseFor(id, false) }));
    startSession(shuffle(rev).concat(q), { title: "Unit " + u.id });
  });
  return "";
});
route(/^\/practice\/listening$/, () => {
  later(() => {
    const known = Object.keys(S.cards).filter(id => id.startsWith("s:") && SRS.status(id) !== "new").map(id => id.slice(2));
    const pool = known.length >= 10 ? known : known.concat((UNIT_PHRASES[currentUnit().id] || []).map(p => p.sid || p.id));
    startSession(pickN(pool.filter(id => sentenceOf(id)), 10).map(id => ({ id: "x:dict:" + id, ex: "listen-sent", extra: true })), { title: "Listening sprint" });
  });
  return "";
});

/* ---------- item rendering ---------- */
function itemData(it) {
  const [type, ...rest] = it.id.split(":");
  if (type === "w") return { w: LEX.get(rest.join(":").toLowerCase()) };
  if (type === "s") return { s: sentenceOf(rest.join(":")) };
  if (type === "g") { const c = GBY[rest[0]]; return { c, d: c.drills[+rest[1]] }; }
  if (type === "x") return { s: sentenceOf(rest.slice(1).join(":")) };
  return {};
}
function shell(type, body, opts = {}) {
  const p = SES.q.length ? SES.i / SES.q.length : 0, it = CUR_ITEM && CUR_ITEM.it;
  const tag = it && it.leech && !/^intro/.test(it.ex) ? ` <span class="tg" style="color:var(--amber)" title="Forgotten ${SRS.LEECH}+ times: re-taught before it's tested">leech · re-learn</span>` : it && it.weak ? ` <span class="tg" style="color:var(--violet)" title="Extra practice from your weakest grammar chapter. Doesn't change your schedule.">weak spot</span>` : "";
  return `<div class="focus"><div class="row between rise"><div class="lbl">${esc(SES.title)} · ${SES.i + 1} of ${SES.q.length} · ${type}${tag}</div><div class="row"><span class="tg c">${SES.ok}/${SES.n}</span><a class="ib sm" href="#/today" aria-label="End session">${icon("x")}</a></div></div>
    <div class="sbar rise"><i style="width:${p * 100}%"></i></div><div class="tile pcard rise d1" id="pcard">${body}</div>
    ${opts.foot ? `<p class="dim" style="text-align:center;font-size:13px;margin-top:14px">${opts.foot}</p>` : ""}</div>`;
}
let CUR_ITEM = null;
function renderItem() {
  if (SES.i >= SES.q.length) return endSession();
  const it = SES.q[SES.i]; CUR_ITEM = { it, t0: Date.now(), hints: 0, answered: false, grade: 0 };
  const d = itemData(it);
  if ((it.id.startsWith("w:") && !d.w) || ((it.id.startsWith("s:") || it.id.startsWith("x:")) && !d.s) || (it.id.startsWith("g:") && !d.d)) { SES.i++; return renderItem(); }
  // exercise types built for one kind of item must never be given another kind
  if (d.s && !d.w && /^(mc|mc-rev|listen-mc|type|dictate|intro)$/.test(it.ex)) it.ex = it.ex === "dictate" ? "listen-sent" : it.ex === "intro" ? "intro-s" : "order";
  if (d.w && /^(order|cloze|listen-sent|shadow|intro-s)$/.test(it.ex)) it.ex = "mc";
  const fn = EX[it.ex] || EX.mc;
  let html;
  try { html = fn(d, it); } catch (err) { console.error("Skipped item", it, err); SES.i++; return renderItem(); }
  $("#main").innerHTML = html;
  const inp = $("#pin"); if (inp) setTimeout(() => inp.focus(), 60);
  if (it.ex === "listen-mc" || it.ex === "dictate" || it.ex === "listen-sent") setTimeout(() => { const b = $("[data-autoplay]"); b && b.click(); }, 350);
  if (it.ex === "intro") setTimeout(() => say(d.w.fi), 300);
}
const optBtns = (opts, correct, attr = "data-pick") => `<div class="q-opts">${opts.map((o, j) => `<button class="opt" ${attr}="${j}" data-correct="${o === correct ? 1 : 0}"><kbd>${j + 1}</kbd>${esc(o)}</button>`).join("")}</div>`;
function distractors(w, field, n = 3) {
  const same = VOCAB.filter(x => x !== w && x.t === w.t && x[field] !== w[field]);
  const pool = (same.length >= n ? same : same.concat(VOCAB.filter(x => x !== w && x.lvl === w.lvl))).map(x => x[field]);
  return pickN([...new Set(pool)].filter(x => x !== w[field]), n);
}
const EX = {
  intro: ({ w }) => {
    const a = analyze(w.fi);
    return shell(CUR_ITEM.it.leech ? "re-learn" : "new word", `<div class="ptype">${CUR_ITEM.it.leech ? `<span class="tg" style="color:var(--amber)">${icon("refresh", "s")} Re-learn: look closely, say it, picture it</span>` : `<span class="tg c">${icon("plus", "s")} New</span>`}${levelChip(w.lvl)}</div>
      <div class="flash">${picImg(w.fi, "intropic")}<div class="big">${esc(w.fi)}</div><div class="muted" style="font-size:20px;margin-top:12px">${tr(w.en)}</div>${stemChips(w.fi) ? `<div style="margin-top:12px">${stemChips(w.fi)}</div>` : ""}<div class="row" style="justify-content:center;margin-top:16px">${playBtn(w.fi, "Listen")}${playBtn(w.fi, "Slow", { rate: 0.6, wave: false })}</div></div>
      ${w.exf ? `<div class="exr"><div><b>${morphText(w.exf)}</b><span>${tr(w.exe)}</span></div>${spk(w.exf)}</div>` : ""}
      <div class="row" style="justify-content:center;margin-top:24px"><button class="btn pri" data-next-intro style="height:50px;padding:0 28px">Got it · test me <kbd style="background:transparent;color:inherit;border-color:rgba(127,127,127,.4)">↵</kbd></button></div>`, { foot: "Say it out loud once. Producing a word, not just seeing it, makes it stick." });
  },
  "intro-s": ({ s }) => shell(CUR_ITEM.it.leech ? "re-learn" : "new phrase", `<div class="ptype">${CUR_ITEM.it.leech ? `<span class="tg" style="color:var(--amber)">${icon("refresh", "s")} Re-learn this phrase</span>` : `<span class="tg c">${icon("plus", "s")} New phrase</span>`}</div><div style="margin:-10px -12px 0">${sentenceCard(Object.assign(sentObj(s), { big: true }), { noSeg: true }).replace('class="tile sc', 'class="sc')}</div>
      <div class="row" style="justify-content:center;margin-top:10px"><button class="btn pri" data-next-intro style="height:50px;padding:0 28px">Got it · test me <kbd style="background:transparent;color:inherit;border-color:rgba(127,127,127,.4)">↵</kbd></button></div>`, { foot: "Tap any word to see its parts. Listen to the spoken version too." }),
  mc: ({ w }) => { const opts = shuffle([w.en].concat(distractors(w, "en"))); return shell("meaning", `<div class="ptype"><span class="lbl">What does it mean?</span>${playBtn(w.fi)}</div><div class="prompt">${esc(w.fi)}</div>${optBtns(opts, w.en)}<div id="pfb"></div>`); },
  "listen-mc": ({ w }) => { const opts = shuffle([w.en].concat(distractors(w, "en"))); return shell("listening", `<div class="ptype"><span class="lbl">Listen. What does it mean?</span></div><div class="flash"><button class="play" data-say="${esc(w.fi)}" data-autoplay style="height:64px;padding:0 22px 0 8px;font-size:16px"><span class="o" style="width:48px;height:48px">${icon("play")}</span>Play again${WAVE}</button></div>${optBtns(opts, w.en)}<div id="pfb"></div>`); },
  "mc-rev": ({ w }) => { const opts = shuffle([w.fi].concat(distractors(w, "fi"))); return shell("recall", `<div class="ptype"><span class="lbl">Which is the Finnish word?</span>${levelChip(w.lvl)}</div><div class="prompt md">${esc(w.en)}</div>${optBtns(opts, w.fi)}<div id="pfb"></div>`); },
  type: ({ w }) => shell("type it", `<div class="ptype"><span class="lbl">Write it in Finnish</span><span class="tg">${esc(TOPICS[w.t] || w.t)}</span></div><div class="prompt md">${esc(w.en)}</div>
    <div class="inrow"><div class="field big"><input id="pin" autocomplete="off" spellcheck="false" placeholder="suomeksi…"></div><button class="btn pri" style="height:58px" data-check>Check ↵</button></div>
    <div class="row" style="margin-top:8px">${["ä", "ö"].map(c => `<button class="btn sm" data-ins="${c}">${c}</button>`).join("")}<button class="btn sm" data-hint>${icon("bulb", "s")} Hint · H</button></div>${hintsHTML(["First letter: " + w.fi[0], "Pattern: " + w.fi.replace(/[^\s-]/g, (c, i) => i === 0 ? c : "_ ").trim(), "Answer: " + w.fi])}<div id="pfb"></div>`),
  dictate: ({ w }) => shell("dictation", `<div class="ptype"><span class="lbl">Type what you hear</span></div><div class="flash" style="padding:20px 0"><button class="play" data-say="${esc(w.fi)}" data-autoplay style="height:64px;padding:0 22px 0 8px;font-size:16px"><span class="o" style="width:48px;height:48px">${icon("play")}</span>Play${WAVE}</button>${playBtn(w.fi, "Slow", { rate: 0.6, wave: false })}</div>
    <div class="inrow" style="margin-top:0"><div class="field big"><input id="pin" autocomplete="off" spellcheck="false"></div><button class="btn pri" style="height:58px" data-check>Check ↵</button></div><div class="row" style="margin-top:8px">${["ä", "ö"].map(c => `<button class="btn sm" data-ins="${c}">${c}</button>`).join("")}</div><div id="pfb"></div>`),
  order: ({ s }) => {
    const words = (s.words && s.words.length ? s.words : s.fi.split(/\s+/));
    CUR_ITEM.order = { target: words, built: [] };
    const bank = shuffle(words.map((w, i) => ({ w, i })));
    if (bank.map(b => b.i).join() === words.map((_, i) => i).join() && words.length > 1) bank.reverse();
    return shell("word order", `<div class="ptype"><span class="lbl">Build the sentence</span>${playBtn(s.fi)}</div><div class="prompt md">${esc(s.en)}</div>
      <div class="wtiles" id="built"></div><div class="wtiles bank" id="bank">${bank.map(b => `<button class="wt" data-tile="${b.i}">${esc(b.w)}</button>`).join("")}</div>
      <div class="row" style="margin-top:14px"><button class="btn pri" data-check>Check ↵</button><button class="btn" data-clear>Clear</button></div><div id="pfb"></div>`);
  },
  cloze: ({ s }) => {
    const words = s.words && s.words.length ? s.words : s.fi.split(/\s+/);
    let bi = typeof s.blank === "number" && words[s.blank] ? s.blank : words.reduce((b, w, i) => w.length > words[b].length ? i : b, 0);
    const target = words[bi].replace(/[.,!?;:]+$/, ""), punct = words[bi].slice(target.length);
    const a = analyze(target), lemma = a.hits[0] ? a.hits[0].lemma : "";
    CUR_ITEM.answer = target;
    const lbl = a.hits[0] && a.hits[0].label ? a.hits[0].label : (a.parts.length > 1 ? a.parts.filter(p => p.k).map(p => p.label || p.k).join(" + ") : "");
    return shell("gap-fill", `<div class="ptype"><span class="lbl">Fill the gap${lemma && norm(lemma) !== norm(target) ? ` · use <b style="color:var(--ink)">${esc(lemma)}</b>` : ""}</span>${playBtn(s.fi)}</div>
      <div class="prompt md">${words.map((w, i) => i === bi ? `<span class="blank" id="blank">&nbsp;</span>${esc(punct)}` : esc(w)).join(" ")}</div><div class="muted" style="margin-top:10px">${tr(s.en)}</div>
      <div class="inrow"><div class="field big"><input id="pin" autocomplete="off" spellcheck="false"></div><button class="btn pri" style="height:58px" data-check>Check ↵</button></div>
      <div class="row" style="margin-top:8px">${["ä", "ö"].map(c => `<button class="btn sm" data-ins="${c}">${c}</button>`).join("")}<button class="btn sm" data-hint>${icon("bulb", "s")} Hint · H</button></div>
      ${hintsHTML([lbl ? "Form: " + lbl.replace(/^probably: /, "") : "Think about the case or person ending.", "Starts with: " + target.slice(0, Math.ceil(target.length / 3)), "Answer: " + target])}<div id="pfb"></div>`);
  },
  drill: ({ c, d }) => {
    let inner;
    if (d.t === "mc") inner = optBtns(shuffle(d.opts), d.opts[d.a]);
    else if (d.t === "tf") inner = `<div class="q-opts"><button class="opt" data-pick="0" data-correct="${d.a ? 1 : 0}"><kbd>1</kbd>True</button><button class="opt" data-pick="1" data-correct="${d.a ? 0 : 1}"><kbd>2</kbd>False</button></div>`;
    else inner = `<div class="inrow"><div class="field big"><input id="pin" autocomplete="off" spellcheck="false"></div><button class="btn pri" style="height:58px" data-check>Check ↵</button></div><div class="row" style="margin-top:8px">${["ä", "ö"].map(ch => `<button class="btn sm" data-ins="${ch}">${ch}</button>`).join("")}</div>`;
    return shell("grammar", `<div class="ptype"><a class="rc" href="#/learn/grammar/${c.id}" target="_blank"><b>${c.lvl}·${c.n}</b>${esc(c.te.split(" — ")[0])}</a>${spk(d.q)}</div><div class="prompt md">${twoLines(d.q)}</div>${inner}<div id="pfb"></div>`);
  },
  "listen-sent": ({ s }) => { CUR_ITEM.answer = s.fi; return shell("listening", `<div class="ptype"><span class="lbl">Type the whole sentence you hear</span><span class="tg">${esc(s.lvl || "")}</span></div>
    <div class="flash" style="padding:20px 0"><button class="play" data-say="${esc(s.fi)}" data-autoplay style="height:64px;padding:0 22px 0 8px;font-size:16px"><span class="o" style="width:48px;height:48px">${icon("play")}</span>Play${WAVE}</button>${playBtn(s.fi, "Slow", { rate: 0.6, wave: false })}</div>
    <div class="inrow" style="margin-top:0"><div class="field big"><input id="pin" autocomplete="off" spellcheck="false"></div><button class="btn pri" style="height:58px" data-check>Check ↵</button></div><div class="row" style="margin-top:8px">${["ä", "ö"].map(c => `<button class="btn sm" data-ins="${c}">${c}</button>`).join("")}<button class="btn sm" data-reveal="trn">${icon("eye", "s")} Show English</button></div><div class="hidden muted" id="trn" style="margin-top:8px">${esc(s.en)}</div><div id="pfb"></div>`); },
  shadow: ({ s }) => shell("shadowing", `<div class="ptype"><span class="lbl">Listen, then say it with the same rhythm</span></div>
    <div class="prompt md">${morphText(s.fi)}</div>${s.pu && norm(s.pu) !== norm(s.fi) ? `<div class="mono sp" style="margin-top:8px;font-size:16px">${esc(s.pu)}</div>` : ""}<div class="muted" style="margin-top:8px">${tr(s.en)}</div>
    <div class="row" style="margin-top:22px">${playBtn(s.fi, "Written")}${s.pu ? playBtn(s.pu, "Spoken", { spoken: true }) : ""}${playBtn(s.fi, "Slow", { rate: 0.6, wave: false })}</div>
    <div class="row" style="margin-top:16px">${SR ? `<button class="btn pri" data-shadow="${esc(s.fi)}">${icon("mic")} Say it · I'll listen</button>` : ""}<button class="btn" data-skipok>I said it ↵</button></div><div id="pfb"></div>`, { foot: "Shadowing trains rhythm and the long and short sounds that change meaning in Finnish." })
};
const hintsHTML = hs => `<div class="hints">${hs.map((h, i) => `<div class="hint" data-hn="${i}" data-h="${esc(h)}"><b>HINT ${i + 1}</b>${["A nudge", "Closer", "The answer"][i]}</div>`).join("")}</div>`;
function useHint() { const h = $$(".hint")[CUR_ITEM.hints]; if (!h || CUR_ITEM.answered) return; h.classList.add("open"); h.innerHTML = `<b>HINT ${CUR_ITEM.hints + 1}</b>${esc(h.dataset.h)}`; CUR_ITEM.hints++; }

/* ---------- answering ---------- */
function suggestGrade(ok) { if (ok === "no") return 1; if (ok === "almost" || CUR_ITEM.hints >= 1) return 2; const c = SRS.get(CUR_ITEM.it.id); if (!c || !c.reps || CUR_ITEM.it.again) return 3; const sec = (Date.now() - CUR_ITEM.t0) / 1000; return sec < 3.5 && c.s > 3 && CUR_ITEM.it.ex !== "order" ? 4 : 3; }
function feedback(ok, msg, extra = "") {
  CUR_ITEM.answered = true; const it = CUR_ITEM.it, extraItem = it.extra || SES.mode !== "srs";
  const g = suggestGrade(ok); CUR_ITEM.grade = g;
  SES.n++; if (ok !== "no") SES.ok++;
  SES.results.push({ id: it.id, ok: ok !== "no" });
  const pc = $("#pcard");
  if (ok === "yes") { const b = $("#blank") || $(".opt.right") || pc; confetti(b); } else if (ok === "no") { pc.classList.remove("shake"); void pc.offsetWidth; pc.classList.add("shake"); }
  const prev = extraItem ? null : SRS.preview(it.id);
  $("#pfb").innerHTML = `<div class="pfb ${ok === "yes" ? "ok" : ok === "almost" ? "almost" : "bad"}"><h4 style="color:${ok === "yes" ? "var(--green)" : ok === "almost" ? "var(--amber)" : "var(--red)"}">${ok === "yes" ? pickN(["Oikein!", "Hienoa!", "Juuri niin!", "Mahtavaa!"], 1)[0] : ok === "almost" ? "Melkein. Almost." : "Ei ihan. Not quite."}</h4>${msg ? `<div class="muted" style="margin-top:4px">${msg}</div>` : ""}${extra}
    ${prev ? `<div class="keys">${GRADE_NAMES.map((n, i) => `<button class="key${i + 1 === g ? " sug" : ""}" data-grade="${i + 1}"><b>${n}<kbd>${i + 1}</kbd></b><small>${prev[i]}</small></button>`).join("")}</div><div class="dim" style="font-size:12px;margin-top:8px">Enter accepts the highlighted grade.</div>` : `<div class="row" style="margin-top:14px"><button class="btn pri" data-grade="0">Continue ↵</button></div>`}</div>`;
}
function applyGrade(g) {
  const it = CUR_ITEM.it;
  if (g > 0 && !it.extra && SES.mode === "srs") {
    SRS.grade(it.id, g);
    if (g === 1 && !SES.requeued.has(it.id)) { SES.requeued.add(it.id); const back = it.id.startsWith("w:") ? "mc" : it.id.startsWith("s:") ? "order" : "drill"; SES.q.splice(Math.min(SES.q.length, SES.i + 4), 0, { id: it.id, ex: back, again: true }); }
  }
  SES.i++; renderItem();
}
function checkTyped() {
  if (CUR_ITEM.answered) return;
  const inp = $("#pin"), v = inp ? inp.value : ""; if (!v.trim()) { inp && inp.focus(); toast("Type an answer first"); return; }
  const it = CUR_ITEM.it, d = itemData(it);
  let answers, show;
  if (it.ex === "type" || it.ex === "dictate") { answers = [d.w.fi]; show = d.w.fi; }
  else if (it.ex === "cloze") { answers = [CUR_ITEM.answer]; show = CUR_ITEM.answer; }
  else if (it.ex === "listen-sent") { answers = [CUR_ITEM.answer]; show = CUR_ITEM.answer; }
  else if (it.ex === "drill") { answers = [].concat(d.d.a); show = answers[0]; }
  const r = compare(v, answers);
  if (it.ex === "listen-sent" && r.ok === "no") { // partial credit by word overlap
    const A = norm(show).split(" "), B = norm(v).split(" "); const hit = A.filter(x => B.includes(x)).length / A.length;
    if (hit >= 0.85) r.ok = "almost", r.msg = `Very close: ${Math.round(hit * 100)}% of the words match.`;
  }
  const bl = $("#blank"); if (bl) { bl.textContent = v; bl.className = "blank " + (r.ok === "no" ? "bad" : "ok"); }
  inp.disabled = true;
  let msg = r.msg || (r.ok === "no" ? `Answer: <b>${esc(show)}</b>` : "");
  if (r.ok === "no" && it.ex === "cloze") { const a = analyze(show), b = analyze(v); const so = a.hits[0] && stemOfForm(show, a.hits[0].lemma); if (so) msg += `<br>Stem: <b>${esc(so.st)}-</b> (${esc(so.fi)}), then the ending.`; if (a.hits[0] && b.hits[0] && a.hits[0].lemma === b.hits[0].lemma) msg += `<br>Right word, wrong form: you wrote the ${esc(b.hits[0].label)}, the sentence needs the ${esc(a.hits[0].label)}.`; }
  if (it.ex === "drill") msg += (msg ? "<br>" : "") + twoLines(d.d.xe);
  let extra = "";
  if (d.w) extra = `<div style="margin-top:10px">${playBtn(d.w.fi, d.w.fi)}<div class="muted" style="margin-top:6px">${it.ex === "type" ? esc(d.w.en) : tr(d.w.en)}</div></div>${stemChips(d.w.fi) ? `<div style="margin-top:8px">${stemChips(d.w.fi)}</div>` : ""}`;
  if (d.s) { const o = sentObj(d.s); extra = `<div style="margin-top:10px" class="fi-line">${morphText(d.s.fi)}</div>${d.s.pu && norm(d.s.pu) !== norm(d.s.fi) ? `<div class="row" style="margin-top:6px"><span class="lbl sp">You'll hear</span><span class="mono sp">${esc(d.s.pu)}</span>${spk(d.s.pu)}</div>` : ""}<div class="chips" style="margin-top:8px">${grammarRefs(o).map(id => `<button class="rc" data-rule="g:${id}"><b>${GBY[id].lvl}·${GBY[id].n}</b>${esc(GBY[id].te.split(" — ")[0])}</button>`).join("")}</div>`; }
  feedback(r.ok, msg, extra);
}
function pickOpt(btn) {
  if (CUR_ITEM.answered) return;
  const ok = btn.dataset.correct === "1";
  $$(".opt").forEach(b => { b.disabled = true; if (b.dataset.correct === "1") b.classList.add("right"); });
  if (!ok) btn.classList.add("wrong");
  const d = itemData(CUR_ITEM.it);
  let msg = "", extra = "";
  if (d.w) { msg = ok ? "" : `<b>${esc(d.w.fi)}</b><br>${esc(d.w.en)}`; extra = (stemChips(d.w.fi) ? `<div style="margin-top:8px">${stemChips(d.w.fi)}</div>` : "") + (d.w.exf ? `<div class="exr" style="margin-top:10px"><div><b>${morphText(d.w.exf)}</b><span>${tr(d.w.exe)}</span></div>${spk(d.w.exf)}</div>` : ""); }
  if (d.d) msg = twoLines(d.d.xe);
  feedback(ok ? "yes" : "no", msg, extra);
  if (d.w && CUR_ITEM.it.ex !== "listen-mc") say(d.w.fi);
}
function checkOrder() {
  if (CUR_ITEM.answered) return;
  const o = CUR_ITEM.order; if (o.built.length < o.target.length) { toast("Use all the words first"); return; }
  const got = o.built.map(i => o.target[i]).join(" "), want = o.target.join(" ");
  const ok = norm(got) === norm(want) ? "yes" : "no";
  const d = itemData(CUR_ITEM.it);
  feedback(ok, ok === "no" ? `Correct order: <b>${esc(want)}</b>` : "", `<div class="row" style="margin-top:10px">${playBtn(d.s.fi, "Listen")}${d.s.pu && norm(d.s.pu) !== norm(d.s.fi) ? `<span class="mono sp">${esc(d.s.pu)}</span>` : ""}</div>${d.s.note ? `<div class="note">${twoLines(d.s.note)}</div>` : ""}`);
}
function renderOrder() { const o = CUR_ITEM.order; $("#built").innerHTML = o.built.map((i, k) => `<button class="wt" data-untile="${k}">${esc(o.target[i])}</button>`).join(""); $$("#bank .wt").forEach(b => b.classList.toggle("hidden", o.built.includes(+b.dataset.tile))); }

function endSession() {
  const min = Math.max(1, Math.round((Date.now() - SES.t0) / 60000)); logToday("sec", Math.round((Date.now() - SES.t0) / 1000));
  try { SRS.fit(); } catch (err) { console.warn("Calibration skipped", err); }
  if (SES.onEnd) return SES.onEnd();
  const acc = SES.n ? Math.round(SES.ok / SES.n * 100) : 100;
  $("#main").innerHTML = `<div class="focus"><div class="tile done-hero rise" id="done"><div class="lbl">Session complete</div><div class="big grad" style="margin-top:12px">Hienoa työtä!</div>
    <div class="grid g3" style="margin-top:28px;text-align:left">${[["Items", SES.n], ["Accuracy", acc + "%"], ["Minutes", min]].map(([l, v]) => `<div class="tile stat"><div class="lbl">${l}</div><div class="num">${v}</div></div>`).join("")}</div>
    <p class="muted" style="margin-top:18px">Streak: ${streak()} day${streak() === 1 ? "" : "s"}. ${SRS.dueCount() ? SRS.dueCount() + " more cards are due today." : "Nothing else is due today."}</p>
    <div class="row" style="justify-content:center;margin-top:20px"><a class="btn" href="#/today">Back to Today</a><a class="btn pri" href="#/practice/session/5">Another 5 minutes</a></div></div></div>`;
  setTimeout(() => confetti($("#done")), 200);
  $("#streakN").textContent = streak();
}

/* ---------- checkpoint ---------- */
route(/^\/practice\/check\/([\w.]+)$/, id => {
  const u = UNIT_BY[id];
  later(() => {
    const q = [];
    u.g.forEach(ch => (GBY[ch] && GBY[ch].drills || []).forEach((d, i) => q.push({ id: `g:${ch}:${i}`, ex: "drill", extra: true })));
    const drills = pickN(q, Math.min(8, q.length));
    const words = pickN(UNIT_WORDS[u.id], 12 - drills.length).map(w => ({ id: "w:" + w.fi, ex: Math.random() < 0.5 ? "mc" : "mc-rev", extra: true }));
    const all = shuffle(drills.concat(words));
    startSession(all, { title: "Checkpoint " + u.id, mode: "check", onEnd: () => {
      const score = SES.n ? Math.round(SES.ok / SES.n * 100) : 0, pass = score >= 80;
      if (pass) { const prev = S.passed[u.id]; S.passed[u.id] = { score: Math.max(score, prev && prev.score || 0), at: Date.now() }; save(); }
      const nx = UNITS[u.i + 1];
      $("#main").innerHTML = `<div class="focus"><div class="tile done-hero rise" id="done"><div class="lbl">Checkpoint ${u.id}</div><div class="big ${pass ? "grad" : ""}" style="margin-top:12px">${score}%</div>
        <p class="muted" style="margin-top:14px">${pass ? `Passed. ${nx ? "Unit " + nx.id + " is now your current unit." : "You've completed the whole path!"}` : "You need 80% to pass. Review the chapters and try again."}</p>
        <div class="row" style="justify-content:center;margin-top:20px"><a class="btn" href="#/path/${u.id}">Unit ${u.id}</a>${pass && nx ? `<a class="btn pri" href="#/path/${nx.id}">Go to ${nx.id} ${icon("arr")}</a>` : `<a class="btn pri" href="#/practice/check/${u.id}">Try again</a>`}</div></div></div>`;
      if (pass) setTimeout(() => confetti($("#done")), 200);
    } });
  });
  return "";
});

/* ---------- placement ---------- */
route(/^\/practice\/placement$/, () => {
  const lv = ["A1", "A2", "B1", "B2", "C1"];
  const pools = {};
  lv.forEach(l => {
    const dr = []; GRAMMAR.filter(c => c.lvl === l).forEach(c => (c.drills || []).forEach((d, i) => { if (d.t === "mc" || d.t === "tf") dr.push({ id: `g:${c.id}:${i}`, ex: "drill", extra: true }); }));
    const ws = VOCAB.filter(w => w.lvl === l).map(w => ({ id: "w:" + w.fi, ex: "mc", extra: true }));
    pools[l] = shuffle(pickN(dr, 3).concat(pickN(ws, 2)));
  });
  let li = 0, inLevel = 0, okLevel = 0, reached = -1;
  const next = () => {
    if (li >= lv.length) return finish();
    startSession(pools[lv[li]], { title: "Placement · " + lv[li], mode: "place", onEnd: () => {
      okLevel = SES.ok; inLevel = SES.n;
      if (okLevel / Math.max(1, inLevel) >= 0.7) { reached = li; li++; next(); } else finish();
    } });
  };
  const finish = () => {
    const unit = reached < 0 ? (okLevel >= 2 ? "A1.1" : "A0.1") : (UNITS.find(u => u.lvl === LV[lvIdx(lv[reached]) + 1]) || UNITS[UNITS.length - 1]).id;
    S.start = unit; S.onboarded = true; save();
    const lvl = UNIT_BY[unit].lvl;
    $("#main").innerHTML = `<div class="focus"><div class="tile done-hero rise" id="done"><div class="lbl">Your starting point</div><div class="big grad" style="margin-top:12px">${lvl}</div>
      <p class="muted" style="margin-top:14px">We'll start you at unit ${unit}: ${esc(UNIT_BY[unit].t)}. Earlier units stay open whenever you want them.</p>
      <div class="row" style="justify-content:center;margin-top:20px"><a class="btn" href="#/path">See the path</a><a class="btn pri" href="#/practice/session">Start first session ${icon("arr")}</a></div></div></div>`;
    setTimeout(() => confetti($("#done")), 200);
  };
  later(() => {
    $("#main").innerHTML = `<div class="focus"><div class="tile pcard rise" style="text-align:center;padding:50px 30px"><div class="lbl">Placement test</div><div style="font:800 clamp(28px,4vw,44px)/1.05 var(--fd);letter-spacing:-.04em;margin-top:12px">Let's find your level.</div>
      <p class="muted" style="max-width:520px;margin:14px auto 0">Five short rounds from A1 to C1. Each round gets harder; the test stops when a round gets tough. Don't guess wildly: “I don't know” is useful information.</p>
      <div class="row" style="justify-content:center;margin-top:24px"><button class="btn pri" id="pgo" style="height:50px;padding:0 26px">Begin ${icon("arr")}</button><button class="btn" id="pzero" style="height:50px">I'm a complete beginner</button></div></div></div>`;
    $("#pgo").onclick = next;
    $("#pzero").onclick = () => { S.start = "A0.1"; S.onboarded = true; save(); location.hash = "#/today"; };
  });
  return "";
});

/* ---------- practice event handling ---------- */
document.addEventListener("click", e => {
  if (!SES || !$("#pcard")) return;
  const t = e.target;
  if (t.closest("[data-next-intro]")) { const it = SES.q[SES.i]; it.ex = it.id.startsWith("w:") ? "mc" : "order"; renderItem(); return; }
  const op = t.closest(".opt[data-pick]"); if (op) { pickOpt(op); return; }
  if (t.closest("[data-check]")) { CUR_ITEM.it.ex === "order" ? checkOrder() : checkTyped(); return; }
  const g = t.closest("[data-grade]"); if (g) { applyGrade(+g.dataset.grade); return; }
  if (t.closest("[data-hint]")) { useHint(); return; }
  const ins = t.closest("[data-ins]"); if (ins) { const i = $("#pin"); if (i) { const p = i.selectionStart; i.value = i.value.slice(0, p) + ins.dataset.ins + i.value.slice(i.selectionEnd); i.focus(); i.setSelectionRange(p + 1, p + 1); } return; }
  const tl = t.closest("[data-tile]"); if (tl && !CUR_ITEM.answered) { CUR_ITEM.order.built.push(+tl.dataset.tile); renderOrder(); return; }
  const ut = t.closest("[data-untile]"); if (ut && !CUR_ITEM.answered) { CUR_ITEM.order.built.splice(+ut.dataset.untile, 1); renderOrder(); return; }
  if (t.closest("[data-clear]") && !CUR_ITEM.answered) { CUR_ITEM.order.built = []; renderOrder(); return; }
  if (t.closest("[data-skipok]")) { feedback("yes", "Nice. Repeat it once more without looking."); return; }
  const sh = t.closest("[data-shadow]"); if (sh) { sh.classList.add("playing"); listen(alts => { const target = norm(sh.dataset.shadow).split(" "); const best = alts.map(a => { const B = norm(a).split(" "); return [a, target.filter(x => B.includes(x)).length / target.length]; }).sort((a, b) => b[1] - a[1])[0]; feedback(best[1] >= 0.7 ? "yes" : "almost", `I heard: “${esc(best[0])}” · ${Math.round(best[1] * 100)}% of the words matched.`); }, () => sh.classList.remove("playing")); return; }
});
document.addEventListener("keydown", e => {
  if (!SES || !$("#pcard") || !CUR_ITEM) return;
  const inInput = e.target.tagName === "INPUT" && !e.target.disabled;
  if (e.key === "Enter") {
    e.preventDefault();
    if (CUR_ITEM.answered) { const sel = $(".key.sug") || $("[data-grade]"); sel && sel.click(); return; }
    const ni = $("[data-next-intro]"); if (ni) { ni.click(); return; }
    if ($("[data-skipok]")) { $("[data-skipok]").click(); return; }
    if ($("[data-check]")) { $("[data-check]").click(); }
    return;
  }
  if (inInput) return;
  if (/^[1-4]$/.test(e.key)) { if (CUR_ITEM.answered) { const k = $(`[data-grade="${e.key}"]`); k && k.click(); } else { const o = $(`.opt[data-pick="${+e.key - 1}"]`); o && o.click(); } }
  if (e.key.toLowerCase() === "h") useHint();
  if (e.key === " ") { e.preventDefault(); const p = $(".pcard [data-say]"); p && p.click(); }
});
document.addEventListener("keydown", e => { if (SES && CUR_ITEM && e.target.id === "pin" && e.altKey && e.key.toLowerCase() === "h") useHint(); });
