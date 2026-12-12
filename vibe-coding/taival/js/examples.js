/* Taival: example sentences for the Inflector.
   For every form in a table, look first for a real sentence in the course (sentences, word examples, grammar
   chapters, phrases, idioms, dialogues) that uses that exact form. If there is none, build a short sentence from
   a frame that suits the form and the kind of word (a person, a place, food, time …), with an English translation. */
const IEX = (() => {
  /* ---------- corpus ---------- */
  let corpus = null;
  const clean = s => " " + String(s || "").toLowerCase().replace(/[.,!?;:"“”«»()…–—]+/g, " ").replace(/\s+/g, " ").trim() + " ";
  const PRIO = { sentence: 0, word: 0, grammar: 1, phrase: 2, idiom: 2, dialogue: 3 };
  function load() {
    if (corpus) return corpus;
    corpus = []; const seen = new Set();
    const add = (fi, en, src) => {
      if (typeof fi !== "string" || typeof en !== "string") return;
      const n = fi.trim().split(/\s+/).length; if (n < 3 || n > 13 || seen.has(fi)) return;
      seen.add(fi); corpus.push({ fi: fi.trim(), en: en.trim(), src, lc: clean(fi) });
    };
    const walk = (o, d = 0) => { if (!o || d > 5) return; if (Array.isArray(o)) return o.forEach(x => walk(x, d + 1)); if (typeof o === "object") { if (o.k !== "p" && o.k !== "box" && o.k !== "h" && /[.!?]$/.test(o.f || "") && !/(^|s)-w/.test(o.f)) add(o.f, o.e, "grammar"); Object.values(o).forEach(v => typeof v === "object" && walk(v, d + 1)); } };
    (C.sentences || []).forEach(s => add(s.fi, s.en, "sentence"));
    (C.vocab || []).forEach(v => add(v.exf, v.exe, "word"));
    (C.grammar || []).forEach(g => walk(g.body));
    (C.phrases || []).forEach(p => add(p.fi, p.en, "phrase"));
    (C.idioms || []).forEach(i => i.ex && add(i.ex.f, i.ex.e, "idiom"));
    (C.situations || []).forEach(d => (d.turns || []).forEach(t => add(t.f, t.e, "dialogue")));
    corpus.sort((a, b) => PRIO[a.src] - PRIO[b.src] || a.fi.length - b.fi.length);
    return corpus;
  }
  const NEGV = /(^| )(en|et|ei|emme|ette|eivät|älä|älkää|enkä|etkä|eikä|emmekä|ettekä|eivätkä|ettei|etten|ettet|ettemme|ettette|etteivät)\s$/;
  function find(form, opt = {}) {
    const f = f1(form).toLowerCase(); if (!f) return null;
    const key = " " + f + " ";
    for (const s of load()) {
      const i = s.lc.indexOf(key); if (i < 0) continue;
      if (opt.notAfterNeg && NEGV.test(s.lc.slice(0, i + 1))) continue;
      return { fi: s.fi, en: s.en, src: s.src };
    }
    return null;
  }

  /* ---------- small helpers ---------- */
  const f1 = v => String(v == null ? "" : v).split(",")[0].trim();
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const art = n => (/^[aeiou]/i.test(n) && !/^(uni|use|eu|one)/i.test(n) ? "an " : "a ") + n;

  /* ---------- English verbs ---------- */
  const IRR = {
    be: ["was", "been"], have: ["had", "had"], do: ["did", "done"], go: ["went", "gone"], say: ["said", "said"], make: ["made", "made"], get: ["got", "got"],
    know: ["knew", "known"], think: ["thought", "thought"], take: ["took", "taken"], see: ["saw", "seen"], come: ["came", "come"], give: ["gave", "given"],
    find: ["found", "found"], tell: ["told", "told"], feel: ["felt", "felt"], leave: ["left", "left"], buy: ["bought", "bought"], pay: ["paid", "paid"],
    speak: ["spoke", "spoken"], read: ["read", "read"], write: ["wrote", "written"], understand: ["understood", "understood"], begin: ["began", "begun"],
    eat: ["ate", "eaten"], drink: ["drank", "drunk"], hear: ["heard", "heard"], run: ["ran", "run"], meet: ["met", "met"], choose: ["chose", "chosen"],
    grow: ["grew", "grown"], sleep: ["slept", "slept"], rise: ["rose", "risen"], sit: ["sat", "sat"], sell: ["sold", "sold"], bring: ["brought", "brought"],
    forget: ["forgot", "forgotten"], fall: ["fell", "fallen"], put: ["put", "put"], hit: ["hit", "hit"], swim: ["swam", "swum"], sing: ["sang", "sung"],
    break: ["broke", "broken"], wake: ["woke", "woken"], drive: ["drove", "driven"], fly: ["flew", "flown"], build: ["built", "built"], mean: ["meant", "meant"],
    bite: ["bit", "bitten"], shoot: ["shot", "shot"], ring: ["rang", "rung"], sew: ["sewed", "sewn"], learn: ["learnt", "learnt"], spend: ["spent", "spent"],
    teach: ["taught", "taught"], keep: ["kept", "kept"], lose: ["lost", "lost"], win: ["won", "won"], hold: ["held", "held"], stand: ["stood", "stood"]
  };
  const DOUBLE = /^(stop|plan|drop|shop|chat|travel|cancel|admit|regret|hop|jog|rob|skip|slip|step|trip|wrap|nod|fit|knit|quit|ship|grab|chop|swim|run|sit|hit|get|put|cut|begin|forget|shop)$/;
  const s3 = v => v === "be" ? "is" : v === "have" ? "has" : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + "ies" : /(s|sh|ch|x|z|o)$/.test(v) ? v + "es" : v + "s";
  const past = v => IRR[v] ? IRR[v][0] : DOUBLE.test(v) ? v + v.slice(-1) + "ed" : /e$/.test(v) ? v + "d" : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + "ied" : v + "ed";
  const pp = v => IRR[v] ? IRR[v][1] : past(v);
  const ing = v => v === "be" ? "being" : /ie$/.test(v) ? v.slice(0, -2) + "ying" : DOUBLE.test(v) ? v + v.slice(-1) + "ing" : /[^e]e$/.test(v) ? v.slice(0, -1) + "ing" : v + "ing";
  /* verbs that don't take the -ing form in "now" sentences */
  const STATIVE = /^(be|know|like|want|need|understand|remember|believe|love|belong|mean|feel|hear|own|hate|prefer|seem|control)$/;

  /* per verb: [complement, its English, object noun (nominative) or "", its English, English verb if the entry's own is unsuitable]
     The complement works in every tense and in the negative (partitive or an adverbial). */
  const VC = {
    puhua: ["suomea", "Finnish", "kieli", "language"], sanoa: ["jotain", "something", "sana", "word"], asua: ["Helsingissä", "in Helsinki"],
    kysyä: ["neuvoa", "for advice", "kysymys", "question"], ostaa: ["leipää", "bread", "leipä", "bread"], maksaa: ["kortilla", "by card", "lasku", "bill", "pay"],
    antaa: ["lahjoja", "presents", "lahja", "present"], ottaa: ["kuvia", "photos", "kuva", "photo"], auttaa: ["naapuria", "the neighbour", "naapuri", "neighbour"],
    nukkua: ["hyvin", "well"], katsoa: ["elokuvia", "films", "elokuva", "film", "watch"], lukea: ["kirjaa", "a book", "kirja", "book"],
    kirjoittaa: ["kirjettä", "a letter", "kirje", "letter"], oppia: ["suomea", "Finnish", "sana", "word"], ymmärtää: ["suomea", "Finnish", "teksti", "text"],
    tietää: ["siitä paljon", "a lot about it", "vastaus", "answer"], pitää: ["kahvista", "coffee", "", "", "like"], odottaa: ["bussia", "for the bus", "", ""],
    muistaa: ["hyvin", "well", "nimi", "name"], löytää: ["helposti", "easily", "avain", "key"], lähteä: ["kotiin", "home"],
    tuntea: ["monia ihmisiä", "many people", "ihminen", "person", "know"], kertoa: ["tarinoita", "stories", "tarina", "story", "tell"], alkaa: ["aikaisin", "early", "", "", "start"],
    syödä: ["leipää", "bread", "ruoka", "food"], juoda: ["kahvia", "coffee", "kahvi", "coffee"], saada: ["postia", "mail", "lahja", "present", "get"],
    voida: ["hyvin", "well", "", "", "feel"], tehdä: ["töitä", "work", "työ", "work", "do"], nähdä: ["ystäviä", "friends", "elokuva", "film", "see"],
    käydä: ["kaupassa", "the shop", "", "", "visit"], tulla: ["kotiin", "home"], mennä: ["kotiin", "home"], kuulla: ["musiikkia", "music", "uutinen", "news story"],
    opiskella: ["suomea", "Finnish", "kieli", "language"], kävellä: ["puistossa", "in the park"], kuunnella: ["musiikkia", "music", "laulu", "song", "listen to"],
    ajatella: ["sinua", "of you", "", "", "think"], nousta: ["aikaisin", "early", "", "", "get up"], olla: ["kotona", "at home"], juosta: ["puistossa", "in the park"],
    haluta: ["kahvia", "coffee", "lahja", "present", "want"], tavata: ["ystäviä", "friends", "ystävä", "friend", "meet"], pelata: ["jalkapalloa", "football", "peli", "game", "play"],
    osata: ["suomea", "Finnish", "", "", "know"], vastata: ["kysymykseen", "the question", "", "", "answer"], tarvita: ["apua", "help", "raha", "money", "need"],
    valita: ["huolellisesti", "carefully", "vaihtoehto", "option", "choose"], vanheta: ["nopeasti", "quickly", "", "", "grow old"], lämmetä: ["nopeasti", "quickly", "", "", "get warmer"],
    hukkua: ["melkein", "almost", "", "", "drown"], tappaa: ["hyttysiä", "mosquitoes", "hyttynen", "mosquito", "kill"], loppua: null,
    hyppiä: ["ilosta", "for joy", "", "", "hop about"], soittaa: ["äidille", "mother", "", "", "call"], ehdottaa: ["kävelyä", "a walk", "ratkaisu", "solution", "suggest"],
    esittää: ["kysymyksiä", "questions", "kysymys", "question", "ask"], laittaa: ["ruokaa", "food", "ruoka", "food", "make"], hakea: ["töitä", "jobs", "työpaikka", "job", "apply for"],
    jakaa: ["ruokaa", "food", "kakku", "cake", "share"], pukea: ["lasta", "the child", "lapsi", "child", "dress"], kylpeä: ["ammeessa", "in the bath", "", "", "bathe"],
    leipoa: ["pullaa", "buns", "kakku", "cake", "bake"], sopia: ["kaikesta", "on everything", "", "", "agree"], kutoa: ["sukkia", "socks", "villapaita", "jumper", "knit"],
    vetää: ["kelkkaa", "the sledge", "kelkka", "sledge", "pull"], unohtaa: ["helposti", "easily", "avain", "key", "forget"], tunkea: ["tavaroita laukkuun", "things into the bag", "", "", "cram"],
    ampua: ["maaliin", "at the target", "", "", "shoot"], empiä: ["vähän", "a little", "", "", "hesitate"], rakentaa: ["taloa", "a house", "talo", "house", "build"],
    kääntää: ["tekstiä", "a text", "teksti", "text", "translate"], lentää: ["Lontooseen", "to London", "", "", "fly"], kantaa: ["laukkua", "a bag", "laukku", "bag", "carry"],
    siirtää: ["huonekaluja", "furniture", "pöytä", "table", "move"], kieltää: ["jyrkästi", "firmly", "", "", "deny"], polkea: ["pyörää", "a bike", "", "", "pedal"],
    särkeä: ["laseja", "glasses", "lasi", "glass", "break"], pyytää: ["apua", "for help", "", "", "ask"], huutaa: ["apua", "for help", "", "", "shout"],
    laulaa: ["lauluja", "songs", "laulu", "song", "sing"], nauraa: ["paljon", "a lot", "", "", "laugh"], ajaa: ["autoa", "a car", "auto", "car", "drive"],
    itkeä: ["hiljaa", "quietly", "", "", "cry"], kuulua: ["kuoroon", "to the choir", "", "", "belong"], uskoa: ["sinuun", "in you", "", "", "believe"],
    rakastaa: ["musiikkia", "music", "", "", "love"], tanssia: ["tangoa", "the tango", "tanssi", "dance", "dance"], istua: ["sohvalla", "on the sofa", "", "", "sit"],
    etsiä: ["avaimia", "keys", "avain", "key", "look for"], myydä: ["kukkia", "flowers", "kukka", "flower", "sell"], jäädä: ["kotiin", "at home", "", "", "stay"],
    viedä: ["roskia ulos", "the rubbish out", "roskapussi", "rubbish bag", "take"], imuroida: ["lattiaa", "the floor", "matto", "carpet", "vacuum"],
    lyödä: ["palloa", "the ball", "pallo", "ball", "hit"], uida: ["järvessä", "in the lake", "", "", "swim"], pestä: ["pyykkiä", "the laundry", "paita", "shirt", "wash"],
    purra: ["omenaa", "an apple", "omena", "apple", "bite"], hymyillä: ["iloisesti", "happily", "", "", "smile"], ommella: ["mekkoa", "a dress", "mekko", "dress", "sew"],
    harjoitella: ["pianoa", "the piano", "kappale", "piece", "practise"], päästä: ["sisään", "in", "", "", "get"], avata: ["ikkunaa", "the window", "ikkuna", "window", "open"],
    siivota: ["keittiötä", "the kitchen", "huone", "room", "clean"], herätä: ["aikaisin", "early", "", "", "wake up"], hypätä: ["järveen", "into the lake", "", "", "jump"],
    pudota: ["tuolilta", "off the chair", "", "", "fall"], luvata: ["paljon", "a lot", "", "", "promise"], hakata: ["puita", "wood", "", "", "chop"],
    tilata: ["pizzaa", "pizza", "pizza", "pizza", "order"], häiritä: ["naapureita", "the neighbours", "", "", "disturb"], hallita: ["tilannetta", "the situation", "", "", "control"],
    merkitä: ["paljon", "a lot", "", "", "mean"], mainita: ["ohimennen", "in passing", "asia", "matter", "mention"], paeta: ["sadetta", "the rain", "", "", "escape"],
    vaieta: ["hetkeksi", "for a moment", "", "", "fall silent"], kylmetä: ["nopeasti", "quickly", "", "", "get colder"], lyhetä: ["nopeasti", "quickly", "", "", "get shorter"]
  };
  function verbInfo(x) {
    const c = VC[x.w];
    if (c === null) return null;
    let en = c && c[4];
    if (!en) { const alts = String(x.en || "").split(/[;,]/).map(s => s.replace(/\(.*?\)/g, "").trim()).filter(Boolean); en = (alts.find(s => /^to /.test(s)) || alts[0] || "do").replace(/^to /, ""); }
    const p = en.split(" ");
    return { head: p[0], rest: p.slice(1).join(" "), comp: c ? c[0] : "", compEn: c ? c[1] : "", obj: c ? c[2] || "" : "", objEn: c ? c[3] || "" : "" };
  }
  const J = (...a) => a.filter(Boolean).join(" ");
  const PRON_FI = ["Minä", "Sinä", "Hän", "Me", "Te", "He"], PRON_EN = ["I", "You", "He/she", "We", "You (all)", "They"];
  const BE = ["am", "are", "is", "are", "are", "are"];
  const enNow = (v, i) => v.head === "be" ? J(BE[i], v.rest, v.compEn, "now") : STATIVE.test(v.head) ? J(i === 2 ? s3(v.head) : v.head, v.rest, v.compEn, "now") : J(BE[i], ing(v.head), v.rest, v.compEn, "now");
  const enNeg = (v, i) => v.head === "be" ? J(["am not", "aren't", "isn't", "aren't", "aren't", "aren't"][i], v.rest, v.compEn, "today") : J(i === 2 ? "doesn't" : "don't", v.head, v.rest, v.compEn, "today");
  const enPast = (v, i) => v.head === "be" ? J(i === 0 || i === 2 ? "was" : "were", v.rest, v.compEn, "yesterday") : J(past(v.head), v.rest, v.compEn, "yesterday");
  const B = v => J(v.head, v.rest, v.compEn), PP = v => J(pp(v.head), v.rest), PPc = v => J(pp(v.head), v.rest, v.compEn), ING = v => J(ing(v.head), v.rest, v.compEn);
  const COULD = ["ehtisin", "ehtisit", "ehtisi", "ehtisimme", "ehtisitte", "ehtisivät"], COULD_EN = ["I", "you", "he/she", "we", "you", "they"];

  function verbSlot(x, slot, i) {
    const v0 = verbInfo(x), v = v0 || { head: "do", rest: "", comp: "", compEn: "", obj: "", objEn: "" }; // some verbs have no example sentences
    const P = PRON_FI[i], E = PRON_EN[i], c = v0 ? v.comp : "";
    let form = "", fi = null, en = null, opt = {};
    // verbs like want, know, be: no made-up sentences for commands or "busy …ing" forms, which sound wrong
    const odd = v0 && STATIVE.test(v.head) && /^(imp|i1|i2i|i3|i4|nut|tava|maton)/.test(slot);
    const s = (fiS, enS) => { if (v0 && !odd) { fi = fiS; en = enS; } };
    const obj = v && v.obj, Obj = obj ? cap(obj) : "";
    switch (slot) {
      case "pres": form = f1(x.pres[i]); s(J(P, form, "nyt", c) + ".", J(E, enNow(v, i)) + "."); break;
      case "neg": form = ["en", "et", "ei", "emme", "ette", "eivät"][i] + " " + f1(x.neg); s(J(P, form, c, "tänään") + ".", J(E, enNeg(v, i)) + "."); break;
      case "past": form = f1(x.past[i]); s(J(P, form, c, "eilen") + ".", J(E, enPast(v, i)) + "."); break;
      case "perf": form = ["olen", "olet", "on", "olemme", "olette", "ovat"][i] + " " + f1(x.nut[i < 3 ? 0 : 1]); s(J(P, form, c, "ennenkin") + ".", J(E, i === 2 ? "has" : "have", PPc(v), "before") + "."); break;
      case "cond": form = f1(x.cond[i]); s(J(P, form, c) + ", jos " + COULD[i] + ".", J(E, "would", B(v)) + " if " + COULD_EN[i] + " had time."); break;
      case "pot": form = f1(x.pot[i]); s(J(P, form, "huomenna", c) + ".", J(E, "may", B(v), "tomorrow") + "."); break;
      case "imp0": form = f1(x.imp[0]); opt.notAfterNeg = true; s(J(cap(form), "nyt", c) + "!", cap(J(B(v), "now")) + "!"); break;
      case "imp3": form = f1(x.imp[3]); s(J(cap(form), "nyt", c) + "!", cap(J(B(v), "now")) + "! (to several people, or politely)"); break;
      case "imp2": form = f1(x.imp[2]); s(J(cap(form), c, "yhdessä") + "!", J("Let us", B(v), "together") + "! (formal)"); break;
      case "imp1": form = f1(x.imp[1]); s(J(cap(form), "hän", c) + ".", J("Let him/her", B(v)) + "."); break;
      case "impn0": form = "älä " + f1(x.neg); s(J(cap(form), c) + "!", J("Don't", B(v)) + "!"); break;
      case "impn3": form = "älkää " + f1(x.impn); s(J(cap(form), c) + "!", J("Don't", B(v)) + "! (to several people)"); break;
      case "ppres": form = f1(x.pass.pres); s(J("Täällä", form, c) + ".", J("People", B(v), "here") + "."); break;
      case "pneg": form = "ei " + f1(x.pass.neg); s(J("Täällä", form, c) + ".", J("People don't", B(v), "here") + "."); break;
      case "ppast": form = f1(x.pass.past); s(J("Eilen", form, c) + ".", J("Yesterday people", J(past(v.head), v.rest, v.compEn)) + "."); break;
      case "pperf": form = "on " + f1(x.pass.tu); s(J("Täällä", form, c, "ennenkin") + ".", J("People have", PPc(v), "here before") + "."); break;
      case "pcond": form = f1(x.pass.cond); s(J("Täällä", form, c, "enemmän") + ".", J("People would", B(v), "more here") + "."); break;
      case "i1": form = f1(x.inf.i1); s(J("Haluan", form, c) + ".", J("I want to", B(v)) + "."); break;
      case "i1l": form = f1(x.inf.i1l); s(J("Hän tuli tänne", form, c) + ".", J("He/she came here in order to", B(v)) + "."); break;
      case "i2": { const b = f1(x.inf.i2); form = b + b.slice(-1) + "n"; s(J(cap(form), c) + " hän hymyili.", "While " + ING(v) + ", he/she smiled."); break; }
      case "i2i": form = f1(x.inf.i2i); s(J("Hän tuli sisään", form, c) + ".", J("He/she came in", ING(v)) + "."); break;
      case "i3ine": form = f1(x.inf.i3ine); s(J("Hän on", form, c) + ".", J("He/she is busy", ING(v)) + "."); break;
      case "i3ela": form = f1(x.inf.i3ela); s(J("Hän tuli juuri", form, c) + ".", J("He/she has just come back from", ING(v)) + "."); break;
      case "i3ill": form = f1(x.inf.i3ill); s(J("Menen", form, c) + ".", J("I'm going to", B(v)) + "."); break;
      case "i3ade": form = f1(x.inf.i3ade); s(J("Opin", form, c) + ".", J("I learn by", ING(v)) + "."); break;
      case "i3abe": form = f1(x.inf.i3abe); s(J("Hän lähti", form, c) + ".", J("He/she left without", ING(v)) + "."); break;
      case "i4": form = f1(x.inf.i4); s(J(cap(c ? c + " " + form : form), "on tärkeää") + ".", cap(ING(v)) + " is important."); if (c) { fi = J(cap(form), "on tärkeää") + "."; en = cap(J(ing(v.head), v.rest)) + " is important."; } break;
      case "i5": form = f1(x.inf.i5); s(J("Hän oli", form, ", kun puhelin soi").replace(" ,", ",") + ".", J("He/she was about to", B(v), "when the phone rang") + "."); break;
      case "va": form = f1(x.part.va); s(J("Hän on", c, form, "ihminen") + ".", J("He/she is a person who", J(v.head === "be" ? "is" : s3(v.head), v.rest, v.compEn)) + "."); break;
      case "nut": form = f1(x.part.nut); s(J(cap(c ? c + " " + form : form), "ihminen on nyt väsynyt") + ".", J("The person who has", PPc(v), "is tired now") + "."); break;
      case "tava": form = f1(x.part.tava); if (obj) s(J(Obj, "on", form) + ".", J("The", v.objEn, "must be", PP(v)) + "."); break;
      case "tu": form = f1(x.part.tu); if (obj) s(J(cap(form), obj, "on tuolla") + ".", J("The", v.objEn, "that was", PP(v), "is over there") + "."); break;
      case "ma": form = f1(x.part.ma); if (obj) s(J("Tämä on opettajan", form, obj) + ".", J("This is the", v.objEn, "the teacher", J(past(v.head), v.rest)) + "."); break;
      case "maton": form = f1(x.part.maton); if (obj) s(J("Tuolla on vielä", form, obj) + ".", J("Over there is", art(v.objEn), "that nobody has", PP(v), "yet") + "."); break;
      default: return null;
    }
    if (!form) return null;
    const hit = find(form, opt); if (hit) return Object.assign(hit, { hi: form });
    return fi ? { fi, en, hi: form, src: "pattern" } : null;
  }

  /* ---------- nouns ---------- */
  const IRR_PL = { man: "men", woman: "women", child: "children", person: "people", foot: "feet", tooth: "teeth", mouse: "mice", wife: "wives", knife: "knives", life: "lives", leaf: "leaves", wolf: "wolves", sheep: "sheep", fish: "fish", money: "sums of money", "human being": "human beings", furniture: "furniture" };
  const nounEn = en => String(en || "thing").split(/[;,]/)[0].replace(/\(.*?\)/g, "").replace(/^(a|an|the) /, "").trim() || "thing";
  const plural = n => { const p = n.split(" "), l = p.pop(); const o = IRR_PL[l] || (/[^aeiou]y$/.test(l) ? l.slice(0, -1) + "ies" : /(s|sh|ch|x|z)$/.test(l) ? l + "es" : l + "s"); return [...p, o].join(" "); };
  const CLASS = {
    person: /^(girl|mother|father|doctor|friend|boy|son|child|daughter|woman|person|human being|man|teacher|sister|brother|parent|guest|guide|god|family|neighbour|baby)$/,
    animal: /^(dog|cat|bird|frog|bat|horse|fly|mouse|wolf|animal|fish|cow)$/,
    place: /^(house|school|street|university|kitchen|city|town|lake|shop|restaurant|country|room|library|museum|hotel|river|bridge|island|road|bog|cape|factory|state|building|pool|sea)$/,
    outer: /^(street|lake|sea|island|road|bridge|cape|bog)$/,
    time: /^(week|hour|day|evening|year|spring|time|night|moment|morning|summer|winter|autumn)$/,
    body: /^(foot|hand|heart|tooth|finger|head|mouth|lip|nail|beard)$/,
    food: /^(coffee|bread|food|water|banana|apple|fruit|strawberry|sausage|potato|blueberry|tea|beer|fillet|purée|blood|milk|soup)$/,
    weather: /^(rain|snow|wind)$/,
    abstract: /^(name|price|work|language|question|possibility|service|conversation|trip|word|ability|number|current|love|freedom|health|friendship|truth|answer|meeting|address|sleep|post|step|tune|test|movement|song|tear|west)$/
  };
  function nounClass(en) { const n = nounEn(en); for (const k of ["person", "animal", "place", "time", "body", "food", "weather", "abstract"]) if (CLASS[k].test(n)) return k; return "thing"; }

  /* frames: case → [sg Finnish, sg English, pl Finnish, pl English]; {} = the form, {N} {P} {aN} = English */
  const BASE = {
    nom: ["Tässä on {}.", "Here is {aN}.", "Tässä ovat {}.", "Here are the {P}."],
    gen: ["{} väri on kaunis.", "The colour of the {N} is beautiful.", "{} värit ovat kauniita.", "The colours of the {P} are beautiful."],
    par: ["En löydä {}.", "I can't find the {N}.", "En löydä {}.", "I can't find any {P}."],
    ine: ["Mitä {} on?", "What is in the {N}?", "Mitä {} on?", "What is in the {P}?"],
    ela: ["Pidän {}.", "I like the {N}.", "Pidän {}.", "I like the {P}."],
    ill: ["Ihastuin {}.", "I fell in love with the {N}.", "Ihastuin {}.", "I fell in love with the {P}."],
    ade: ["Se on {}.", "It is on the {N}.", "Se on {}.", "It is on the {P}."],
    abl: ["Tämä näyttää {}.", "This looks like {aN}.", "Nämä näyttävät {}.", "These look like {P}."],
    all: ["Annoin nimen {}.", "I gave the {N} a name.", "Annoin nimet {}.", "I gave the {P} names."],
    ess: ["Käytän sitä {}.", "I use it as {aN}.", "Käytän niitä {}.", "I use them as {P}."],
    tra: ["Se muuttui {}.", "It turned into {aN}.", "Ne muuttuivat {}.", "They turned into {P}."],
    abe: ["Pärjään {}.", "I'll manage without the {N}.", "Pärjään {}.", "I'll manage without the {P}."],
    com: [null, null, "Hän tuli {}.", "He/she came with his/her {P}."]
  };
  const OVR = {
    person: {
      nom: ["Hän on {}.", "He/she is {aN}.", "He ovat {}.", "They are {P}."], gen: ["{} nimi on Anna.", "The {N}'s name is Anna.", "{} nimet ovat listalla.", "The {P}' names are on the list."],
      par: ["Odotan {}.", "I'm waiting for the {N}.", "Odotan {}.", "I'm waiting for the {P}."], ine: ["{} on jotain erityistä.", "There is something special about the {N}.", "{} on jotain erityistä.", "There is something special about the {P}."],
      ill: ["Luotan {}.", "I trust the {N}.", "Luotan {}.", "I trust the {P}."], ade: ["{} on nälkä.", "The {N} is hungry.", "{} on nälkä.", "The {P} are hungry."],
      abl: ["Kysyin {}.", "I asked the {N}.", "Kysyin {}.", "I asked the {P}."], all: ["Soitin {}.", "I called the {N}.", "Soitin {}.", "I called the {P}."],
      ess: ["Tunnen hänet hyvänä {}.", "I know him/her as a good {N}.", "Tunnen heidät hyvinä {}.", "I know them as good {P}."], tra: ["Hän haluaa tulla {}.", "He/she wants to become {aN}.", "He haluavat tulla {}.", "They want to become {P}."]
    },
    animal: {
      nom: ["Tuo on {}.", "That is {aN}.", "Nuo ovat {}.", "Those are {P}."], gen: ["{} nimi on Musti.", "The {N}'s name is Musti.", "{} nimet ovat hauskoja.", "The {P}' names are funny."],
      par: ["Pelkään {}.", "I'm afraid of the {N}.", "Pelkään {}.", "I'm afraid of {P}."], ine: ["{} on jotain erityistä.", "There is something special about the {N}.", "{} on jotain erityistä.", "There is something special about the {P}."],
      ade: ["{} on nälkä.", "The {N} is hungry.", "{} on nälkä.", "The {P} are hungry."], all: ["Annoin ruokaa {}.", "I gave food to the {N}.", "Annoin ruokaa {}.", "I gave food to the {P}."],
      ess: null, tra: ["Prinssi muuttui {}.", "The prince turned into {aN}.", "Prinssit muuttuivat {}.", "The princes turned into {P}."]
    },
    place: {
      gen: ["{} lähellä on puisto.", "There is a park near the {N}.", "{} lähellä on puisto.", "There is a park near the {P}."], par: ["En näe {}.", "I can't see the {N}.", "En näe {}.", "I can't see any {P}."],
      ine: ["Olen {}.", "I'm in the {N}.", "Olen käynyt monissa {}.", "I've been to many {P}."], ela: ["Tulen juuri {}.", "I'm just coming from the {N}.", "Pidän {}.", "I like the {P}."],
      ill: ["Menen {}.", "I'm going to the {N}.", "Tutustuin {}.", "I got to know the {P}."], ade: ["Olimme {}.", "We were at the {N}.", "Olimme {}.", "We were at the {P}."],
      abl: ["Lähdimme {}.", "We left the {N}.", "Lähdimme {}.", "We left the {P}."], all: ["Menemme {}.", "We're going to the {N}.", "Menemme {}.", "We're going to the {P}."],
      ess: ["Tunnen sen hyvänä {}.", "I know it as a good {N}.", "Tunnen ne hyvinä {}.", "I know them as good {P}."], abe: ["Elämä olisi tylsää {}.", "Life would be boring without the {N}.", "Elämä olisi tylsää {}.", "Life would be boring without the {P}."], com: null
    },
    outer: {
      ine: ["Mitä {} on?", "What is in the {N}?", "Mitä {} on?", "What is in the {P}?"], ela: ["Puhumme {}.", "We are talking about the {N}.", "Puhumme {}.", "We are talking about the {P}."],
      ill: ["Ihastuin {}.", "I fell in love with the {N}.", "Ihastuin {}.", "I fell in love with the {P}."], ade: ["Olimme {}.", "We were on (or at) the {N}.", "Olimme {}.", "We were on (or at) the {P}."]
    },
    time: {
      nom: ["Tämä {} on ollut pitkä.", "This {N} has been long.", "Nämä {} ovat olleet pitkiä.", "These {P} have been long."], gen: ["Tavataan {} lopussa.", "Let's meet at the end of the {N}.", "Opin paljon {} aikana.", "I learnt a lot during the {P}."],
      par: ["Odotan {}.", "I'm looking forward to the {N}.", "Muistan hyviä {}.", "I remember good {P}."], ine: ["Teen sen {}.", "I'll do it within {aN}.", null, null],
      ela: ["Puhumme {}.", "We are talking about the {N}.", "Puhumme {}.", "We are talking about the {P}."], ill: ["Valmistaudun {}.", "I'm getting ready for the {N}.", "Valmistaudun {}.", "I'm getting ready for the {P}."],
      ade: ["Tällä {} on kiire.", "This {N} is busy.", null, null], abl: ["Tämä tuntuu {}.", "This feels like {aN}.", null, null], all: ["Sovitaan se toiselle {}.", "Let's move it to another {N}.", null, null],
      ess: ["Tulin sinä {}.", "I came that {N}.", "Tulin niinä {}.", "I came during those {P}."], tra: ["Jään tänne {}.", "I'll stay here for {aN}.", null, null], com: null
    },
    body: {
      nom: ["{} on kipeä.", "My {N} hurts.", "{} ovat kipeät.", "My {P} hurt."], gen: ["{} kipu on kova.", "The pain in my {N} is bad.", null, null],
      par: ["Satutin {}.", "I hurt my {N}.", "Satutin {}.", "I hurt my {P}."], ine: ["{} on haava.", "There's a cut on my {N}.", "{} on haavoja.", "There are cuts on my {P}."],
      ela: ["Puhumme {}.", "We are talking about the {N}.", "Puhumme {}.", "We are talking about the {P}."], ill: ["Sain haavan {}.", "I got a cut on my {N}.", "Sain haavoja {}.", "I got cuts on my {P}."],
      ade: ["Kosketin sitä {}.", "I touched it with my {N}.", "Kosketin sitä {}.", "I touched it with my {P}."], abl: null, all: ["Laitoin laastarin {}.", "I put a plaster on my {N}.", "Laitoin laastarit {}.", "I put plasters on my {P}."],
      ess: null, tra: null, com: null, ins: [null, null, "Tein sen omin {}.", "I did it with my own {P}."]
    },
    food: {
      gen: ["{} hinta on noussut.", "The price of the {N} has gone up.", "{} hinnat ovat nousseet.", "The prices of {P} have gone up."], par: ["Haluaisin {}.", "I'd like some {N}.", "Ostin {}.", "I bought some {P}."],
      ine: ["{} on sokeria.", "There's sugar in the {N}.", "{} on sokeria.", "There's sugar in the {P}."], abl: ["Tämä maistuu {}.", "This tastes like {N}.", "Tämä maistuu {}.", "This tastes like {P}."],
      ade: ["Mitä {} tehdään?", "What do people do with the {N}?", null, null], all: ["Lisäsin suolaa {}.", "I added salt to the {N}.", "Lisäsin suolaa {}.", "I added salt to the {P}."], ess: null
    },
    weather: {
      nom: ["{} tuli yllättäen.", "The {N} came suddenly.", null, null], par: ["Odotan {}.", "I'm waiting for the {N}.", null, null], ine: ["Kävelin {}.", "I walked in the {N}.", null, null],
      ela: ["Puhumme {}.", "We are talking about the {N}.", null, null], ill: ["Kyllästyin {}.", "I got tired of the {N}.", null, null], ade: ["Tällä {} ei kannata lähteä ulos.", "In this {N} it's not worth going out.", null, null],
      abl: ["Tämä kuulostaa {}.", "This sounds like {N}.", null, null], all: null, ess: null, tra: null, abe: ["Kesä olisi kuuma {}.", "The summer would be hot without the {N}.", null, null], gen: ["{} ääni on rauhoittava.", "The sound of the {N} is calming.", null, null]
    },
    abstract: {
      nom: ["{} on tärkeä.", "The {N} is important.", "{} ovat tärkeitä.", "The {P} are important."], gen: ["{} merkitys on suuri.", "The importance of the {N} is great.", "{} merkitys on suuri.", "The importance of the {P} is great."],
      par: ["En ymmärrä {}.", "I don't understand the {N}.", "Minulla on {}.", "I have some {P}."], ine: ["{} on paljon hyvää.", "There's a lot of good in the {N}.", "{} on paljon hyvää.", "There's a lot of good in the {P}."],
      ela: ["Puhumme {}.", "We are talking about the {N}.", "Puhumme {}.", "We are talking about the {P}."], ill: ["Keskityn {}.", "I'm concentrating on the {N}.", "Keskityn {}.", "I'm concentrating on the {P}."],
      ade: ["{} on suuri merkitys.", "The {N} has great significance.", "{} on suuri merkitys.", "The {P} have great significance."], abl: ["Tämä kuulostaa {}.", "This sounds like {aN}.", "Nämä kuulostavat {}.", "These sound like {P}."],
      all: ["Annan arvoa {}.", "I value the {N}.", "Annan arvoa {}.", "I value the {P}."], ess: ["Pidän sitä {}.", "I consider it {aN}.", "Pidän niitä {}.", "I consider them {P}."],
      abe: ["Elämä olisi vaikeaa {}.", "Life would be hard without the {N}.", "Elämä olisi vaikeaa {}.", "Life would be hard without the {P}."], com: null
    }
  };
  function frame(cls, cs, outer) {
    const pick = o => o && Object.prototype.hasOwnProperty.call(o, cs) ? o[cs] : undefined;
    let f = outer ? pick(OVR.outer) : undefined;
    if (f === undefined) f = pick(OVR[cls]);
    if (f === undefined) f = BASE[cs];
    return f || null;
  }
  let carrier = null;
  const getCarrier = () => carrier || (carrier = (C.inflection.nouns || []).find(n => n.w === "talo"));

  function nominal(x, kind, num, cs) {
    const form = f1(x[num] && x[num][cs]); if (!form) return null;
    if (x.ex && x.ex.k === num + "." + cs) return { fi: x.ex.f, en: x.ex.e, src: "word", hi: x.ex.w || form };
    const hit = find(form); if (hit) return Object.assign(hit, { hi: form });
    let phrase = form, N, P, cls, outer = false;
    if (kind === "adjective") {
      const a = nounEn(x.en);
      if (cs === "nom") return num === "sg" ? { fi: `Talo on ${form}.`, en: `The house is ${a}.`, hi: form, src: "pattern" } : { fi: `Talot ovat ${form}.`, en: `The houses are ${a}.`, hi: form, src: "pattern" };
      const t = getCarrier(); const tf = t && f1(t[num] && t[num][cs]); if (!tf) return null;
      phrase = form + " " + tf; N = a + " house"; P = a + " houses"; cls = "place";
    } else { N = nounEn(x.en); P = plural(N); cls = nounClass(x.en); outer = CLASS.outer.test(N); }
    const fr = frame(cls, cs, outer); if (!fr) return null;
    const k = num === "sg" ? 0 : 2; if (!fr[k]) return null;
    let fi = fr[k].replace("{}", phrase); if (fi.startsWith(phrase)) fi = cap(fi);
    const en = fr[k + 1].replace("{P}'", /s$/.test(P) ? P + "'" : P + "'s").replace("{N}", N).replace("{P}", P).replace("{aN}", art(N));
    return { fi, en, hi: phrase, src: "pattern" };
  }
  function adjCmp(a) { const irr = { good: ["better", "best"], bad: ["worse", "worst"], far: ["further", "furthest"], little: ["less", "least"] }; if (irr[a]) return irr[a]; if (a.includes(" ")) return ["more " + a, "most " + a]; const syl = (a.replace(/e$/, "").match(/[aeiouy]+/g) || []).length; if (syl <= 1 || (syl === 2 && /y$/.test(a))) { const st = /[^aeiou]y$/.test(a) ? a.slice(0, -1) + "i" : /e$/.test(a) ? a.slice(0, -1) : /^[^aeiou]*[aeiou][^aeiouwxy]$/.test(a) ? a + a.slice(-1) : a; return [st + "er", st + "est"]; } return ["more " + a, "most " + a]; }
  function comparison(x, which) {
    const a = nounEn(x.en), [ce, se] = adjCmp(a);
    const v = which === "cmp" ? x.cmp : x.sup; const f = f1(v && v.sg ? v.sg.nom : v); if (!f) return null;
    const hit = find(f); if (hit) return Object.assign(hit, { hi: f });
    return which === "cmp" ? { fi: `Tämä talo on ${f} kuin tuo.`, en: `This house is ${ce} than that one.`, hi: f, src: "pattern" } : { fi: `Tämä on kaikkein ${f} talo.`, en: `This is the ${se} house of all.`, hi: f, src: "pattern" };
  }

  /* ---------- HTML ---------- */
  function mark(fi, hi) {
    const e = esc(fi); if (!hi) return e;
    const rx = new RegExp("(^|[\\s“\"(])(" + esc(hi).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?=$|[\\s.,!?;:”\")])", "i");
    return e.replace(rx, (m, a, b) => a + "<mark>" + b + "</mark>");
  }
  function html(ex) {
    if (!ex) return "";
    return `<div class="iex">${spk(ex.fi)}<div><div class="iex-fi">${mark(ex.fi, ex.hi)}</div><div class="iex-en">${esc(ex.en)}${ex.src === "pattern" ? "" : ` <span class="iex-src">from the course</span>`}</div></div></div>`;
  }
  return { find, nominal, comparison, verbSlot, html };
})();
