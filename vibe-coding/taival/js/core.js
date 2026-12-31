/* Taival core: helpers, storage, speech, routing, morphology, lookup, shared components */
"use strict";
const C = window.TV_CORE, ADV = window.TV_ADV || { grammar: [], vocab: [], readers: [] };
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const LV = ["A0", "A1", "A2", "B1", "B2", "C1", "C2"];
const lvIdx = l => Math.max(0, LV.indexOf(l));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pickN = (a, n) => shuffle(a).slice(0, n);
const DAY = 864e5;
const dayKey = (t = Date.now()) => { const d = new Date(t); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
const startOfDay = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const pct = x => Math.round(x * 100) + "%";
const lvTag = l => `<span class="tg lv-${esc(l)}">${esc(l)}</span>`;

/* ---------- icons ---------- */
const ICONS = {
  game: '<path d="M6 9h4M8 7v4M15 10h.01M18 12h.01"/><path d="M17.3 5H6.7a4 4 0 0 0-3.96 3.43l-.9 6.32A2.5 2.5 0 0 0 6.1 16.9L8.5 14.5h7l2.4 2.4a2.5 2.5 0 0 0 4.26-2.15l-.9-6.32A4 4 0 0 0 17.3 5z"/>',
  spk: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>',
  play: '<path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  slow: '<path d="M4 15c0-4 3.5-7 8-7s8 3 8 7z"/><path d="M6 15l-1 3M18 15l1 3M20 13h2"/>',
  arr: '<path d="M5 12h14M13 6l6 6-6 6"/>', pause: '<rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/>', stop: '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" stroke="none"/>', back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>',
  flame: '<path d="M12 2s5 4.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 1-3.5S9 11 11 11c0-4 1-9 1-9z" fill="currentColor" stroke="none"/>',
  home: '<path d="M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  path: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h6a4 4 0 0 0 0-8H10a4 4 0 0 1 0-8h6"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>', grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', check: '<path d="M5 12l5 5L20 7"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>', quote: '<path d="M4 6h16M4 12h10M4 18h13"/>',
  cards: '<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>', read: '<path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>', target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  exam: '<path d="M9 3h6l1 3H8zM6 6h12v15H6z"/><path d="M9 11h6M9 15h4"/>', bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10"/>', hash: '<path d="M5 9h14M5 15h14M10 3 8 21M16 3l-2 18"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>', star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>', upload: '<path d="M12 21V9M7 14l5-5 5 5M4 3h16"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
};
const icon = (n, cls = "") => `<svg class="i ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ""}</svg>`;
const WAVE = '<span class="wave"><i></i><i></i><i></i><i></i><i></i></span>';
const playBtn = (text, label = "", opts = {}) => `<button class="play${label ? "" : " only"}${opts.spoken ? " spk" : ""}" data-say="${esc(text)}"${opts.rate ? ` data-rate="${opts.rate}"` : ""} aria-label="Listen${label ? "" : ": " + esc(text)}"><span class="o">${icon(opts.rate ? "slow" : "play")}</span>${label ? esc(label) : ""}${opts.wave === false ? "" : WAVE}</button>`;
const spk = text => `<button class="mini-spk" data-say="${esc(text)}" aria-label="Listen: ${esc(text)}">${icon("spk")}</button>`;

/* ---------- storage ---------- */
const STORE_KEY = "taival.v1";
const DEFAULTS = { v: 1, cards: {}, log: {}, read: {}, passed: {}, settings: { bgAnim: true, retention: 0.9, newPerDay: 10, minutes: 15, theme: "dark", gloss: "all", en: "hide", rate: 0.95, voice: "", voiceGender: "female", hideBar: true }, start: "", onboarded: false, created: Date.now() };
let S;
function load() {
  try { S = JSON.parse(localStorage.getItem(STORE_KEY) || "null"); } catch (e) { S = null; }
  if (!S || typeof S !== "object") S = JSON.parse(JSON.stringify(DEFAULTS));
  for (const k in DEFAULTS) if (S[k] === undefined) S[k] = JSON.parse(JSON.stringify(DEFAULTS[k]));
  S.settings = Object.assign({}, DEFAULTS.settings, S.settings);
}
let saveT;
function save() { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { toast("Couldn't save progress in this browser"); } }, 150); }
function logToday(field, n = 1) { const k = dayKey(); const d = S.log[k] || (S.log[k] = { r: 0, ok: 0, n: 0, sec: 0 }); d[field] = (d[field] || 0) + n; save(); }
function streak() {
  let n = 0, t = startOfDay();
  if (!S.log[dayKey(t)] || !S.log[dayKey(t)].r) t -= DAY;
  while (S.log[dayKey(t)] && S.log[dayKey(t)].r > 0) { n++; t -= DAY; }
  return n;
}

/* ---------- speech ---------- */
/* Voices: Taival picks the best Finnish voice of the gender you choose.
   Best quality: Microsoft Edge's neural voices Harri (male) and Noora (female). */
let VOICE = null, VOICES = [], VOICE_ALT = null;
const MALE_V = /harri|onni|mikko|antti|male|-m\d|#male/i, FEMALE_V = /noora|selma|heidi|satu|female|-f\d|#female/i;
const voiceGender = v => MALE_V.test(v.name) ? "male" : FEMALE_V.test(v.name) ? "female" : "";
const voiceRank = v => (/natural|neural|online|premium|enhanced/i.test(v.name) ? 0 : 10) + (/heidi|desktop/i.test(v.name) ? 3 : 0);
const isNatural = v => !!v && /natural|neural|online|premium|enhanced/i.test(v.name);
function bestVoice(gender) {
  const of = VOICES.filter(v => voiceGender(v) === gender).sort((a, b) => voiceRank(a) - voiceRank(b));
  return of[0] || null;
}
function pickVoice() {
  if (!("speechSynthesis" in window)) return;
  VOICES = speechSynthesis.getVoices().filter(v => /^fi/i.test(v.lang)).sort((a, b) => voiceRank(a) - voiceRank(b));
  const g = S.settings.voiceGender || "female", other = g === "male" ? "female" : "male";
  VOICE = VOICES.find(v => v.name === S.settings.voice) || bestVoice(g) || VOICES[0] || null;
  // second speaker for dialogues: the best voice of the other gender, if this browser has one
  VOICE_ALT = bestVoice(other) || VOICES.find(v => v !== VOICE) || null;
}
function voiceNote() {
  const rf = typeof audioCount === "function" ? audioCount("f") : 0, rm = typeof audioCount === "function" ? audioCount("m") : 0;
  if (rf || rm) return `Recorded neural voices: ${rf ? "Noora (female)" : ""}${rf && rm ? " and " : ""}${rm ? "Harri (male)" : ""}, on every device. Dialogues use both. Text without a recording uses this browser's voice.`;
  const tip = deviceVoiceTip();
  if (!VOICES.length) return "No Finnish voice found on this device. " + tip;
  const m = bestVoice("male"), f = bestVoice("female");
  if (isNatural(m) && isNatural(f)) return `Natural voices found: ${m.name.split(" ")[1] || m.name} (male) and ${f.name.split(" ")[1] || f.name} (female). Dialogues use both.`;
  return `${VOICES.length} Finnish voice(s) found${m && f ? "" : ". The missing gender is made by shifting the pitch"}. ${tip}`;
}
/* where each kind of device keeps its best Finnish voices */
function deviceVoiceTip() {
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return "For a better voice: Settings › Accessibility › Spoken Content › Voices › Finnish, then download Satu (Enhanced).";
  if (/Android/.test(ua)) return "For a better voice: Android Settings › Text-to-speech › Google › Install voice data › Finnish.";
  if (/Edg\//.test(ua)) return "Edge's natural voices Noora and Harri need an internet connection.";
  if (/Macintosh/.test(ua)) return "For a better voice: System Settings › Accessibility › Spoken Content › System voice › Manage voices › Finnish.";
  return "For the most natural accent, with a male and a female voice, open Taival in Microsoft Edge.";
}
function say(text, rate, btn) {
  if (!text) return;
  $$(".playing").forEach(x => x.classList.remove("playing"));
  const alt = !!(btn && btn.closest && btn.closest(".bub.me"));   // your lines in a dialogue use the other voice
  if (btn) btn.classList.add("playing");
  speak(text, { rate, alt, onend: () => btn && btn.classList.remove("playing") });
}
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function listen(onText, onEnd) {
  if (!SR) { toast("Speech recognition needs Chrome or Edge"); onEnd && onEnd(); return null; }
  const r = new SR(); r.lang = "fi-FI"; r.interimResults = false; r.maxAlternatives = 3;
  r.onresult = e => onText([...e.results[0]].map(a => a.transcript));
  r.onerror = () => { toast("Couldn't hear you. Check microphone permission."); };
  r.onend = () => onEnd && onEnd();
  try { r.start(); } catch (e) { onEnd && onEnd(); }
  return r;
}

/* ---------- toast, confetti ---------- */
function toast(t) { const e = $("#toast"); if (!e) return; e.textContent = t; e.classList.add("on"); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove("on"), 2600); }
function confetti(el) {
  if (!el || !el.isConnected) return;
  const r = el.getBoundingClientRect(), cs = ["#3DF5B0", "#5B86FF", "#A97BFF", "#FF6FB0", "#FFC24B"];
  for (let i = 0; i < 40; i++) {
    const c = document.createElement("i"); c.className = "conf"; c.style.left = r.left + r.width / 2 + "px"; c.style.top = r.top + r.height / 2 + "px"; c.style.background = cs[i % 5];
    const a = Math.random() * Math.PI * 2, d = 100 + Math.random() * 200;
    c.style.setProperty("--x", Math.cos(a) * d + "px"); c.style.setProperty("--y", Math.sin(a) * d - 80 + "px"); c.style.setProperty("--r", (Math.random() * 720 - 360) + "deg");
    document.body.appendChild(c); setTimeout(() => c.remove(), 1400);
  }
}

/* ---------- text normalisation and answer checking ---------- */
const norm = s => String(s || "").toLowerCase().replace(/[’']/g, "'").replace(/[.,!?;:"“”«»()…–—-]+/g, " ").replace(/\s+/g, " ").trim();
const deacc = s => s.replace(/ä/g, "a").replace(/ö/g, "o").replace(/å/g, "a").replace(/é/g, "e");
const undouble = s => s.replace(/(.)\1+/g, "$1");
function lev(a, b) {
  if (a === b) return 0; const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let p = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
  return p[n];
}
/* returns {ok:'yes'|'almost'|'no', msg} */
function compare(input, answers) {
  const A = (Array.isArray(answers) ? answers : [answers]).map(norm).filter(Boolean), v = norm(input);
  if (!v) return { ok: "no", msg: "" };
  if (A.includes(v)) {
    const raw = (Array.isArray(answers) ? answers : [answers]).find(a => norm(a) === v) || "", inp = String(input);
    const lost = c => (raw.match(new RegExp(c, "g")) || []).length > (inp.match(new RegExp(c, "g")) || []).length;
    if (lost("-")) return { ok: "yes", msg: `Right. Spelling: <b>${esc(raw)}</b>, with the hyphen.` };
    if (lost(",")) return { ok: "yes", msg: `Right. Finnish needs the comma here: <b>${esc(raw)}</b>.` };
    return { ok: "yes", msg: "" };
  }
  for (const a of A) {
    if (deacc(a) === deacc(v)) return { ok: "almost", msg: `Watch the dots: <b>${esc(a)}</b>. ä and ö are separate letters and change the word.` };
    if (undouble(a) === undouble(v)) {
      const short = v.length < a.length;
      return { ok: "no", msg: `Length matters in Finnish. ${short ? "You need a double letter" : "One letter should be single"}: <b>${esc(a)}</b>. Doubling a letter changes the meaning (tuli : tuuli : tulli).` };
    }
    if (a.length > 4 && a.length === v.length && lev(a, v) === 1) {
      const at = [...a].findIndex((ch, i) => ch !== v[i]);
      if (at < a.length - 2) return { ok: "almost", msg: `One letter off: <b>${esc(a)}</b>.` };
    }
    if (v.length >= 3 && a.startsWith(v) && a.length > v.length) return { ok: "no", msg: `The ending is missing: <b>${esc(a)}</b>. In Finnish the ending carries the meaning.` };
    if (a.length >= 3 && v.startsWith(a.slice(0, Math.max(3, a.length - 3))) && v !== a) return { ok: "no", msg: `Right word, different ending: the answer is <b>${esc(a)}</b>.` };
  }
  return { ok: "no", msg: "" };
}

/* ---------- morphology ---------- */
const CASE_LABEL = { nom: "nominative", gen: "genitive", par: "partitive", ine: "inessive · in", ela: "elative · out of", ill: "illative · into", ade: "adessive · on, at", abl: "ablative · off, from", all: "allative · onto, to", ess: "essive · as", tra: "translative · becoming", abe: "abessive · without", com: "comitative · with", ins: "instructive · by" };
const CASE_RX = {
  gen: /(n)$/, par: /(tta|ttä|ta|tä|a|ä)$/, ine: /(ssa|ssä)$/, ela: /(sta|stä)$/, ill: /(seen|siin|h[aeiouyäö]n|[aeiouyäö]n)$/,
  ade: /(lla|llä)$/, abl: /(lta|ltä)$/, all: /(lle)$/, ess: /(na|nä)$/, tra: /(ksi)$/, abe: /(tta|ttä)$/, com: /(ineen|neen)$/, ins: /(n)$/
};
const PL_GEN = /(jen|den|tten|ten|en)$/, PL_PAR = /(ja|jä|ita|itä|ia|iä|a|ä)$/;
const VERB_LABEL = ["I", "you", "he/she", "we", "you (pl.)", "they"];
const PERS_RX = [/(n)$/, /(t)$/, /()$/, /(mme)$/, /(tte)$/, /(vat|vät)$/];
const CLITICS = [["kaan", "kään", "-kaan · not … either"], ["kin", "", "-kin · too, also"], ["han", "hän", "-han · you know"], ["pa", "pä", "-pa · emphasis"], ["ko", "kö", "-ko · yes/no question"], ["s", "", "-s · softener"]];
const POSS = [["mme", "", "-mme · our"], ["nne", "", "-nne · your (pl.)"], ["nsa", "nsä", "-nsa · his, her, their"], ["ni", "", "-ni · my"], ["si", "", "-si · your"]];
const CASE_SUFFIX = [["ssa", "ssä", "ine"], ["sta", "stä", "ela"], ["lla", "llä", "ade"], ["lta", "ltä", "abl"], ["lle", "", "all"], ["ksi", "", "tra"], ["tta", "ttä", "abe"], ["seen", "siin", "ill"], ["hin", "", "ill"]];

/* lookup index */
const FORMS = new Map(); // form -> [{lemma, en, label, kind, lvl, ending, k}]
const LEX = new Map();   // lemma -> {fi, en, lvl, t, exf, exe}
function addForm(form, info) { if (!form) return; if (Array.isArray(form) || /,/.test(form)) { [].concat(form).join(",").split(/\s*,\s*/).forEach(f => f && addForm(f, info)); return; } form = String(form).toLowerCase(); const a = FORMS.get(form) || []; if (!a.some(x => x.lemma === info.lemma && x.label === info.label)) a.push(info); FORMS.set(form, a); }
function endingOf(form, rx) { const m = rx && String(form).match(rx); return m ? m[1] : ""; }
/* merge generated inflection tables (data/inflwords.js + js/inflect.js) into the word stock */
function compSup(w, t, f) {
  const sylls = (w.replace(/^epä/, "").match(/[aeiouyäö]+/g) || []).length;
  let st = String(f.sg.gen).split(",")[0].slice(0, -1);
  if ([9, 10].includes(+t) && sylls === 2) st = st.replace(/[aä]$/, "e");
  let sup;
  if (+t === 1) sup = String(f.sg.gen).slice(0, -1) + "in";
  else if ([5, 6].includes(+t)) sup = String(f.sg.gen).slice(0, -2) + "ein";
  else if ([23, 24, 26, 27].includes(+t)) sup = w.slice(0, -1) + "in";
  else if (+t === 41 && /is$/.test(w)) sup = w.slice(0, -2) + "ein";
  else sup = String(f.sg.gen).slice(0, -2) + "in";
  return { cmp: st + "mpi", sup };
}
function mergeInflection() {
  if (mergeInflection.done || !window.INFL) return; mergeInflection.done = true;
  const I = C.inflection, X = window.INFL, E = window.TV_INFL_EXTRA || { nouns: [], adjectives: [], verbs: [] };
  const have = new Set(I.nouns.concat(I.adjectives, I.verbs).map(x => x.w));
  I.nouns.concat(I.adjectives).forEach(x => { if (X.NTYPE[x.kt]) x.ty = X.NTYPE[x.kt]; });
  const nom = (r, pos) => {
    const [w, t, g, en, lvl, o] = r; if (have.has(w)) return null;
    const f = X.nominal(w, t, g, Object.assign({ pos: pos === "adjective" ? "a" : "n" }, o || {})); if (!f) return null;
    const x = { w, kt: t, ty: X.NTYPE[t], gr: X.GRADE_TEXT(g), sg: f.sg, pl: f.pl, en, lvl, gen: true };
    if (pos === "adjective" && +t !== 16) Object.assign(x, compSup(w, t, f));
    have.add(w); return x;
  };
  E.nouns.forEach(r => { const x = nom(r, "noun"); if (x) I.nouns.push(x); });
  E.adjectives.forEach(r => { const x = nom(r, "adjective"); if (x) I.adjectives.push(x); });
  E.verbs.forEach(([w, en, lvl, g, fl]) => { if (have.has(w)) return; const v = X.verb(w, { g, spast: /s/.test(fl || ""), back: /b/.test(fl || "") ? true : undefined }); Object.assign(v, { en, lvl, gr: X.GRADE_TEXT(g), gen: true, ty: "type " + v.vt }); I.verbs.push(v); have.add(w); });
}
/* one entry per word: the advanced list repeats some basic words; keep the basic (lower-level) entry and take the advanced meaning only when it adds a sense */
function mergedVocab() {
  if (mergedVocab.v) return mergedVocab.v;
  const by = new Map(), out = [];
  for (const w of C.vocab.concat(ADV.vocab || [])) {
    const k = w.fi.toLowerCase(), have = by.get(k);
    if (!have) { by.set(k, w); out.push(w); continue; }
    const a = String(have.en).toLowerCase(), b = String(w.en).toLowerCase();
    if (b.length > a.length && b.includes(a.split(/[;,/(]/)[0].trim())) have.en = w.en;
    if (lvIdx(w.lvl) < lvIdx(have.lvl)) have.lvl = w.lvl;
  }
  return (mergedVocab.v = out);
}
function buildLexicon() {
  mergeInflection();
  const allVocab = mergedVocab();
  allVocab.forEach(w => { const k = w.fi.toLowerCase(); if (!LEX.has(k)) LEX.set(k, w); addForm(k, { lemma: w.fi, en: w.en, label: "basic form", lvl: w.lvl }); });
  const I = C.inflection;
  (I.nouns.concat(I.adjectives)).forEach(n => {
    for (const num of ["sg", "pl"]) for (const cs in (n[num] || {})) {
      const f = n[num][cs]; let rx = CASE_RX[cs];
      if (num === "pl" && cs === "gen") rx = PL_GEN; if (num === "pl" && cs === "par") rx = PL_PAR; if (cs === "nom") rx = num === "pl" ? /(t)$/ : null;
      [].concat(f).forEach(g => addForm(g, { lemma: n.w, en: n.en, lvl: n.lvl, label: (num === "pl" ? "plural " : "") + (CASE_LABEL[cs] || cs), ending: endingOf(g, rx), k: "case" }));
    }
    if (n.cmp) addForm(n.cmp, { lemma: n.w, en: n.en, label: "comparative · more", ending: "mpi", k: "case" });
    if (n.sup) addForm(n.sup, { lemma: n.w, en: n.en, label: "superlative · most", ending: "in", k: "case" });
  });
  I.verbs.forEach(v => {
    (v.pres || []).forEach((f, i) => addForm(f, { lemma: v.w, en: v.en, lvl: v.lvl, label: "present · " + VERB_LABEL[i], ending: endingOf(f, PERS_RX[i]), k: "verb" }));
    (v.past || []).forEach((f, i) => addForm(f, { lemma: v.w, en: v.en, lvl: v.lvl, label: "past · " + VERB_LABEL[i], ending: endingOf(f, PERS_RX[i]), k: "verb" }));
    (v.cond || []).forEach((f, i) => addForm(f, { lemma: v.w, en: v.en, lvl: v.lvl, label: "conditional · " + VERB_LABEL[i], ending: endingOf(f, PERS_RX[i]), k: "verb" }));
    (v.imp || []).forEach((f, i) => addForm(f, { lemma: v.w, en: v.en, lvl: v.lvl, label: "imperative", k: "verb" }));
    if (v.neg) addForm(v.neg, { lemma: v.w, en: v.en, label: "negative stem (en, et, ei …)", k: "verb" });
    (v.nut || []).forEach(f => addForm(f, { lemma: v.w, en: v.en, label: "past participle (perfect)", k: "verb" }));
    if (v.pass) { addForm(v.pass.pres, { lemma: v.w, en: v.en, label: "passive present · one does, we do", k: "verb" }); addForm(v.pass.past, { lemma: v.w, en: v.en, label: "passive past", k: "verb" }); addForm(v.pass.tu, { lemma: v.w, en: v.en, label: "passive participle", k: "verb" }); }
    if (v.inf) for (const key in v.inf) addForm(v.inf[key], { lemma: v.w, en: v.en, label: ({ i1: "basic form", i1l: "in order to", i2: "while …ing", i2i: "by …ing", i3ine: "is …ing", i3ela: "from …ing", i3ill: "to …", i3ade: "by …ing", i3abe: "without …ing", i4: "the act of …ing" })[key] || "infinitive", k: "verb" });
  });
  (C.idioms || []).forEach(i => addForm(i.fi.toLowerCase(), { lemma: i.fi, en: i.en, label: "idiom" }));
  I.nouns.concat(I.adjectives, I.verbs).forEach(x => { if (!LEX.has(x.w)) LEX.set(x.w, { fi: x.w, en: x.en, lvl: x.lvl || "A2", t: "infl" }); });
}
const STRONG = [["p", "pp"], ["t", "tt"], ["k", "kk"], ["v", "p"], ["d", "t"], ["", "k"], ["mm", "mp"], ["nn", "nt"], ["ll", "lt"], ["rr", "rt"], ["ng", "nk"]];
function guessLemma(stem) {
  const out = [];
  const tryW = w => { const e = LEX.get(w); if (e && !out.includes(e)) out.push(e); };
  tryW(stem);
  ["a", "ä", "da", "dä", "i", "e", "nen", "si", "ta", "tä", "la", "lä", "na", "nä"].forEach(x => tryW(stem + x));
  if (stem.endsWith("e")) { tryW(stem.slice(0, -1) + "i"); tryW(stem.slice(0, -1)); }
  if (stem.endsWith("se")) tryW(stem.slice(0, -2) + "nen");
  // reverse gradation on the last consonant before the final vowel
  const m = stem.match(/^(.*?)([^aeiouyäö]*)([aeiouyäö]+)$/);
  if (m) for (const [w, s] of STRONG) if (m[2].endsWith(w) && w !== s) { const st = m[1] + m[2].slice(0, m[2].length - w.length) + s + m[3]; tryW(st); ["a", "ä", "i"].forEach(x => tryW(st + x)); }
  return out;
}
/* analyse one word: {word, parts:[{t,k,label}], hits:[...], guess:bool} */
/* ---------- vartalot · stems ----------
   Every Finnish ending attaches to a stem, not to the dictionary form. stemsOf() reads a word's stems off its
   own inflection table, so they are always consistent with the forms the app shows. */
const VFIRST = v => String(Array.isArray(v) ? v[0] : v || "").split(",")[0].trim();
const cut = (f, rx) => { f = VFIRST(f); const m = f.match(rx); return m ? f.slice(0, -m[0].length) : ""; };
function inflEntry(lemma) {
  const I = C.inflection, l = String(lemma || "").toLowerCase();
  const n = I.nouns.find(x => x.w.toLowerCase() === l) || I.adjectives.find(x => x.w.toLowerCase() === l);
  if (n) return [n, "nominal"];
  const v = I.verbs.find(x => x.w.toLowerCase() === l);
  return v ? [v, "verb"] : [null, ""];
}
function stemsOf(lemma) {
  const [x, kind] = inflEntry(lemma); if (!x) return [];
  const out = [], add = (st, fi, en, eg, why) => { if (st && st.length > 1 && !out.some(o => o.st === st)) out.push({ st, fi, en, eg: VFIRST(eg), why }); };
  if (kind === "nominal" && x.sg) {
    const strong = cut(x.sg.ess, /n[aä]$/), weak = cut(x.sg.gen, /n$/);
    const cons = cut(x.sg.par, /t[aä]$/), plw = cut(x.pl && x.pl.ine, /ss[aä]$/);
    if (strong && weak && strong !== weak) {
      add(weak, "heikko vartalo", "weak stem", x.sg.gen, "most case endings: -n, -ssa, -sta, -lla, -lta, -lle, -ksi");
      add(strong, "vahva vartalo", "strong stem", x.sg.ess, "-na, the illative and the plural partitive");
    } else add(weak || strong, "vokaalivartalo", "vowel stem", x.sg.gen, "almost every ending");
    if (cons && /[^aeiouyäö]$/.test(cons) && cons !== weak && cons !== strong) add(cons, "konsonanttivartalo", "consonant stem", x.sg.par, "the partitive -ta/-tä and the plural genitive -ten");
    if (plw) add(plw, "monikon vartalo", "plural stem", x.pl.ine, "plural case endings after -i-/-j-");
  } else if (kind === "verb" && x.pres) {
    const strong = cut(x.pres[5], /v[aä]t$/), weak = cut(x.pres[0], /n$/), past = cut(x.past && x.past[0], /n$/);
    if (strong.length > 1 && weak && strong !== weak && strong.slice(0, 2) === weak.slice(0, 2)) {
      add(weak, "heikko vartalo", "weak stem", x.pres[0], "minä, sinä, me, te and the negative");
      add(strong, "vahva vartalo", "strong stem", x.pres[2], "hän and he");
    } else add(weak || strong, "vartalo", "stem", x.pres[0], "every person ending");
    if (past) add(past, "imperfektin vartalo", "past stem", x.past[0], "the past tense: -n, -t, –, -mme, -tte, -vat");
    if (+x.vt === 3 && /(l[aä]|n[aä]|r[aä]|t[aä])$/.test(x.w)) add(x.w.slice(0, -2), "konsonanttivartalo", "consonant stem", x.nut && x.nut[0], "the infinitive, the passive and -nut/-nyt");
  }
  return out;
}
// chips for word sheets, cards and feedback: "vartalo kaupa- · vahva kauppa-"
function stemChips(lemma, opt = {}) {
  const st = stemsOf(lemma); if (!st.length) return "";
  const list = opt.max ? st.slice(0, opt.max) : st;
  return `<span class="stems">${opt.label === false ? "" : `<span class="stems-l">vartalo</span>`}${list.map(o => `<span class="stem" title="${esc(o.fi + " · " + o.en + (o.why ? ": " + o.why : ""))}"><b>${esc(o.st)}-</b><i>${esc(o.fi.replace(" vartalo", "").replace("vartalo", "").trim() || "")}</i></span>`).join("")}</span>`;
}
// a full block: each stem, its name in Finnish and English, what attaches to it, and an example form
function stemBlock(lemma, title = true) {
  const st = stemsOf(lemma); if (!st.length) return "";
  return `<div class="stemblk">${title ? `<div class="lbl">Vartalot<br>stems</div>` : ""}${st.map(o => `<div class="stemrow"><b class="stem-st">${esc(o.st)}-</b><div><div><span class="stem-fi">${esc(o.fi)}</span><div class="dim">${esc(o.en)}</div></div><div class="muted" style="font-size:13px">${esc(o.why)} · e.g. <b>${esc(o.eg)}</b></div></div></div>`).join("")}<a class="stem-more" href="#" data-rule="g:vartalot">How stems work →</a></div>`;
}
// which stem a given form is built on
function stemOfForm(form, lemma) {
  const f = String(form || "").toLowerCase(); let best = null;
  for (const o of stemsOf(lemma)) if (f.startsWith(o.st.toLowerCase()) && (!best || o.st.length > best.st.length)) best = o;
  return best;
}
// whole words that only look like a case form: hyvin is simply "well", suurin is "biggest"
const PLAIN = { hyvin: ["hyvä", "well", "adverb · how"], paremmin: ["hyvä", "better", "adverb · how"], kovin: ["kova", "very", "adverb · how much"], harvoin: ["harva", "seldom", "adverb · how often"],
  silloin: ["se", "then", "adverb · when"], "päin": ["pää", "towards", "adverb · which way"], suurin: ["suuri", "biggest", "superlative · the most"], tarkista: ["tarkistaa", "check!", "command · you"], "käynnistä": ["käynnistää", "start!", "command · you"], onnellisin: ["onnellinen", "happiest", "superlative · the most"] };
// is the ending really a clitic, or just the tail of the word? pankin, pakko, tykkään and kiitos have none
function cliticOK(word, t) {
  const rest = word.slice(0, -t.length), k = t.replace(/ä/g, "a").replace(/ö/g, "o");
  if (k === "s") return /(k[oö]|p[aä]|h[aä]n)s$/.test(word) || /^(mitäs|entäs|kukas|mikäs|missäs|mihinkäs|milläs|tules|katsos|siinäs)$/.test(word);
  if (!/[aeiouyäönts]$/.test(rest)) return false;
  if (k === "kin") return !/(pan|pen|tan|vin)kin$/.test(word);
  if (k === "kaan") return !/aikaan$/.test(word);
  if (k === "pa") return !/(lupa|tupa|tapa)$/.test(word);
  return true;
}
function analyze(raw) {
  const word = String(raw).toLowerCase().replace(/[^a-zåäöšž-]/g, "");
  const res = { word, parts: [{ t: word }], hits: [], guess: false, labels: [] };
  if (!word) return res;
  if (PLAIN[word]) { const [lemma, en, label] = PLAIN[word]; res.hits = [{ lemma, en, label }]; return res; }
  // short verb forms the general rule below would leave whole: on+ko, ei+kö, en+kö, et+kö
  const sq = word.match(/^(on|ei|en|et)(ko|kö)$/);
  if (sq) { res.hits = (FORMS.get(sq[1]) || []).map(h => Object.assign({}, h, { label: (h.label || "") + " + -" + sq[2] })); res.parts = [{ t: sq[1] }, { t: sq[2], k: "clit", label: "-ko · yes/no question" }]; return res; }
  const exact = FORMS.get(word);
  if (exact) {
    res.hits = exact;
    const h = exact.find(x => x.ending && !/instructive/.test(x.label || "")) || exact.find(x => x.ending) || exact[0]; // tein is "I did" first
    if (h.ending && word.endsWith(h.ending) && h.ending.length < word.length) res.parts = [{ t: word.slice(0, -h.ending.length) }, { t: h.ending, k: h.k === "verb" ? "verb" : "case", label: h.label }];
    // split on the real stem: vettä is vet + tä (consonant stem), not ve + ttä
    if (res.parts.length === 2 && res.parts[1].k === "case") {
      const st = stemOfForm(word, h.lemma), cur = res.parts[0].t;
      if (st && st.st.length > cur.length && st.st.startsWith(cur) && st.st.length < word.length && /^[^aeiouyäö]+$/.test(st.st.slice(cur.length)))
        res.parts = [{ t: st.st }, { t: word.slice(st.st.length), k: "case", label: res.parts[1].label }];
    }
    return res;
  }
  // heuristic: peel clitic, possessive, case
  let rest = word; const tail = [];
  const peel = (list, k) => { for (const [a, b, label] of list) for (const s of [a, b]) if (s && rest.endsWith(s) && rest.length - s.length >= 3 && !(s === "si" && /isi$/.test(rest))) { rest = rest.slice(0, -s.length); tail.unshift({ t: s, k, label }); return true; } return false; };
  // after a clitic or possessive comes off, the rest is often a form we know exactly: puhuin + ko, sanoit + han
  const known = () => {
    if (rest === word || !FORMS.get(rest)) return false;
    const inner = analyze(rest), tl = tail.map(x => "-" + x.t).join(" ");
    res.parts = inner.parts.concat(tail);
    res.hits = inner.hits.map(h => Object.assign({}, h, { label: (h.label || "") + " + " + tl }));
    return true;
  };
  peel(CLITICS.filter(([a, b]) => { const t = [a, b].find(x => x && word.endsWith(x)); return t && cliticOK(word, t); }), "clit"); if (known()) return res;
  peel(POSS, "poss"); if (known()) return res;
  let caseHit = false;
  // -inen words: paikallista is paikallis + ta (partitive), not paikalli + sta
  const inen = rest.match(/^(.+i)s(ta|tä)$/);
  if (inen && (/lli$|[aäeiouyö]mi$|(erinomai|pikai|erikoi|erityi|myöhäi|vaihei|selittei|aikai|sääntei|säätei|suurui|yhtei|hiljai)$/.test(inen[1]) || LEX.has(inen[1] + "nen"))) { rest = inen[1] + "s"; tail.unshift({ t: inen[2], k: "case", label: "partitive · some of, part of" }); caseHit = true; }
  if (!caseHit) for (const [a, b, cs] of CASE_SUFFIX) { for (const s of [a, b]) if (s && rest.endsWith(s) && rest.length - s.length >= 3) { rest = rest.slice(0, -s.length); tail.unshift({ t: s, k: "case", label: CASE_LABEL[cs] }); caseHit = true; break; } if (caseHit) break; }
  if (!caseHit && rest.length > 4 && /[aeiouyäö]n$/.test(rest) && !LEX.has(rest)) { rest = rest.slice(0, -1); tail.unshift({ t: "n", k: "case", label: "genitive · of, or 'I' on a verb" }); caseHit = true; }
  if (!caseHit && rest.length > 4 && /(ta|tä|a|ä)$/.test(rest) && !LEX.has(rest)) { const m = rest.match(/(tta|ttä|ta|tä|a|ä)$/)[1]; const stem = rest.slice(0, -m.length); if (guessLemma(stem).length) { rest = stem; tail.unshift({ t: m, k: "case", label: "partitive · some of, part of" }); caseHit = true; } }
  if (tail.length) {
    const lem = guessLemma(rest.replace(/i$/, ""));
    const lem2 = lem.length ? lem : guessLemma(rest);
    const strongLocal = tail.length === 1 && /^(ssa|ssä|sta|stä|lla|llä|lta|ltä|lle)$/.test(tail[0].t) && rest.length >= 4;
    if (lem2.length || tail.some(x => x.k !== "case") || strongLocal || inen) {
      res.parts = [{ t: rest }].concat(tail); res.guess = true;
      res.hits = lem2.map(e => ({ lemma: e.fi, en: e.en, lvl: e.lvl, label: "probably: " + tail.map(x => x.label.split(" · ")[0]).join(" + ") }));
    }
  } else {
    const lem = guessLemma(word.replace(/(n|t|mme|tte|vat|vät)$/, ""));
    if (lem.length) res.hits = lem.map(e => ({ lemma: e.fi, en: e.en, lvl: e.lvl, label: "probably a form of this word" }));
  }
  return res;
}
const partsHTML = parts => parts.map(p => p.k ? `<span class="${({ case: "c", verb: "v", poss: "p", clit: "k" })[p.k]}">${esc(p.t)}</span>` : esc(p.t)).join("");
/* colour every word in a sentence, keep original casing */
function morphText(text, tap = true) {
  return String(text).split(/(\s+|[.,!?;:"“”()…–—]+)/).map(tok => {
    if (!tok || /^\s+$/.test(tok) || /^[.,!?;:"“”()…–—]+$/.test(tok)) return esc(tok);
    const a = analyze(tok); let html;
    if (a.parts.length > 1) { let pos = 0; html = a.parts.map(p => { const seg = tok.slice(pos, pos + p.t.length); pos += p.t.length; return p.k ? `<span class="${({ case: "c", verb: "v", poss: "p", clit: "k" })[p.k]}">${esc(seg)}</span>` : esc(seg); }).join("") + esc(tok.slice(pos)); }
    else html = esc(tok);
    return tap ? `<span class="w-tap" data-w="${esc(tok)}">${html}</span>` : html;
  }).join("");
}
/* "talo*ssa" star notation from the chapter tables */
const star = s => esc(s).replace(/([A-Za-zÅÄÖåäöšž]+)\*([A-Za-zÅÄÖåäöšž]+)/g, '$1<span class="c">$2</span>').replace(/\*/g, "");
const fe = x => x == null ? "" : typeof x === "string" ? x : (x.e || x.f || "");

/* ---------- grammar references ---------- */
const GKEY = [
  [/referative/i, "referatiivi"], [/temporal construction/i, "temporaalirakenne"], [/agent participle/i, "agenttipartisiippi"], [/final construction/i, "finaalirakenne"],
  [/indirect|reported speech|kuulemma/i, "epasuora-esitys"], [/official finnish|nominal style/i, "kirjakieli-virkakieli"], [/modal|hedge|tuskin/i, "modaaliverbit"],
  [/connector|ellei|mikäli|kunhan|joskin/i, "konnektorit-c1"], [/derivation/i, "johtaminen-syventava"], [/instructive|comitative|fifth infinitive|literary|potential of olla|third-person imperative/i, "tyyli-kirjallinen"],
  [/particle|-han|-pa|-s makes/i, "diskurssipartikkelit"], [/dialect|slang/i, "murteet-ja-rekisterit"], [/perfect passive|passive past|passive negative|passive present/i, "passiivi-laajennus"], [/3rd infinitive|-maan|-matta/i, "infinitiivit-syventava"],
  [/partitiv|\bpart\b|-PART/i, "partitiivi"], [/illativ|into\b/i, "sisapaikallissijat"], [/inessiv|elativ/i, "sisapaikallissijat"], [/adessiv|ablativ|allativ/i, "ulkopaikallissijat"],
  [/genitiv/i, "genetiivi"], [/condition/i, "konditionaali"], [/imperativ|command/i, "imperatiivi"], [/passiv/i, "passiivi"], [/perfect|pluperfect/i, "perfekti"],
  [/past tense|imperfect|\bpast\b/i, "imperfekti"], [/necessiv|täytyy|pitää|must\b/i, "nesessiivilause"], [/possess|minulla on|have\b/i, "omistuslause"], [/negat|\bei\b/i, "kielto"],
  [/question|-ko\b|-kö\b|-Q\b/i, "kysymykset"], [/clitic|-kin|-kaan|-han/i, "liitepartikkelit"], [/participle/i, "partisiipit"], [/infinitiv/i, "infinitiivit"], [/essiv|translativ/i, "essiivi-translatiivi"],
  [/compar|superlat/i, "vertailu"], [/object/i, "akkusatiivi-objekti"], [/gradation|kpt/i, "kpt-vaihtelu"], [/numeral|number/i, "lukusanat"], [/time express|o'clock|weekday/i, "ajanilmaukset"],
  [/conjunction|että|koska|jos\b/i, "konjunktiot"], [/potential/i, "potentiaali"], [/plural/i, "monikko"], [/existential|there is/i, "eksistentiaalilause"], [/rection|governs|government/i, "rektio"],
  [/word order/i, "sanajarjestys"], [/spoken|colloquial|puhekieli/i, null]
];
const GMAP = { "verb-present": "preesens", questions: "kysymykset", rection: "rektio", partitive: "partitiivi", "object-rule": "akkusatiivi-objekti", genitive: "genetiivi", inessive: "sisapaikallissijat", elative: "sisapaikallissijat", illative: "sisapaikallissijat", adessive: "ulkopaikallissijat", ablative: "ulkopaikallissijat", allative: "ulkopaikallissijat", essive: "essiivi-translatiivi", translative: "essiivi-translatiivi", having: "omistuslause", existential: "eksistentiaalilause", past: "imperfekti", perfect: "perfekti", conditional: "konditionaali", imperative: "imperatiivi", passive: "passiivi", predicative: "nominatiivi", comparison: "vertailu", numbers: "lukusanat", "time-expr": "ajanilmaukset", "sentence-types": "sanajarjestys", final: "finaalirakenne", temporal: "temporaalirakenne", referative: "referatiivi", necessive: "nesessiivilause", nominalization: "infinitiivit-syventava", "modal-construction": "modaaliverbit", clitics: "liitepartikkelit" };
function grammarRefs(o) {
  const ids = [];
  const add = id => { if (id && GBY[id] && !ids.includes(id)) ids.push(id); };
  if (o.g) add(GMAP[o.g] || o.g);
  (o.refs || []).forEach(add);
  const txt = [o.note, o.nf, o.ne, o.lit].filter(Boolean).join(" ");
  GKEY.forEach(([rx, id]) => { if (rx.test(txt)) add(id); });
  return ids.slice(0, 3);
}
/* spoken-Finnish rule detection. Each written word that changed is put through the real sound changes, one
   after another, until it matches a spoken word; only the changes that were needed are reported. When a
   sentence was simply worded differently, nothing is claimed. */
const SPOKEN_STEPS = [
  ["ts", x => x.includes("ts") ? [x.replace("ts", "tt")] : []],
  ["d-katoaa", x => /[aeiouyäöh]d/.test(x) ? [x.replace(/([aeiouyäöh])d/, "$1"), x.replace(/ied/, "iid").replace(/([aeiouyäöh])d/, "$1")] : []],
  ["loppu-i", x => { const o = []; if (/[nlrs][uy]t$/.test(x)) o.push(x.slice(0, -1));
    if (/isi/.test(x)) o.push(x.replace(/isi/, "is"));
    for (let i = 3; i < x.length; i++) if (x[i] === "i" && /[aouyäö]/.test(x[i - 1])) o.push(x.slice(0, i) + x.slice(i + 1));
    if (/[klnrs]si$|[lnr]i$|[aeiouyäö]si$/.test(x)) o.push(x.slice(0, -1)); return o; }],
  ["verbit", x => { const o = []; for (let i = 1; i < x.length - 1; i++) if (/[iueoy]/.test(x[i]) && /[aä]/.test(x[i + 1])) o.push(x.slice(0, i + 1) + x[i] + x.slice(i + 2));
    const m = x.match(/^(tule|mene)(n|t)(k[oö])?$/); if (m) o.push((m[1] === "tule" ? "tuu" : "mee") + m[2] + (m[3] || "")); if (/^tarvits/.test(x)) o.push(x.replace(/^tarvitse/, "tarvii")); return o; }],
  ["kysymykset", x => { const o = []; let m;
    if ((m = x.match(/^(.+)tk[oö]$/))) o.push(m[1] + "ksä", m[1] + "tsä");
    else if ((m = x.match(/^(.+)k[oö]$/))) o.push(m[1] + "ks");
    if (x === "missä") o.push("mis"); if (x === "miksi") o.push("miks"); if (x === "milloin") o.push("millon"); return o; }],
  ["loppuheitto", x => { const o = ({ mutta: ["mut"], "että": ["et"], sitten: ["sit"], vain: ["vaan", "vaa"], kanssa: ["kaa"], kun: ["ku"], kuin: ["ku"], "vielä": ["viel"], "kyllä": ["kyl"] })[x] || [];
    if (/(ss[aä]|st[aä]|ll[aä]|lt[aä]|lle)$/.test(x) && x.length > 4) return o.concat(x.slice(0, -1), x.slice(0, -2)); if (/kin$/.test(x)) return o.concat(x.slice(0, -1)); return o; }]
];
const SPOKEN_PRON = /^(mä|sä|mun|sun|mua|sua|mulla|sulla|mul|sul|mulle|sulle|multa|sulta|musta|susta|muhun|suhun|mäki|säki)$/;
function spokenRules(w, p) {
  if (!w || !p) return [];
  const a = norm(w).split(" "), b = norm(p).split(" "), A = a.filter(x => !b.includes(x)), B = b.filter(x => !a.includes(x)), out = [];
  const add = id => { if (SPOKEN_BY[id] && !out.includes(id)) out.push(id); };
  const hasA = rx => A.some(x => rx.test(x)), hasB = rx => B.some(x => rx.test(x));
  if (hasB(SPOKEN_PRON) || (hasA(/^(hän|hänen|hänet|hänellä|hänelle|häntä|he|heidän|heillä)$/) && hasB(/^(se|sen|sillä|sille|sitä|ne|niiden|niitten|niillä)$/))) add("pronominit");
  if (hasB(/^(oon|oot|ootte|oo|ollaan|ois|oisin|oisit|oisko|ootsä|ooksä)$/) || (hasA(/^ovat$/) && b.includes("on"))) add("olla");
  if (hasB(/^(tää|toi|noi|nää|tän|ton|täs|tos|täst|tost|tota|täl|tol|tälle|tolle|näitten|noitten)$/)) add("demonstratiivit");
  if (b.includes("me") && hasA(/mme(k[oö])?$/) && hasB(/([aä]{2}n|tiin|^ei|^ollaan)$/)) add("passiivi-me");
  if (hasB(/(kyt|toist)$/) || (hasB(/^(yks|kaks|viis|kuus)$/) && hasA(/^(yksi|kaksi|viisi|kuusi)$/))) add("numerot");
  if (hasB(/^(mun|sun|meiän|teiän|niiden|niitten|sen)$/) && A.some(x => x.length > 4 && analyze(x).parts.some(q => q.k === "poss"))) add("possessiivi");
  if (hasB(/^(tosi|ihan|moi|moikka|niinku|siis)$/)) add("sanat");
  if (hasA(/k[oö]$/) && B.some(x => /(ks|[kt]sä)$/.test(x) && !a.includes(x + "i"))) add("kysymykset");
  const want = new Set(B);
  A.forEach(x => {
    let layer = [[x, []]]; const seen = new Set([x]);
    for (let d = 0; d < 4 && layer.length; d++) {
      const next = [];
      for (const [cur, ids] of layer) for (const [id, step] of SPOKEN_STEPS) for (const y of step(cur)) {
        if (y.length < 2 || seen.has(y)) continue; seen.add(y); const k = ids.includes(id) ? ids : ids.concat(id);
        if (want.has(y)) { k.forEach(add); return; } next.push([y, k]);
      }
      layer = next;
    }
  });
  return out.slice(0, 4);
}
/* what a clitic adds to its word, spelled out under the sentence */
const CLIT_NOTE = { ko: "turns it into a yes/no question", kin: "“too, also”", kaan: "“(not) either”", han: "“you know, after all”", pa: "adds emphasis", s: "softens the tone" };
// fixed words where the ending no longer means what it does elsewhere: jonkin "some", kunhan "as long as"
const FIXED_CLIT = /^(kunhan|joskin|ollenkaan|ensinnäkin|vaikkapa|sanomattakin|puhumattakaan|kuitenkin|jo(n|ta|ssa|sta|hon|lla|lta|lle|na|ksi|nne|s)(a|ta)?kin)$/;
function cliticNotes(words) {
  const seen = new Set();
  return words.map(w => { const an = analyze(w); if (FIXED_CLIT.test(an.word)) return ""; const ps = an.parts, c = ps.filter(p => p.k === "clit"); if (!c.length) return "";
    return c.map(p => { const key = p.t.replace(/ö/g, "o").replace(/ä/g, "a"); if (!CLIT_NOTE[key] || seen.has(p.t)) return ""; seen.add(p.t);
      return `<div><b class="k">-${esc(p.t)}</b><br>${CLIT_NOTE[key]}: ${esc(ps.slice(0, ps.indexOf(p)).map(q => q.t).join(""))} + <b class="k">${esc(p.t)}</b></div>`; }).join(""); }).join("");
}
/* literal glosses write the question ending as "-Q"; say it in words, in the clitic colour */
const litHTML = t => esc(t).replace(/-Q\b/g, '<b class="k">-question</b>');

/* ---------- registry built after curriculum loads ---------- */
let GRAMMAR = [], GBY = {}, SPOKEN_BY = {}, VOCAB = [];

/* ---------- sentence card ---------- */
/* o: {fi, en, pu, lit, note, lvl, tag, refs:[], g, id, big} */
function sentenceCard(o, opts = {}) {
  const words = String(o.fi).split(/\s+/).filter(Boolean);
  const litW = o.lit ? String(o.lit).replace(/[.?!]$/, "").split(/\s+/) : [];
  const showGloss = litW.length === words.length;
  const mode = S.settings.gloss;
  const toks = words.map((w, i) => {
    const a = analyze(w); let pos = 0;
    const f = a.parts.length > 1 ? a.parts.map(p => { const seg = w.slice(pos, pos + p.t.length); pos += p.t.length; return p.k ? `<span class="${({ case: "c", verb: "v", poss: "p", clit: "k" })[p.k]}">${esc(seg)}</span>` : esc(seg); }).join("") + esc(w.slice(pos)) : esc(w);
    return `<button class="tok" data-w="${esc(w)}"><span class="f">${f}</span>${showGloss ? `<span class="g">${trH(litHTML(litW[i]), "in")}</span>` : ""}</button>`;
  }).join("");
  const refs = grammarRefs(o), sp = o.pu && norm(o.pu) !== norm(o.fi) ? spokenRules(o.fi, o.pu) : [];
  const clits = cliticNotes(words), cid = o.id ? "s:" + o.id : "";
  return `<article class="tile sc${o.big ? " big" : ""} ${mode === "clean" ? "hide-s hide-g" : mode === "nog" ? "hide-g" : ""}" data-card>
    <div class="sc-head"><div class="chips">${o.lvl ? lvTag(o.lvl) : ""}${o.tag ? `<span class="tg">${esc(o.tag)}</span>` : ""}</div>
      ${opts.noSeg ? "" : `<div class="seg" data-glossseg><button class="${mode === "all" ? "on" : ""}" data-gm="all">Full</button><button class="${mode === "nog" ? "on" : ""}" data-gm="nog">No gloss</button><button class="${mode === "clean" ? "on" : ""}" data-gm="clean">Written only</button></div>`}</div>
    <div class="tokens">${toks}</div>
    <div class="en">${CUR.startsWith("/learn/phrases") ? trq(o.en, pf.q) : tr(o.en)}</div>
    ${o.lit && !showGloss ? `<div class="lit">LIT. ${trH(litHTML(o.lit))}</div>` : ""}
    ${clits ? `<div class="clits">${clits}</div>` : ""}
    ${o.pu && norm(o.pu) !== norm(o.fi) ? `<div class="spoken"><div><div class="lbl sp">${icon("mic", "s")} Puhekieli</div><div class="dim" style="font-size:12px">how people say it</div><div class="ln">${spokenDiff(o.fi, o.pu)}</div>${sp.length ? `<div class="chips">${sp.map(id => `<button class="rc sp" data-rule="sp:${id}">${esc(SPOKEN_BY[id].te)}</button>`).join("")}</div>` : ""}</div>${playBtn(o.pu, "", { spoken: true })}</div>` : ""}
    ${o.note ? `<div class="note">${twoLines(o.note)}</div>` : ""}
    <div class="acts">${playBtn(o.fi, "Listen")}${playBtn(o.fi, "Slow", { rate: 0.6, wave: false })}
      ${refs.map(id => `<button class="rc" data-rule="g:${id}"><b>${GBY[id].lvl}·${GBY[id].n}</b>${esc(GBY[id].te.split(" — ")[0])}</button>`).join("")}
      ${cid ? `<button class="btn sm" data-addcard="${esc(cid)}" style="margin-left:auto">${SRS.has(cid) ? icon("check") + " In review" : icon("plus") + " Add to review"}</button>` : ""}</div>
  </article>`;
}
/* ---------- English translations: hidden until tapped ----------
   tr(text) marks a translation. While S.settings.en is "hide", CSS covers it and a tap (or Enter) uncovers it.
   Inside a link, a button or a word card pass "in": the first tap uncovers, the next one works as usual.
   Menus, explanations and quiz questions in English are not translations, so they don't use this. */
const enHidden = () => S.settings.en !== "show";
const trH = (html, where) => html ? `<span class="tr"${where === "in" ? "" : ` role="button" tabindex="0"${enHidden() ? ' aria-label="Show English"' : ""}`}>${html}</span>` : "";
const tr = (text, where) => trH(esc(text || ""), where);
/* in search results, a translation that matches what was typed is no secret */
/* Which language a short text is in: "f", "e" or "". Each word counts for the language whose course texts use it more. */
let LANG_N = null;
function langOf(s) {
  if (!LANG_N) {
    LANG_N = new Map();
    const add = (t, d) => String(t || "").toLowerCase().replace(/\([^)]*\)/g, " ").split(/[^a-zåäöšž]+/).forEach(w => { if (w) LANG_N.set(w, (LANG_N.get(w) || 0) + d); });
    VOCAB.forEach(w => { add(w.fi, 1); add(w.exf, 1); add(w.en, -1); add(w.exe, -1); });
    C.phrases.forEach(p => { add(p.fi, 1); add(p.en, -1); });
  }
  let n = 0;
  for (const w of String(s).toLowerCase().match(/-?[a-zåäöšž]+/g) || []) { const c = LANG_N.get(w.replace("-", "")) || 0; n += w[0] === "-" || /[äö]/.test(w) || c > 0 || (!c && FORMS.get(w)) ? 1 : c < 0 ? -1 : 0; }
  return n > 0 ? "f" : n < 0 ? "e" : "";
}
/* English never stands beside the Finnish that it explains. "tutustua = to get acquainted" and "valita → me-muoto (we choose)" get a new line before the English. */
function twoLines(s, fmt = esc) {
  s = String(s || "");
  const out = []; let open = false;
  const word = x => /^[a-zåäö]+$/.test(x) && x.length > 3 && FORMS.has(x), term = x => /(ive|tion|tense|mood|slang|clitic|connector)s?$/i.test(x);
  const finnish = (x, y) => langOf(x) === "f" || word(x) || (!langOf(x) && /^[a-zåäö]/.test(x) && !term(x) && langOf(y) === "e");
  for (const part of s.split(/(?<=[.;:?!])(?<!i\.e\.|e\.g\.) (?=[^\s(])|(?<=,) (?=\S+ = )/)) {
    const g = part.match(/^(.{1,70}?) (=|—) (.+)$/), p = !g && part.match(/^(.*\S) ?\(([^()]+)\)([.;:]?)$/);
    if (g && finnish(g[1], g[3]) && langOf(g[3]) !== "f") { out.push(fmt(g[1]), fmt((g[2] === "=" ? "= " : "") + g[3])); open = false; }
    else if (p && !p[1].includes("(") && langOf(p[1]) === "f") {
      let bits = p[2].split(", "), k = bits.findIndex(x => x !== "me" && langOf(x) === "e");
      if (k > 0 && !bits.slice(0, k).every(x => langOf(x) === "f" || word(x))) { bits = [p[2]]; k = 0; }
      if (k < 0) { if (open) out[out.length - 1] += " " + fmt(part); else out.push(fmt(part)); open = true; }
      else { out.push(fmt(p[1] + (k ? ` (${bits.slice(0, k).join(", ")})` : "")), fmt(`(${bits.slice(k).join(", ")})`)); open = false; }
    } else { if (open) out[out.length - 1] += " " + fmt(part); else out.push(fmt(part)); open = true; }
  }
  return out.join("<br>");
}
const trq = (text, q, where) => q && norm(text || "").includes(norm(q)) ? esc(text) : tr(text, where);
function trShow(el, on) { el.classList.toggle("on", on); if (el.hasAttribute("role")) { if (on) el.removeAttribute("aria-label"); else el.setAttribute("aria-label", "Show English"); } }
function applyEn() {
  const hide = enHidden(), b = $("#enBtn");
  document.documentElement.classList.toggle("en-off", hide);
  $$(".tr").forEach(x => { trShow(x, !hide); if (hide) x.classList.remove("on"); });
  if (b) { b.classList.toggle("off", hide); b.setAttribute("aria-pressed", String(!hide)); b.title = hide ? "English is hidden. Show all (E)" : "English is shown. Hide it (E)"; }
}
function toggleEn() { S.settings.en = enHidden() ? "show" : "hide"; save(); applyEn(); toast(enHidden() ? "English hidden. Tap a covered line to see it." : "English shown everywhere."); }
/* true when the tap only uncovered or covered a translation */
function trTap(el) {
  if (!el || !enHidden() || el.closest(".masked")) return false;
  const on = el.classList.contains("on");
  if (on && !el.hasAttribute("role")) return false;
  trShow(el, !on);
  /* on a sentence card, the sentence translation brings the meaning under every word with it */
  const card = el.closest(".en") && el.closest("[data-card]");
  if (card) $$(".tok .tr, .lit .tr", card).forEach(x => trShow(x, !on));
  return true;
}
document.addEventListener("click", e => { if (trTap(e.target.closest(".tr"))) { e.preventDefault(); e.stopPropagation(); } }, true);
document.addEventListener("keydown", e => {
  if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches(".tr[role]") && trTap(e.target)) { e.preventDefault(); e.stopPropagation(); return; }
  if (e.key.toLowerCase() === "e" && !e.ctrlKey && !e.metaKey && !e.altKey && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) toggleEn();
}, true);

/* spoken line with the words that differ from the written sentence highlighted */
function spokenDiff(fi, pu) {
  const written = norm(fi).split(" "), wset = new Set(written), sw = String(pu).split(/\s+/), aligned = sw.length === written.length;
  return sw.map((w, i) => { const n = norm(w), same = aligned ? n === written[i] : wset.has(n); return same ? esc(w) : `<mark class="spd">${esc(w)}</mark>`; }).join(" ");
}
/* compact row */
function sentenceRow(o) {
  return `<div class="tile li"><div>${playBtn(o.fi)}</div><div><div class="fi-line">${morphText(o.fi)}</div><div class="sub">${tr(o.en)}</div>${o.pu && norm(o.pu) !== norm(o.fi) ? `<div class="sub mono sp">${esc(o.pu)}</div>` : ""}</div>
  <div class="chips">${grammarRefs(o).slice(0, 2).map(id => `<button class="rc" data-rule="g:${id}"><b>${GBY[id].lvl}·${GBY[id].n}</b>${esc(GBY[id].te.split(" — ")[0])}</button>`).join("")}</div></div>`;
}

/* ---------- sheets ---------- */
function openSheet(html) { $("#sheet").innerHTML = `<button class="ib sm" data-close style="float:right" aria-label="Close">${icon("x")}</button>` + html; $("#sheet").classList.add("on"); $("#scrim").classList.add("on"); $("#sheet").scrollTop = 0; }
function closeOverlays() { $$(".sheet,.pal,.modal").forEach(x => x.classList.remove("on")); $("#scrim").classList.remove("on"); }
function openRule(ref) {
  const [type, id] = ref.split(":");
  if (type === "sp") {
    const r = SPOKEN_BY[id]; if (!r) return;
    openSheet(`<span class="tg sp">Spoken Finnish</span><h2>${esc(r.te)}</h2><div class="keyb" style="background:var(--amberA);border-color:rgba(255,194,75,.3)">${esc(r.re.split(/(?<=\.)\s/).slice(0, 3).join(" "))}</div>
      <div class="lbl" style="margin-top:20px">Written → spoken</div>${(r.pairs || []).slice(0, 6).map(p => `<div class="exr"><div><b>${esc(p.k)} → <span class="sp">${esc(p.p)}</span></b><span>${tr(p.e)}</span></div>${playBtn(p.p, "", { spoken: true, wave: false })}</div>`).join("")}
      <a class="btn" style="width:100%;margin-top:18px" href="#/learn/spoken/${esc(id)}">Open the spoken Finnish lesson ${icon("arr")}</a>`);
    return;
  }
  const c = GBY[id]; if (!c) return;
  const key = c.body.find(b => b.k === "box" && b.tone === "key");
  const ex = (c.body.find(b => b.k === "ex") || { items: [] }).items.slice(0, 4);
  openSheet(`<span class="tg lv-${c.lvl}">${c.lvl} · Chapter ${c.n}</span><h2>${twoLines(c.te)}</h2><p class="muted" style="margin-bottom:14px">${twoLines(c.he)}</p>
    ${key ? `<div class="keyb">${esc(fe(key))}</div>` : ""}
    <div class="lbl" style="margin-top:20px">Examples</div>${ex.map(x => `<div class="exr"><div><b>${morphText(x.f, false)}</b><span>${tr(x.e)}</span></div>${playBtn(x.f, "", { wave: false })}</div>`).join("")}
    <a class="btn pri" style="width:100%;margin-top:18px" href="#/learn/grammar/${esc(id)}">Open the full chapter ${icon("arr")}</a>`);
}
function openPhrase(p) {
  const lx = LEX.get(p.toLowerCase()), words = p.split(/\s+/), cid = lx ? "w:" + lx.fi : "";
  const ex = C.phrases.find(x => norm(x.fi) === norm(p));
  openSheet(`<span class="lbl">Phrase</span>
    <div class="row between" style="margin-top:10px"><h2 style="margin:0">${esc(p)}</h2>${playBtn(p)}</div>
    ${lx || ex ? `<p class="muted" style="margin-top:12px;font-size:17px">${esc((lx || ex).en)}</p>` : ""}
    ${lx && lx.exf ? `<div class="lbl" style="margin-top:18px">Example</div><div class="exr"><div><b>${morphText(lx.exf, false)}</b><span>${tr(lx.exe)}</span></div>${spk(lx.exf)}</div>` : ""}
    <div class="lbl" style="margin-top:18px">Word by word</div>
    <div class="chips" style="margin-top:8px">${words.map(x => `<button class="rc" data-word="${esc(x)}">${esc(x)}</button>`).join("")}</div>
    <div class="row" style="margin-top:18px">${cid ? `<button class="btn pri" data-addcard="${esc(cid)}">${SRS.has(cid) ? icon("check") + " In review" : icon("plus") + " Add to review"}</button>` : ""}<a class="btn" data-fromword="${esc(p)}" href="#/tools/xray/${encodeURIComponent(p)}">X-ray</a></div>`);
}
function openWord(w) {
  if (/\s/.test(String(w).trim())) return openPhrase(String(w).trim());
  const a = analyze(w), hit = a.hits[0];
  const lem = hit ? hit.lemma : a.word, lx = LEX.get(String(lem).toLowerCase());
  const infl = C.inflection.nouns.concat(C.inflection.adjectives).find(n => n.w === lem), verb = C.inflection.verbs.find(v => v.w === lem);
  let forms = [];
  if (infl) forms = [["basic", infl.sg.nom], ["genitive", infl.sg.gen], ["partitive", infl.sg.par], ["in", infl.sg.ine], ["plural", infl.pl.nom]];
  else if (verb) forms = [["infinitive", verb.w], ["I", verb.pres[0]], ["he / she", verb.pres[2]], ["past, I", verb.past[0]], ["negative", "en " + verb.neg]];
  const cid = lx ? "w:" + lx.fi : "";
  const exs = C.phrases.filter(p => norm(p.fi).split(" ").includes(a.word)).slice(0, 2);
  openSheet(`<span class="lbl">Word</span>
    <div class="row between" style="margin-top:10px"><h2 style="margin:0">${partsHTML(a.parts)}</h2>${playBtn(a.word)}</div>
    ${a.parts.length > 1 ? `<div class="chips" style="margin-top:10px">${a.parts.filter(p => p.k).map(p => `<span class="tg ${({ case: "c", verb: "v", poss: "p", clit: "k" })[p.k]}">-${esc(p.t)} · ${esc((p.label || "").split(" · ")[0] || p.k)}</span>`).join("")}</div>` : ""}
    ${a.hits.length ? a.hits.slice(0, 3).map(h => `<div class="exr"><div><b>${esc(h.lemma)}</b><span>${esc(h.en || "")}${h.label ? " · " + esc(h.label) : ""}</span></div>${spk(h.lemma)}</div>`).join("") : `<p class="muted" style="margin-top:14px">This word isn't in the dictionary yet. Its parts are a best guess.</p>`}
    ${lx && lx.exf ? `<div class="lbl" style="margin-top:18px">Example</div><div class="exr"><div><b>${morphText(lx.exf, false)}</b><span>${tr(lx.exe)}</span></div>${spk(lx.exf)}</div>` : ""}
    ${(() => { const o = hit && a.word !== String(lem).toLowerCase() ? stemOfForm(a.word, lem) : null; return o ? `<div class="note" style="margin-top:14px"><b>${esc(a.word)}</b> is built on the ${esc(o.en)} <b>${esc(o.st)}-</b> (${esc(o.fi)}).</div>` : ""; })()}
    ${stemBlock(lem) ? `<div style="margin-top:18px">${stemBlock(lem)}</div>` : ""}
    ${forms.length ? `<div class="lbl" style="margin-top:18px">Key forms</div>${forms.map(([k, v]) => `<div class="fr"><span>${k}</span><b>${esc(v)}</b>${spk(v)}</div>`).join("")}` : ""}
    ${exs.map(p => `<div class="exr"><div><b>${morphText(p.fi, false)}</b><span>${tr(p.en)}</span></div>${spk(p.fi)}</div>`).join("")}
    <div class="row" style="margin-top:18px">${cid ? `<button class="btn pri" data-addcard="${esc(cid)}">${SRS.has(cid) ? icon("check") + " In review" : icon("plus") + " Add to review"}</button>` : ""}
    ${infl || verb ? `<a class="btn" data-fromword="${esc(w)}" href="#/tools/inflect/${encodeURIComponent(lem)}">All forms ${icon("arr")}</a>` : ""}<a class="btn" data-fromword="${esc(w)}" href="#/tools/xray/${encodeURIComponent(a.word)}">X-ray</a></div>`);
}

/* ---------- router ---------- */
const ROUTES = [];
function route(rx, fn) { ROUTES.push([rx, fn]); }
let CUR = "", PREV = "", REOPEN = null;
// Back button for pages you reach from somewhere else (X-ray, Inflector). Returns to the page you were on,
// and reopens the word card you came from.
const backBtn = () => PREV && PREV !== CUR ? `<button class="btn sm" data-back style="margin-bottom:14px">${icon("arr", "s flip")} Back</button>` : "";
function render() {
  const h = location.hash.replace(/^#/, "") || "/today";
  if (h !== CUR) { PREV = CUR; CUR = h; }
  if (typeof PLAYER !== "undefined") { PLAYER.state = "idle"; PLAYER.i = 0; clearTimeout(PLAYER.t); }
  stopSpeech();
  closeOverlays();
  for (const [rx, fn] of ROUTES) { const m = h.match(rx); if (m) {
    try { const out = fn(...m.slice(1).map(x => x && decodeURIComponent(x))); if (typeof out === "string") $("#main").innerHTML = out; afterRender(); if (REOPEN && REOPEN.hash === h) { const w = REOPEN.word; setTimeout(() => openWord(w), 60); } REOPEN = null; }
    catch (err) { AFTER.length = 0; showRenderError(err); }
    return; } }
  location.hash = "#/today";
}
/* Never leave a blank page: show what went wrong and a way back. */
function showRenderError(err) {
  console.error(err);
  $("#main").innerHTML = `<div class="focus"><div class="tile done-hero rise"><div class="big">Something went wrong.</div><p class="muted" style="margin-top:12px">This page hit an error, so it couldn't be shown. Your progress is safe.</p><p class="dim mono" style="font-size:12px;margin-top:10px">${esc(String(err && err.message || err))}</p>
    <div class="row" style="justify-content:center;margin-top:20px"><a class="btn" href="#/today">Back to Today</a><button class="btn pri" onclick="render()">Try again</button></div></div></div>`;
}
const AFTER = [];
function afterRender() {
  const base = (CUR.startsWith("/tools") || CUR.startsWith("/yki")) ? "/learn" : CUR;
  const sec = h => base.startsWith(h);
  $$(".dock a").forEach(a => a.classList.toggle("on", sec(a.dataset.sec)));
  placeDock(); window.scrollTo(0, 0);
  for (const f of AFTER.splice(0)) { try { f(); } catch (err) { showRenderError(err); } }
  if (S.onboarded && !S.settings.enTip && enHidden() && $("#main .tr")) { S.settings.enTip = 1; save(); toast("English is covered now. Tap a grey bar to see it, or EN at the top to show all."); }
  $("#streakN").textContent = streak();
  const due = SRS.dueCount(); const b = $("#dueBadge"); b.textContent = due > 99 ? "99+" : due; b.classList.toggle("hidden", !due);
}
function placeDock() { const on = $(".dock a.on"), ind = $(".dock .ind"); if (!on) { ind.style.width = "0"; return; } ind.style.width = on.offsetWidth + "px"; ind.style.transform = `translateX(${on.offsetLeft}px)`; }
const later = f => AFTER.push(f);
const ph = (title, sub, right = "", crumbs = "") => `<div class="ph rise"><div>${crumbs ? `<div class="crumbs">${crumbs}</div>` : ""}<h1>${title}</h1>${sub ? `<p>${sub}</p>` : ""}</div>${right}</div>`;
