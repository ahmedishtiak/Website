/* Taival play: Sanapalikat (word blocks).
   You see a meaning and snap colour-coded blocks together to build the Finnish word:
   stem + plural/past marker + case or person ending + possessive + clitic.
   Every puzzle is cut from the real forms in the inflection tables, so consonant gradation
   (katu → kadulla) and vowel harmony (-kaan / -kään) come out right. */
"use strict";

const BK = {
  // block types → colour class (same colours as the rest of the app)
  cls: { stem: "", case: "c", verb: "v", poss: "p", clit: "k", mark: "sp" },
  type: { stem: "vartalo · stem", case: "case ending", verb: "verb ending", poss: "possessive", clit: "clitic", mark: "marker" },
  cases: {
    ine: { en: "in", gram: "inessive · in", e: ["ssa", "ssä"] },
    ela: { en: "out of", gram: "elative · out of, from", e: ["sta", "stä"] },
    ade: { en: "on", gram: "adessive · on, at", e: ["lla", "llä"] },
    abl: { en: "from", gram: "ablative · from, off", e: ["lta", "ltä"] },
    all: { en: "to", gram: "allative · to, onto", e: ["lle"] },
  },
  poss: [["ni", "my"], ["si", "your"], ["mme", "our"], ["nne", "your (plural)"]],
  pers: [[0, "n", "I"], [1, "t", "you"], [3, "mme", "we"], [4, "tte", "you all"], [5, "vat", "they"]],
};
const bkPick = a => a[Math.floor(Math.random() * a.length)];
const bkBack = w => { const m = String(w).toLowerCase().match(/[aouäöy](?=[^aouäöy]*$)/); return !m || /[aou]/.test(m[0]); };
const bkClit = (w, k) => k === "kin" ? "kin" : k === "kaan" ? (bkBack(w) ? "kaan" : "kään") : (bkBack(w) ? "ko" : "kö");
const bkPlural = n => {
  const irr = { person: "people", child: "children", man: "men", woman: "women", foot: "feet", tooth: "teeth", mouse: "mice", fish: "fish", sheep: "sheep" };
  if (irr[n]) return irr[n];
  if (/[^aeiou]y$/.test(n)) return n.slice(0, -1) + "ies";
  if (/(s|x|z|ch|sh)$/.test(n)) return n + "es";
  return n + "s";
};
const bkGloss = en => String(en).replace(/^to /, "").replace(/\s*\(.*?\)\s*/g, " ").split(/[;,/]/)[0].trim();

/* ---------- puzzle makers ---------- */
// noun: case (+ plural) (+ possessive) (+ clitic)
// name the stem the way the rest of the app does: "heikko vartalo · weak stem of kauppa"
function bkStemG(stem, lemma) {
  const o = (stemsOf(lemma) || []).find(x => x.st.toLowerCase() === String(stem).toLowerCase());
  if (o) return `${o.fi} · ${o.en} of ${lemma}`;
  return stem === lemma ? "the word itself" : `vartalo · stem of ${lemma}`;
}
function bkNoun(n, steps) {
  const cks = Object.keys(BK.cases), ck = bkPick(cks);
  const plural = steps >= 2 && Math.random() < 0.35;
  let form = plural ? n.pl[ck] : n.sg[ck];
  if (Array.isArray(form)) form = form[0]; // some cases list two forms
  if (typeof form !== "string" || !form) return null;
  const end = BK.cases[ck].e.find(e => form.endsWith(e)); if (!end) return null;
  let stem = form.slice(0, -end.length), mark = "";
  if (plural) { if (!/[ij]$/.test(stem)) return null; mark = stem.slice(-1); stem = stem.slice(0, -1); }
  const blocks = [{ t: stem, k: "stem", g: bkStemG(stem, n.w) }];
  if (mark) blocks.push({ t: mark, k: "mark", g: "plural" });
  blocks.push({ t: end, k: "case", g: BK.cases[ck].gram });
  // steps = blocks after the stem; plural and case already used some
  const need = steps + 1 - blocks.length; if (need < 0) return null;
  let poss = null, clit = null;
  if (need === 2 || (need === 1 && Math.random() < 0.5)) { poss = bkPick(BK.poss); blocks.push({ t: poss[0], k: "poss", g: poss[1] }); }
  if (blocks.length < steps + 1) { const k = bkPick(["kin", "kaan", "ko"]); clit = bkClit(form, k); blocks.push({ t: clit, k: "clit", g: { kin: "too, also", kaan: "not … either", ko: "question" }[k] }); }
  if (blocks.length !== steps + 1) return null;
  // English
  const noun = plural ? bkPlural(bkGloss(n.en)) : bkGloss(n.en);
  // with a person the elative means "about" (puhua lääkäristä), not "out of"
  const person = /\b(doctor|teacher|friend|mother|father|brother|sister|child|boy|girl|man|woman|wife|husband|neighbour|colleague|boss|student|pupil|nurse|person|people|parent|grandmother|grandfather|aunt|uncle|cousin|baby|son|daughter|guest|customer|driver|worker|employer|employee|dentist|lawyer|waiter|singer|player|teenager|family|men|women|children|police|policeman|cook|chef|seller|researcher|journalist|artist|author|writer|programmer|engineer)s?\b/i.test(bkGloss(n.en));
  let en = `${ck === "ela" && person ? "about" : BK.cases[ck].en} ${poss ? poss[1].replace(" (plural)", "") : "the"} ${noun}`;
  if (poss && poss[0] === "nne") en += " (you all)";
  if (clit) en = /^kin/.test(clit) ? en + " too" : /^k[aä]{2}n/.test(clit) ? "not " + en + " either" : en + "?";
  // decoys: other cases, wrong vowel harmony, the plain dictionary stem (gradation), other possessives/clitics
  const decoys = [];
  const otherCase = bkPick(cks.filter(x => x !== ck)); decoys.push({ t: BK.cases[otherCase].e[bkBack(form) ? 0 : BK.cases[otherCase].e.length - 1], k: "case" });
  if (BK.cases[ck].e.length > 1) decoys.push({ t: BK.cases[ck].e.find(e => e !== end), k: "case" });
  if (n.w !== stem && !plural) decoys.push({ t: n.w, k: "stem" });
  if (poss) decoys.push({ t: bkPick(BK.poss.filter(p => p !== poss))[0], k: "poss" });
  if (clit) decoys.push({ t: clit === "kin" ? bkClit(form, "kaan") : clit.replace(/[aä]/g, m => m === "a" ? "ä" : "a").replace(/[oö]/g, m => m === "o" ? "ö" : "o"), k: "clit" });
  if (plural) decoys.push({ t: "t", k: "mark" });
  return { word: blocks.map(b => b.t).join(""), lemma: n.w, en, blocks, decoys, kind: "noun" };
}
// verb: stem (+ past i) + person (+ clitic)
function bkVerb(v, steps) {
  const past = steps >= 2 && Math.random() < 0.5;
  const [pi, pe, who] = bkPick(BK.pers);
  let form = (past ? v.past : v.pres)[pi]; if (Array.isArray(form)) form = form[0];
  if (typeof form !== "string" || !form) return null;
  const pend = pi === 5 ? (form.endsWith("vät") ? "vät" : "vat") : pe;
  if (!form.endsWith(pend)) return null;
  let stem = form.slice(0, -pend.length), mark = "";
  if (past) {
    // the past marker must be visible: skip verbs whose past looks like the present (etsivät) or whose stem is too short to split (uimme)
    const pres = v.pres[pi]; if (!stem.endsWith("i") || stem.length < 3 || (Array.isArray(pres) ? pres[0] : pres) === form) return null;
    mark = "i"; stem = stem.slice(0, -1);
  }
  const blocks = [{ t: stem, k: "stem", g: bkStemG(stem, v.w) }];
  if (mark) blocks.push({ t: mark, k: "mark", g: "past tense" });
  blocks.push({ t: pend, k: "verb", g: who });
  let clit = null;
  if (blocks.length < steps + 1) { const k = bkPick(["ko", "kin"]); clit = bkClit(form, k); blocks.push({ t: clit, k: "clit", g: k === "ko" ? "question" : "too, also" }); }
  if (blocks.length !== steps + 1) return null;
  const verb = bkGloss(v.en);
  let en;
  if (clit && /^k[oö]$/.test(clit)) en = past ? `did ${who} ${verb}?` : `${who === "I" || who === "you" || who === "we" || who === "they" || who === "you all" ? "do" : "does"} ${who} ${verb}?`;
  else en = `${who} ${verb}${past ? " (past)" : ""}${clit ? " too" : ""}`;
  const decoys = [{ t: bkPick(BK.pers.filter(p => p[1] !== pe))[1], k: "verb" }];
  if (past) decoys.push({ t: "si", k: "mark" });
  if (!past && v.w.slice(0, -1) !== stem) decoys.push({ t: v.w.slice(0, -1), k: "stem" }); // dictionary stem: gradation trap (ottaa → otan)
  if (clit) decoys.push({ t: clit.replace(/[oö]/g, m => m === "o" ? "ö" : "o"), k: "clit" });
  return { word: blocks.map(b => b.t).join(""), lemma: v.w, en, blocks, decoys, kind: "verb" };
}
function bkPuzzle(steps, kind) {
  const L = lvIdx(playLvl());
  const nouns = C.inflection.nouns.filter(n => lvIdx(n.lvl || "A1") <= Math.max(L, 1));
  const verbs = C.inflection.verbs.filter(v => lvIdx(v.lvl || "A1") <= Math.max(L, 1));
  for (let t = 0; t < 40; t++) {
    const useVerb = kind === "verb" || (kind === "mix" && Math.random() < 0.4);
    const p = useVerb ? bkVerb(bkPick(verbs.length ? verbs : C.inflection.verbs), Math.min(steps, 3)) : bkNoun(bkPick(nouns.length ? nouns : C.inflection.nouns), steps);
    if (p) { const seen = new Set(p.blocks.map(b => b.t)); p.decoys = p.decoys.filter(d => d.t && !seen.has(d.t) && (seen.add(d.t), true)).slice(0, 3); return p; }
  }
  return null;
}


/* ---------- grammar chapters behind each block ---------- */
const BK_CH = { harmony: "vokaalisointu", grad: "kpt-vaihtelu", inner: "sisapaikallissijat", outer: "ulkopaikallissijat", local: "paikallissijat",
  poss: "omistusliitteet", clit: "liitepartikkelit", q: "kysymykset", pres: "preesens", past: "imperfekti", plural: "monikko" };
function bkChFor(b, p) {
  if (b.k === "case") { for (const k in BK.cases) if (BK.cases[k].e.includes(b.t)) return k === "ine" || k === "ela" ? BK_CH.inner : BK_CH.outer; return BK_CH.local; }
  if (b.k === "poss") return BK_CH.poss;
  if (b.k === "clit") return /^k[oö]$/.test(b.t) ? BK_CH.q : BK_CH.clit;
  if (b.k === "mark") return p && p.kind === "verb" ? BK_CH.past : BK_CH.plural;
  if (b.k === "verb") return p && p.blocks.some(x => x.k === "mark") ? BK_CH.past : BK_CH.pres;
  if (b.k === "stem" && p && b.t !== p.lemma && !p.lemma.startsWith(b.t)) return BK_CH.grad;
  return "";
}
// a chip that opens the chapter in a side panel (the game stays where it is)
const bkCh = id => typeof GBY !== "undefined" && GBY[id] ? `<button class="rc bk-ch" data-rule="g:${id}">${icon("book", "s")}<b>${GBY[id].lvl}·${GBY[id].n}</b>${esc(GBY[id].te.split(" — ")[0])}</button>` : "";
// a rule hint: what each ending must do, without showing the blocks
function bkRuleTips(p) {
  const stem = p.blocks[0].t, tips = [];
  const harm = p.blocks.some(b => b.k !== "stem" && /[aäoö]/.test(b.t));
  if (harm) { const front = bkFront(stem + (p.blocks[1] && p.blocks[1].k === "mark" ? p.blocks[1].t : "")); tips.push([`<b>${esc(p.lemma)}</b> has ${front ? "front vowels (ä, ö, y)" : "back vowels (a, o, u)"}: endings use <b>${front ? "ä / ö" : "a / o"}</b>.`, BK_CH.harmony]); }
  if (p.blocks[0].t !== p.lemma && !p.lemma.startsWith(p.blocks[0].t)) tips.push([`The stem of <b>${esc(p.lemma)}</b> changes in this form.`, p.kind === "verb" ? BK_CH.pres : BK_CH.grad]);
  p.blocks.slice(1).forEach(b => tips.push([`Then a <b class="${BK.cls[b.k]}">${BK.type[b.k]}</b>: ${esc(b.g)}.`, bkChFor(b, p)]));
  return tips;
}

/* ---------- why a wrong answer is wrong ---------- */
const bkHarm = t => String(t).replace(/ä/g, "a").replace(/ö/g, "o").replace(/y/g, "u");
const bkFront = w => !bkBack(w);
// what a block means, for blocks that came from the tray as decoys
function bkMeaning(b) {
  for (const k in BK.cases) if (BK.cases[k].e.includes(b.t)) return BK.cases[k].gram;
  const po = BK.poss.find(x => x[0] === b.t); if (po) return po[1];
  const pe = BK.pers.find(x => x[1] === b.t || (x[1] === "vat" && b.t === "vät")); if (pe && b.k === "verb") return pe[2];
  if (/^kin$/.test(b.t)) return "too, also"; if (/^k[aä]{2}n$/.test(b.t)) return "not … either"; if (/^k[oö]$/.test(b.t)) return "question";
  return b.g || BK.type[b.k];
}
function bkDiagnose(p, built) {
  const want = p.blocks, out = [];
  // right blocks, wrong order
  if (built.map(b => b.t).sort().join() === want.map(b => b.t).sort().join())
    return [[`You have the right blocks, but in the wrong order. Finnish builds a word in a fixed order: <b>vartalo (stem) → plural or past → case or person → possessive → clitic</b>.`, p.kind === "verb" ? BK_CH.pres : BK_CH.local]];
  want.forEach((w, j) => {
    const b = built[j]; if (!b || b.t === w.t) return;
    const tag = x => `<b class="${x.k === "stem" ? "" : BK.cls[x.k]}">${x.k === "stem" ? "" : "-"}${esc(x.t)}</b>`;
    if (b.k === w.k && bkHarm(b.t) === bkHarm(w.t)) {
      const front = bkFront(p.blocks[0].t + (p.blocks[1] && p.blocks[1].k === "mark" ? p.blocks[1].t : ""));
      out.push([`<b>Vowel harmony.</b> <b>${esc(p.blocks[0].t)}</b> has ${front ? "front vowels (ä, ö, y)" : "back vowels (a, o, u)"}, so its endings use <b>${front ? "ä / ö" : "a / o"}</b>: ${tag(w)}, not ${tag(b)}.`, BK_CH.harmony]);
    } else if (w.k === "stem" && b.k === "stem") {
      const so = (stemsOf(p.lemma) || []).find(x => x.st === w.t);
      out.push([`<b>The stem changes.</b> In this form <b>${esc(p.lemma)}</b> uses ${so ? `its ${esc(so.en)} (${esc(so.fi)}) ` : ""}<b>${esc(w.t)}-</b>${/[kpt]/.test(p.lemma) && w.t.length <= b.t.length + 1 ? " (consonant gradation: k, p and t weaken in many endings)" : ""}. <b>${esc(b.t)}</b> is the dictionary stem, not the one this ending attaches to.`, p.kind === "verb" ? BK_CH.pres : BK_CH.grad]);
    } else if (w.k === "mark" && b.t === "t") {
      out.push([`<b>Plural before a case ending is -i-, not -t.</b> -t marks the plural only in the basic form (talot); with an ending it's -i- (talo<b class="sp">i</b>ssa).`, BK_CH.plural]);
    } else if (w.k === "mark") {
      out.push([`<b>The past tense marker is -i-</b>: ${esc(p.blocks[0].t)}<b class="sp">i</b>….`, BK_CH.past]);
    } else if (b.k !== w.k) {
      out.push([`Block ${j + 1} should be a <b>${BK.type[w.k]}</b> (${esc(w.g || "")}), but ${tag(b)} is a ${BK.type[b.k]}.`, bkChFor(w, p)]);
    } else {
      out.push([`${tag(b)} means <i>${esc(bkMeaning(b))}</i>. Here you need ${tag(w)}: <i>${esc(w.g || bkMeaning(w))}</i>.`, bkChFor(w, p)]);
    }
  });
  return out.length ? out : [[`Compare your word with the answer block by block.`, ""]];
}

/* ---------- game ---------- */
GAMES.unshift(["blocks", "Sanapalikat", "Build words from colour-coded blocks: stem, case, possessive, clitic.", "grammar · building", "building_construction"]);
GAME_BY.blocks = GAMES[0];
const BK_STATE = { kind: localStorage.getItem("taival.bk.kind") || "mix" };

const bkBlock = (b, attrs = "") => `<button class="blk ${b.k === "stem" ? "stem" : BK.cls[b.k]}" ${attrs}><span>${esc(b.t)}</span></button>`;

gameRoute("blocks", el => {
  const ROUND = 10, plan = [1, 1, 1, 2, 2, 2, 2, 3, 3, 3];
  let i = 0, score = 0, streak = 0, right = 0, p, built, tray, answered, hints, tips;
  const kinds = [["mix", "Mixed"], ["noun", "Nouns · cases"], ["verb", "Verbs · persons"]];
  function next() {
    if (!stillOn("/play/blocks")) return;
    if (i >= ROUND) {
      const nb = playBest("blocks", score);
      el.innerHTML = gEnd(`${score} points`, `You built ${right} of ${ROUND} words.${nb ? " New best!" : ""} The colours are the same everywhere in Taival: green case, pink possessive, violet clitic, blue verb ending.`, "Build more");
      onAgain(el, () => { i = 0; score = 0; streak = 0; right = 0; next(); }); return;
    }
    const steps = BK_STATE.kind === "verb" ? Math.min(plan[i], 3) : plan[i];
    p = bkPuzzle(steps, BK_STATE.kind);
    if (!p) { el.innerHTML = gEmpty("No words to build at this level yet."); return; }
    built = []; answered = false; hints = 0; tips = false;
    tray = shuffle(p.blocks.map((b, j) => Object.assign({ id: "a" + j }, b)).concat(p.decoys.map((d, j) => Object.assign({ id: "d" + j }, d))));
    draw();
  }
  function draw(fb = "") {
    const want = p.blocks.length;
    el.innerHTML = `<div class="row between gtop"><div class="seg sm" data-bkind>${kinds.map(([k, t]) => `<button class="${BK_STATE.kind === k ? "on" : ""}" data-v="${k}">${t}</button>`).join("")}</div>
      <span class="gscore">${i + 1} / ${ROUND} · ${score} pts${streak > 1 ? ` · streak ${streak}` : ""}</span></div>
      <div class="bk-q">${picImg(p.lemma, "bk-pic")}<div><div class="lbl">Build the word for</div><div class="bk-en">“${esc(p.en)}”</div><div class="dim" style="font-size:13px;margin-top:4px">${want} blocks · ${esc(p.lemma)}</div></div></div>
      <div class="bk-slots ${answered ? (answered === "ok" ? "ok" : "bad") : ""}" id="bkslots">${p.blocks.map((_, j) => built[j] ? bkBlock(built[j], `data-bkout="${j}"`) : `<span class="bk-empty"></span>`).join("")}</div>
      ${answered ? `<div class="bk-word" id="bkword">${built.map(b => `<span class="${b.k === "stem" ? "" : BK.cls[b.k]}">${esc(b.t)}</span>`).join("")}</div>` : ""}
      ${answered ? bkExplain() : `<div class="bk-tray">${tray.map((b, j) => built.includes(b) ? `<span class="blk ghost"><span>${esc(b.t)}</span></span>` : bkBlock(b, `data-bkin="${j}"`)).join("")}</div>`}
      <div class="row" style="justify-content:center;margin-top:16px;gap:10px">${answered ? `<button class="btn pri" data-bknext>Next ${icon("arr")}</button>` : `<button class="btn" data-bkrule ${tips ? "disabled" : ""} title="A grammar tip, without the blocks (−3 points)">${icon("book", "s")} Rule</button><button class="btn" data-bkhint ${hints >= want ? "disabled" : ""} title="Places the next block (−5 points)">Hint</button><button class="btn" data-bkclear ${built.length ? "" : "disabled"}>Clear</button><button class="btn pri" data-bkcheck ${built.length === want ? "" : "disabled"}>Check ↵</button>`}</div>
      ${tips && !answered ? `<div class="bk-diag bk-tips"><div class="lbl" style="margin-bottom:6px">Rule</div>${bkRuleTips(p).map(t => `<p>${t[0]}</p>`).join("")}<div class="chips" style="margin-top:10px">${[...new Set(bkRuleTips(p).map(t => t[1]).filter(Boolean))].map(bkCh).join("")}</div></div>` : ""}
      ${fb ? `<div class="bk-fb">${fb}</div>` : ""}
      <div class="bk-key"><span><i class="bkdot"></i>stem</span><span class="sp"><i class="bkdot"></i>plural / past</span><span class="c"><i class="bkdot"></i>case</span><span class="v"><i class="bkdot"></i>person</span><span class="p"><i class="bkdot"></i>possessive</span><span class="k"><i class="bkdot"></i>clitic</span></div>`;
    $$("[data-bkin]", el).forEach(b => b.onclick = () => add(tray[+b.dataset.bkin]));
    $$("[data-bkout]", el).forEach(b => b.onclick = () => { if (answered) return; built.splice(+b.dataset.bkout); draw(); });
    $$("[data-bkind] button", el).forEach(b => b.onclick = () => { BK_STATE.kind = b.dataset.v; localStorage.setItem("taival.bk.kind", b.dataset.v); i = 0; score = 0; streak = 0; right = 0; next(); });
    const q = s => $(s, el);
    q("[data-bkhint]") && (q("[data-bkhint]").onclick = hint);
    q("[data-bkrule]") && (q("[data-bkrule]").onclick = () => { tips = true; draw(); });
    q("[data-bkclear]") && (q("[data-bkclear]").onclick = () => { built = []; draw(); });
    q("[data-bkcheck]") && (q("[data-bkcheck]").onclick = check);
    q("[data-bknext]") && (q("[data-bknext]").onclick = () => { i++; next(); });
  }
  function add(b) { if (answered || built.length >= p.blocks.length || built.includes(b)) return; built.push(b); draw(); if (built.length === p.blocks.length) setTimeout(check, 250); }
  function hint() { // put the next correct block in place (fixes a wrong one if needed)
    let j = 0; while (j < built.length && built[j].t === p.blocks[j].t) j++;
    built = built.slice(0, j); const want = p.blocks[j]; if (!want) return;
    built.push(tray.find(b => b.t === want.t && !built.includes(b))); hints++; draw(); if (built.length === p.blocks.length) setTimeout(check, 250);
  }
  function check() {
    if (answered || built.length !== p.blocks.length) return;
    const ok = built.map(b => b.t).join("") === p.word;
    answered = ok ? "ok" : "bad";
    if (ok) { right++; streak++; score += Math.max(1, p.blocks.length * 10 - hints * 5 - (tips ? 3 : 0)) + (streak > 2 ? 5 : 0); }
    else streak = 0;
    playCredit(p.lemma, ok);
    say(p.word);
    draw(ok ? `<b class="c">${icon("check", "s")} Oikein!</b>` : `<b style="color:var(--red)">Not quite.</b> You built <b>${esc(built.map(b => b.t).join(""))}</b>. The word is <b>${esc(p.word)}</b>.<div class="bk-diag">${(d => d.map(x => `<p>${x[0]}</p>`).join("") + `<div class="chips" style="margin-top:10px">${[...new Set(d.map(x => x[1]).filter(Boolean))].map(bkCh).join("")}</div>`)(bkDiagnose(p, built))}</div>`);
    if (ok) { const s = $("#bkslots", el); s && confetti(s); }
  }
  function bkExplain() {
    return `<div class="bk-why">${p.blocks.map(b => `<div class="bk-wrow">${bkBlock(b, "disabled")}<span>${esc(b.g || BK.type[b.k])}</span>${bkChFor(b, p) ? `<span class="bk-wch">${bkCh(bkChFor(b, p))}</span>` : ""}</div>`).join("")}<div class="row" style="justify-content:center;margin-top:10px">${playBtn(p.word, "Listen")}</div></div>`;
  }
  const key = e => {
    if (!stillOn("/play/blocks")) { document.removeEventListener("keydown", key); return; }
    if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === "Enter") { e.preventDefault(); answered ? (i++, next()) : check(); }
    else if (e.key === "Backspace" && !answered && built.length) { built.pop(); draw(); }
    else if (/^[1-9]$/.test(e.key) && !answered) { const b = tray[+e.key - 1]; b && !built.includes(b) && add(b); }
  };
  document.addEventListener("keydown", key);
  next();
});
