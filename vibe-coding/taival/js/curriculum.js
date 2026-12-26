/* Taival curriculum: A0 -> C2 units, topic labels, registries */
"use strict";
const TOPICS = {
  greet: "Greetings", abc: "Alphabet", num: "Numbers", time: "Time", days: "Days and weeks", months: "Months and the year", seas: "Seasons and weather",
  dir: "Directions", col: "Colours", fam: "People and family", body: "Body", med: "Health", food: "Food", fruit: "Fruit and berries", veg: "Vegetables",
  drink: "Drinks", home: "Home", furn: "Furniture", appl: "Appliances", cloth: "Clothing", shop: "Shopping and money", trans: "Transport", travel: "Travel",
  city: "City and places", edu: "Education", work: "Work", prof: "Jobs", hol: "Holidays", cult: "Culture", hist: "History", nat: "Nature", plant: "Plants",
  anim: "Animals", bird: "Birds", fish: "Fish", free: "Free time", feel: "Feelings", q: "Question words", verb: "Verbs", adj: "Adjectives", serv: "Services",
  soc: "Society and media", fin: "Finance", abst: "Abstract ideas",
  pol: "Politics and society", env: "Environment and science", eco: "Economy and working life", law: "Law and administration", acad: "Academic language",
  nuance: "Nuance and attitude", verb2: "Advanced verbs", lit: "Literary and formal",
  media: "Media and culture", health2: "Health and care", tech: "Technology and digital life", person: "Personality and character",
  deriv: "Word families", discourse: "Discourse words", colloq: "Colloquial and slang",
  small: "Little words", land: "Finland"
};
/* topics in groups, for browsing on the Words page: [title, topics] */
const TOPIC_GROUPS = [
  ["Everyday basics", ["greet", "small", "q", "num", "time", "days", "months", "abc", "col", "adj", "verb"]],
  ["You and other people", ["fam", "body", "feel", "person", "med", "health2", "free", "hol"]],
  ["Food and drink", ["food", "fruit", "veg", "drink"]],
  ["Home and shopping", ["home", "furn", "appl", "cloth", "shop"]],
  ["Out and about", ["city", "dir", "trans", "travel", "serv"]],
  ["Finland and nature", ["land", "cult", "hist", "seas", "nat", "plant", "anim", "bird", "fish"]],
  ["Work and society", ["work", "prof", "edu", "fin", "tech", "soc", "media", "pol", "eco", "env", "law"]],
  ["Going further", ["abst", "verb2", "deriv", "discourse", "nuance", "acad", "lit", "colloq"]]
];
const PHRASE_CATS = {};
C.phrases.forEach(p => { PHRASE_CATS[p.cat] = p.cl; });

const UNITS = [
  { id: "A0.1", lvl: "A0", t: "The sound of Finnish", can: "Read any Finnish word aloud and greet people.", g: ["suomi-yleiskatsaus", "aakkoset-aantaminen"], v: ["greet", "abc"], ph: ["greetings"], r: [] },
  { id: "A0.2", lvl: "A0", t: "Vowel harmony and first numbers", can: "Hear front and back vowels; count to 20.", g: ["vokaalisointu"], v: ["num", "col"], ph: [], r: [] },
  { id: "A1.1", lvl: "A1", t: "Me, you and olla", can: "Say who you are, where you're from and what you do.", g: ["persoonapronominit", "olla-verbi"], v: ["fam", "prof"], ph: ["personal-info", "family"], sp: ["pronominit", "olla"], r: ["r-a1-paiva"] },
  { id: "A1.2", lvl: "A1", t: "Verbs in the present", can: "Describe your daily routine.", g: ["preesens", "verbityypit"], v: ["verb"], ph: ["daily-routine"], r: [] },
  { id: "A1.3", lvl: "A1", t: "Questions, no, and word order", can: "Ask and answer simple questions.", g: ["kysymykset", "kielto", "sanajarjestys"], v: ["q", "days", "time", "small"], ph: ["time"], sp: ["kysymykset"], r: [] },
  { id: "A1.4", lvl: "A1", t: "The case map", can: "Recognise what an ending does.", g: ["sijat-yleiskatsaus", "nominatiivi", "genetiivi"], v: ["home", "furn"], ph: ["home"], r: [] },
  { id: "A1.5", lvl: "A1", t: "In, out, on and off", can: "Say where things are and where you're going.", g: ["paikallissijat", "sisapaikallissijat", "ulkopaikallissijat"], v: ["city", "dir", "trans"], ph: ["directions", "transport"], sit: ["hsl"], r: [] },
  { id: "A1.6", lvl: "A1", t: "Partitive and having", can: "Shop, order food and say what you have.", g: ["partitiivi", "omistuslause"], v: ["food", "drink", "fruit", "veg", "shop"], ph: ["food-cooking", "shopping", "restaurant"], sit: ["kauppa", "kahvila"], r: [] },
  { id: "A2.1", lvl: "A2", t: "Stems and gradation", can: "Find the stem of any word and handle kk → k.", g: ["vartalot", "kpt-vaihtelu", "nominityypit"], v: ["body", "cloth"], ph: ["health"], sp: ["loppu-i", "d-katoaa"], r: [] },
  { id: "A2.2", lvl: "A2", t: "Telling the past", can: "Say what you did yesterday and last summer.", g: ["imperfekti"], v: ["free", "hol", "land"], ph: ["hobbies", "weather"], sit: ["ravintola"], r: ["r-a2-mokki"] },
  { id: "A2.3", lvl: "A2", t: "Objects and plurals", can: "Use whole vs partial objects correctly.", g: ["akkusatiivi-objekti", "monikko"], v: ["appl", "months", "seas"], ph: ["money"], sit: ["apteekki"], r: [] },
  { id: "A2.4", lvl: "A2", t: "Would and do!", can: "Ask politely and give instructions.", g: ["konditionaali", "imperatiivi"], v: ["travel", "med"], ph: ["plans", "phone"], sit: ["sauna"], r: [] },
  { id: "A2.5", lvl: "A2", t: "There is, must, more", can: "Describe places, needs and compare things.", g: ["eksistentiaalilause", "nesessiivilause", "vertailu", "essiivi-translatiivi"], v: ["adj", "nat", "anim", "small"], ph: ["feelings", "sports"], r: [] },
  { id: "A2.6", lvl: "A2", t: "Numbers and time", can: "Handle prices, dates and times.", g: ["lukusanat", "ajanilmaukset"], v: ["plant", "bird"], ph: [], sp: ["numerot", "milloin"], r: [] },
  { id: "B1.1", lvl: "B1", t: "Perfect tense and plural cases", can: "Talk about experience and work.", g: ["perfekti", "monikko-sijat"], v: ["work", "edu"], ph: ["work", "study"], sit: ["tyohaastattelu", "tyopaikalla"], r: ["r-b1-tyo"] },
  { id: "B1.2", lvl: "B1", t: "The passive", can: "Deal with offices, rules and instructions.", g: ["passiivi"], v: ["serv", "fin"], ph: ["services"], sit: ["kela", "dvv", "te-toimisto"], sp: ["passiivi-me"], r: [] },
  { id: "B1.3", lvl: "B1", t: "Infinitives and verb government", can: "Link verbs together naturally.", g: ["infinitiivit", "rektio"], v: ["soc", "feel"], ph: ["problems"], sit: ["pankki", "puhelinasiointi"], r: [] },
  { id: "B1.4", lvl: "B1", t: "Joining ideas", can: "Explain reasons, conditions and likelihood.", g: ["konjunktiot", "potentiaali", "harvinaiset-sijat"], v: ["hist", "cult", "small", "land"], ph: ["culture", "technology"], sit: ["vuokra", "taloyhtio", "terveysasema"], r: ["r-b1-sauna"] },
  { id: "B1.5", lvl: "B1", t: "Participles, suffixes and word families", can: "Read everyday texts with confidence.", g: ["partisiipit", "omistusliitteet", "liitepartikkelit", "johtaminen"], v: ["abst", "fish"], ph: [], sp: ["possessiivi", "loppuheitto", "demonstratiivit", "sanat", "verbit", "ts"], r: [] },
  { id: "B2.1", lvl: "B2", t: "Participial constructions", can: "Read news sentences with compressed clauses.", g: ["lauseenvastikkeet", "agenttipartisiippi", "referatiivi", "relatiivilauseet"], v: ["pol", "media"], ph: ["reporting", "emotions"], sit: ["vanhempainvartti"], r: ["r-b2-eta", "r-b2-hiljaisuus"] },
  { id: "B2.2", lvl: "B2", t: "Time and purpose clauses", can: "Say when and why without full clauses.", g: ["temporaalirakenne", "finaalirakenne", "konditionaalin-perfekti"], v: ["env", "health2"], ph: ["society", "housing-adv"], sit: ["taloyhtion-kokous"], r: ["r-b2-joka", "r-b2-pyorat"] },
  { id: "B2.3", lvl: "B2", t: "The full passive and reported speech", can: "Report what others said and what was done.", g: ["passiivi-laajennus", "epasuora-esitys", "nollapersoona"], v: ["eco", "tech"], ph: ["worklife", "health-adv"], sit: ["palkkaneuvottelu", "erikoislaakari"], r: ["r-b2-tyottomyys"] },
  { id: "B2.4", lvl: "B2", t: "Information structure and idiom", can: "Order a sentence for emphasis; use common idioms.", g: ["sanajarjestys-info", "postpositiot"], v: ["verb2", "person"], ph: ["opinions", "travel-adv"], idioms: "B2", r: ["r-b2-uni"] },
  { id: "C1.1", lvl: "C1", t: "Infinitives in depth", can: "Use every infinitive form precisely.", g: ["infinitiivit-syventava", "pitkat-attribuutit"], v: ["acad"], ph: ["academic", "presenting"], sit: ["graduohjaus"], r: ["r-c1-kieli", "r-c1-talvisota"] },
  { id: "C1.2", lvl: "C1", t: "Official and written register", can: "Read and write official Finnish.", g: ["kirjakieli-virkakieli", "paikallissijat-abstrakti"], v: ["law"], ph: ["formal", "writing"], sit: ["kela-oikaisu"], r: ["r-c1-vuokra"] },
  { id: "C1.3", lvl: "C1", t: "Modality and argument", can: "Hedge, concede and argue with nuance.", g: ["modaaliverbit", "konnektorit-c1", "partitiivi-syventava"], v: ["nuance"], ph: ["nuance", "negotiation"], sit: ["tyopaikan-konflikti"], idioms: "C1", r: ["r-c1-huoltosuhde"] },
  { id: "C1.4", lvl: "C1", t: "Building words", can: "Understand new words from their parts.", g: ["johtaminen-syventava", "itse-refleksiivi"], v: ["deriv"], ph: [], r: [] },
  { id: "C2.1", lvl: "C2", t: "Literary Finnish", can: "Read literature and older texts.", g: ["tyyli-kirjallinen", "pilkku"], v: ["lit"], ph: ["style", "news"], sit: ["asuntokauppa"], r: ["r-c2-marras", "r-c2-kotiinpaluu"] },
  { id: "C2.2", lvl: "C2", t: "Particles and attitude", can: "Hear and use the small words that carry tone.", g: ["diskurssipartikkelit", "retoriikka"], v: ["discourse"], ph: ["idiomatic", "humour"], sit: ["radiokeskustelu"], idioms: "C2", r: ["r-c2-sisu"] },
  { id: "C2.3", lvl: "C2", t: "Dialects and registers", can: "Recognise regional and social variation.", g: ["murteet-ja-rekisterit", "yhdyssanat", "anglismit"], v: ["colloq"], ph: ["regional", "debate"], sit: ["saunailta"], r: ["r-c2-kalevala"] }
];
const UNIT_BY = {}; UNITS.forEach((u, i) => { u.i = i; UNIT_BY[u.id] = u; });
const LEVEL_CAN = { A0: "Read any word aloud", A1: "Shop, greet, ask the way", A2: "Talk about your day and past", B1: "Handle work and offices", B2: "Follow the news, argue a point", C1: "Read official and academic text", C2: "Write with style and nuance" };

/* registries */
let SENT_BY = {}, WORD_UNIT = {}, PHRASE_UNIT = {}, UNIT_WORDS = {}, UNIT_PHRASES = {};
function initCurriculum() {
  GRAMMAR = C.grammar.concat(ADV.grammar || []);
  GRAMMAR.forEach(c => { GBY[c.id] = c; });
  // chapter number follows the unit order
  let n = 0; const seen = new Set();
  UNITS.forEach(u => u.g.forEach(id => { if (GBY[id] && !seen.has(id)) { seen.add(id); GBY[id].n = ++n; GBY[id].unit = u.id; } }));
  GRAMMAR.forEach(c => { if (!seen.has(c.id)) { c.n = ++n; } });
  GRAMMAR.sort((a, b) => a.n - b.n);
  C.spoken.forEach(s => { SPOKEN_BY[s.id] = s; });
  VOCAB = mergedVocab();
  C.sentences.forEach(s => { SENT_BY["c" + s.id] = Object.assign({ sid: "c" + s.id }, s); });
  C.phrases.forEach(s => { SENT_BY[s.id] = Object.assign({ sid: s.id }, s); });
  (ADV.readers || []).forEach(r => { r.lvl = r.lvl || "B1"; });
  // assign each word / phrase to the first unit that covers its topic at or above its level
  UNITS.forEach(u => { UNIT_WORDS[u.id] = []; UNIT_PHRASES[u.id] = []; });
  VOCAB.forEach(w => {
    const lv = lvIdx(w.lvl);
    let u = UNITS.find(u => u.v.includes(w.t) && lvIdx(u.lvl) >= lv) || UNITS.find(u => u.v.includes(w.t)) || UNITS.find(u => lvIdx(u.lvl) >= lv && u.v.length);
    if (!u) u = UNITS[UNITS.length - 1];
    WORD_UNIT[w.fi] = u.id; UNIT_WORDS[u.id].push(w);
  });
  C.phrases.forEach(p => {
    const lv = lvIdx(p.lvl);
    const u = UNITS.find(u => u.ph.includes(p.cat) && lvIdx(u.lvl) >= lv) || UNITS.find(u => u.ph.includes(p.cat)) || UNITS.find(u => lvIdx(u.lvl) >= lv) || UNITS[0];
    PHRASE_UNIT[p.id] = u.id; UNIT_PHRASES[u.id].push(p);
  });
  C.sentences.forEach(s => { const u = UNITS.find(u => u.g.includes(GMAP[s.g])) || UNITS.find(u => u.lvl === s.lvl && u.ph.length) || UNITS[2]; UNIT_PHRASES[u.id].push(Object.assign({}, s, { id: "c" + s.id, sid: "c" + s.id })); });
  // words get a stable order inside each unit: level then frequency of appearance
  for (const k in UNIT_WORDS) UNIT_WORDS[k].sort((a, b) => lvIdx(a.lvl) - lvIdx(b.lvl));
}
const sentenceOf = id => SENT_BY[id] || null;
function sentObj(s) { return { fi: s.fi, en: s.en, pu: s.pu, lit: s.lit, note: s.note, lvl: s.lvl, g: s.g, tag: s.cl || "", id: s.sid || s.id }; }

/* unit progress */
function unitStats(u) {
  const words = UNIT_WORDS[u.id] || [], phr = UNIT_PHRASES[u.id] || [];
  const items = words.map(w => "w:" + w.fi).concat(phr.map(p => "s:" + (p.sid || p.id)));
  let started = 0, known = 0;
  items.forEach(id => { const st = SRS.status(id); if (st !== "new") started++; if (st === "known") known++; });
  const chap = u.g.filter(id => GBY[id]);
  const read = chap.filter(id => S.read[id]).length;
  const itemScore = items.length ? (started * 0.5 + known * 0.5) / items.length : 1;
  const p = (chap.length ? read / chap.length : 1) * 0.3 + Math.min(1, itemScore * 2.5) * 0.4 + (S.passed[u.id] ? 0.3 : 0);
  return { items: items.length, started, known, read, chapters: chap.length, p: clamp(p, 0, 1), passed: !!S.passed[u.id] };
}
function currentUnit() {
  const start = UNIT_BY[S.start] ? UNIT_BY[S.start].i : 0;
  return UNITS.slice(start).find(u => !S.passed[u.id]) || UNITS[UNITS.length - 1];
}
function levelProgress() {
  const cu = currentUnit(), lvl = cu.lvl, us = UNITS.filter(u => u.lvl === lvl);
  const p = us.reduce((a, u) => a + (S.passed[u.id] || lvIdx(u.lvl) < lvIdx(UNIT_BY[S.start || "A0.1"].lvl) ? 1 : unitStats(u).p), 0) / us.length;
  return { lvl, p, unit: cu, left: us.filter(u => !S.passed[u.id]).length };
}
