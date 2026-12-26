/* Taival: Finland. Short bilingual pages on symbols, facts, nature, history, holidays and customs, and a quiz.
   The texts are in data/finland.js. Every Finnish word can be tapped, and each page lists its key words for the reviews. */
"use strict";
const FIN = window.TV_FINLAND;
const FIN_PAGES = [
  { id: "symbols", en: "National symbols", fi: "Kansallissymbolit", d: "The flag, the bear, rye bread and what else stands for Finland", pic: "bear", w: ["siniristilippu", "vaakuna", "leijona", "kansallislaulu", "karhu", "joutsen", "ahven", "koivu", "kielo", "ruisleipä", "kansanäänestys"] },
  { id: "facts", en: "Key facts", fi: "Perustiedot", d: "Population, languages, government and the largest cities", pic: "classical_building", w: ["Suomi", "pääkaupunki", "väestö", "alue", "tasavalta", "presidentti", "eduskunta", "itsenäisyys", "maakunta", "kunta", "kieli", "raja"] },
  { id: "nature", en: "Nature", fi: "Luonto", d: "Lakes, forests, the midnight sun and the northern lights", pic: "evergreen_tree", w: ["luonto", "järvi", "metsä", "saari", "saaristo", "joki", "tunturi", "napapiiri", "revontulet", "kaamos", "kansallispuisto", "saamelainen"] },
  { id: "history", en: "History", fi: "Historia", d: "From the Ice Age to today in short sentences", pic: "scroll", w: ["historia", "kuningas", "keisari", "suuriruhtinaskunta", "sota", "talvisota", "rauha", "itsenäisyys", "vaalit", "äänestää", "yliopisto", "liittyä"] },
  { id: "holidays", en: "Holidays and flag days", fi: "Juhlapäivät", d: "Which days are free, and when the flag flies", pic: "party_popper", w: ["juhla", "vapaapäivä", "joulu", "pääsiäinen", "vappu", "juhannus", "itsenäisyyspäivä", "uusi vuosi", "äitienpäivä", "isänpäivä", "liputuspäivä"] },
  { id: "customs", en: "Customs", fi: "Tavat", d: "Sauna, coffee, summer cottages and the big holidays", pic: "person_in_steamy_room", w: ["tapa", "sauna", "löyly", "kiuas", "kahvi", "mökki", "jokaisenoikeus", "marja", "sieni", "nimipäivä", "sima", "kokko"] }
];
const finCrumb = last => `<a href="#/learn">Learn</a> / ${last ? `<a href="#/learn/finland">Finland</a> / ${last}` : "Finland"}`;
const finWords = p => p.w.map(w => LEX.get(w.toLowerCase())).filter(w => w && w.exf);
/* English can be hidden to read the Finnish first */
let finEn = localStorage.getItem("taival.fin.en") !== "off";

const finFi = t => `<span lang="fi">${morphText(t)}</span>`;
const finEnTx = p => p[1] && p[1] !== p[0] ? `<div class="fin-en">${esc(p[1])}</div>` : "";
const finText = p => `<div class="fin-tx">${spk(p[0])}<div><p>${finFi(p[0])}</p>${finEnTx(p)}</div></div>`;
const finPair = p => `<div>${finFi(p[0])}</div>${finEnTx(p)}`;
const finYear = y => y && y.length ? `<span class="tg">${esc(y[1] || y[0])}</span>` : "";
const finCard = (k, title, year, text, extra = "") => `<section class="tile pad fin-card">${k ? `<div class="row between"><span class="lbl">${esc(k[1])}</span>${finYear(year)}</div>` : ""}${extra}<h2>${finFi(title[0])} ${spk(title[0])}</h2>${title[1] !== title[0] ? `<div class="muted">${esc(title[1])}</div>` : ""}${finText(text)}</section>`;
const finGrid = html => `<div class="fin-grid rise d2">${html}</div>`;
const finHead = (fi, en) => `<h2 class="sec">${esc(en)} <span class="dim" lang="fi">${esc(fi)}</span></h2>`;
/* the proportions in the Flag Act: 11 by 18, the cross 3 wide and 5 from the pole */
const FIN_FLAG = `<svg class="fin-flag" viewBox="0 0 18 11" role="img" aria-label="The flag of Finland"><path fill="#fff" d="M0 0h18v11H0z"/><path fill="#002f6c" d="M5 0h3v11H5zM0 4h18v3H0z"/></svg>`;
const FIN_DRAW = {
  symbols: () => finGrid(FIN.symbols.map(x => finCard(x.k, x.n, x.y, x.t, x.id === "flag" ? FIN_FLAG : "")).join("")) +
    finHead("Tunnettuja suomalaisia", "Well-known Finns") + `<div class="tile pad fin-list">${FIN.people.map(p => `<div><b lang="fi">${esc(p.n)}</b><div>${finPair(p.t)}</div></div>`).join("")}</div>`,
  facts: () => finGrid(FIN.facts.map(x => finCard(x.k, x.v, null, x.t)).join("")) +
    finHead("Suurimmat kaupungit", "The largest cities") + `<div class="tile pad"><p class="dim fin-sm">Residents on 31 December 2025</p><div class="fin-bars">${FIN.cities.map(([c, n]) => `<div><b lang="fi">${esc(c)} ${spk(c)}</b><i><i style="width:${(n / FIN.cities[0][1] * 100).toFixed(1)}%"></i></i><span class="mono">${n.toLocaleString("en-GB")}</span></div>`).join("")}</div></div>`,
  nature: () => finGrid(FIN.nature.map(x => finCard(null, x.k, null, x.t)).join("")),
  customs: () => finGrid(FIN.customs.map(x => finCard(null, x.k, null, x.t)).join("")),
  history: () => `<ol class="tile pad fin-time rise d2">${FIN.history.map(x => `<li><b>${esc(x.y[1] || x.y[0])}</b>${finText(x.t)}</li>`).join("")}</ol>`,
  holidays: () => finHead("Juhlapyhät", "Public holidays") + `<div class="tile pad fin-list rise d2">${FIN.holidays.map(h => `<div><div><b lang="fi">${esc(h.n[0])}</b>${h.free ? "" : " *"} ${spk(h.n[0])}<div class="fin-en">${esc(h.n[1])}</div></div><div>${finPair(h.w)}</div></div>`).join("")}<p class="dim fin-sm">* Not an official holiday, but most people have the day off.</p></div>` +
    [[true, "Viralliset liputuspäivät", "Official flag days"], [false, "Vakiintuneet liputuspäivät", "Customary flag days"]].map(([law, fi, en]) => finHead(fi, en) + `<div class="tile pad fin-list">${FIN.flags.filter(x => x.law === law).map(x => `<div><div><b lang="fi">${esc(x.n[0])}</b> ${spk(x.n[0])}<div class="fin-en">${esc(x.n[1])}</div></div><div>${finPair(x.w)}</div></div>`).join("")}</div>`).join("")
};
const finSources = () => `<details class="tile pad fin-src"><summary>Sources</summary><p class="dim fin-sm">Checked in ${esc(FIN.checked)}. Figures change, so open the source for the newest ones.</p><ul>${FIN.sources.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("")}</ul></details>`;
const finBest = () => +localStorage.getItem("taival.fin.best") || 0;
const finQuizTile = () => `<a class="tile pad fin-quiz" href="#/learn/finland/quiz"><img src="img/w/graduation_cap.png" alt=""><span><b>Finland quiz</b><small>12 questions out of ${FIN.quiz.length}, different each time${finBest() ? ` · best ${finBest()} / 12` : ""}</small></span><span class="btn pri">Start ${icon("arr")}</span></a>`;

route(/^\/learn\/finland$/, () => ph("Finland", "Learn about the country in its own language. Short Finnish texts with English below: tap any word, or press the speaker to listen.", "", finCrumb()) +
  `<div class="grid g3">${FIN_PAGES.map((p, i) => `<a class="tile pad fin-hub rise d${i + 1}" href="#/learn/finland/${p.id}"><img src="img/w/${p.pic}.png" alt=""><b>${p.en}</b><span class="dim" lang="fi">${p.fi}</span><span class="muted">${p.d}</span></a>`).join("")}</div>${finQuizTile()}${finSources()}`);

route(/^\/learn\/finland\/(symbols|facts|nature|history|holidays|customs)$/, id => {
  const i = FIN_PAGES.findIndex(p => p.id === id), p = FIN_PAGES[i], next = FIN_PAGES[i + 1], words = finWords(p);
  const left = () => words.filter(w => !SRS.has("w:" + w.fi));
  later(() => {
    $("[data-finen]").onclick = () => { finEn = !finEn; localStorage.setItem("taival.fin.en", finEn ? "on" : "off"); $(".fin").classList.toggle("no-en", !finEn); $("[data-finen]").textContent = finEn ? "Hide English" : "Show English"; };
    const add = $("[data-finadd]"); if (add) add.onclick = () => { const l = left(); l.forEach(w => SRS.add("w:" + w.fi)); add.disabled = true; add.textContent = "All in review"; toast(`${l.length} words added. They'll come up in your next sessions.`); };
  });
  return ph(p.en, `<span lang="fi">${p.fi}</span>`, `<button class="btn" data-finen>${finEn ? "Hide English" : "Show English"}</button>`, finCrumb(p.en)) +
    `<div class="fin${finEn ? "" : " no-en"}"><div class="tile pad fin-words rise d1"><div class="row between"><span class="lbl">Key words</span>${left().length ? `<button class="btn sm" data-finadd>${icon("plus", "s")} Add ${left().length} to review</button>` : `<span class="tg c">${icon("check", "s")} All in review</span>`}</div>
      <div class="chips">${words.map(w => `<button class="rc" data-word="${esc(w.fi)}"><b>${esc(w.fi)}</b>${esc(gloss(w))}</button>`).join("")}</div></div>
    ${FIN_DRAW[id]()}</div>
    <div class="row fin-next">${next ? `<a class="btn pri" href="#/learn/finland/${next.id}">Next: ${next.en} ${icon("arr")}</a>` : `<a class="btn pri" href="#/learn/finland/quiz">Start the quiz ${icon("arr")}</a>`}<a class="btn" href="#/learn/finland">All Finland pages</a></div>${finSources()}`;
});

/* ---------- quiz ---------- */
route(/^\/learn\/finland\/quiz$/, () => {
  later(() => finQuiz($("#finstage")));
  return ph("Finland quiz", "Choose the right answer. The questions are in Finnish, with English to help.", "", finCrumb("Quiz")) + `<div class="tile gstage rise" id="finstage"></div>`;
});
function finQuiz(el) {
  const PATH = "/learn/finland/quiz", N = 12;
  let qs, i, right, missed, given;
  const start = list => { qs = list.map(q => ({ q, opts: shuffle(q.opts.map((o, j) => ({ o, ok: j === 0 }))) })); i = 0; right = 0; missed = []; given = null; draw(); };
  function draw() {
    if (i >= qs.length) { end(); return; }
    const { q, opts } = qs[i], done = given != null;
    el.innerHTML = `<div class="row between gtop"><span class="gscore">${i + 1} / ${qs.length} · ${right} right</span></div>
      <div class="cmp-s">${finFi(q.q[0])} ${spk(q.q[0])}</div><div class="muted cmp-se">${esc(q.q[1])}</div>
      <div class="q-opts">${opts.map(({ o, ok }, j) => `<button class="opt ${done ? (ok ? "right" : j === given ? "wrong" : "") : ""}" data-fino="${j}" ${done ? "disabled" : ""}><kbd>${j + 1}</kbd><span><span lang="fi">${esc(o[0])}</span>${o[1] !== o[0] ? `<small>${esc(o[1])}</small>` : ""}</span></button>`).join("")}</div>
      ${done ? `<div class="fbx ${opts[given].ok ? "ok" : "bad"}">${opts[given].ok ? `<b class="okc">Oikein!</b>` : `<b class="badc">Not quite.</b> The answer is <b>${esc(q.opts[0][0])}</b>.`}${finText(q.x)}</div>
      <div class="row" style="justify-content:center;margin-top:16px"><button class="btn pri" data-finnext>${i + 1 < qs.length ? "Next" : "See result"} ${icon("arr")}</button></div>` : ""}`;
    $$("[data-fino]", el).forEach(b => b.onclick = () => answer(+b.dataset.fino));
    const nx = $("[data-finnext]", el); if (nx) nx.onclick = fwd;
  }
  const fwd = () => { i++; given = null; draw(); };
  function answer(j) { if (given != null || !qs[i].opts[j]) return; given = j; if (qs[i].opts[j].ok) right++; else missed.push(qs[i].q); draw(); }
  function end() {
    const best = qs.length === N && right > finBest(); if (best) localStorage.setItem("taival.fin.best", right);
    el.innerHTML = `<div class="gend rise"><div class="big grad">${right} / ${qs.length}</div><p class="muted" style="margin-top:10px">${best ? "New best! " : ""}${missed.length ? "Look at these once more:" : "All correct. Hienoa!"}</p>
      ${missed.length ? `<div class="cmp-miss">${missed.map(q => `<div><span>${esc(q.q[0])}<br><span class="c">${esc(q.opts[0][0])}</span></span>${spk(q.opts[0][0])}</div>`).join("")}</div>` : ""}
      <div class="row" style="justify-content:center;margin-top:18px">${missed.length ? `<button class="btn pri" data-finredo>Try these again</button>` : ""}<button class="btn${missed.length ? "" : " pri"}" data-finagain>New round</button><a class="btn" href="#/learn/finland">All Finland pages</a></div></div>`;
    $("[data-finagain]", el).onclick = () => start(pickN(FIN.quiz, N));
    const redo = $("[data-finredo]", el); if (redo) redo.onclick = () => start(shuffle(missed));
  }
  const key = e => {
    if (CUR !== PATH || !el.isConnected) { document.removeEventListener("keydown", key); return; }
    if (e.ctrlKey || e.metaKey || e.altKey || i >= qs.length || $("#scrim.on") || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === "Enter" && given != null) { e.preventDefault(); fwd(); }
    else if (/^[1-4]$/.test(e.key)) answer(+e.key - 1);
  };
  document.addEventListener("keydown", key);
  start(pickN(FIN.quiz, N));
}
