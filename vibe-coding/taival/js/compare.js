/* Taival comparison: basic, "more" and "most" forms (iso, isompi, isoin) as a list and a practice round */
"use strict";
const CMP = (window.TV_COMPARE || []).map(g => Object.assign({}, g, { rows: g.rows.map(([w, en, cmp, sup, cf, ce, sf, se, x = {}]) => ({ w, en, cmp, sup, cf, ce, sf, se, x, g: g.id })) }));
const CMP_ALL = CMP.flatMap(g => g.rows);
const CMP_STATE = { g: localStorage.getItem("taival.cmp.g") || "all", mode: localStorage.getItem("taival.cmp.mode") || "pick" };
if (CMP_STATE.g !== "all" && !CMP.some(g => g.id === CMP_STATE.g)) CMP_STATE.g = "all";
const cmpRows = () => CMP_STATE.g === "all" ? CMP_ALL : CMP_ALL.filter(r => r.g === CMP_STATE.g);
const CMP_END = { cmp: /(mpi|mmin|mpana|mpänä)$/, sup: /(immin|iten|impana|impänä|in)$/ };
const CMP_NAME = { cmp: "more", sup: "most" };

/* [part before the ending, ending] */
function cmpSplit(form, k) { const m = form.match(CMP_END[k]); return m ? [form.slice(0, m.index), m[0]] : [form, ""]; }
const cmpCol = (form, k) => { const [a, b] = cmpSplit(form, k); return `${esc(a)}${b ? `<span class="c">${esc(b)}</span>` : ""}`; };
/* the stem the endings are added to: the weak vowel stem (genitive without -n); adverbs use their adjective's stem */
function cmpStem(r) {
  if (r.g === "irr") return "";
  if (r.g === "adv") return r.w === "usein" ? "usea" : r.w === "aikaisin" ? "aikaise" : r.w.replace(/sti$/, "");
  const a = (C.inflection.adjectives || []).find(x => x.w === r.w);
  return a ? first(a.sg.gen).replace(/n$/, "") : r.w.replace(/nen$/, "se");
}
/* why the form looks the way it does, in one line */
function cmpWhy(r, k) {
  const form = r[k], note = r.x[k === "cmp" ? "c" : "s"];
  if (note) return esc(note);
  const st = cmpStem(r), [base, end] = cmpSplit(form, k), E = `<b class="c">-${end}</b>`, S0 = `the stem <b>${esc(st)}-</b>`;
  if (st === base) return `Take ${S0} and add ${E}.`;
  if (k === "cmp") return `Take ${S0}. The last ${st.slice(-1)} turns into e, then add ${E}.`;
  if (/ii$/.test(st) && /e$/.test(base)) return `Take ${S0}. Long ii turns into e, then add ${E}.`;
  if (/(aa|ää|ee)$/.test(st) && base === st.slice(0, -1)) return `Take ${S0}. The long vowel gets shorter, then add ${E}.`;
  return `Take ${S0}. The last ${st.slice(-1)} drops, then add ${E}.`;
}
/* example sentence with the form marked */
function cmpMark(fi, form, html) {
  const i = fi.toLowerCase().indexOf(form); if (i < 0) return esc(fi);
  return esc(fi.slice(0, i)) + html(fi.slice(i, i + form.length)) + esc(fi.slice(i + form.length));
}
const cmpCrumb = last => `<a href="#/learn">Learn</a> / ${last}`;
const cmpFilter = () => `<div class="filters rise"><div class="seg qseg" data-cmpg><button class="${CMP_STATE.g === "all" ? "on" : ""}" data-v="all">All <span class="dim">${CMP_ALL.length}</span></button>${CMP.map(g => `<button class="${CMP_STATE.g === g.id ? "on" : ""}" data-v="${g.id}">${esc(g.t)} <span class="dim">${g.rows.length}</span></button>`).join("")}</div></div>`;
const cmpRule = () => { const g = GBY.vertailu; return g ? `<button class="rc" data-rule="g:vertailu">${icon("book", "s")}<b>${g.lvl}·${g.n}</b>Comparison</button>` : ""; };
const cmpBindFilter = fn => $$("[data-cmpg] button").forEach(b => b.onclick = () => { CMP_STATE.g = b.dataset.v; localStorage.setItem("taival.cmp.g", b.dataset.v); fn(); });

function cmpRow(r) {
  const st = cmpStem(r);
  const col = (k, f, e) => `<div class="cmp-c"><div class="cmp-l">${CMP_NAME[k]}</div><div class="cmp-w"><span>${cmpCol(r[k], k)}</span>${spk(r[k])}</div>${r.x.alt && k === "cmp" ? `<div class="dim cmp-alt">also ${esc(r.x.alt.filter(a => /mpi$/.test(a)).join(", "))}</div>` : ""}${r.x.alt && k === "sup" && r.x.alt.some(a => /in$/.test(a)) ? `<div class="dim cmp-alt">also ${esc(r.x.alt.filter(a => /in$/.test(a)).join(", "))}</div>` : ""}
    <div class="cmp-ex">${spk(f)}<div><div>${cmpMark(f, r[k], t => `<mark>${esc(t)}</mark>`)}</div><div class="dim">${tr(e)}</div></div></div></div>`;
  return `<div class="cmp-row"><div class="cmp-c"><div class="cmp-l">basic</div><div class="cmp-w">${LEX.has(r.w) ? `<button class="cmp-b" data-cmpw="${esc(r.w)}" title="Word details">${esc(r.w)}</button>` : `<span>${esc(r.w)}</span>`}${spk(r.w)}</div><div class="muted" style="font-size:14px">${tr(r.en)}</div>${st && st !== r.w ? `<div style="margin-top:8px"><span class="stem"><b>${esc(st)}-</b><i>stem</i></span></div>` : ""}</div>${col("cmp", r.cf, r.ce)}${col("sup", r.sf, r.se)}</div>`;
}
route(/^\/learn\/comparison$/, () => {
  later(() => { cmpBindFilter(render); $$("[data-cmpw]").forEach(b => b.onclick = () => openWord(b.dataset.cmpw)); });
  const gs = CMP_STATE.g === "all" ? CMP : CMP.filter(g => g.id === CMP_STATE.g);
  return ph("Comparison", "Good, better, best: hyvä, parempi, paras. Every word in its three forms, with an example for each.", `<a class="btn pri" href="#/learn/comparison/practice">${icon("target")} Practise</a>`, cmpCrumb("Comparison")) +
    cmpFilter() +
    `<div class="note rise d1" style="margin-bottom:16px"><b class="c">-mpi</b> means “more” and <b class="c">-in</b> means “most”: <i>iso → iso<b class="c">mpi</b> → iso<b class="c">in</b></i>. “Than” is <b>kuin</b>: <i>Juna on nopeampi <b>kuin</b> bussi.</i> <span style="margin-left:6px">${cmpRule()}</span></div>` +
    gs.map(g => `<section class="tile pad rise d2 cmp-sec"><h2>${esc(g.t)}</h2><p class="muted">${esc(g.h)}</p><div class="cmp-row cmp-head" aria-hidden="true"><div>basic</div><div>more</div><div>most</div></div>${g.rows.map(cmpRow).join("")}</section>`).join("");
});

/* ---------- practice ---------- */
/* wrong answers a learner might really give */
function cmpWrong(r, k) {
  const right = r[k], st = cmpStem(r), out = [r[k === "cmp" ? "sup" : "cmp"]];
  if (r.g === "adv") { const a = CMP_ALL.find(x => x.g !== "irr" && x.g !== "adv" && cmpStem(x) === st); if (a) out.push(a[k]); }
  else if (r.w === "hyvä") out.push(k === "cmp" ? "hyvempi" : "hyvin", "paremmin");
  else if (r.w === "hyvin") out.push(k === "cmp" ? "parempi" : "paras", "hyvemmin");
  else if (r.w === "paljon" || r.w === "vähän") { const o = CMP_ALL.find(x => x.g === "irr" && x.w === (r.w === "paljon" ? "vähän" : "paljon")); out.push(o[k], o[k === "cmp" ? "sup" : "cmp"]); }
  else if (r.w === "pitkä") out.push(k === "cmp" ? "pitkämpi" : "pitkin");
  else if (r.w === "mielellään") out.push("mielemmin");
  else if (r.w === "lähellä" || r.w === "kaukana") { const o = CMP_ALL.find(x => x.g === "irr" && x.w === (r.w === "kaukana" ? "lähellä" : "kaukana")); out.push(o[k]); }
  else if (k === "cmp") { const w = r.w; out.push(/nen$/.test(w) ? w.slice(0, -3) + "mpi" : /[aeiouyäö]$/.test(w) ? w + "mpi" : w + "empi"); if (/[aä]$/.test(st)) out.push(r.cmp !== st + "mpi" ? st + "mpi" : /e[aä]$/.test(st) ? st.slice(0, -1) + "mpi" : st.slice(0, -1) + "empi"); }
  else { out.push(/[oi]$/.test(st) ? st.slice(0, -1) + "in" : st + "in"); if (/[aeiouyäö]$/.test(r.w)) out.push(r.w + "in"); }
  out.push(r.w);
  const ok = new Set([right].concat(r.x.alt || []));
  return [...new Set(out)].filter(x => !ok.has(x)).slice(0, 3);
}
function cmpDiag(r, k, v) {
  const o = k === "cmp" ? "sup" : "cmp", clean = norm(v);
  if (clean === norm(r[o])) return k === "cmp" ? `<b>${esc(r[o])}</b> means “most”. Here you need “more”.` : `<b>${esc(r[o])}</b> means “more”. Here you need “most”.`;
  if (clean === norm(r.w)) return `<b>${esc(r.w)}</b> is the basic form. Here you need “${CMP_NAME[k]}”.`;
  if (k === "cmp" && /e[aä]$/.test(r.w) && clean === norm(r.w.slice(0, -1) + "empi")) return `<b>${esc(clean)}</b> is what you hear in spoken Finnish. In writing it is <b>${esc(r.cmp)}</b>.`;
  const adverb = r.g === "adv" || r.w === "hyvin";
  if (adverb && /(mpi|[^m]in|paras)$/.test(clean) && CMP_ALL.some(x => x.cmp === clean || x.sup === clean)) return `<b>${esc(clean)}</b> describes a person or a thing. This sentence tells <i>how</i> something is done, so you need the adverb.`;
  if (r.w === "hyvä" && clean === "paremmin") return `<b>paremmin</b> tells <i>how</i> something is done. This sentence describes a thing, so you need the adjective.`;
  return "";
}
route(/^\/learn\/comparison\/practice$/, () => {
  later(() => cmpRound($("#cmpstage")));
  return ph("Comparison practice", "Fill in the missing form: “more” or “most”.", "", `${cmpCrumb(`<a href="#/learn/comparison">Comparison</a> / Practice`)}`) + cmpFilter() + `<div class="tile gstage rise" id="cmpstage"></div>`;
});
function cmpRound(el) {
  const PATH = "/learn/comparison/practice";
  let qs, i, right, missed, q, given, ok, note;
  cmpBindFilter(render);
  function start() {
    const a = shuffle(cmpRows()).map(r => ({ r, k: Math.random() < .5 ? "cmp" : "sup" }));
    qs = (a.length >= 10 ? a : a.concat(shuffle(a).map(x => ({ r: x.r, k: x.k === "cmp" ? "sup" : "cmp" })))).slice(0, 10);
    i = 0; right = 0; missed = []; next();
  }
  function next() {
    if (i >= qs.length) { end(); return; }
    q = qs[i]; given = null; ok = false; note = "";
    q.opts = q.opts || shuffle([q.r[q.k]].concat(cmpWrong(q.r, q.k)));
    draw();
  }
  function draw() {
    const { r, k } = q, form = r[k], fi = k === "cmp" ? r.cf : r.sf, en = k === "cmp" ? r.ce : r.se, done = given != null, pick = CMP_STATE.mode === "pick";
    el.innerHTML = `<div class="row between gtop"><div class="seg sm" data-cmpm>${[["pick", "Choose"], ["type", "Type"]].map(([v, t]) => `<button class="${CMP_STATE.mode === v ? "on" : ""}" data-v="${v}">${t}</button>`).join("")}</div><span class="gscore">${i + 1} / ${qs.length} · ${right} right</span></div>
      <div class="cmp-ask"><b>${esc(r.w)}</b> <span class="dim">${tr(r.en)}</span> ${icon("arr", "s")} <span class="tg c">${CMP_NAME[k]}</span></div>
      <div class="cmp-s">${cmpMark(fi, form, t => done ? `<b class="cmp-fill">${cmpCol(t, k)}</b>` : `<span class="cmp-gap" aria-label="missing word"></span>`)}</div>
      <div class="muted cmp-se">${done ? esc(en) : tr(en)}</div>
      ${pick ? `<div class="q-opts">${q.opts.map((o, j) => `<button class="opt ${done ? (o === form ? "right" : o === given ? "wrong" : "") : ""}" data-cmpo="${j}" ${done ? "disabled" : ""}><kbd>${j + 1}</kbd>${esc(o)}</button>`).join("")}</div>`
        : done ? "" : `<div class="inrow"><div class="field big"><input id="cmpin" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer"></div><button class="btn pri" style="height:58px" data-cmpcheck>Check ↵</button></div><div class="row" style="margin-top:8px">${["ä", "ö"].map(c => `<button class="btn sm" data-cmpch="${c}">${c}</button>`).join("")}</div>`}
      ${done ? `<div class="fbx ${ok ? "ok" : "bad"}">${ok ? `<b class="okc">Oikein!</b> ${note}` : `<b class="badc">Not quite.</b> ${pick ? "" : `You wrote <b>${esc(given)}</b>. `}The answer is <b>${esc(form)}</b>. ${cmpDiag(r, k, given)}`}
        <p style="margin-top:8px">${cmpWhy(r, k)}</p><p style="margin-top:8px">${esc(r.w)} – ${cmpCol(r.cmp, "cmp")} – ${cmpCol(r.sup, "sup")}</p><div class="chips" style="margin-top:10px">${cmpRule()}</div></div>
        <div class="row" style="justify-content:center;margin-top:16px">${playBtn(fi, "Listen")}<button class="btn pri" data-cmpnext>${i + 1 < qs.length ? "Next" : "See result"} ${icon("arr")}</button></div>` : ""}`;
    $$("[data-cmpm] button", el).forEach(b => b.onclick = () => { CMP_STATE.mode = b.dataset.v; localStorage.setItem("taival.cmp.mode", b.dataset.v); draw(); });
    $$("[data-cmpo]", el).forEach(b => b.onclick = () => answer(q.opts[+b.dataset.cmpo]));
    $$("[data-cmpch]", el).forEach(b => b.onclick = () => { const n = $("#cmpin", el), p = n.selectionStart; n.value = n.value.slice(0, p) + b.dataset.cmpch + n.value.slice(n.selectionEnd); n.focus(); n.setSelectionRange(p + 1, p + 1); });
    const c = $("[data-cmpcheck]", el), nx = $("[data-cmpnext]", el), inp = $("#cmpin", el);
    if (c) c.onclick = submit; if (nx) nx.onclick = fwd; if (inp) inp.focus({ preventScroll: true });
  }
  const submit = () => { const n = $("#cmpin", el); if (n && n.value.trim()) answer(n.value.trim()); };
  const fwd = () => { i++; next(); };
  function answer(v) {
    if (given != null) return;
    const { r, k } = q, alts = [r[k]].concat((r.x.alt || []).filter(a => CMP_END[k].test(a))), n = norm(v), plain = s => s.replace(/ä/g, "a").replace(/ö/g, "o");
    given = v; ok = alts.includes(n);
    if (ok && n !== r[k]) note = `<b>${esc(n)}</b> is correct too.`;
    else if (!ok && alts.some(a => plain(a) === plain(n))) { ok = true; note = `Remember the dots: <b>${esc(r[k])}</b>.`; }
    if (ok) right++; else missed.push(q);
    if (LEX.has(r.w)) playCredit(r.w, ok);
    draw(); say(k === "cmp" ? r.cf : r.sf);
  }
  function end() {
    el.innerHTML = `<div class="gend rise"><div class="big grad">${right} / ${qs.length}</div><p class="muted" style="margin-top:10px">${missed.length ? "Look at these once more:" : "All correct. Hienoa!"}</p>
      ${missed.length ? `<div class="cmp-miss">${missed.map(({ r }) => `<div><span>${esc(r.w)} – ${cmpCol(r.cmp, "cmp")} – ${cmpCol(r.sup, "sup")}</span>${spk(`${r.w}, ${r.cmp}, ${r.sup}`)}</div>`).join("")}</div>` : ""}
      <div class="row" style="justify-content:center;margin-top:18px">${missed.length ? `<button class="btn pri" data-cmpredo>Practise these again</button>` : ""}<button class="btn${missed.length ? "" : " pri"}" data-cmpagain>New round</button><a class="btn" href="#/learn/comparison">Word list</a></div></div>`;
    $("[data-cmpagain]", el).onclick = start;
    const redo = $("[data-cmpredo]", el); if (redo) redo.onclick = () => { qs = shuffle(missed).map(x => ({ r: x.r, k: x.k })); i = 0; right = 0; missed = []; next(); };
  }
  const key = e => {
    if (CUR !== PATH || !el.isConnected) { document.removeEventListener("keydown", key); return; }
    if (e.ctrlKey || e.metaKey || e.altKey || i >= qs.length || $("#scrim.on")) return;
    if (e.key === "Enter") { if (given != null) { e.preventDefault(); fwd(); } else if (e.target.id === "cmpin") { e.preventDefault(); submit(); } }
    else if (/^[1-4]$/.test(e.key) && given == null && CMP_STATE.mode === "pick" && !/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) { const o = q.opts[+e.key - 1]; o && answer(o); }
  };
  document.addEventListener("keydown", key);
  start();
}
