let FROMWORD = null;
/* Taival boot: global events, search palette, onboarding */
"use strict";
function applyTheme() { document.documentElement.dataset.theme = S.settings.theme; const b = $("#themeBtn"); if (b) b.innerHTML = icon(S.settings.theme === "dark" ? "sun" : "moon"); if (typeof syncThemeColor === "function") syncThemeColor(); applyEn(); }

/* ---------- search palette ---------- */
let PAL = null, palSel = 0, palList = [];
function buildPalette() {
  PAL = [];
  [["Today", "#/today", "home"], ["Path", "#/path", "path"], ["Grammar", "#/learn/grammar", "book"], ["Words", "#/learn/words", "cards"], ["Phrases", "#/learn/phrases", "quote"], ["Comparison", "#/learn/comparison", "layers"], ["Dialogues", "#/learn/dialogues", "chat"], ["Spoken Finnish", "#/learn/spoken", "mic"], ["Reading", "#/learn/reading", "read"], ["Idioms", "#/learn/idioms", "star"], ["Finland", "#/learn/finland", "globe"], ["Finland quiz", "#/learn/finland/quiz", "globe"], ["Inflector", "#/tools/inflect", "layers"], ["Word X-ray", "#/tools/xray", "scan"], ["Number lab", "#/tools/numbers", "hash"], ["YKI exam", "#/yki", "exam"], ["Progress and settings", "#/me", "chart"], ["Copyright and terms", "#/legal", "eye"],["Start daily session", "#/practice/session", "play"], ["Placement test", "#/practice/placement", "target"]]
    .forEach(([t, h, ic]) => PAL.push({ k: "Page", t, s: "", h, ic, q: norm(t) }));
  GRAMMAR.forEach(c => PAL.push({ k: c.lvl, t: c.te, s: c.tf, h: "#/learn/grammar/" + c.id, ic: "book", q: norm(c.te + " " + c.tf + " " + (c.tags || []).join(" ")) }));
  UNITS.forEach(u => PAL.push({ k: u.id, t: u.t, s: u.can, h: "#/path/" + u.id, ic: "path", q: norm(u.id + " " + u.t) }));
  VOCAB.forEach(w => PAL.push({ k: w.lvl, t: w.fi, s: w.en, tr: 1, word: w.fi, ic: "cards", q: norm(w.fi + " " + w.en) }));
  C.phrases.forEach(p => PAL.push({ k: p.lvl, t: p.fi, s: p.en, tr: 1, h: "#/learn/phrases/" + p.id, ic: "quote", q: norm(p.fi + " " + p.en) }));
  C.situations.forEach(s => PAL.push({ k: s.lvl, t: s.te, s: s.tf, h: "#/learn/dialogues/" + s.id, ic: "chat", q: norm(s.te + " " + s.tf) }));
  C.spoken.forEach(s => PAL.push({ k: "puhe", t: s.te, s: s.tf, h: "#/learn/spoken/" + s.id, ic: "mic", q: norm(s.te + " " + s.tf) }));
  C.idioms.forEach(i => PAL.push({ k: i.lvl, t: i.fi, s: i.en, tr: 1, h: "#/learn/idioms", ic: "star", q: norm(i.fi + " " + i.en) }));
  CMP_ALL.forEach(r => PAL.push({ k: "Compare", t: `${r.w} – ${r.cmp} – ${r.sup}`, s: r.en, tr: 1, h: "#/learn/comparison", ic: "layers", q: norm(`${r.w} ${r.cmp} ${r.sup}`) }));
  FIN_PAGES.forEach(p => PAL.push({ k: "Finland", t: p.en, s: p.fi, h: "#/learn/finland/" + p.id, ic: "globe", q: norm(p.en + " " + p.fi) }));
  ADV.readers.forEach(r => PAL.push({ k: r.lvl, t: r.t, s: r.te, tr: 1, h: "#/learn/reading/" + r.id, ic: "read", q: norm(r.t + " " + r.te) }));
}
function palRender() {
  const q = norm($("#palIn").value);
  if (!q) palList = PAL.filter(p => p.k === "Page").slice(0, 18);
  else { const sc = p => p.q.startsWith(q) ? 0 : p.q.split(" ").some(w => w.startsWith(q)) ? 1 : p.q.includes(q) ? 2 : 9; palList = PAL.map(p => [sc(p), p]).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0] || a[1].t.length - b[1].t.length).slice(0, 40).map(x => x[1]); }
  palSel = Math.min(palSel, Math.max(0, palList.length - 1));
  $("#palRes").innerHTML = palList.length ? palList.map((p, i) => `<button class="pi${i === palSel ? " sel" : ""}" data-pi="${i}"><span class="ib sm">${icon(p.ic)}</span><span><span class="t">${esc(p.t)}</span>${p.s ? `<small>${p.tr ? trq(p.s, q, "in") : esc(p.s)}</small>` : ""}</span><span class="tg">${esc(p.k)}</span></button>`).join("") : `<div class="empty">No matches. Try the X-ray tool for inflected forms.</div>`;
  const s = $(".pi.sel"); s && s.scrollIntoView({ block: "nearest" });
}
function openPal() { if (!PAL) buildPalette(); $("#pal").classList.add("on"); $("#scrim").classList.add("on"); $("#palIn").value = ""; palSel = 0; palRender(); setTimeout(() => $("#palIn").focus(), 40); }
function palGo(p) { closeOverlays(); if (!p) return; if (p.word) openWord(p.word); else location.hash = p.h; }

/* ---------- onboarding ---------- */
function onboarding() {
  $("#modal").innerHTML = `<div class="brand" style="font-size:22px"><div class="mark"></div>taival</div>
    <h2 style="font:800 clamp(28px,4vw,40px)/1.05 var(--fd);letter-spacing:-.04em;margin-top:22px">Tervetuloa.<br><span class="grad">Welcome to Finnish.</span></h2>
    <p class="muted" style="margin-top:12px">Taival takes you from your first sound to C2. Every day, one session mixes reviews, new words, grammar, listening and speaking, scheduled by a memory model so you study what you're about to forget.</p>
    <div class="lbl" style="margin-top:22px">Daily goal</div><div class="seg" data-obmin style="margin-top:8px">${[5, 10, 15, 20, 30].map(m => `<button class="${S.settings.minutes === m ? "on" : ""}" data-v="${m}">${m} min</button>`).join("")}</div>
    <div class="grid g2" style="margin-top:22px"><button class="tile pad" data-ob="zero" style="text-align:left"><b>I'm new to Finnish</b><div class="muted" style="font-size:13px;margin-top:4px">Start at A0 with sounds and greetings.</div></button>
      <button class="tile pad" data-ob="place" style="text-align:left"><b>I know some Finnish</b><div class="muted" style="font-size:13px;margin-top:4px">Take a 5-minute placement test.</div></button></div>
    <p class="dim" style="font-size:12px;margin-top:16px">${VOICES.length ? "Finnish voice found: " + esc(VOICE.name) + "." : "Tip: install a Finnish voice for proper pronunciation (Windows: Settings › Time and language › Speech)."} Progress is saved in this browser only.</p>`;
  $("#modal").classList.add("on"); $("#scrim").classList.add("on");
}

/* ---------- global events ---------- */
document.addEventListener("click", e => {
  const t = e.target;
  const sayB = t.closest("[data-say]"); if (sayB) { if (PLAYER.state !== "idle") playerStop(); e.preventDefault(); say(sayB.dataset.say, +sayB.dataset.rate || 0, sayB); return; }
  if (t.closest("[data-close]") || t === $("#scrim")) { if ($("#modal").classList.contains("on") && !S.onboarded) return; closeOverlays(); return; }
  const rl = t.closest("[data-rule]"); if (rl) { openRule(rl.dataset.rule); return; }
  const tok = t.closest(".tok"); if (tok) { say(tok.dataset.w.replace(/[.,!?;:]/g, ""), 0); $$(".tok", tok.parentElement).forEach(x => x.classList.toggle("on", x === tok)); openWord(tok.dataset.w); return; }
  const wt = t.closest(".w-tap"); if (wt) {
    const w = wt.dataset.w, g = READ_GLOSS && READ_GLOSS[w.toLowerCase()];
    say(w); openWord(w);
    if (g) $("#sheet h2").insertAdjacentHTML("afterend", `<div class="keyb" style="margin-bottom:10px">In this text: <b>${esc(g)}</b></div>`);
    return;
  }
  const wc = t.closest("[data-word]"); if (wc && !t.closest("button")) { openWord(wc.dataset.word); return; }
  const add = t.closest("[data-addcard]"); if (add) { const id = add.dataset.addcard; if (SRS.has(id)) { toast("Already in your reviews"); return; } SRS.add(id); SRS.get(id).due = Date.now(); SRS.grade(id, 3); add.innerHTML = icon("check") + " In review"; toast("Added. First review tomorrow."); return; }
  const gs = t.closest("[data-glossseg] button"); if (gs) { S.settings.gloss = gs.dataset.gm; save(); $$("[data-card]").forEach(c => { c.classList.toggle("hide-s", gs.dataset.gm === "clean"); c.classList.toggle("hide-g", gs.dataset.gm !== "all"); }); $$("[data-glossseg] button").forEach(b => b.classList.toggle("on", b.dataset.gm === gs.dataset.gm)); return; }
  const pi = t.closest("[data-pi]"); if (pi) { palGo(palList[+pi.dataset.pi]); return; }
  if (t.closest("#openPal")) { openPal(); return; }
  if (t.closest("#themeBtn")) { S.settings.theme = S.settings.theme === "dark" ? "light" : "dark"; save(); applyTheme(); return; }
  if (t.closest("#enBtn")) { toggleEn(); return; }
  if (t.closest("#enBtn2")) { toggleEn(); openSheet(menuHTML()); return; }
  if (t.closest("#menuBtn")) { openSheet(menuHTML()); return; }
  if (t.closest("#themeBtn2")) { S.settings.theme = S.settings.theme === "dark" ? "light" : "dark"; save(); applyTheme(); openSheet(menuHTML()); return; }
  if (t.closest("[data-menulink]")) { closeOverlays(); return; }
  const jump = t.closest("[data-jump]"); if (jump) { const el = document.getElementById(jump.dataset.jump); el && el.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
  // onboarding
  const ob = t.closest("[data-ob]"); if (ob) { if (ob.dataset.ob === "zero") { S.start = "A0.1"; S.onboarded = true; save(); closeOverlays(); render(); } else { S.onboarded = true; save(); closeOverlays(); location.hash = "#/practice/placement"; } return; }
  const obm = t.closest("[data-obmin] button"); if (obm) { S.settings.minutes = +obm.dataset.v; save(); $$("[data-obmin] button").forEach(b => b.classList.toggle("on", b === obm)); return; }
  // filters
  const segF = t.closest("[data-gfilter] button"); if (segF) { gFilter = segF.dataset.v; render(); return; }
  const tp = t.closest("[data-topic]"); if (tp) { wf.t = tp.dataset.topic; wf.n = 60; render(); return; }
  const wfs = t.closest("[data-wf] button"); if (wfs) { wf[wfs.parentElement.dataset.wf] = wfs.dataset.v; wf.n = 60; render(); return; }
  const pfs = t.closest("[data-pf] button"); if (pfs) { pf[pfs.parentElement.dataset.pf] = pfs.dataset.v; pf.n = 12; render(); return; }
  const idfb = t.closest("[data-idf] button"); if (idfb) { idf = idfb.dataset.v; if (location.hash !== "#/learn/idioms") location.hash = "#/learn/idioms"; else render(); return; }
  const idty = t.closest("[data-idty] button"); if (idty) { idTy = idty.dataset.v; render(); return; }
  const more = t.closest("[data-more]"); if (more) { const y = scrollY; if (more.dataset.more === "words") wf.n += 60; else pf.n += 12; render(); scrollTo(0, y); return; }
  const aw = t.closest("[data-addwords]"); if (aw) { const u = UNIT_BY[aw.dataset.addwords]; const list = (u ? UNIT_WORDS[u.id] : VOCAB.filter(w => (wf.lvl === "all" || w.lvl === wf.lvl) && (wf.t === "all" || w.t === wf.t))).filter(w => !SRS.has("w:" + w.fi)).slice(0, 10); list.forEach(w => { SRS.add("w:" + w.fi); }); toast(list.length ? `${list.length} words added. They'll appear as new items in your next session.` : "Nothing new to add here."); save(); return; }
  const ex = t.closest("[data-explain] button"); if (ex) { S.settings.explain = ex.dataset.v; save(); const y = scrollY; render(); scrollTo(0, y); return; }
  const dlgb = t.closest("[data-dlg]"); if (dlgb) { dlg[dlgb.dataset.dlg] = !dlg[dlgb.dataset.dlg]; const y = scrollY; render(); scrollTo(0, y); return; }
  const mb = t.closest(".bub.masked"); if (mb) { mb.classList.remove("masked"); say($(".f", mb).textContent); return; }
  if (t.closest("[data-dlgplay]")) { playerStart(); return; }
  if (t.closest("[data-dlgpause]")) { playerPause(); return; }
  if (t.closest("[data-dlgresume]")) { playerResume(); return; }
  if (t.closest("[data-dlgstop]")) { playerStop(); return; }
  // grammar drills
  const dr = t.closest("[data-drill]"); if (dr && !dr.disabled) { const [ci, i] = dr.dataset.drill.split(":"); drillAnswer(ci, +i, dr.dataset.ans); return; }
  const dc = t.closest("[data-drillcheck]"); if (dc) { const [ci, i] = dc.dataset.drillcheck.split(":"); const inp = $(`[data-drillin="${dc.dataset.drillcheck}"]`); if (!inp.value.trim()) { toast("Type an answer first"); return; } inp.disabled = true; dc.disabled = true; drillAnswer(ci, +i, inp.value); return; }
  const mr = t.closest("[data-markread]"); if (mr) { const c = GBY[mr.dataset.markread]; S.read[c.id] = Date.now(); (c.drills || []).forEach((d, i) => { const id = `g:${c.id}:${i}`; if (!SRS.has(id)) SRS.add(id); }); save(); toast("Studied. Its drills will join your reviews."); mr.outerHTML = `<span class="tg c">${icon("check", "s")} Studied</span>`; return; }
  // reading questions
  const rq = t.closest("[data-rq]"); if (rq && !rq.disabled) { const box = rq.closest(".drill"); $$(".opt", box).forEach(b => { b.disabled = true; if (b.dataset.ans === b.dataset.a) b.classList.add("right"); }); if (rq.dataset.ans !== rq.dataset.a) rq.classList.add("wrong"); else confetti(rq); const x = $("[data-rqx]", box); x && x.classList.remove("hidden"); return; }
  const rd = t.closest("[data-readdone]"); if (rd) { S.texts = S.texts || {}; S.texts[rd.dataset.readdone] = Date.now(); logToday("sec", 300); save(); toast("Nice reading. Tap words you don't know to add them to review."); return; }
  const rv = t.closest("[data-reveal]"); if (rv) { const el = document.getElementById(rv.dataset.reveal); el && el.classList.toggle("hidden"); return; }
  // tools
  if (t.closest("[data-iextoggle]")) { const off = localStorage.getItem("taival.iex") !== "off"; localStorage.setItem("taival.iex", off ? "off" : "on"); document.body.classList.toggle("no-iex", off); $$("[data-iextoggle]").forEach(b => { b.textContent = (off ? "Show" : "Hide") + " examples"; b.setAttribute("aria-pressed", !off); }); return; }
  if (t.closest("[data-iqgo]")) { const v = $("#iq").value.trim().toLowerCase(); if (v) { const r = inflSearchResults(v); location.hash = "#/tools/inflect/" + encodeURIComponent(r.length && (r[0][0].w === v || r[0][2]) ? r[0][0].w : v); } return; }
  const fw = t.closest("[data-fromword]"); if (fw) { FROMWORD = { hash: CUR, word: fw.dataset.fromword }; }
  if (t.closest("[data-back]")) { REOPEN = FROMWORD && FROMWORD.hash === PREV ? FROMWORD : null; FROMWORD = null; history.back(); return; }
  if (t.closest("[data-xray]")) { const v = $("#xin").value.trim(); if (v) location.hash = "#/tools/xray/" + encodeURIComponent(v); return; }
  const numWord = n => $("#nmode") && $("#nmode").value === "ord" ? ordFi(n) : numFi(n);
  if (t.closest("[data-numq]")) { const r = +$("#nrange").value, ord = $("#nmode").value === "ord"; numQ = Math.floor(Math.random() * (r + 1)); if (ord && numQ === 0) numQ = 1; say(numWord(numQ)); $("#nfb").innerHTML = ""; $("#nans").value = ""; $("#nans").focus(); return; }
  if (t.closest("[data-numrep]")) { if (numQ != null) say(numWord(numQ), 0.7); return; }
  if (t.closest("[data-numcheck]")) { if (numQ == null) { toast("Press New number first"); return; } const v = $("#nans").value; if (v === "") { toast("Type the number in digits first"); return; } const ok = +v === numQ, ord = $("#nmode").value === "ord"; $("#nfb").innerHTML = `<div class="fbx ${ok ? "ok" : "bad"}"><b class="${ok ? "okc" : "badc"}">${ok ? "Oikein!" : "Not quite."}</b> ${numQ}${ord ? "." : ""} = ${esc(numWord(numQ))}${ord ? "" : ` · <span class="mono sp">${esc(spokenNum(numFi(numQ)))}</span>`}</div>`; if (ok) confetti($("#nfb")); return; }
  // settings
  const st = t.closest("[data-set] button"); if (st) { const k = st.parentElement.dataset.set; let v = st.dataset.v; if (k !== "theme" && k !== "gloss" && k !== "en" && k !== "voiceGender" && k !== "bgAnim") v = +v; if (k === "bgAnim") v = v === "on"; S.settings[k] = v; if (k === "bgAnim" && window.skySync) skySync(); if (k === "voiceGender") { S.settings.voice = ""; pickVoice(); say(v === "male" ? "Hei, minä olen mies." : "Hei, minä olen nainen."); } save(); if (k === "theme" || k === "en") applyTheme(); const y = scrollY; render(); scrollTo(0, y); return; }
  if (t.closest("[data-export]")) { const blob = new Blob([JSON.stringify(S, null, 1)], { type: "application/json" }); const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "taival-progress-" + dayKey() + ".json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); return; }
  if (t.closest("[data-reset]")) { if (confirm("Delete all progress in this browser? This can't be undone. Export a backup first if you might want it.")) { localStorage.removeItem(STORE_KEY); load(); applyTheme(); location.hash = "#/today"; render(); onboarding(); } return; }
  // yki speaking
  const ys = t.closest("[data-yspeak]"); if (ys) { const [p, k] = ys.dataset.yspeak.split(",").map(Number); runTimer(p, "Prepare", () => { say("Aloita nyt."); runTimer(k, "Speak now", () => { toast("Time. How did it go?"); }); }); return; }
  const yt = t.closest("[data-ytrans]"); if (yt) { yt.classList.add("playing"); const out = $("#ytr"); out.classList.remove("hidden"); out.textContent = "Listening…"; listen(alts => { out.innerHTML = `<b>I heard:</b> ${esc(alts[0])}<br>${morphText(alts[0])}`; }, () => yt.classList.remove("playing")); return; }
});
document.addEventListener("change", e => {
  const t = e.target;
  if (t.matches("[data-wf]")) { wf[t.dataset.wf] = t.value; wf.n = 60; render(); }
  if (t.matches("[data-pf]")) { pf[t.dataset.pf] = t.value; pf.n = 12; render(); }
  if (t.matches("[data-idft]")) { idTh = t.value; if (location.hash !== "#/learn/idioms") location.hash = "#/learn/idioms"; else render(); }
  if (t.matches("[data-inflsel]")) location.hash = "#/tools/inflect/" + encodeURIComponent(t.value);
  if (t.matches("[data-setvoice]")) { S.settings.voice = t.value; save(); pickVoice(); say("Hei! Näin minä puhun."); }
  if (t.matches("[data-import]")) { const f = t.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { try { const d = JSON.parse(r.result); if (!d.cards || !d.settings) throw 0; localStorage.setItem(STORE_KEY, JSON.stringify(d)); load(); applyTheme(); toast("Progress restored"); render(); } catch (err) { toast("That file isn't a Taival backup"); } }; r.readAsText(f); }
});
let qT;
document.addEventListener("input", e => {
  const t = e.target;
  if (t.id === "palIn") { palSel = 0; palRender(); }
  if (t.matches("input[data-wf='q']")) { clearTimeout(qT); qT = setTimeout(() => { wf.q = t.value; wf.n = 60; render(); }, 250); }
  if (t.matches("input[data-pf='q']")) { clearTimeout(qT); qT = setTimeout(() => { pf.q = t.value; pf.n = 12; render(); const i = $("input[data-pf='q']"); i && (i.focus(), i.setSelectionRange(i.value.length, i.value.length)); }, 300); }
  if (t.id === "iq") { const r = inflSearchResults(t.value); $("#iqres").innerHTML = r.map(([x, k, why]) => `<a class="tile li" href="#/tools/inflect/${encodeURIComponent(x.w)}" style="text-decoration:none;padding:10px 14px"><span class="tg" style="color:${POS_COL[k]}">${POS_NAME[k]}</span><div><b>${esc(x.w)}</b> <span class="muted">· ${trq(x.en, t.value, "in")}</span>${why ? `<div class="sub">${esc(why)}</div>` : ""}</div><span class="dim" style="font-size:12px">${esc(typeName(x, k))}</span></a>`).join("") || (t.value.trim() ? `<div class="dim" style="font-size:13px;padding:6px 4px">Not in the list. Press Enter to see similar words and a predicted table.</div>` : ""); }
  if (t.id === "nin") { const n = Math.max(0, Math.min(999999999, +t.value || 0)); const s = numFi(n); $("#nout").textContent = s; $("#nsp").textContent = "spoken: " + spokenNum(s); $("#nplay").innerHTML = playBtn(s, "Listen") + playBtn(spokenNum(s), "Spoken", { spoken: true });
    if (n >= 1) { const o = ordFi(n); $("#nord").textContent = o; $("#nordnum").textContent = "· " + n.toLocaleString("fi-FI") + "."; $("#nordplay").innerHTML = playBtn(o, "Listen"); } else { $("#nord").textContent = "nollas"; $("#nordnum").textContent = ""; $("#nordplay").innerHTML = playBtn("nollas", "Listen"); } }
  if (t.id === "ytext") { localStorage.setItem(t.dataset.store, t.value); $("#wc").textContent = (t.value.trim() ? t.value.trim().split(/\s+/).length : 0) + " words"; }
});
document.addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openPal(); return; }
  if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) { e.preventDefault(); openPal(); return; }
  if (e.key === "Escape") { if ($("#modal").classList.contains("on") && !S.onboarded) return; closeOverlays(); return; }
  if (e.code === "Space" && $("#dlgctl") && !/INPUT|TEXTAREA|SELECT|BUTTON/.test(e.target.tagName)) { e.preventDefault(); if (PLAYER.state === "playing") playerPause(); else if (PLAYER.state === "paused") playerResume(); else playerStart(); return; }
  if ($("#pal").classList.contains("on")) {
    if (e.key === "ArrowDown") { palSel = Math.min(palSel + 1, palList.length - 1); palRender(); e.preventDefault(); }
    if (e.key === "ArrowUp") { palSel = Math.max(palSel - 1, 0); palRender(); e.preventDefault(); }
    if (e.key === "Enter") { palGo(palList[palSel]); e.preventDefault(); }
    return;
  }
  if (e.target.matches && e.target.matches("[data-drillin]") && e.key === "Enter") { $(`[data-drillcheck="${e.target.dataset.drillin}"]`).click(); }
  if (e.target.id === "xin" && e.key === "Enter") $("[data-xray]").click();
  if (e.target.id === "iq" && e.key === "Enter") $("[data-iqgo]").click();
  if (e.target.id === "nans" && e.key === "Enter") $("[data-numcheck]").click();
  if (CUR.startsWith("/learn/grammar/") && /^[1-4]$/.test(e.key) && !/INPUT|TEXTAREA/.test(e.target.tagName)) {
    const open = $$(".drill").find(d => $$(".opt", d).length && !$$(".opt", d).some(b => b.disabled)); if (open) { const b = $$(".opt", open)[+e.key - 1]; b && b.click(); }
  }
});
document.addEventListener("pointermove", e => { const t = e.target.closest && e.target.closest(".tile"); if (!t) return; const r = t.getBoundingClientRect(); t.style.setProperty("--mx", e.clientX - r.left + "px"); t.style.setProperty("--my", e.clientY - r.top + "px"); }, { passive: true });
/* ---------- dialogue player: play, pause, resume, stop ---------- */
const PLAYER = { state: "idle", i: 0, t: 0 };
function dlgControls() {
  const s = PLAYER.state, n = $$(".bub").length;
  const pos = n ? `<span class="dim mono" style="font-size:12px">Line ${Math.min(PLAYER.i + 1, n)} of ${n}</span>` : "";
  if (s === "playing") return `<button class="btn" data-dlgpause>${icon("pause")} Pause</button><button class="btn" data-dlgstop>${icon("stop")} Stop</button>${pos}`;
  if (s === "paused") return `<button class="btn pri" data-dlgresume>${icon("play")} Resume</button><button class="btn" data-dlgstop>${icon("stop")} Stop</button><span class="dim mono" style="font-size:12px">Paused · line ${PLAYER.i + 1} of ${n}</span>`;
  return `<button class="btn pri" data-dlgplay>${icon("play")} Play all</button><span class="dim mono" style="font-size:12px">Space to play or pause</span>`;
}
function playerUI() {
  const c = $("#dlgctl"); if (c) c.innerHTML = dlgControls();
  $$(".bub").forEach((b, j) => b.classList.toggle("speaking", PLAYER.state !== "idle" && j === PLAYER.i));
}
function playerStep() {
  if (PLAYER.state !== "playing") return;
  const bubs = $$(".bub");
  if (!bubs.length || PLAYER.i >= bubs.length) { playerStop(); return; }
  const b = bubs[PLAYER.i]; playerUI();
  b.scrollIntoView({ block: "center", behavior: "smooth" });
  const text = $(".f", b).textContent, mine = b.classList.contains("mine") && dlg.mask;
  if (mine) { // practise mode: leave a gap for the learner to say the line, then reveal it
    b.classList.add("yourturn");
    PLAYER.t = setTimeout(() => { if (PLAYER.state !== "playing") return; b.classList.remove("yourturn", "masked"); PLAYER.i++; playerStep(); }, 1800 + text.length * 70);
    return;
  }
  speak(text, { alt: b.classList.contains("me"), onend: () => { if (PLAYER.state !== "playing") return; PLAYER.i++; PLAYER.t = setTimeout(playerStep, 400); } });
}
function playerStart() { PLAYER.state = "playing"; PLAYER.i = 0; playerStep(); }
function playerPause() { PLAYER.state = "paused"; clearTimeout(PLAYER.t); stopSpeech(); $$(".bub.yourturn").forEach(b => b.classList.remove("yourturn")); playerUI(); }
function playerResume() { PLAYER.state = "playing"; playerStep(); }
function playerStop() { PLAYER.state = "idle"; PLAYER.i = 0; clearTimeout(PLAYER.t); stopSpeech(); $$(".bub.yourturn").forEach(b => b.classList.remove("yourturn")); playerUI(); }

let tmr;
function runTimer(sec, label, done) { clearInterval(tmr); let left = sec; $("#tlabel").textContent = label; $("#timer").textContent = left + "s"; tmr = setInterval(() => { left--; const el = $("#timer"); if (!el) { clearInterval(tmr); return; } el.textContent = left + "s"; if (left <= 0) { clearInterval(tmr); done(); } }, 1000); }

/* ---------- boot ---------- */
function boot() {
  load(); S.texts = S.texts || {};
  applyTheme();
  try { buildLexicon(); initCurriculum(); } catch (err) { console.error(err); $("#main").innerHTML = `<div class="empty">Couldn't load the course data: ${esc(err.message)}</div>`; return; }
  pickVoice(); if ("speechSynthesis" in window) speechSynthesis.onvoiceschanged = () => { pickVoice(); };
  $("#foot").innerHTML = footerHTML();
  window.addEventListener("hashchange", render);
  window.addEventListener("resize", placeDock);
  render();
  if (!S.onboarded) onboarding();
  document.fonts && document.fonts.ready.then(placeDock);
}
boot();

if (localStorage.getItem("taival.iex") === "off") document.body.classList.add("no-iex");
