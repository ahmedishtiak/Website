/* Taival inflection engine
   Generates full noun, adjective and verb tables from: word + inflection type + consonant-gradation code.
   Nominal types follow the Kotus numbering (Kielitoimiston sanakirja); verb types are the six school types.
   Gradation codes (strong ~ weak): A kk~k, B pp~p, C tt~t, D k~0, E p~v, F t~d, G nk~ng, H mp~mm,
   I lt~ll, J nt~nn, K rt~rr, L k~j, M k~v. */
(function (root) {
  "use strict";
  const V = "aeiouyäö";
  const isV = c => !!c && V.includes(c);
  const GRADE = { A: ["kk", "k"], B: ["pp", "p"], C: ["tt", "t"], D: ["k", ""], E: ["p", "v"], F: ["t", "d"], G: ["nk", "ng"], H: ["mp", "mm"], I: ["lt", "ll"], J: ["nt", "nn"], K: ["rt", "rr"], L: ["k", "j"], M: ["k", "v"] };
  const GRADE_TEXT = g => g && GRADE[g] ? `${GRADE[g][0]} ~ ${GRADE[g][1] || "∅"}` : "";
  function harmony(w) { for (let i = w.length - 1; i >= 0; i--) { const c = w[i]; if ("aou".includes(c)) return true; if ("äöy".includes(c)) return false; } return false; }
  const H = back => ({ A: back ? "a" : "ä", O: back ? "o" : "ö", U: back ? "u" : "y" });
  const fill = (s, h) => s.replace(/A/g, h.A).replace(/O/g, h.O).replace(/U/g, h.U);

  /* weaken: change the strong cluster that stands right before the final vowel(s) */
  function weaken(s, g) {
    if (!g || !GRADE[g]) return s;
    const [st, wk] = GRADE[g];
    const m = s.match(/^(.*?)([^aeiouyäö]*)([aeiouyäö]+)$/);
    if (!m) return s;
    let [, pre, cons, vow] = m;
    if (g === "D") {
      if (!cons.endsWith("k")) return s;
      cons = cons.slice(0, -1);
      // aika > ajan, poika > pojan
      if (!cons && pre.endsWith("i") && isV(pre[pre.length - 2]) && vow[0] === "a" && /^(a|po)$/.test(pre.slice(0, -1).replace(/^.*?([^aeiouyäö]*[aeiouyäö]*)$/, "$1"))) pre = pre.slice(0, -1) + "j";
      return pre + cons + vow;
    }
    if (!cons.endsWith(st)) return s;
    if (g === "L" && !cons.slice(0, -1) && pre.endsWith("i")) return pre.slice(0, -1) + "j" + vow;
    return pre + cons.slice(0, cons.length - st.length) + wk + vow;
  }
  /* strengthen (inverse gradation): weak cluster before the last vowel group, optionally one consonant, then vowels */
  function strengthen(s, g) {
    if (!g || !GRADE[g]) return s;
    const [st, wk] = GRADE[g];
    if (g === "D") { const m = s.match(/^(.*)([aeiouyäö])$/); return m ? m[1] + "k" + m[2] : s; }
    const re = new RegExp(wk + "(?=[aeiouyäö]+[^aeiouyäö]?[aeiouyäö]*$)", "g");
    let last = -1, mm; while ((mm = re.exec(s))) { last = mm.index; re.lastIndex = mm.index + 1; }
    if (last < 0) return s;
    return s.slice(0, last) + st + s.slice(last + wk.length);
  }
  const sylls = w => (w.match(/[aeiouyäö]+/g) || []).length;
  const firstVowel = w => (w.match(/[aeiouyäö]/) || [""])[0];

  /* ---------------- nominals ---------------- */
  const NTYPE = {
    1: "talo", 2: "palvelu", 3: "valtio", 4: "laatikko", 5: "risti", 6: "paperi", 7: "ovi", 8: "nalle", 9: "kala", 10: "koira",
    11: "omena", 12: "kulkija", 13: "katiska", 14: "solakka", 15: "korkea", 16: "vanhempi", 17: "vapaa", 18: "maa", 19: "suo", 20: "filee",
    23: "tiili", 24: "uni", 25: "toimi", 26: "pieni", 27: "käsi", 28: "kynsi", 29: "lapsi", 30: "veitsi", 32: "sisar", 33: "kytkin",
    34: "onneton", 35: "lämmin", 38: "nainen", 39: "vastaus", 40: "kalleus", 41: "vieras", 42: "mies", 43: "ohut", 44: "kevät", 47: "kuollut", 48: "hame", 49: "askel"
  };
  const NTYPE_RULE = {
    1: "Ends in -o, -u, -y or -ö. The stem never changes; plural -i- turns into -j- between vowels.",
    2: "Long words in -o/-u. Like talo, with plural genitive -jen or -iden.",
    3: "Ends in two vowels (-io, -eo, -iö). Partitive takes -ta: radiota.",
    4: "Three syllables ending in -kko. Plural partitive -oita: laatikoita.",
    5: "Ends in -i (often loanwords). Plural -i- becomes -e-: kahveja, kahveissa.",
    6: "Longer words in -i. Plural partitive -eita: paperéita → papereita.",
    7: "Native -i words: the stem vowel is -e-: ovi, oven, ovea.",
    8: "Ends in -e (nalle, nukke). Plural partitive -eja.",
    9: "Two syllables in -a, first vowel a, e or i. Plural -a- turns to -o-: kaloja.",
    10: "Ends in -a/-ä (first vowel o or u, or any -ä word). Plural drops the -a: koiria.",
    11: "Three syllables in -a/-ä. Plural -oita or -ia.",
    12: "Three syllables in -ja / -la. Plural -oita: opettajia → opettajia, ravintoloita.",
    13: "Three syllables in -kka. Plural -oita.",
    14: "Three syllables in -kka with gradation. Plural -oita: mansikoita.",
    15: "Ends in -ea/-eä/-oa. Plural -eita: korkeita.",
    16: "Comparatives in -mpi: mp ~ mm, stem in -a/-ä.",
    17: "Long final vowel in a longer word: vapaa. Illative -seen.",
    18: "One syllable with a long vowel: maa. Illative -hVn: maahan.",
    19: "One syllable with a diphthong uo, yö, ie: the plural drops the first vowel: töitä.",
    20: "Long -ee in loanwords: filee, idea-type.",
    23: "Ends in -i, consonant stem -l-: tiili, tiiltä.",
    24: "Ends in -i, consonant stem in partitive: meri, merta.",
    25: "Ends in -mi, partitive -nta: lumi, lunta.",
    26: "Ends in -ni/-li/-ri: pieni, pientä, pieniä.",
    27: "Ends in -si: the stem has -te-/-de-: käsi, käden, kättä.",
    28: "Ends in -nsi/-lsi: kynsi, kynnen, kynttä.",
    29: "lapsi: lapsen, lasta.",
    30: "Ends in -tsi: veitsi, veitsen, veistä.",
    32: "Ends in -r/-l: sisar, sisaren, sisarta.",
    33: "Ends in -in: stem -ime-: puhelin, puhelimen.",
    34: "Ends in -ton/-tön (without): stem -ttoma-: työtön, työttömän.",
    35: "lämmin: lämpimän, lämmintä.",
    38: "Ends in -nen: stem -se-, partitive -sta: nainen, naisen, naista.",
    39: "Ends in -s (action nouns): stem -kse-: kysymys, kysymyksen.",
    40: "Ends in -us/-ys (qualities): stem -ude-/-yde-: rakkaus, rakkauden.",
    41: "Ends in -as/-is/-es: the vowel doubles: rikas, rikkaan, kaunis, kauniin.",
    42: "mies: miehen, miestä.",
    43: "Ends in -ut/-yt: ohut, ohuen, ohutta.",
    44: "Ends in -ät/-at: kevät, kevään.",
    47: "Past participles in -nut/-nyt: väsynyt, väsyneen.",
    48: "Ends in -e: the e doubles: huone, huoneen, huonetta.",
    49: "Ends in -el/-ar: askel, askeleen/askelen."
  };
  function nominal(w, t, g = "", o = {}) {
    const h = H(o.back != null ? o.back : harmony(w)), A = h.A, O = h.O, U = h.U, last = w[w.length - 1];
    let SVs, SVw, par, ill, PLs, PLw, plGen, plPar, plIll, inverse = false;
    const lv = s => s[s.length - 1];
    switch (+t) {
      case 1: case 2: SVs = w; SVw = weaken(w, g); par = w + A; ill = w + last + "n"; PLs = SVs + "i"; PLw = SVw + "i"; plGen = SVs + "jen"; plPar = SVs + "j" + A; plIll = SVs + "ihin"; break;
      case 3: SVs = SVw = w; par = w + "t" + A; ill = w + last + "n"; PLs = PLw = w + "i"; plGen = w + "iden"; plPar = w + "it" + A; plIll = w + "ihin"; break;
      case 4: SVs = w; SVw = weaken(w, g); par = w + A; ill = w + last + "n"; PLs = SVs + "i"; PLw = SVw + "i"; plGen = SVw + "iden"; plPar = SVw + "it" + A; plIll = SVw + "ihin"; break;
      case 5: SVs = w; SVw = weaken(w, g); par = w + A; ill = w + "in"; PLs = SVs.slice(0, -1) + "ei"; PLw = SVw.slice(0, -1) + "ei"; plGen = SVs + "en"; plPar = SVs.slice(0, -1) + "ej" + A; plIll = SVs.slice(0, -1) + "eihin"; break;
      case 6: SVs = w; SVw = weaken(w, g); par = w + A; ill = w + "in"; PLs = SVs.slice(0, -1) + "ei"; PLw = SVw.slice(0, -1) + "ei"; plGen = SVs.slice(0, -1) + "eiden"; plPar = SVs.slice(0, -1) + "eit" + A; plIll = SVs.slice(0, -1) + "eihin"; break;
      case 7: SVs = w.slice(0, -1) + "e"; SVw = weaken(SVs, g); par = SVs + A; ill = SVs + "en"; PLs = w; PLw = weaken(w, g); plGen = w + "en"; plPar = w + A; plIll = w + "in"; break;
      case 8: SVs = w; SVw = weaken(w, g); par = w + A; ill = w + "en"; PLs = w + "i"; PLw = SVw + "i"; plGen = w + "jen"; plPar = w + "j" + A; plIll = w + "ihin"; break;
      case 9: SVs = w; SVw = weaken(w, g); par = w + "a"; ill = w + "an"; PLs = w.slice(0, -1) + "oi"; PLw = SVw.slice(0, -1) + "oi"; plGen = w.slice(0, -1) + "ojen"; plPar = w.slice(0, -1) + "oja"; plIll = w.slice(0, -1) + "oihin"; break;
      case 10: SVs = w; SVw = weaken(w, g); par = w + A; ill = w + A + "n"; PLs = w.slice(0, -1) + "i"; PLw = SVw.slice(0, -1) + "i"; plGen = w.slice(0, -1) + "ien"; plPar = w.slice(0, -1) + "i" + A; plIll = w.slice(0, -1) + "iin"; break;
      case 11: case 12: case 13: case 14:
        SVs = w; SVw = weaken(w, g); par = w + A; ill = w + A + "n";
        if (A === "a") { const b = (+t === 14 ? SVw : w).slice(0, -1); PLs = w.slice(0, -1) + "oi"; PLw = SVw.slice(0, -1) + "oi"; plGen = b + "oiden"; plPar = b + "oit" + A; plIll = b + "oihin"; }
        else { PLs = w.slice(0, -1) + "i"; PLw = SVw.slice(0, -1) + "i"; plGen = w.slice(0, -1) + "ien"; plPar = w.slice(0, -1) + "i" + A; plIll = w.slice(0, -1) + "iin"; }
        break;
      case 15: SVs = SVw = w; par = w + A; ill = w + A + "n"; PLs = PLw = w.slice(0, -1) + "i"; plGen = w.slice(0, -1) + "iden"; plPar = w.slice(0, -1) + "it" + A; plIll = w.slice(0, -1) + "isiin"; break;
      case 16: SVs = w.slice(0, -1) + A; SVw = weaken(SVs, "H"); par = SVs + A; ill = SVs + A + "n"; PLs = w; PLw = weaken(w, "H"); plGen = w + "en"; plPar = w + A; plIll = w + "in"; break;
      case 17: SVs = SVw = w; par = w + "t" + A; ill = w + "seen"; PLs = PLw = w.slice(0, -1) + "i"; plGen = PLs + "den"; plPar = PLs + "t" + A; plIll = PLs + "siin"; break;
      case 18: SVs = SVw = w; par = w + "t" + A; ill = w + "h" + last + "n"; PLs = PLw = w.slice(0, -1) + "i"; plGen = PLs + "den"; plPar = PLs + "t" + A; plIll = PLs + "hin"; break;
      case 19: SVs = SVw = w; par = w + "t" + A; ill = w + "h" + last + "n"; PLs = PLw = w.length === 2 ? w.slice(1) + "i" : w.slice(0, -2) + w.slice(-1) + "i"; plGen = PLs + "den"; plPar = PLs + "t" + A; plIll = PLs + "hin"; break;
      case 20: SVs = SVw = w; par = w + "t" + A; ill = w + "seen"; PLs = PLw = w.slice(0, -1) + "i"; plGen = PLs + "den"; plPar = PLs + "t" + A; plIll = PLs + "siin"; break;
      case 23: case 24: case 26: { const c = w.slice(0, -1); SVs = c + "e"; SVw = weaken(SVs, g); par = c + "t" + (o.parBack ? "a" : A); ill = SVs + "en"; PLs = w; PLw = weaken(w, g); plGen = w + "en"; plPar = w + A; plIll = w + "in"; break; }
      case 25: { const c = w.slice(0, -1); SVs = SVw = c + "e"; par = c.slice(0, -1) + "nt" + A; ill = SVs + "en"; PLs = PLw = w; plGen = w + "en"; plPar = w + A; plIll = w + "in"; break; }
      case 27: { const c = w.slice(0, -2); SVs = c + "te"; SVw = c + "de"; par = c + "tt" + A; ill = SVs + "en"; PLs = PLw = w; plGen = w + "en"; plPar = w + A; plIll = w + "in"; break; }
      case 28: { const c = w.slice(0, -2); const l = c[c.length - 1]; SVs = c + "te"; SVw = c + l + "e"; par = c + "tt" + A; ill = SVs + "en"; PLs = PLw = w; plGen = w + "en"; plPar = w + A; plIll = w + "in"; break; }
      case 29: SVs = SVw = w.slice(0, -1) + "e"; par = w.slice(0, -3) + "st" + A; ill = SVs + "en"; PLs = PLw = w; plGen = w.slice(0, -3) + "sten"; plPar = w + A; plIll = w + "in"; break;
      case 30: SVs = SVw = w.slice(0, -1) + "e"; par = w.slice(0, -3) + "st" + A; ill = SVs + "en"; PLs = PLw = w; plGen = w + "en"; plPar = w + A; plIll = w + "in"; break;
      case 32: case 49: inverse = true; SVs = SVw = strengthen(w + "e", g); par = w + "t" + A; ill = SVs + "en"; PLs = PLw = SVs.slice(0, -1) + "i"; plGen = PLs + "en"; plPar = PLs + A; plIll = PLs + "in"; break;
      case 33: inverse = true; SVs = SVw = strengthen(w.slice(0, -1) + "me", g); par = w + "t" + A; ill = SVs + "en"; PLs = PLw = SVs.slice(0, -1) + "i"; plGen = PLs + "en"; plPar = PLs + A; plIll = PLs + "in"; break;
      case 34: inverse = true; SVs = SVw = strengthen(w.slice(0, -1) + "m" + A, "C"); par = w + "t" + A; ill = SVs + A + "n"; PLs = PLw = SVs.slice(0, -1) + "i"; plGen = PLs + "en"; plPar = PLs + A; plIll = PLs + "in"; break;
      case 35: inverse = true; SVs = SVw = strengthen(w.slice(0, -1) + "m" + A, "H"); par = w + "t" + A; ill = SVs + A + "n"; PLs = PLw = SVs.slice(0, -1) + "i"; plGen = PLs + "en"; plPar = PLs + A; plIll = PLs + "in"; break;
      case 38: { const c = w.slice(0, -3); SVs = SVw = c + "se"; par = c + "st" + A; ill = c + "seen"; PLs = PLw = c + "si"; plGen = c + "sten"; plPar = c + "si" + A; plIll = c + "siin"; break; }
      case 39: { const c = w.slice(0, -1); SVs = SVw = c + "kse"; par = w + "t" + A; ill = c + "kseen"; PLs = PLw = c + "ksi"; plGen = c + "sten"; plPar = c + "ksi" + A; plIll = c + "ksiin"; break; }
      case 40: { const c = w.slice(0, -1); SVs = c + "te"; SVw = c + "de"; par = c + "tt" + A; ill = c + "teen"; PLs = PLw = c + "ksi"; plGen = c + "ksien"; plPar = c + "ksi" + A; plIll = c + "ksiin"; break; }
      case 41: { inverse = true; const c = w.slice(0, -1); SVs = SVw = strengthen(c + lv(c), g); par = w + "t" + A; ill = SVs + "seen"; const v2 = lv(c); PLs = PLw = v2 === "i" ? SVs : SVs.slice(0, -1) + "i"; plGen = PLs + "den"; plPar = PLs + "t" + A; plIll = PLs + "siin"; break; }
      case 43: { const c = w.slice(0, -1); SVs = SVw = c + "e"; par = w + "t" + A; ill = c + "een"; PLs = PLw = c + "i"; plGen = c + "iden"; plPar = c + "it" + A; plIll = c + "isiin"; break; }
      case 44: { const c = w.slice(0, -1); SVs = SVw = c + lv(c); par = w + "t" + A; ill = SVs + "seen"; PLs = PLw = c + "i"; plGen = c + "iden"; plPar = c + "it" + A; plIll = c + "isiin"; break; }
      case 47: { const c = w.slice(0, -2); SVs = SVw = c + "ee"; par = w + "t" + A; ill = c + "eeseen"; PLs = PLw = c + "ei"; plGen = c + "eiden"; plPar = c + "eit" + A; plIll = c + "eisiin"; break; }
      case 48: { inverse = true; SVs = SVw = strengthen(w, g) + "e"; par = w + "tt" + A; ill = SVs + "seen"; PLs = PLw = SVs.slice(0, -1) + "i"; plGen = PLs + "den"; plPar = PLs + "t" + A; plIll = PLs + "siin"; break; }
      case 42: return { sg: { nom: "mies", gen: "miehen", par: "miestä", ine: "miehessä", ela: "miehestä", ill: "mieheen", ade: "miehellä", abl: "mieheltä", all: "miehelle", ess: "miehenä", tra: "mieheksi", abe: "miehettä" }, pl: { nom: "miehet", gen: "miesten", par: "miehiä", ine: "miehissä", ela: "miehistä", ill: "miehiin", ade: "miehillä", abl: "miehiltä", all: "miehille", ess: "miehinä", tra: "miehiksi", abe: "miehittä", com: "miehineen", ins: "miehin" } };
      default: return null;
    }
    const sg = { nom: w, gen: SVw + "n", par, ine: SVw + "ss" + A, ela: SVw + "st" + A, ill, ade: SVw + "ll" + A, abl: SVw + "lt" + A, all: SVw + "lle", ess: SVs + "n" + A, tra: SVw + "ksi", abe: SVw + "tt" + A };
    const pl = { nom: SVw + "t", gen: plGen, par: plPar, ine: PLw + "ss" + A, ela: PLw + "st" + A, ill: plIll, ade: PLw + "ll" + A, abl: PLw + "lt" + A, all: PLw + "lle", ess: PLs + "n" + A, tra: PLw + "ksi", abe: PLw + "tt" + A, com: PLs + (o.pos === "a" ? "ne" : "neen"), ins: PLw + "n" };
    return { sg, pl, inverse };
  }
  function comparison(w, t, g) {
    // comparative and superlative from the plural/strong stem
    const f = nominal(w, t, g); if (!f) return {};
    const h = H(harmony(w)), A = h.A;
    let s = f.sg.ess.slice(0, -2); // strong singular stem
    if (/[aä]$/.test(s) && sylls(s) === 2 && "ou".includes(firstVowel(s))) s = s.slice(0, -1) + "e";
    else if (/[aä]$/.test(s) && sylls(s) === 2) s = s.slice(0, -1) + "e";
    else if (/(ea|eä)$/.test(s)) s = s;
    const cmp = s + "mpi";
    let sup = f.pl.ess.slice(0, -2) + "n"; // plural strong stem + n
    sup = sup.replace(/oin$/, "in").replace(/ein$/, "in");
    if (sylls(w) > 2 && /i$/.test(f.pl.ess.slice(0, -2))) sup = f.pl.ess.slice(0, -3) + "in";
    return { cmp, sup };
  }

  /* ---------------- verbs ---------------- */
  function verbType(inf) {
    if (/[^aeiouyäö]d[aä]$/.test(inf) || /[aeiouyäö]d[aä]$/.test(inf)) return 2;
    if (/(ll|nn|rr|st)[aä]$/.test(inf)) return 3;
    if (/it[aä]$/.test(inf)) return 5;
    if (/et[aä]$/.test(inf)) return 6;
    if (/[aeiouyäö]t[aä]$/.test(inf)) return 4;
    return 1;
  }
  const VTYPE_RULE = {
    1: "Basic form ends in two vowels (-ua, -oa, -ea, -ia, -aa, -ää). Drop the final -a/-ä to get the stem; gradation is normal (ottaa → otan).",
    2: "Basic form ends in -da/-dä. Drop -da/-dä: syödä → syö-, syön, syö.",
    3: "Basic form ends in -lla, -nna, -rra or -sta. Drop the last two letters and add -e-: tulla → tule-, tulen.",
    4: "Basic form ends in a vowel + -ta/-tä (-ata, -ota, -uta). Drop -ta, add -a-: haluta → halua-, haluan. Gradation is inverse (tavata → tapaan).",
    5: "Basic form ends in -ita/-itä. Drop -ta, add -tse-: tarvita → tarvitse-, tarvitsen.",
    6: "Basic form ends in -eta/-etä. Drop -ta, add -ne-: vanheta → vanhene-, vanhenen."
  };
  function verb(inf, opts = {}) {
    const vt = opts.vt || verbType(inf), g = opts.g || "", h = H(opts.back != null ? opts.back : harmony(inf)), A = h.A, O = h.O, U = h.U;
    const T = s => fill(s, h);
    let S, W, PS, pastS, pastW, cond, potS, imp2, impK, nut, passW, passPres, passNeg, passPast, passTu, i2, i2i, i3, tava, cStem;
    if (vt === 1) {
      S = inf.slice(0, -1); W = weaken(S, g); const v = S[S.length - 1];
      if (opts.spast) { const b = S.slice(0, -1).replace(/t(?=[^t]*$)/, "s"); pastS = pastW = b + "i"; }
      else if ("ouyö".includes(v)) { pastS = S + "i"; pastW = W + "i"; }
      else if (v === "i") { pastS = S; pastW = W; }
      else if (v === "e" || v === "ä") { pastS = S.slice(0, -1) + "i"; pastW = W.slice(0, -1) + "i"; }
      else if (v === "a" && sylls(S) === 2 && "aei".includes(firstVowel(S)) && !opts.adrop) { pastS = S.slice(0, -1) + "oi"; pastW = W.slice(0, -1) + "oi"; }
      else { pastS = S.slice(0, -1) + "i"; pastW = W.slice(0, -1) + "i"; }
      cond = (/[ei]$/.test(S) ? S.slice(0, -1) : S) + "isi";
      potS = S + "ne"; imp2 = W; impK = S + "k";
      nut = S + T("nUt");
      passW = W.replace(/[aä]$/, "e");
      passPres = passW + T("tAAn"); passNeg = passW + T("tA"); passPast = passW + "ttiin"; passTu = passW + T("ttU");
      const ie = inf.slice(0, -1).replace(/e$/, "i");
      i2 = ie + T("essA"); i2i = ie + "en"; i3 = S; tava = passW + T("ttAvA");
      PS = { pres: [W + "n", W + "t", S + S[S.length - 1], W + "mme", W + "tte", S + T("vAt")], neg: W };
    } else if (vt === 2) {
      S = inf.slice(0, -2);
      let pb;
      if (/(aa|ää|ee|ii|oo|öö|uu|yy)$/.test(S)) pb = S.slice(0, -1) + "i";
      else if (/(uo|yö|ie)$/.test(S)) pb = S.slice(0, -2) + S.slice(-1) + "i";
      else pb = S;
      if (opts.past) pb = opts.past;
      pastS = pastW = pb; cond = pb + "si"; potS = S + "ne"; imp2 = S; impK = S + "k"; nut = S + T("nUt");
      passPres = inf + A + "n"; passNeg = inf; passPast = S + "tiin"; passTu = S + T("tU"); passW = S;
      i2 = inf.slice(0, -1) + T("essA"); i2i = inf.slice(0, -1) + "en"; i3 = S; tava = S + T("tAvA");
      PS = { pres: [S + "n", S + "t", S, S + "mme", S + "tte", S + T("vAt")], neg: S };
      cStem = S;
    } else if (vt === 3) {
      const C = inf.slice(0, -2); S = opts.stem || strengthen(C + "e", g);
      pastS = pastW = S.slice(0, -1) + "i"; cond = S.slice(0, -1) + "isi";
      potS = C + C[C.length - 1] + "e"; imp2 = S; impK = C + "k"; nut = C + C[C.length - 1] + T("Ut");
      passPres = inf + A + "n"; passNeg = inf; passPast = C + "tiin"; passTu = C + T("tU"); passW = C;
      i2 = inf.slice(0, -1) + T("essA"); i2i = inf.slice(0, -1) + "en"; i3 = S; tava = C + T("tAvA");
      PS = { pres: [S + "n", S + "t", S + "e", S + "mme", S + "tte", S + T("vAt")], neg: S };
      cStem = C;
    } else {
      const C = inf.slice(0, -2), Ct = inf.slice(0, -1);
      let P, past3;
      if (vt === 4) { const s = strengthen(C, g); P = s + A; past3 = s + "si"; cond = (/[aä]$/.test(s) ? s : s + A) + "isi"; }
      else if (vt === 5) { P = C + "tse"; past3 = C + "tsi"; cond = C + "tsisi"; }
      else { const s = strengthen(C, g); P = s + "ne"; past3 = s + "ni"; cond = s + "nisi"; }
      const third = /(aa|ää|ee)$/.test(P) ? P : P + P[P.length - 1];
      PS = { pres: [P + "n", P + "t", third, P + "mme", P + "tte", P + T("vAt")], neg: P };
      pastS = pastW = past3; potS = C + "nne"; imp2 = P; impK = Ct + "k"; nut = C + T("nnUt");
      passPres = inf + A + "n"; passNeg = inf; passPast = Ct + "tiin"; passTu = Ct + T("tU"); passW = Ct;
      i2 = Ct + T("essA"); i2i = Ct + "en"; i3 = P; tava = Ct + T("tAvA"); S = P;
    }
    const pers = (a, b) => [a + "n", a + "t", b, a + "mme", a + "tte", b + T("vAt")];
    const out = {
      w: inf, vt, pres: PS.pres, neg: PS.neg,
      past: pers(pastW, pastS),
      cond: [cond + "n", cond + "t", cond, cond + "mme", cond + "tte", cond + T("vAt")],
      pot: [potS + "n", potS + "t", potS + "e", potS + "mme", potS + "tte", potS + T("vAt")], potn: potS,
      imp: [imp2, impK + T("OOn"), impK + T("AAmme"), impK + T("AA"), impK + T("OOt")], impn: impK + O,
      nut: [nut, nut.slice(0, -2) + "eet"],
      pass: {
        pres: passPres, neg: passNeg, past: passPast, tu: passTu,
        cond: (vt === 1 ? passW + "tt" : vt === 2 ? S + "t" : passW + "t") + T("Aisiin"),
        condn: (vt === 1 ? passW + "tt" : vt === 2 ? S + "t" : passW + "t") + T("Aisi"),
        imp: (vt === 1 ? passW + "tt" : vt === 2 ? S + "t" : passW + "t") + T("AkOOn"),
        impn: (vt === 1 ? passW + "tt" : vt === 2 ? S + "t" : passW + "t") + T("AkO"),
        pot: (vt === 1 ? passW + "tt" : vt === 2 ? S + "t" : passW + "t") + T("Aneen"),
        potn: (vt === 1 ? passW + "tt" : vt === 2 ? S + "t" : passW + "t") + T("Ane")
      },
      inf: {
        i1: inf, i1l: inf + "kseen", i2, i2p: (vt === 1 ? passW + "tt" : vt === 2 ? S + "t" : passW + "t") + T("AessA"), i2i,
        i3ine: i3 + T("mAssA"), i3ela: i3 + T("mAstA"), i3ill: i3 + T("mAAn"), i3ade: i3 + T("mAllA"), i3abe: i3 + T("mAttA"), i3ins: i3 + T("mAn"),
        i4: i3 + "minen", i4p: i3 + T("mistA"), i5: i3 + T("mAisillAAn")
      },
      part: { va: i3 + T("vA"), tava, nut, tu: passTu, ma: i3 + T("mA"), maton: i3 + T("mAtOn") }
    };
    if (vt === 1 && opts.spast) out.past = pers(pastS, pastS);
    return out;
  }
  /* guess a nominal type from the ending (used for words that are not in the list) */
  function guessNominal(w) {
    if (/nen$/.test(w)) return 38; if (/(t|tt)[oö]n$/.test(w)) return 34; if (/(uu|yy)s$/.test(w) || /(eus|eys)$/.test(w)) return 40; if (/[uy]s$/.test(w) || /[oö]s$/.test(w)) return 39;
    if (/(as|äs|is|es)$/.test(w)) return 41; if (/in$/.test(w)) return 33; if (/(n|t)[uy]t$/.test(w)) return 47; if (/[uy]t$/.test(w)) return 43; if (/(ar|är|el|al)$/.test(w)) return 32;
    if (/e$/.test(w) && !/(ie|ee)$/.test(w)) return 48; if (/(uo|yö|ie)$/.test(w)) return 19; if (/([aeiouyäö])\1$/.test(w)) return sylls(w) === 1 ? 18 : 17;
    if (/(ea|eä|oa)$/.test(w)) return 15; if (/(io|iö|eo)$/.test(w)) return 3; if (/[ouyö]$/.test(w)) return 1; if (/si$/.test(w)) return 27; if (/i$/.test(w)) return 5;
    if (/ä$/.test(w)) return 10; if (/a$/.test(w)) { if (sylls(w) >= 3) return 12; return "ou".includes(firstVowel(w)) ? 10 : 9; }
    return 1;
  }
  function guessGrade(w, t) {
    const stem = [32, 33, 34, 41, 48, 49].includes(+t) ? w : w;
    const m = stem.match(/([^aeiouyäö]+)[aeiouyäö]+[^aeiouyäö]?$/); if (!m) return "";
    const c = m[1];
    if ([32, 33, 41, 48, 49].includes(+t)) { // inverse: weak in nominative
      if (/[^k]k$/.test(c) || c === "k") return "A"; if (/[^p]p$/.test(c) || c === "p") return "B"; if (c.endsWith("d")) return "F";
      return "";
    }
    if (c.endsWith("kk")) return "A"; if (c.endsWith("pp")) return "B"; if (c.endsWith("tt")) return "C"; if (c.endsWith("nk")) return "G"; if (c.endsWith("mp")) return "H";
    if (c.endsWith("lt")) return "I"; if (c.endsWith("nt")) return "J"; if (c.endsWith("rt")) return "K";
    if (c === "t" || /[aeiouyäöhlr]t$/.test(c)) return [1, 9, 10, 7, 5].includes(+t) ? "F" : "";
    if (c === "p") return [1, 9, 10].includes(+t) ? "E" : "";
    return "";
  }
  root.INFL = { nominal, verb, verbType, comparison, harmony, weaken, strengthen, GRADE, GRADE_TEXT, NTYPE, NTYPE_RULE, VTYPE_RULE, guessNominal, guessGrade };
})(typeof window !== "undefined" ? window : globalThis);
