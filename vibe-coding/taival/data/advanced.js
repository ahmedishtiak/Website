/* Taival advanced content: B2 – C2 grammar, vocabulary and graded readings */
window.TV_ADV = (function () {
const G = [];

/* ================= B2 ================= */
G.push({
  id: "agenttipartisiippi", strand: "laajennus", lvl: "B2",
  tf: "Agenttipartisiippi", te: "The agent participle — done by someone",
  hf: "Äidin leipoma kakku: tekijä genetiivissä, verbi -ma/-mä-muodossa.", he: "äidin leipoma kakku — the cake baked by mother. The doer goes in the genitive, the verb takes -ma/-mä.",
  tags: ["partisiippi", "-ma", "genetiivi"],
  body: [
    { k: "p", e: "English says 'the letter written by Liisa'. Finnish packs the whole relative clause into two words in front of the noun: Liisan kirjoittama kirje. The doer goes into the genitive (Liisan), the verb becomes an adjective ending in -ma or -mä, and the noun follows. You will meet this in every newspaper, because it replaces a whole joka-clause: kirje, jonka Liisa kirjoitti." },
    { k: "box", tone: "key", f: "Tekijä genetiivissä + verbin vartalo + -ma/-mä + substantiivi.", e: "Doer in the genitive + verb stem + -ma/-mä + noun. Build the stem from the third person plural: they write = kirjoittavat → kirjoitta- → kirjoittama." },
    { k: "table", ce: "Building the participle", head: ["Verb", "They …", "Agent participle", "Example"], rows: [
      ["kirjoittaa", "kirjoittavat", "kirjoitta*ma", "Liisan kirjoittama kirje"], ["tehdä", "tekevät", "teke*mä", "hallituksen tekemä päätös"], ["leipoa", "leipovat", "leipo*ma", "äidin leipoma kakku"],
      ["lukea", "lukevat", "luke*ma", "lukemani kirja"], ["valita", "valitsevat", "valitse*ma", "valitsemasi vaihtoehto"], ["nähdä", "näkevät", "näke*mä", "näkemämme elokuva"], ["tarjota", "tarjoavat", "tarjoa*ma", "yrityksen tarjoama palvelu"]
    ], ne: "With a pronoun as the doer, use the possessive suffix instead of (or as well as) the pronoun: minun lukemani kirja, or just lukemani kirja = the book I read." },
    { k: "p", e: "The participle is an adjective, so it agrees with its noun in case and number: äidin leipomaa kakkua (partitive), ystäväni lähettämässä viestissä (inessive), presidentin pitämät puheet (plural)." },
    { k: "box", tone: "tip", f: "-ttu kertoo, että joku teki. -ma kertoo, kuka teki.", e: "Contrast it with the passive participle -ttu: leivottu kakku is 'a baked cake' and hides the baker. Äidin leipoma kakku names her. If you know who did it, the agent participle is the natural choice." },
    { k: "ex", items: [
      { f: "Sinun suosittelemasi kirja oli loistava.", e: "The book you recommended was excellent.", n: "suositella → suosittele- → suosittelema + -si" },
      { f: "Hallituksen tekemä päätös herätti keskustelua.", e: "The decision made by the government sparked debate.", n: "tehdä → teke- → tekemä" },
      { f: "Tämä on Sibeliuksen säveltämä sinfonia.", e: "This is a symphony composed by Sibelius.", n: "säveltää → säveltämä" },
      { f: "Kakku on äidin leipomaa.", e: "The cake is baked by mother.", n: "Predicative use: partitive with a mass noun." }
    ] },
    { k: "box", tone: "warn", f: "Tekijä on aina genetiivissä, ei nominatiivissa.", e: "The doer is always genitive. Liisa kirjoittama kirje is wrong; it must be Liisan kirjoittama kirje." }
  ],
  mf: "Kuka teki? Genetiivi kertoo sen.", me: "Who did it? The genitive tells you, -ma does the rest.",
  see: ["partisiipit", "lauseenvastikkeet", "genetiivi"],
  drills: [
    { t: "mc", q: "'The letter written by Liisa'", opts: ["Liisan kirjoittama kirje", "Liisa kirjoittama kirje", "Liisan kirjoitettu kirje"], a: 0, xe: "Doer in the genitive (Liisan) + kirjoitta- + -ma." },
    { t: "type", q: "Agent participle of kirjoittaa (basic form)", a: ["kirjoittama"], xe: "kirjoittavat → kirjoitta- → kirjoittama." },
    { t: "type", q: "Agent participle of tehdä", a: ["tekemä"], xe: "tekevät → teke- → tekemä." },
    { t: "trans", q: "Translate: the cake baked by my mother", a: ["äitini leipoma kakku", "minun äitini leipoma kakku"], xe: "äitini (my mother, genitive form with -ni) + leipoma + kakku." },
    { t: "tf", q: "In 'äidin leipoma kakku' the doer could also be in the nominative: äiti leipoma kakku.", a: false, xe: "No. The doer of an agent participle is always in the genitive." },
    { t: "mc", q: "Sinun ___ kirja oli hyvä. (suositella)", opts: ["suosittelemasi", "suositeltu", "suosittelevasi"], a: 0, xe: "suositella → suosittele- → suosittelema + possessive -si." }
  ]
});

G.push({
  id: "temporaalirakenne", strand: "laajennus", lvl: "B2",
  tf: "Temporaalirakenne", te: "The temporal construction — when, without kun",
  hf: "Lukiessani = kun luen. Tultuani = kun olin tullut.", he: "lukiessani = while I read; tultuani = after I had come. Two forms replace a whole kun-clause.",
  tags: ["2. infinitiivi", "-essa", "-ttua"],
  body: [
    { k: "p", e: "Written Finnish, and careful speech, often replaces a kun-clause with a single verb form. There are two: one for something happening at the same time, one for something that has already happened. Both take a possessive suffix that shows who does it." },
    { k: "h", e: "At the same time: -essa / -essä" },
    { k: "p", e: "Take the basic form, drop the final -a/-ä and add -essa/-essä. A final -e of the stem turns into -i- first: lukea → lukiessa. Then add the possessive suffix for the doer: lukiessani (while I read), lukiessasi, lukiessaan." },
    { k: "table", ce: "Simultaneous action", head: ["Verb", "-essa form", "With 'I'", "Same as"], rows: [
      ["puhua", "puhu*essa", "puhuessani", "kun puhun"], ["lukea", "luki*essa", "lukiessani", "kun luen"], ["tehdä", "tehd*essä", "tehdessäni", "kun teen"], ["tulla", "tull*essa", "tullessani", "kun tulen"], ["olla", "oll*essa", "ollessani", "kun olen"], ["haluta", "halut*essa", "halutessani", "kun haluan"]
    ], ne: "If the doer differs from the main clause, put it in the genitive and drop the suffix: Äidin laittaessa ruokaa lapset leikkivät = While mother cooked, the children played." },
    { k: "h", e: "Already happened: -ttua / -ttuä" },
    { k: "p", e: "Start from the passive past participle (tultu, syöty, luettu, menty), add -a/-ä, then the possessive suffix: tultuani = when I had come, syötyämme = after we had eaten." },
    { k: "table", ce: "Prior action", head: ["Verb", "Passive participle", "Temporal form", "Same as"], rows: [
      ["tulla", "tultu", "tultu*ani", "kun olin tullut"], ["syödä", "syöty", "syöty*ämme", "kun olimme syöneet"], ["lukea", "luettu", "luettu*aan", "kun hän oli lukenut"], ["mennä", "menty", "menty*äsi", "kun olit mennyt"]
    ], ne: "Different doer: genitive + bare form. Lasten mentyä nukkumaan katsoimme elokuvan = After the children had gone to bed, we watched a film." },
    { k: "box", tone: "key", f: "-essa = samaan aikaan. -ttua = jo tapahtunut. Pääte kertoo tekijän.", e: "-essa = at the same time. -ttua = already done. The possessive suffix names the doer when it is the same as the subject." },
    { k: "ex", items: [
      { f: "Lukiessani kuuntelen musiikkia.", e: "While I read, I listen to music.", n: "= Kun luen, kuuntelen musiikkia." },
      { f: "Tultuani kotiin söin.", e: "After I had come home, I ate.", n: "= Kun olin tullut kotiin, söin." },
      { f: "Syötyämme lähdimme kävelylle.", e: "Having eaten, we went for a walk.", n: "syöty + ä + mme" },
      { f: "Suomeen muutettaessa kannattaa rekisteröityä heti.", e: "When moving to Finland, it's worth registering at once.", n: "Passive -ttaessa: no specific doer." }
    ] },
    { k: "box", tone: "spoken", f: "Puheessa kun-lause on tavallisempi.", e: "In everyday speech people mostly use a plain kun-clause. Recognise these forms in reading; use them in writing." }
  ],
  mf: "-essa nyt, -ttua jo.", me: "-essa means now, -ttua means already.",
  see: ["infinitiivit", "lauseenvastikkeet", "omistusliitteet"],
  drills: [
    { t: "mc", q: "Lukiessani = ?", opts: ["kun luen", "kun olin lukenut", "jotta lukisin"], a: 0, xe: "-essa is simultaneous: while I read." },
    { t: "mc", q: "Tultuani kotiin = ?", opts: ["kun olin tullut kotiin", "kun tulen kotiin", "tullakseni kotiin"], a: 0, xe: "-ttua marks a prior action." },
    { t: "type", q: "Simultaneous form of puhua with 'I' (while I speak)", a: ["puhuessani"], xe: "puhu + essa + ni." },
    { t: "type", q: "'After we had eaten' using syödä", a: ["syötyämme"], xe: "syöty + ä + mme." },
    { t: "tf", q: "In 'Äidin laittaessa ruokaa' the doer is in the genitive because it differs from the main subject.", a: true, xe: "Yes. A different doer goes in the genitive and the form takes no suffix." },
    { t: "trans", q: "Translate with one verb form: while I was in Finland (olla)", a: ["ollessani suomessa"], xe: "olla → ollessa + ni + Suomessa." }
  ]
});

G.push({
  id: "finaalirakenne", strand: "laajennus", lvl: "B2",
  tf: "Finaalirakenne", te: "The final construction — in order to",
  hf: "Opiskellakseen = jotta hän voisi opiskella.", he: "opiskellakseen = in order to study. Basic form + -kse- + possessive suffix.",
  tags: ["1. infinitiivi", "-kseen", "jotta"],
  body: [
    { k: "p", e: "To say why someone does something, Finnish can add -kse- and a possessive suffix to the basic form of the verb: Hän muutti Suomeen opiskellakseen = He moved to Finland (in order) to study. It only works when the doer of both actions is the same person." },
    { k: "table", ce: "oppia — to learn", head: ["Person", "Form", "Meaning"], rows: [
      ["minä", "oppia*kseni", "so that I learn"], ["sinä", "oppia*ksesi", "so that you learn"], ["hän", "oppia*kseen", "so that he/she learns"], ["me", "oppia*ksemme", "so that we learn"], ["te", "oppia*ksenne", "so that you learn"], ["he", "oppia*kseen", "so that they learn"]
    ], ne: "With a different doer you need jotta + conditional: Opettaja puhuu hitaasti, jotta ymmärtäisimme." },
    { k: "box", tone: "key", f: "Sama tekijä → -kseen. Eri tekijä → jotta.", e: "Same doer → -kseen. Different doer → jotta + conditional." },
    { k: "h", e: "Fixed phrases you'll hear every day" },
    { k: "table", ce: "Set expressions", head: ["Finnish", "Meaning"], rows: [["tietääkseni", "as far as I know"], ["muistaakseni", "as far as I remember"], ["ymmärtääkseni", "as I understand it"], ["käsittääkseni", "as I understand it (formal)"], ["nähdäkseni", "as I see it"]] },
    { k: "ex", items: [
      { f: "Hän muutti Suomeen opiskellakseen.", e: "He moved to Finland to study.", n: "Same doer." },
      { f: "Säästän rahaa ostaakseni auton.", e: "I'm saving money to buy a car.", n: "ostaa + kse + ni" },
      { f: "Tietääkseni kokous on huomenna.", e: "As far as I know, the meeting is tomorrow.", n: "Fixed phrase." },
      { f: "Puhun hitaasti, jotta ymmärtäisit.", e: "I speak slowly so that you'd understand.", n: "Different doer → jotta." }
    ] }
  ],
  mf: "Miksi? -kseen.", me: "Why? Answer with -kseen.",
  see: ["konjunktiot", "infinitiivit"],
  drills: [
    { t: "mc", q: "Hän tuli Suomeen ___ (oppia) suomea.", opts: ["oppiakseen", "oppiessaan", "opittuaan"], a: 0, xe: "Purpose with the same doer: oppia + kse + en." },
    { t: "type", q: "'As far as I know' in one word", a: ["tietääkseni"], xe: "tietää + kse + ni." },
    { t: "tf", q: "'Opettaja puhuu hitaasti ymmärtääksemme' is correct for 'so that we understand'.", a: false, xe: "The doers differ (teacher vs we), so use jotta: jotta ymmärtäisimme." },
    { t: "trans", q: "Translate: I'm saving money to buy a car.", a: ["säästän rahaa ostaakseni auton", "säästän rahaa, jotta voisin ostaa auton"], xe: "Säästän rahaa ostaakseni auton." },
    { t: "mc", q: "Muistaakseni means …", opts: ["as far as I remember", "in order to remember", "while remembering"], a: 0, xe: "A fixed hedge: as far as I remember." }
  ]
});

G.push({
  id: "referatiivi", strand: "laajennus", lvl: "B2",
  tf: "Referatiivirakenne", te: "The referative — reporting without että",
  hf: "Hän sanoi tulevansa = hän sanoi, että hän tulee.", he: "Hän sanoi tulevansa = He said he would come. A participle replaces the että-clause.",
  tags: ["partisiippi", "että", "raportointi"],
  body: [
    { k: "p", e: "After verbs of saying, thinking and perceiving (sanoa, kertoa, luulla, uskoa, tietää, huomata, kuulla, nähdä, väittää, toivoa), written Finnish often turns an että-clause into a participle. Hän sanoi, että hän tulee becomes Hän sanoi tulevansa." },
    { k: "table", ce: "The four shapes", head: ["Että-clause", "Referative", "Rule"], rows: [
      ["Hän sanoi, että hän tulee.", "Hän sanoi tule*vansa.", "same doer, now/later: -va + suffix"], ["Hän sanoi, että hän oli tullut.", "Hän sanoi tul*leensa.", "same doer, before: -neen + suffix"],
      ["Hän sanoi, että Matti tulee.", "Hän sanoi Matin tule*van.", "other doer, now: genitive + -van"], ["Luulin, että sinä olit lähtenyt.", "Luulin sinun lähte*neen.", "other doer, before: genitive + -neen"]
    ], ne: "The doer of the reported action goes into the genitive when it differs from the main subject: Matin, sinun, lasten." },
    { k: "box", tone: "key", f: "-vA = samaan aikaan tai myöhemmin. -nUt → -neen = aiemmin. Eri tekijä genetiiviin.", e: "-va/-vä = same time or later. -nut → -neen = earlier. A different doer goes into the genitive." },
    { k: "p", e: "With the passive: Kerrotaan, että hintoja nostetaan → Kerrotaan hintoja nostettavan. Past: Kerrottiin talon myydyn = It was reported that the house had been sold." },
    { k: "ex", items: [
      { f: "Sanoin olevani väsynyt.", e: "I said I was tired.", n: "ole + va + ni" },
      { f: "Hän kertoi muuttaneensa Tampereelle.", e: "She said she had moved to Tampere.", n: "muuttanut → muuttaneen + sa" },
      { f: "Luulin sinun olevan kotona.", e: "I thought you were at home.", n: "Other doer → sinun + olevan." },
      { f: "Huomasin hymyileväni.", e: "I noticed I was smiling.", n: "hymyile + vä + ni" }
    ] },
    { k: "box", tone: "spoken", e: "In speech, että is far more common: Se sano, et se tulee. Read the referative, and use it when writing." }
  ],
  mf: "Sanoi tulevansa — kuin pieni että-lause.", me: "sanoi tulevansa: an entire että-clause folded into one word.",
  see: ["partisiipit", "epasuora-esitys", "lauseenvastikkeet"],
  drills: [
    { t: "mc", q: "Hän sanoi, että hän tulee. → Hän sanoi …", opts: ["tulevansa", "tulleensa", "tulevan"], a: 0, xe: "Same doer, present/future: -va + possessive suffix." },
    { t: "mc", q: "Luulin, että Matti oli lähtenyt. → Luulin …", opts: ["Matin lähteneen", "Matti lähteneen", "Matin lähtevänsä"], a: 0, xe: "Different doer in the genitive + -neen." },
    { t: "type", q: "Sanoin, että olen väsynyt. → Sanoin ___ väsynyt.", a: ["olevani"], xe: "ole + va + ni." },
    { t: "tf", q: "In 'Hän sanoi Matin tulevan' the doer Matti is in the genitive.", a: true, xe: "Yes, because Matti differs from the main subject." },
    { t: "trans", q: "Translate with the referative: She said she had moved to Tampere.", a: ["hän kertoi muuttaneensa tampereelle", "hän sanoi muuttaneensa tampereelle"], xe: "Hän sanoi muuttaneensa Tampereelle." }
  ]
});

G.push({
  id: "passiivi-laajennus", strand: "verbit", lvl: "B2",
  tf: "Passiivi kaikissa muodoissa", te: "The passive in every tense and mood",
  hf: "Tehdään, tehtiin, on tehty, oli tehty, tehtäisiin.", he: "tehdään, tehtiin, on tehty, oli tehty, tehtäisiin — five forms cover almost everything.",
  tags: ["passiivi", "perfekti", "konditionaali"],
  body: [
    { k: "p", e: "The Finnish passive means someone does it, and we're not saying who. It's the voice of rules, instructions, news and general truths: Suomessa juodaan paljon kahvia. Once you know the present and past, the other tenses are built with olla + the passive participle." },
    { k: "table", ce: "Five verbs, every form", head: ["", "puhua", "ostaa", "lukea", "tehdä"], rows: [
      [{ e: "present" }, "puhu*taan", "oste*taan", "lue*taan", "teh*dään"], [{ e: "past" }, "puhu*ttiin", "oste*ttiin", "lue*ttiin", "teh*tiin"],
      [{ e: "perfect" }, "on puhuttu", "on ostettu", "on luettu", "on tehty"], [{ e: "pluperfect" }, "oli puhuttu", "oli ostettu", "oli luettu", "oli tehty"],
      [{ e: "conditional" }, "puhu*ttaisiin", "oste*ttaisiin", "lue*ttaisiin", "teh*täisiin"], [{ e: "negative" }, "ei puhuta", "ei osteta", "ei lueta", "ei tehdä"], [{ e: "neg. past" }, "ei puhuttu", "ei ostettu", "ei luettu", "ei tehty"]
    ], ne: "The perfect and pluperfect always use on / oli, never ovat / olivat, because the passive has no person." },
    { k: "box", tone: "key", f: "Passiivin objekti on nominatiivissa (kokonainen) tai partitiivissa (osittainen).", e: "A total object of a passive verb stays in the nominative: Talo maalataan = The house will be painted. A partial object is partitive: Taloa maalataan = The house is being painted." },
    { k: "ex", items: [
      { f: "Lomake palautetaan toimistoon.", e: "The form is to be returned to the office.", n: "Instructions use the passive." },
      { f: "Talo on myyty.", e: "The house has been sold.", n: "Perfect passive: on + -ttu." },
      { f: "Päätös oli tehty jo ennen kokousta.", e: "The decision had been made before the meeting.", n: "Pluperfect: oli + -ttu." },
      { f: "Jos lakia muutettaisiin, moni hyötyisi.", e: "If the law were changed, many would benefit.", n: "Conditional passive." }
    ] },
    { k: "box", tone: "warn", f: "Vältä rakennetta 'jonkun toimesta'.", e: "Avoid 'toimesta' to add a doer (talo maalattiin maalarin toimesta). Good style either drops the doer or uses an active sentence: Maalari maalasi talon." },
    { k: "box", tone: "spoken", e: "In speech the passive replaces 'we': me mennään = we're going. You've met this in Spoken Finnish." }
  ],
  mf: "Joku tekee, mutta ei sanota kuka.", me: "Someone does it, and the passive keeps quiet about who.",
  see: ["passiivi", "perfekti", "akkusatiivi-objekti"],
  drills: [
    { t: "mc", q: "'The house has been sold'", opts: ["Talo on myyty.", "Talo ovat myyty.", "Taloa on myynyt."], a: 0, xe: "Perfect passive: on + passive participle." },
    { t: "type", q: "Passive past of tehdä", a: ["tehtiin"], xe: "tehdään → tehtiin." },
    { t: "type", q: "Conditional passive of ostaa", a: ["ostettaisiin"], xe: "oste + ttaisiin." },
    { t: "mc", q: "Which object fits an ongoing passive action? ___ maalataan nyt.", opts: ["Taloa", "Talon", "Talot"], a: 0, xe: "Ongoing, unfinished → partitive." },
    { t: "tf", q: "The perfect passive of 'they have read' is 'ovat luettu'.", a: false, xe: "The passive has no person: on luettu." },
    { t: "trans", q: "Translate: The decision had been made.", a: ["päätös oli tehty"], xe: "Pluperfect passive: oli tehty." }
  ]
});

G.push({
  id: "epasuora-esitys", strand: "lauseet", lvl: "B2",
  tf: "Epäsuora esitys", te: "Reported speech and indirect questions",
  hf: "Hän kysyi, tulenko. Ei: hän kysyi, jos tulen.", he: "Hän kysyi, tulenko — not 'jos'. Indirect yes/no questions keep -ko/-kö.",
  tags: ["että", "-ko", "kuulemma"],
  body: [
    { k: "p", e: "Reporting is simpler in Finnish than in English. After että the tense can stay as it was spoken: Hän sanoi, että hän on väsynyt is perfectly normal (English shifts to 'was'). Pronouns change as you'd expect." },
    { k: "box", tone: "key", f: "Epäsuora kyllä/ei-kysymys: -ko/-kö, ei jos.", e: "An indirect yes/no question keeps the question clitic -ko/-kö on the first word: Hän kysyi, tulenko huomenna. Using jos here is the most common learner error." },
    { k: "table", ce: "Direct → reported", head: ["Direct", "Reported"], rows: [
      ["\"Olen väsynyt.\"", "Hän sanoi, että hän on (oli) väsynyt."], ["\"Tuletko?\"", "Hän kysyi, tulenko."], ["\"Missä asut?\"", "Hän kysyi, missä asun."], ["\"Tule tänne!\"", "Hän käski minun tulla. / Hän pyysi minua tulemaan."], ["\"Älä mene!\"", "Hän kielsi minua menemästä."]
    ], ne: "Commands: käskeä + genitive + basic form; pyytää + partitive + -maan; kieltää + partitive + -masta." },
    { k: "h", e: "Reporting with one word" },
    { k: "p", e: "kuulemma = reportedly, I hear (Hän on kuulemma muuttanut). muka = supposedly, with doubt (Hän oli muka sairas). kuulemma is neutral; muka signals you don't quite believe it." },
    { k: "ex", items: [
      { f: "Hän kysyi, puhunko suomea.", e: "She asked whether I speak Finnish.", n: "-ko on the verb." },
      { f: "Kysyin, mihin aikaan juna lähtee.", e: "I asked what time the train leaves.", n: "Question word starts the clause." },
      { f: "Opettaja pyysi meitä lukemaan tekstin.", e: "The teacher asked us to read the text.", n: "pyytää + partitive + -maan" },
      { f: "Hän oli kuulemma sairas.", e: "Apparently he was ill.", n: "Neutral report." }
    ] }
  ],
  mf: "Kysyi, tulenko — ei koskaan 'jos'.", me: "Asked whether: -ko, never jos.",
  see: ["kysymykset", "referatiivi", "konjunktiot"],
  drills: [
    { t: "mc", q: "\"Tuletko huomenna?\" → Hän kysyi, …", opts: ["tulenko huomenna", "jos tulen huomenna", "että tulenko huomenna"], a: 0, xe: "Indirect yes/no question keeps -ko." },
    { t: "tf", q: "Finnish uses 'jos' for indirect yes/no questions.", a: false, xe: "No: kysyi, tulenko." },
    { t: "mc", q: "Hän pyysi minua ___ (auttaa).", opts: ["auttamaan", "auttaa", "auttamasta"], a: 0, xe: "pyytää + -maan." },
    { t: "mc", q: "Which word adds doubt: 'supposedly'?", opts: ["muka", "kuulemma", "ehkä"], a: 0, xe: "muka signals scepticism." },
    { t: "trans", q: "Translate: She asked whether I speak Finnish.", a: ["hän kysyi, puhunko suomea", "hän kysyi puhunko suomea"], xe: "Hän kysyi, puhunko suomea." }
  ]
});

/* ================= C1 ================= */
G.push({
  id: "infinitiivit-syventava", strand: "verbit", lvl: "C1",
  tf: "Infinitiivit syvemmin", te: "Infinitives in depth — every case of -ma",
  hf: "Syömässä, syömästä, syömään, syömällä, syömättä, syöminen.", he: "syömässä, syömästä, syömään, syömällä, syömättä, syöminen: one verb, a whole family.",
  tags: ["3. infinitiivi", "4. infinitiivi", "-maisillaan"],
  body: [
    { k: "p", e: "The third infinitive is a verb dressed as a noun in -ma/-mä, and it takes local case endings. Once you see that, its meanings follow: -massa = in the act of, -masta = out of the act, -maan = into the act." },
    { k: "table", ce: "The third infinitive", head: ["Form", "Meaning", "Example"], rows: [
      ["syö*mässä", "in the middle of; out doing", "Olen syömässä. Lapset ovat uimassa."], ["syö*mästä", "coming from doing; stopping", "Tulin syömästä. Lakkasin tupakoimasta."], ["syö*mään", "going to do; starting", "Menen syömään. Rupesin opiskelemaan."],
      ["syö*mällä", "by doing", "Opin kieltä puhumalla."], ["syö*mättä", "without doing", "Hän lähti sanomatta mitään."], ["syö*män", "instructive (rare)", "Minun on tekemän (archaic)."]
    ], ne: "Verbs that need -maan: alkaa (spoken), ruveta, oppia, pyytää, auttaa, joutua, pystyä, ehtiä, mennä, tulla. Verbs that need -masta: lakata, kieltää, estää, varoittaa." },
    { k: "h", e: "The fourth infinitive: -minen" },
    { k: "p", e: "-minen turns any verb into a noun: uiminen (swimming), tupakointi / tupakoiminen (smoking). It declines like nainen: uimisesta, uimiseen. It is the backbone of written nominal style: Laskujen maksaminen myöhässä aiheuttaa lisäkuluja." },
    { k: "h", e: "Almost: -maisillaan" },
    { k: "p", e: "The fifth infinitive -maisillaan + possessive suffix means 'on the point of': Olin nukahtamaisillani = I was about to fall asleep. Related: -mAtOn makes a 'not done' adjective: syömätön (uneaten), tuntematon (unknown), lukematon (unread, countless)." },
    { k: "box", tone: "key", f: "-massa missä, -masta mistä, -maan mihin: sama logiikka kuin paikallissijoissa.", e: "-massa/-masta/-maan follow the same where / from where / to where logic as the local cases." },
    { k: "ex", items: [
      { f: "Jouduin odottamaan tunnin.", e: "I had to wait an hour.", n: "joutua + -maan" },
      { f: "Lakkasin juomasta kahvia.", e: "I stopped drinking coffee.", n: "lakata + -masta" },
      { f: "Hän oppi suomea lukemalla lehtiä.", e: "She learned Finnish by reading papers.", n: "-malla = by" },
      { f: "Olin lähtemäisilläni, kun puhelin soi.", e: "I was about to leave when the phone rang.", n: "-maisillaan" }
    ] }
  ],
  mf: "Missä, mistä, mihin — myös verbeillä.", me: "Where, from where, to where: verbs travel too.",
  see: ["infinitiivit", "rektio", "johtaminen-syventava"],
  drills: [
    { t: "mc", q: "Lakkasin ___ (tupakoida).", opts: ["tupakoimasta", "tupakoimaan", "tupakoimassa"], a: 0, xe: "lakata takes -masta: stopping is 'coming out of' an activity." },
    { t: "mc", q: "Hän lähti ___ mitään. (sanoa)", opts: ["sanomatta", "sanomalla", "sanomaan"], a: 0, xe: "-matta = without." },
    { t: "type", q: "'I was about to fall asleep' — fill in: Olin ___ (nukahtaa)", a: ["nukahtamaisillani"], xe: "-maisillaan + -ni." },
    { t: "mc", q: "Opin kieltä ___ (puhua).", opts: ["puhumalla", "puhumassa", "puhumatta"], a: 0, xe: "-malla = by doing." },
    { t: "tf", q: "joutua takes the -maan form: jouduin odottamaan.", a: true, xe: "Yes." },
    { t: "mc", q: "tuntematon means …", opts: ["unknown", "feeling", "to be felt"], a: 0, xe: "-maton = not done: not known." }
  ]
});

G.push({
  id: "kirjakieli-virkakieli", strand: "laajennus", lvl: "C1",
  tf: "Kirjakieli ja virkakieli", te: "Written and official Finnish — reading the authorities",
  hf: "Hakemus tulee jättää 1.3. mennessä = hakemus pitää jättää viimeistään 1.3.", he: "'Hakemus tulee jättää 1.3. mennessä' just means: send the application by 1 March.",
  tags: ["virkakieli", "nominaalityyli", "mennessä"],
  body: [
    { k: "p", e: "Letters from Kela, Migri, the tax office or your housing company use a register of their own: many nouns, few verbs, the passive everywhere, and long genitive chains. It looks hard, but it is built from a small set of patterns. Learn to unpack them and every official letter becomes readable." },
    { k: "table", ce: "Official → plain", head: ["Official", "Plain Finnish", "English"], rows: [
      ["Hakemus tulee jättää 1.3. mennessä.", "Jätä hakemus viimeistään 1.3.", "Submit the application by 1 March."], ["Maksun suorittaminen", "maksaminen", "paying"], ["Asian käsittely on aloitettu.", "Olemme alkaneet käsitellä asiaa.", "We've started handling the matter."],
      ["Päätös annetaan tiedoksi kirjeitse.", "Päätös lähetetään kirjeenä.", "The decision will be sent by letter."], ["Lain nojalla", "lain mukaan", "under the law"], ["toimenpiteisiin ryhtyminen", "toimiminen", "taking action"]
    ], ne: "tulee + basic form in official text means 'must'. It is not about coming." },
    { k: "box", tone: "key", f: "Etsi verbi, joka piiloutuu substantiiviin: suorittaa maksu = maksaa.", e: "Find the verb hidden inside a noun: suorittaa maksu = maksaa, tehdä päätös = päättää, antaa tiedoksi = ilmoittaa. Then the sentence becomes ordinary." },
    { k: "table", ce: "Postpositions that run official Finnish", head: ["Word", "Meaning", "Example"], rows: [
      ["mennessä", "by (a deadline)", "perjantaihin mennessä"], ["kuluessa", "within", "kahden viikon kuluessa"], ["perusteella", "on the basis of", "haastattelun perusteella"], ["nojalla", "by virtue of (law)", "lain nojalla"],
      ["johdosta", "due to", "sairauden johdosta"], ["osalta", "as regards", "vuokran osalta"], ["mukaisesti", "in accordance with", "sopimuksen mukaisesti"], ["puitteissa", "within the framework of", "budjetin puitteissa"]
    ] },
    { k: "box", tone: "tip", e: "When you write to an authority, write plainly. Short sentences, active verbs and a clear request are good official Finnish too. The national style guide recommends exactly that." },
    { k: "ex", items: [
      { f: "Liitteet tulee toimittaa kahden viikon kuluessa.", e: "The attachments must be delivered within two weeks.", n: "tulee + inf = must; kuluessa = within" },
      { f: "Etuus myönnetään tulojen perusteella.", e: "The benefit is granted on the basis of income.", n: "Passive + perusteella" },
      { f: "Vuokran osalta sopimus on voimassa toistaiseksi.", e: "As regards rent, the contract is valid until further notice.", n: "toistaiseksi = until further notice" }
    ] }
  ],
  mf: "Etsi piilotettu verbi.", me: "Find the hidden verb and the official sentence collapses into plain Finnish.",
  see: ["passiivi-laajennus", "infinitiivit-syventava", "rektio"],
  drills: [
    { t: "mc", q: "'Hakemus tulee jättää perjantaihin mennessä' means …", opts: ["The application must be submitted by Friday.", "The application is coming on Friday.", "The application was left on Friday."], a: 0, xe: "tulee + inf = must; mennessä = by." },
    { t: "mc", q: "Plain version of 'suorittaa maksu'", opts: ["maksaa", "suorittaa", "tehdä"], a: 0, xe: "The noun maksu hides the verb maksaa." },
    { t: "mc", q: "kahden viikon kuluessa", opts: ["within two weeks", "two weeks ago", "after two weeks at the earliest"], a: 0, xe: "kuluessa = within." },
    { t: "tf", q: "'Talo maalattiin maalarin toimesta' is recommended good style.", a: false, xe: "Avoid toimesta. Use an active sentence: Maalari maalasi talon." },
    { t: "type", q: "Which postposition means 'on the basis of' (perus…)?", a: ["perusteella"], xe: "perusteella." }
  ]
});

G.push({
  id: "modaaliverbit", strand: "verbit", lvl: "C1",
  tf: "Modaaliverbit", te: "Modality — must, may, might and probably",
  hf: "Taitaa sataa = luultavasti sataa. Ei tarvitse = ei ole pakko.", he: "Taitaa sataa = it's probably raining. Ei tarvitse = you don't have to.",
  tags: ["täytyy", "saattaa", "taitaa", "joutua"],
  body: [
    { k: "p", e: "Advanced Finnish lives in modal verbs. They let you hedge, insist, guess and concede. Each one also comes with its own grammar: some want the genitive, some the -maan form." },
    { k: "table", ce: "Necessity and possibility", head: ["Verb", "Meaning", "Pattern", "Example"], rows: [
      ["täytyy", "must", "genitive + täytyy + inf", "Minun täytyy lähteä."], ["pitää", "must; should", "genitive + pitää + inf", "Sinun pitää levätä."], ["on pakko", "have to", "genitive + on pakko + inf", "Minun on pakko mennä."],
      ["ei tarvitse", "don't have to", "genitive + ei tarvitse + inf", "Sinun ei tarvitse tulla."], ["joutua", "be forced to", "joutua + -maan", "Jouduin odottamaan."], ["saada", "may; be allowed", "saada + inf", "Saanko istua tähän?"],
      ["voida", "can; may", "voida + inf", "Voit tulla myöhemmin."], ["pystyä", "be able to", "pystyä + -maan", "Pystyn tekemään sen."], ["ehtiä", "have time to", "ehtiä + -maan", "En ehtinyt syömään."]
    ], ne: "Watch the negative: Sinun ei tarvitse = you don't have to. Sinun ei pidä / ei täydy is rare and sounds like 'you mustn't'. For 'mustn't' say Et saa." },
    { k: "table", ce: "Likelihood: from sure to unsure", head: ["Verb or word", "Meaning", "Example"], rows: [
      ["varmasti", "certainly", "Hän tulee varmasti."], ["lienee", "presumably is", "Hän lienee kotona."], ["taitaa", "probably", "Taitaa sataa."], ["saattaa", "may, might", "Hän saattaa tulla."], ["mahtaa", "I wonder", "Missähän hän mahtaa olla?"], ["tuskin", "hardly", "Hän tuskin tulee."]
    ] },
    { k: "box", tone: "key", f: "Et saa = kielto. Sinun ei tarvitse = ei ole pakko.", e: "Et saa = you mustn't. Sinun ei tarvitse = you don't need to. Mixing them up changes the meaning completely." },
    { k: "ex", items: [
      { f: "Kannattaa varata pöytä ajoissa.", e: "It's worth booking a table early.", n: "kannattaa = it pays to" },
      { f: "Ei auta kuin odottaa.", e: "There's nothing for it but to wait.", n: "Fixed expression." },
      { f: "Taitaa olla myöhäistä.", e: "It's probably too late.", n: "Hedging with taitaa." },
      { f: "Mitähän kello mahtaa olla?", e: "I wonder what time it is.", n: "mahtaa + -han" }
    ] }
  ],
  mf: "Ei tarvitse ≠ ei saa.", me: "Don't need to ≠ mustn't.",
  see: ["nesessiivilause", "infinitiivit-syventava", "potentiaali"],
  drills: [
    { t: "mc", q: "'You don't have to come'", opts: ["Sinun ei tarvitse tulla.", "Et saa tulla.", "Sinun ei pidä tulla."], a: 0, xe: "ei tarvitse = no need." },
    { t: "mc", q: "Taitaa sataa.", opts: ["It's probably raining.", "It knows how to rain.", "It must rain."], a: 0, xe: "taitaa = probably." },
    { t: "mc", q: "Jouduin ___ tunnin. (odottaa)", opts: ["odottamaan", "odottaa", "odottamassa"], a: 0, xe: "joutua + -maan." },
    { t: "mc", q: "Which is the least likely?", opts: ["tuskin", "taitaa", "varmasti"], a: 0, xe: "tuskin = hardly." },
    { t: "tf", q: "'Et saa' means 'you mustn't'.", a: true, xe: "Yes: saada in the negative is a prohibition." },
    { t: "trans", q: "Translate: It's worth booking early.", a: ["kannattaa varata ajoissa", "kannattaa varata aikaisin"], xe: "Kannattaa varata ajoissa." }
  ]
});

G.push({
  id: "konnektorit-c1", strand: "lauseet", lvl: "C1",
  tf: "Sidossanat", te: "Connectors — argue, concede, conclude",
  hf: "Vaikka, siitä huolimatta, mikäli, ellei, näin ollen.", he: "vaikka, siitä huolimatta, mikäli, ellei, näin ollen: the joints of an argument.",
  tags: ["ellei", "mikäli", "vaikka", "sillä"],
  body: [
    { k: "p", e: "At C1 the difference between adequate and good Finnish is often in the joints: how you concede a point, set a condition or draw a conclusion. These words also signal register: mikäli and sillä are written, jos and koska are everyday." },
    { k: "table", ce: "Connectors by job", head: ["Job", "Everyday", "Formal or precise", "Meaning"], rows: [
      ["condition", "jos", "mikäli", "if"], ["negative condition", "jos ei", "ellei (conjugates)", "unless"], ["minimum condition", "kunhan", "edellyttäen, että", "as long as"], ["concession", "vaikka", "siitä huolimatta, joskin", "although; nevertheless; albeit"],
      ["cause", "koska", "sillä (2nd clause)", "because; for"], ["result", "joten", "näin ollen, siten", "so; thus"], ["contrast", "mutta", "kun taas, sen sijaan", "but; whereas; instead"], ["correction", "ei … vaan", "", "not … but rather"]
    ], ne: "ellei conjugates like the negative verb: ellen, ellet, ellei, ellemme, ellette, elleivät. Ellen tule ajoissa = unless I come on time." },
    { k: "box", tone: "key", f: "Mutta vai vaan? Vaan vain kiellon jälkeen.", e: "mutta or vaan? vaan only after a negative, to correct: En ole suomalainen vaan virolainen. Otherwise use mutta." },
    { k: "ex", items: [
      { f: "Mikäli sinulla on kysyttävää, ota yhteyttä.", e: "Should you have any questions, get in touch.", n: "Formal condition." },
      { f: "Lähdemme klo 8, ellei sada.", e: "We'll leave at 8 unless it rains.", n: "ellei = jos ei" },
      { f: "Hinta on korkea. Laatu on siitä huolimatta erinomainen.", e: "The price is high. The quality is nevertheless excellent.", n: "Concession" },
      { f: "Hän ei ole lääkäri vaan sairaanhoitaja.", e: "She's not a doctor but a nurse.", n: "vaan corrects a negative" }
    ] }
  ],
  mf: "Ellei = jos ei, ja se taipuu.", me: "ellei = jos ei, and it conjugates.",
  see: ["konjunktiot", "kirjakieli-virkakieli", "modaaliverbit"],
  drills: [
    { t: "mc", q: "Lähdemme, ___ sada. (unless it rains)", opts: ["ellei", "vaikka", "kunhan"], a: 0, xe: "ellei = if not / unless." },
    { t: "mc", q: "Hän ei ole lääkäri ___ sairaanhoitaja.", opts: ["vaan", "mutta", "vaikka"], a: 0, xe: "Correction after a negative → vaan." },
    { t: "type", q: "'Unless I come' — Ell___ tule (first person)", a: ["ellen"], xe: "ellen, ellet, ellei …" },
    { t: "mc", q: "Formal word for 'if'", opts: ["mikäli", "joten", "sillä"], a: 0, xe: "mikäli." },
    { t: "tf", q: "'sillä' (for, because) can start a sentence on its own: 'Sillä olin väsynyt.'", a: false, xe: "sillä joins a second clause: Lähdin kotiin, sillä olin väsynyt." }
  ]
});

G.push({
  id: "johtaminen-syventava", strand: "laajennus", lvl: "C1",
  tf: "Johtaminen syvemmin", te: "Word building in depth — one root, many verbs",
  hf: "Oppia → opettaa, kääntää → kääntyä, nukkua → nukahtaa.", he: "oppia → opettaa, kääntää → kääntyä, nukkua → nukahtaa: suffixes change who does what, and how.",
  tags: ["johdos", "kausatiivi", "refleksiivi"],
  body: [
    { k: "p", e: "Finnish builds new verbs from old ones with a few suffixes, each with a stable meaning. Learn the suffixes and you can guess thousands of words you've never seen." },
    { k: "table", ce: "Verb suffixes", head: ["Suffix", "Adds the idea", "Examples"], rows: [
      ["-ttaa / -ttää", "make someone do it (causative)", [["syödä → syöttää","feed"],["oppia → opettaa","teach"],["kulkea → kuljettaa","transport"]]], ["-UtUA, -UA", "it happens by itself (reflexive)", "kääntää → kääntyä, muuttaa → muuttua, kiinnostaa → kiinnostua"],
      ["-ella / -illa", "repeatedly, casually", [["kysyä → kysellä","ask around"],["katsoa → katsella","watch idly"],["soittaa → soitella",""]]], ["-ahtaa / -ähtää", "suddenly, briefly", [["nukkua → nukahtaa","fall asleep"],["istua → istahtaa",""],["huutaa → huudahtaa",""]]],
      ["-eta / -etä", "become (from adjective)", "vanha → vanheta, lämmin → lämmetä, kylmä → kylmetä"], ["-ntua / -ntyä", "become more", "pitkä → pidentyä, heikko → heikentyä"]
    ] },
    { k: "table", ce: "Noun and adjective suffixes", head: ["Suffix", "Meaning", "Examples"], rows: [
      ["-ja / -jä", "the one who does", "opettaja, kirjoittaja, kuljettaja"], ["-us / -ys", "act or result", [["korjaus","repair"],["lupaus","promise"],["käännös",""]]], ["-uus / -yys", "quality", "vapaus, kauneus, hyvyys"], ["-sto / -stö", "collection", "kirjasto, sanasto, laivasto"],
      ["-la / -lä", "place", "kahvila, ravintola, sairaala"], ["-in", "tool", "avain (avata), soitin (soittaa), puhelin"], ["-ton / -tön", "without", "työtön, rahaton, kodittomat"], ["-llinen", "having, related to", "taiteellinen, onnellinen, kuukausittainen"]
    ] },
    { k: "box", tone: "key", f: "Tunne vartalo, tunnista pääte, arvaa merkitys.", e: "Find the root, recognise the suffix, guess the meaning. Then check the dictionary." },
    { k: "ex", items: [
      { f: "Ovi aukesi itsestään.", e: "The door opened by itself.", n: "avata → aueta (reflexive)" },
      { f: "Nukahdin sohvalle.", e: "I fell asleep on the sofa.", n: "nukkua → nukahtaa" },
      { f: "Kirjastossa on hiljaista.", e: "It's quiet in the library.", n: "kirja + -sto" },
      { f: "Isä on vanhentunut paljon.", e: "Dad has aged a lot.", n: "vanha → vanheta / vanhentua" }
    ] }
  ],
  mf: "Pääte on vihje.", me: "The suffix is the clue.",
  see: ["johtaminen", "infinitiivit-syventava"],
  drills: [
    { t: "mc", q: "opettaa relates to oppia as …", opts: ["making someone learn", "learning repeatedly", "learning suddenly"], a: 0, xe: "-ttaa is causative: teach = make learn." },
    { t: "mc", q: "nukahtaa means …", opts: ["to fall asleep", "to sleep a lot", "to make someone sleep"], a: 0, xe: "-ahtaa = sudden, momentary." },
    { t: "mc", q: "kirjasto means …", opts: ["library", "writer", "bookish"], a: 0, xe: "-sto = collection." },
    { t: "type", q: "Adjective 'without work' from työ", a: ["työtön"], xe: "-tön = without." },
    { t: "mc", q: "Ovi ___ itsestään. (it opened by itself)", opts: ["aukesi", "avasi", "avattiin"], a: 0, xe: "aueta is the reflexive partner of avata." }
  ]
});

/* ================= C2 ================= */
G.push({
  id: "tyyli-kirjallinen", strand: "laajennus", lvl: "C2",
  tf: "Kirjallinen tyyli", te: "Literary Finnish — instructive, comitative and other rare forms",
  hf: "Paljain jaloin, vaimoineen, lähtemäisillään, lienee.", he: "paljain jaloin, vaimoineen, lähtemäisillään, lienee: the forms that make prose sound like literature.",
  tags: ["instruktiivi", "komitatiivi", "potentiaali"],
  body: [
    { k: "p", e: "Literature, journalism and formal speech keep alive a handful of forms that everyday Finnish barely uses. You won't need to produce many of them, but at C2 you must read them effortlessly and recognise their tone." },
    { k: "table", ce: "Rare forms you will read", head: ["Form", "Example", "Meaning"], rows: [
      ["instructive -in (plural)", "paljain jaloin, omin käsin, avoimin mielin", "barefoot, with my own hands, with an open mind"], ["instructive (fixed)", "jalan, kaksin, suin päin", "on foot, the two of us, headlong"],
      ["comitative -ine- + suffix", "Hän saapui vaimoineen.", "He arrived with his wife."], ["5th infinitive", "Olin lähtemäisilläni.", "I was on the point of leaving."], ["potential -ne-", "Hän lienee kotona. Kokous pidettäneen ensi viikolla.", "He is presumably home. The meeting will likely be held next week."],
      ["imperative 3rd person", "Tulkoon mitä tulee.", "Come what may."]
    ], ne: "The comitative always takes a possessive suffix and the -ine- plural form, even for one thing: kahvikuppeineen = with her coffee cup." },
    { k: "h", e: "Style beyond forms" },
    { k: "p", e: "Narrative Finnish often puts the verb first to open a story (Oli kerran kuningas), uses the historical present for vividness, and leaves out what context makes obvious. Poetry in the Kalevala tradition alliterates and runs in a trochaic four-beat line: Vaka vanha Väinämöinen." },
    { k: "box", tone: "key", f: "Tunnista sävy: nämä muodot kuulostavat juhlallisilta tai vanhoilta.", e: "Recognise the tone: these forms sound elevated, old or literary. Use them sparingly and deliberately in your own writing." },
    { k: "ex", items: [
      { f: "Lapset juoksivat paljain jaloin rannalle.", e: "The children ran barefoot to the shore.", n: "instructive plural" },
      { f: "Aino istui pöydän ääressä kahvikuppeineen.", e: "Aino sat at the table with her coffee cup.", n: "comitative" },
      { f: "Tämä lienee viimeinen kerta.", e: "This is presumably the last time.", n: "potential of olla" },
      { f: "Olisin tullut, jos olisin tiennyt.", e: "I would have come if I had known.", n: "conditional perfect" }
    ] }
  ],
  mf: "Paljain jaloin kirjallisuuteen.", me: "Walk barefoot into literature: paljain jaloin.",
  see: ["harvinaiset-sijat", "potentiaali", "infinitiivit-syventava"],
  drills: [
    { t: "mc", q: "paljain jaloin means …", opts: ["barefoot", "with bare hands", "on foot"], a: 0, xe: "Instructive plural: with bare feet." },
    { t: "mc", q: "Hän saapui vaimoineen.", opts: ["He arrived with his wife.", "He arrived without his wife.", "His wife arrived."], a: 0, xe: "Comitative -ine- + -en: together with." },
    { t: "mc", q: "Hän lienee kotona.", opts: ["He is presumably at home.", "He will be at home.", "He was at home."], a: 0, xe: "lienee is the potential of olla." },
    { t: "tf", q: "The comitative is used without a possessive suffix: 'lapsine'.", a: false, xe: "It normally takes the suffix: lapsineen, lapsineni." },
    { t: "type", q: "'on foot' in one word (instructive)", a: ["jalan"], xe: "jalan." }
  ]
});

G.push({
  id: "diskurssipartikkelit", strand: "laajennus", lvl: "C2",
  tf: "Diskurssipartikkelit", te: "Discourse particles — the small words that carry tone",
  hf: "Tulehan tänne, onpa kaunis, mitäs nyt, kai, muka.", he: "tulehan, onpa, mitäs, kai, muka: tiny words that change how a sentence feels.",
  tags: ["-han", "-pa", "-s", "kyllä", "nyt"],
  body: [
    { k: "p", e: "Native speakers colour almost every sentence with particles. Without them your Finnish is correct but flat, and can even sound blunt. With them you can soften a request, show surprise, remind someone of shared knowledge or express doubt." },
    { k: "table", ce: "Clitic particles", head: ["Particle", "Function", "Example", "Feel"], rows: [
      ["-han / -hän", "shared knowledge; softening", "Sehän on totta. Tulehan tänne.", "as you know; come here, would you"], ["-pa / -pä", "emphasis, surprise, contradiction", "Onpa kaunis! Minäpä tiedän.", "how beautiful!; well, I know"],
      ["-s", "friendly, casual", "Mitäs nyt? Tules tänne.", "so, what now?"], ["-han + question", "wondering", "Mitähän kello on?", "I wonder what time it is"], ["-kin (reaction)", "so it turned out", "Sehän olikin hauskaa.", "it actually was fun"]
    ] },
    { k: "table", ce: "Particle words", head: ["Word", "Function", "Example"], rows: [
      ["kyllä", "affirming; 'indeed'", ["Kyllä minä tulen.","I will come, don't worry"]], ["nyt", "softening a request or complaint", "Älä nyt. / Tule nyt."], ["sitten", "then; after all", "Mitä sitten? / No, tule sitten."], ["kai", "I suppose", "Hän on kai kotona."],
      ["muka", "supposedly (doubt)", "Hän oli muka sairas."], ["ihan", "quite; totally", "Ihan hyvä. / Ihan sama."], ["vähän", "a bit; rather", "Se oli vähän outoa."], ["no", "well", "No, mennään sitten."]
    ], ne: "ihan hyvä means 'okay, decent', not 'very good'. Tone matters." },
    { k: "box", tone: "key", f: "Partikkeli ei muuta asiaa vaan asenteen.", e: "A particle changes attitude, not content. Remove it and the information stays; the relationship between speakers changes." },
    { k: "box", tone: "spoken", e: "Listen for them in dialogues and in Spoken Finnish. Copy them in shadowing practice: that's how they become natural." }
  ],
  mf: "Pieni sana, iso sävy.", me: "Small word, big tone.",
  see: ["liitepartikkelit", "kysymykset", "murteet-ja-rekisterit"],
  drills: [
    { t: "mc", q: "Onpa kaunis!", opts: ["How beautiful!", "Is it beautiful?", "It was beautiful."], a: 0, xe: "-pa adds emphasis or surprise." },
    { t: "mc", q: "Mitähän kello on?", opts: ["I wonder what time it is.", "What time is it, you know!", "It's that time."], a: 0, xe: "-han in a question = I wonder." },
    { t: "mc", q: "Hän oli muka sairas.", opts: ["He was supposedly ill (I doubt it).", "He was really ill.", "He was a bit ill."], a: 0, xe: "muka expresses doubt." },
    { t: "mc", q: "'Ihan hyvä' usually means …", opts: ["okay, decent", "excellent", "terrible"], a: 0, xe: "ihan hyvä = fine, okay." },
    { t: "tf", q: "Particles change the information content of a sentence.", a: false, xe: "They change attitude and tone, not content." }
  ]
});

G.push({
  id: "murteet-ja-rekisterit", strand: "laajennus", lvl: "C2",
  tf: "Murteet ja rekisterit", te: "Dialects and registers — Finnish across the map",
  hf: "Mää, myö, mie, stadi: sama kieli, monta ääntä.", he: "mää, myö, mie, stadi: one language, many voices.",
  tags: ["murre", "slangi", "puhekieli"],
  body: [
    { k: "p", e: "Finnish has a written standard (yleiskieli), a common spoken variety heard in cities and media (yleispuhekieli), regional dialects, and slang. A C2 speaker moves between them and recognises where someone comes from." },
    { k: "table", ce: "The register ladder", head: ["Register", "Where", "Example: 'I don't know, let's go home'"], rows: [
      ["virkakieli", "official texts", "Asiasta ei ole tietoa. Paluu kotiin suoritetaan."], ["kirjakieli", "books, news", "En tiedä. Menkäämme kotiin. / Mennään kotiin."], ["yleispuhekieli", "everyday speech", "Mä en tiedä. Mennään kotiin."], ["Helsinki slang", "Helsinki, youth", "Emmä tiiä. Mennää himaan."]
    ] },
    { k: "table", ce: "Regional markers", head: ["Region", "Marker", "Example"], rows: [
      ["Southwest (Turku)", "mää, sää; shortened words", "Mää meen kotti."], ["Häme (Tampere)", "mää, sää; -ks questions", "Mää en tiärä."], ["Savo", "aa → ua; drawn-out vowels", "Mitäpä tuohon sanot? Mua (maa)."], ["Karelia, East", "myö, työ, hyö; mie, sie", "Mie lähen kotiin."], ["Oulu, North", "mää, sää; nää", "Mää meen kotia."], ["Helsinki slang", "Swedish and Russian loans", [["skidi","kid"],["duuni","job"],["fillari","bike"],["himaan","home"]]]
    ], ne: "You don't need to speak a dialect. You need to recognise it, and to choose a register that fits the situation." },
    { k: "box", tone: "key", f: "Valitse rekisteri tilanteen mukaan.", e: "Choose your register for the situation: plain written Finnish for authorities, yleispuhekieli with colleagues and friends." },
    { k: "ex", items: [
      { f: "Mie lähen kotiin.", e: "I'm going home. (eastern)", n: "mie = minä" },
      { f: "Mää meen kotti.", e: "I'm going home. (Turku)", n: "kotti = kotiin" },
      { f: "Mennää himaan.", e: "Let's go home. (Helsinki slang)", n: "hima = koti" }
    ] }
  ],
  mf: "Kuuntele, mistä puhuja on.", me: "Listen for where the speaker is from.",
  see: ["diskurssipartikkelit", "kirjakieli-virkakieli"],
  drills: [
    { t: "mc", q: "myö, työ, hyö (we, you, they) mark which region?", opts: ["Eastern Finland and Karelia", "Turku", "Helsinki"], a: 0, xe: "Eastern dialects." },
    { t: "mc", q: "In Helsinki slang 'hima' means …", opts: ["home", "work", "bike"], a: 0, xe: "hima = koti." },
    { t: "mc", q: "Best register for a letter to Kela", opts: ["Plain written Finnish", "Helsinki slang", "Savo dialect"], a: 0, xe: "Write clearly and plainly." },
    { t: "tf", q: "A C2 learner must speak at least one dialect.", a: false, xe: "Recognising dialects is the goal; speaking one is optional." }
  ]
});

/* ================= vocabulary ================= */
const V = [
["yhteiskunta","society","pol","B2","Suomalainen yhteiskunta perustuu luottamukseen.","Finnish society is built on trust."],
["hallitus","government","pol","B2","Hallitus esitti uuden lain.","The government proposed a new law."],
["eduskunta","parliament (of Finland)","pol","B2","Eduskunta äänesti esityksestä.","Parliament voted on the proposal."],
["kansanedustaja","member of parliament","pol","B2","Hän on ollut kansanedustaja kahdeksan vuotta.","She has been an MP for eight years."],
["vaalit","elections","pol","B2","Kuntavaalit pidetään keväällä.","The municipal elections are held in spring."],
["äänestää","to vote","pol","B2","Muista äänestää sunnuntaina.","Remember to vote on Sunday."],
["puolue","political party","pol","B2","Mihin puolueeseen hän kuuluu?","Which party does he belong to?"],
["päätös","decision","pol","B2","Päätös tehtiin yksimielisesti.","The decision was made unanimously."],
["kansalainen","citizen","pol","B2","Jokaisella kansalaisella on oikeus äänestää.","Every citizen has the right to vote."],
["kansalaisuus","citizenship","pol","B2","Hän haki Suomen kansalaisuutta.","He applied for Finnish citizenship."],
["tasa-arvo","equality","pol","B2","Tasa-arvo on tärkeä arvo Pohjoismaissa.","Equality is an important value in the Nordic countries."],
["hyvinvointivaltio","welfare state","pol","B2","Hyvinvointivaltio tarjoaa maksuttoman koulutuksen.","The welfare state provides free education."],
["verotus","taxation","pol","B2","Verotus on Suomessa progressiivista.","Taxation in Finland is progressive."],
["mielenosoitus","demonstration, protest","pol","B2","Torilla järjestettiin mielenosoitus.","A demonstration was held in the square."],
["keskustelu","discussion, debate","pol","B2","Aiheesta käydään vilkasta keskustelua.","There's lively debate on the topic."],
["vaikuttaa","to influence; to seem","pol","B2","Media vaikuttaa mielipiteisiimme.","The media influences our opinions."],
["tiedotusväline","media outlet","pol","B2","Tiedotusvälineet kertoivat asiasta laajasti.","The media reported on it widely."],
["lainsäädäntö","legislation","pol","B2","Lainsäädäntöä uudistetaan parhaillaan.","The legislation is currently being reformed."],
["maahanmuutto","immigration","pol","B2","Maahanmuutto on lisääntynyt.","Immigration has increased."],
["kotoutuminen","integration (of immigrants)","pol","B2","Kielitaito auttaa kotoutumisessa.","Language skills help with integration."],
["vähemmistö","minority","pol","B2","Saamelaiset ovat alkuperäiskansa ja vähemmistö.","The Sámi are an indigenous people and a minority."],
["enemmistö","majority","pol","B2","Enemmistö kannatti ehdotusta.","The majority supported the proposal."],
["kannattaa","to support; to be worth it","pol","B2","Kannatan ehdotusta.","I support the proposal."],
["vastustaa","to oppose","pol","B2","Moni vastusti päätöstä.","Many opposed the decision."],
["ilmasto","climate","env","B2","Ilmasto lämpenee nopeasti.","The climate is warming fast."],
["ilmastonmuutos","climate change","env","B2","Ilmastonmuutos vaikuttaa koko maapalloon.","Climate change affects the whole planet."],
["ympäristö","environment","env","B2","Meidän pitää suojella ympäristöä.","We must protect the environment."],
["päästö","emission","env","B2","Päästöt ovat kasvaneet.","Emissions have grown."],
["kestävä","sustainable; durable","env","B2","Etsimme kestäviä ratkaisuja.","We're looking for sustainable solutions."],
["uusiutuva","renewable","env","B2","Tuulivoima on uusiutuvaa energiaa.","Wind power is renewable energy."],
["kierrättää","to recycle","env","B2","Kierrätämme pahvin ja lasin.","We recycle cardboard and glass."],
["jäte","waste","env","B2","Biojäte laitetaan ruskeaan astiaan.","Bio-waste goes in the brown bin."],
["luonnonvara","natural resource","env","B2","Puhdas vesi on arvokas luonnonvara.","Clean water is a valuable natural resource."],
["tutkimus","research, study","env","B2","Tutkimuksen mukaan uni parantaa muistia.","According to research, sleep improves memory."],
["tutkija","researcher","env","B2","Tutkijat julkaisivat uudet tulokset.","The researchers published new results."],
["tulos","result","env","B2","Tulokset olivat yllättäviä.","The results were surprising."],
["kokeilu","experiment, trial","env","B2","Kokeilu kesti kaksi vuotta.","The trial lasted two years."],
["todiste","evidence, proof","env","B2","Todisteita ei löytynyt.","No evidence was found."],
["väite","claim","env","B2","Väite ei pidä paikkaansa.","The claim isn't true."],
["laji","species; kind; sport","env","B2","Monet lajit ovat uhanalaisia.","Many species are endangered."],
["uhanalainen","endangered","env","B2","Saimaannorppa on uhanalainen.","The Saimaa ringed seal is endangered."],
["monimuotoisuus","diversity","env","B2","Luonnon monimuotoisuus vähenee.","Biodiversity is declining."],
["energia","energy","env","B2","Energian hinta nousi.","The price of energy rose."],
["sähkö","electricity","env","B2","Sähkö on kallista talvella.","Electricity is expensive in winter."],
["talous","economy; household","eco","B2","Talous kasvaa hitaasti.","The economy is growing slowly."],
["taantuma","recession","eco","B2","Maa on taantumassa.","The country is in recession."],
["työttömyys","unemployment","eco","B2","Työttömyys laski viime vuonna.","Unemployment fell last year."],
["palkka","salary, wage","eco","B2","Palkka maksetaan kuun lopussa.","Salary is paid at the end of the month."],
["työnantaja","employer","eco","B2","Työnantaja maksaa matkakulut.","The employer pays travel costs."],
["työntekijä","employee","eco","B2","Yrityksessä on sata työntekijää.","The company has a hundred employees."],
["yritys","company; attempt","eco","B2","Hän perusti oman yrityksen.","She founded her own company."],
["yrittäjä","entrepreneur","eco","B2","Yrittäjänä työpäivät ovat pitkiä.","As an entrepreneur, the days are long."],
["sopimus","contract, agreement","eco","B2","Allekirjoita sopimus tähän.","Sign the contract here."],
["neuvotella","to negotiate","eco","B2","Liitot neuvottelevat palkoista.","The unions are negotiating wages."],
["ammattiliitto","trade union","eco","B2","Kuulun ammattiliittoon.","I belong to a trade union."],
["lomautus","temporary layoff","eco","B2","Tehtaalla alkoi lomautus.","Temporary layoffs began at the factory."],
["irtisanoa","to dismiss; to terminate","eco","B2","Hänet irtisanottiin.","He was dismissed."],
["eläke","pension","eco","B2","Isä jäi eläkkeelle viime vuonna.","Dad retired last year."],
["kilpailu","competition","eco","B2","Kilpailu alalla on kovaa.","Competition in the field is tough."],
["kehitys","development","eco","B2","Teknologian kehitys on nopeaa.","Technological development is fast."],
["kasvu","growth","eco","B2","Talouden kasvu hidastui.","Economic growth slowed."],
["kustannus","cost","eco","B2","Kustannukset nousivat.","The costs rose."],
["etätyö","remote work","eco","B2","Teen etätyötä kaksi päivää viikossa.","I work remotely two days a week."],
["työehtosopimus","collective agreement","eco","B2","Työehtosopimus määrää vähimmäispalkan.","The collective agreement sets the minimum wage."],
["edellyttää","to require, presuppose","verb2","B2","Työ edellyttää hyvää suomen kielen taitoa.","The job requires good Finnish."],
["korostaa","to emphasise","verb2","B2","Opettaja korosti ääntämisen merkitystä.","The teacher stressed the importance of pronunciation."],
["todeta","to state, note","verb2","B2","Raportissa todetaan, että hinnat nousevat.","The report states that prices will rise."],
["osoittaa","to show; to point","verb2","B2","Tutkimus osoittaa, että liikunta auttaa.","The study shows that exercise helps."],
["aiheuttaa","to cause","verb2","B2","Myrsky aiheutti sähkökatkoja.","The storm caused power cuts."],
["johtua","to be due to","verb2","B2","Viivästys johtui lumesta.","The delay was due to snow."],
["ilmetä","to come to light","verb2","B2","Ongelmia ilmeni heti alussa.","Problems emerged right at the start."],
["pyrkiä","to strive, aim","verb2","B2","Pyrimme parempaan palveluun.","We aim for better service."],
["välttää","to avoid","verb2","B2","Yritä välttää kiirettä.","Try to avoid rushing."],
["hyödyntää","to make use of","verb2","B2","Voimme hyödyntää vanhaa aineistoa.","We can make use of the old material."],
["edistää","to promote, further","verb2","B2","Liikunta edistää terveyttä.","Exercise promotes health."],
["estää","to prevent","verb2","B2","Rokote estää taudin.","The vaccine prevents the disease."],
["huolehtia","to take care of","verb2","B2","Huolehdin lapsista viikonloppuna.","I take care of the children at the weekend."],
["arvioida","to evaluate, estimate","verb2","B2","Arvioimme tulokset ensi viikolla.","We'll evaluate the results next week."],
["perustella","to justify, give reasons","verb2","B2","Perustele vastauksesi.","Justify your answer."],
["ehdottaa","to suggest","verb2","B2","Ehdotan, että pidämme tauon.","I suggest we take a break."],
["myöntää","to admit; to grant","verb2","B2","Hän myönsi virheensä.","He admitted his mistake."],
["kieltäytyä","to refuse","verb2","B2","Hän kieltäytyi tarjouksesta.","She turned down the offer."],
["selviytyä","to cope, survive","verb2","B2","Selviydyin kokeesta hyvin.","I got through the exam well."],
["tottua","to get used to","verb2","B2","Totuin pimeyteen nopeasti.","I got used to the darkness quickly."],
["käsite","concept","acad","C1","Käsite on vaikea määritellä.","The concept is hard to define."],
["määritelmä","definition","acad","C1","Sanan määritelmä löytyy sanakirjasta.","The word's definition is in the dictionary."],
["näkökulma","perspective","acad","C1","Asiaa voi katsoa monesta näkökulmasta.","You can look at it from many perspectives."],
["lähtökohta","starting point","acad","C1","Tutkimuksen lähtökohta on selvä.","The study's starting point is clear."],
["johtopäätös","conclusion","acad","C1","Mihin johtopäätökseen päädyit?","What conclusion did you reach?"],
["olettamus","assumption","acad","C1","Olettamus osoittautui vääräksi.","The assumption turned out to be wrong."],
["merkitys","meaning, significance","acad","C1","Sanalla on monta merkitystä.","The word has many meanings."],
["ilmiö","phenomenon","acad","C1","Revontulet ovat kiehtova ilmiö.","The northern lights are a fascinating phenomenon."],
["tekijä","factor; maker; author","acad","C1","Monet tekijät vaikuttavat tulokseen.","Many factors affect the result."],
["vaikutus","effect, impact","acad","C1","Päätöksellä on suuri vaikutus.","The decision has a big impact."],
["suhde","relationship; ratio","acad","C1","Hinnan ja laadun suhde on hyvä.","The price–quality ratio is good."],
["rakenne","structure","acad","C1","Lauseen rakenne on monimutkainen.","The sentence structure is complex."],
["menetelmä","method","acad","C1","Käytimme laadullista menetelmää.","We used a qualitative method."],
["aineisto","data, material","acad","C1","Aineisto kerättiin haastatteluilla.","The data was collected through interviews."],
["lähde","source; spring","acad","C1","Mainitse aina lähteet.","Always cite your sources."],
["viittaus","reference","acad","C1","Tekstissä on paljon viittauksia.","The text has many references."],
["tiivistelmä","abstract, summary","acad","C1","Lue ensin tiivistelmä.","Read the abstract first."],
["perusteellinen","thorough","acad","C1","Teimme perusteellisen selvityksen.","We did a thorough review."],
["ilmeinen","obvious","acad","C1","Ratkaisu oli ilmeinen.","The solution was obvious."],
["olennainen","essential","acad","C1","Keskity olennaiseen.","Focus on what's essential."],
["keskeinen","central, key","acad","C1","Keskeinen kysymys on rahoitus.","The key question is funding."],
["vastaava","corresponding; equivalent","acad","C1","Vastaava tutkimus tehtiin Ruotsissa.","A corresponding study was done in Sweden."],
["yleistää","to generalise","acad","C1","Tuloksia ei voi yleistää.","The results can't be generalised."],
["tarkastella","to examine","acad","C1","Tarkastelemme aihetta kolmesta näkökulmasta.","We examine the topic from three angles."],
["analysoida","to analyse","acad","C1","Analysoimme aineiston huolellisesti.","We analysed the data carefully."],
["laki","law","law","C1","Laki tulee voimaan ensi vuonna.","The law comes into force next year."],
["asetus","decree, regulation","law","C1","Asetus annettiin keväällä.","The decree was issued in spring."],
["oikeus","right; court","law","C1","Sinulla on oikeus tulkkiin.","You have the right to an interpreter."],
["velvollisuus","duty, obligation","law","C1","Veronmaksu on kansalaisen velvollisuus.","Paying tax is a citizen's duty."],
["viranomainen","authority, official","law","C1","Ota yhteyttä viranomaiseen.","Contact the authority."],
["hakemus","application","law","C1","Hakemus käsitellään kuukauden kuluessa.","The application is processed within a month."],
["lupa","permit, permission","law","C1","Siihen tarvitaan lupa.","You need a permit for that."],
["oleskelulupa","residence permit","law","C1","Oleskelulupa on voimassa vuoden.","The residence permit is valid for a year."],
["valittaa","to appeal; to complain","law","C1","Päätöksestä voi valittaa hallinto-oikeuteen.","The decision can be appealed to the administrative court."],
["voimassa","valid, in force","law","C1","Passi on voimassa vuoteen 2030.","The passport is valid until 2030."],
["määräaika","deadline; fixed term","law","C1","Määräaika päättyy perjantaina.","The deadline ends on Friday."],
["liite","attachment, appendix","law","C1","Lähetä todistus liitteenä.","Send the certificate as an attachment."],
["allekirjoitus","signature","law","C1","Lomakkeesta puuttuu allekirjoitus.","The form is missing a signature."],
["todistus","certificate","law","C1","Tarvitset työtodistuksen.","You need a reference from your employer."],
["kuluessa","within (a period)","law","C1","Vastaus annetaan kahden viikon kuluessa.","A reply is given within two weeks."],
["mennessä","by (a time)","law","C1","Palauta lomake perjantaihin mennessä.","Return the form by Friday."],
["nojalla","by virtue of","law","C1","Lain nojalla sinulla on oikeus tukeen.","Under the law you're entitled to support."],
["perusteella","on the basis of","law","C1","Valinta tehdään haastattelun perusteella.","The choice is made on the basis of the interview."],
["koskea","to concern; to touch","law","C1","Muutos koskee kaikkia asukkaita.","The change concerns all residents."],
["toistaiseksi","for now; until further notice","law","C1","Sopimus on voimassa toistaiseksi.","The contract is valid until further notice."],
["tosin","admittedly","nuance","C1","Hinta on tosin korkea.","Admittedly, the price is high."],
["ilmeisesti","apparently","nuance","C1","Hän on ilmeisesti sairas.","He's apparently ill."],
["nähtävästi","evidently","nuance","C1","Bussi on nähtävästi myöhässä.","The bus is evidently late."],
["oikeastaan","actually","nuance","C1","Oikeastaan en halua lähteä.","Actually, I don't want to go."],
["lähinnä","mainly, mostly","nuance","C1","Puhun töissä lähinnä englantia.","At work I mostly speak English."],
["suorastaan","downright","nuance","C1","Se oli suorastaan mahdotonta.","It was downright impossible."],
["jokseenkin","somewhat","nuance","C1","Olen jokseenkin samaa mieltä.","I somewhat agree."],
["kenties","perhaps","nuance","C1","Kenties ensi vuonna.","Perhaps next year."],
["väistämättä","inevitably","nuance","C1","Muutos tulee väistämättä.","Change will inevitably come."],
["nimenomaan","specifically","nuance","C1","Tarkoitin nimenomaan tätä.","I meant this specifically."],
["ylipäätään","at all; in general","nuance","C1","Onko tästä ylipäätään hyötyä?","Is this of any use at all?"],
["sinänsä","as such, in itself","nuance","C1","Idea on sinänsä hyvä.","The idea is good in itself."],
["vastahakoinen","reluctant","nuance","C1","Hän oli vastahakoinen muuttamaan.","He was reluctant to move."],
["hienovarainen","subtle, tactful","nuance","C1","Hän antoi hienovaraisen vihjeen.","She gave a subtle hint."],
["ristiriitainen","contradictory, mixed","nuance","C1","Minulla on ristiriitaisia tunteita.","I have mixed feelings."],
["kiistanalainen","controversial","nuance","C1","Aihe on kiistanalainen.","The topic is controversial."],
["myönteinen","positive","nuance","C1","Palaute oli myönteistä.","The feedback was positive."],
["kielteinen","negative","nuance","C1","Vastaus oli kielteinen.","The answer was negative."],
["ehdoton","absolute, unconditional","nuance","C1","Se on ehdoton edellytys.","It's an absolute requirement."],
["kaiho","longing, wistfulness","lit","C2","Hänen äänessään oli kaihoa.","There was longing in her voice."],
["haikea","wistful, bittersweet","lit","C2","Lähtö oli haikea.","The parting was bittersweet."],
["hämärä","dusk; dim","lit","C2","Hämärä laskeutui järven ylle.","Dusk fell over the lake."],
["kaamos","polar night","lit","C2","Kaamos kestää Lapissa viikkoja.","The polar night lasts weeks in Lapland."],
["ruska","autumn colours","lit","C2","Ruska on kauneimmillaan syyskuussa.","Autumn colour is at its best in September."],
["sisu","grit, perseverance","lit","C2","Siihen tarvitaan sisua.","That takes grit."],
["vaeltaa","to wander, hike","lit","C2","Vaelsimme tunturissa viikon.","We hiked the fells for a week."],
["kuiskata","to whisper","lit","C2","Hän kuiskasi jotain korvaani.","She whispered something in my ear."],
["välkehtiä","to glitter, shimmer","lit","C2","Järvi välkehti auringossa.","The lake shimmered in the sun."],
["humista","to rustle, murmur","lit","C2","Mänty humisee tuulessa.","The pine murmurs in the wind."],
["hiljaisuus","silence","lit","C2","Metsän hiljaisuus rauhoitti.","The silence of the forest was calming."],
["muisto","memory (of something)","lit","C2","Minulla on siitä kaunis muisto.","I have a lovely memory of it."],
["kohtalo","fate","lit","C2","Kohtalo toi heidät yhteen.","Fate brought them together."],
["ikuinen","eternal","lit","C2","Se on ikuinen kysymys.","It's an eternal question."],
["autio","deserted","lit","C2","Kylä oli autio.","The village was deserted."],
["kaukainen","distant","lit","C2","Kaukainen ääni kantautui järveltä.","A distant sound carried from the lake."],
["tuskin","hardly","lit","C2","Tuskin hän enää tulee.","He's hardly coming now."],
["alati","constantly (literary)","lit","C2","Maailma muuttuu alati.","The world changes constantly."],
["vanhastaan","traditionally, of old","lit","C2","Juhannusta on vanhastaan juhlittu kokolla.","Midsummer has traditionally been celebrated with a bonfire."],
["sanoinkuvaamaton","indescribable","lit","C2","Näky oli sanoinkuvaamaton.","The sight was indescribable."]
];
const VOC = V.map(([fi, en, t, lvl, exf, exe]) => ({ fi, en, t, lvl, exf, exe }));

/* ================= graded readers ================= */
const READERS = [
{ id: "r-a1-paiva", lvl: "A1", t: "Minun päiväni", te: "My day",
  text: ["Minä olen Sara. Asun Espoossa pienessä asunnossa. Herään joka aamu kello seitsemän.", "Ensin juon kahvia ja syön leipää. Sitten menen bussilla töihin. Työpaikka on Helsingissä.", "Olen töissä kahdeksasta neljään. Iltapäivällä menen kauppaan. Ostan maitoa, juustoa ja omenoita.", "Illalla teen ruokaa ja soitan äidille. Äiti asuu Tampereella. Kello kymmenen menen nukkumaan."],
  gloss: { herään: "I wake up", ensin: "first", sitten: "then", työpaikka: "workplace", iltapäivällä: "in the afternoon", omenoita: "apples (some)", soitan: "I call", nukkumaan: "to sleep", asunnossa: "in a flat", kahdeksasta: "from eight", neljään: "until four" },
  qs: [{ q: "Missä Sara asuu?", opts: ["Espoossa", "Tampereella", "Helsingissä"], a: 0 }, { q: "Miten Sara menee töihin?", opts: ["Bussilla", "Autolla", "Junalla"], a: 0 }, { q: "Kenelle Sara soittaa illalla?", opts: ["Äidille", "Ystävälle", "Isälle"], a: 0 }] },
{ id: "r-a2-mokki", lvl: "A2", t: "Kesämökillä", te: "At the summer cottage",
  text: ["Viime kesänä vietimme kaksi viikkoa mökillä Saimaan rannalla. Mökki on vanha, mutta siellä on kaikki, mitä tarvitsemme: sauna, laituri ja pieni vene.", "Ensimmäisenä päivänä satoi koko päivän. Pelasimme korttia ja luimme kirjoja. Illalla lämmitimme saunan, ja sen jälkeen uimme järvessä, vaikka vesi oli vielä kylmää.", "Toisella viikolla sää oli lämmin ja aurinkoinen. Kävimme metsässä poimimassa mustikoita, ja isä kalasti joka aamu. Hän sai kolme haukea ja monta ahventa.", "Juhannuksena naapurit tulivat kylään. Grillasimme makkaraa, ja lapset leikkivät rannalla myöhään yöhön, koska yöllä ei tullut pimeää."],
  gloss: { vietimme: "we spent", rannalla: "on the shore", laituri: "jetty", vene: "boat", satoi: "it rained", lämmitimme: "we heated", uimme: "we swam", poimimassa: "picking", mustikoita: "blueberries", kalasti: "fished", haukea: "pike", ahventa: "perch", kylään: "to visit", pimeää: "dark", juhannuksena: "at Midsummer", vaikka: "although" },
  qs: [{ q: "Millainen sää oli ensimmäisenä päivänä?", opts: ["Sateinen", "Aurinkoinen", "Tuulinen"], a: 0 }, { q: "Mitä isä teki aamuisin?", opts: ["Kalasti", "Poimi mustikoita", "Lämmitti saunan"], a: 0 }, { q: "Miksi lapset leikkivät myöhään?", opts: ["Koska yöllä ei tullut pimeää", "Koska he eivät olleet väsyneitä", "Koska naapurit lähtivät"], a: 0 }] },
{ id: "r-b1-tyo", lvl: "B1", t: "Ensimmäinen työviikko", te: "The first week at work",
  text: ["Aloitin uudessa työpaikassa maanantaina. Olin jännittänyt ensimmäistä päivää koko viikonlopun, mutta turhaan. Esihenkilöni Mikko otti minut vastaan aulassa ja esitteli minut tiimille.", "Ensimmäiset päivät kuluivat perehdytyksessä. Opin käyttämään yrityksen järjestelmiä ja tutustuin työkavereihin kahvitauoilla. Suomalaisessa työpaikassa kahvitauko on tärkeä hetki: silloin puhutaan kaikesta muusta kuin työstä.", "Keskiviikkona minulla oli ensimmäinen palaveri suomeksi. Ymmärsin noin puolet, mutta kukaan ei tuntunut välittävän siitä. Kollega lupasi lähettää minulle muistion jälkeenpäin.", "Perjantaina Mikko kysyi, miltä ensimmäinen viikko oli tuntunut. Vastasin rehellisesti, että olin väsynyt mutta tyytyväinen. Hän nauroi ja sanoi, että juuri niin kuuluukin olla."],
  gloss: { jännittänyt: "been nervous about", turhaan: "in vain", esihenkilöni: "my supervisor", otti: "took", vastaan: "(received)", aulassa: "in the lobby", esitteli: "introduced", kuluivat: "passed", perehdytyksessä: "in orientation", järjestelmiä: "systems", palaveri: "meeting", välittävän: "to care", muistion: "minutes, memo", jälkeenpäin: "afterwards", rehellisesti: "honestly", tyytyväinen: "satisfied", kuuluukin: "is supposed to" },
  qs: [{ q: "Kuka otti kertojan vastaan?", opts: ["Esihenkilö Mikko", "Kollega", "Asiakas"], a: 0 }, { q: "Mistä kahvitauolla puhutaan?", opts: ["Kaikesta muusta kuin työstä", "Työasioista", "Palkasta"], a: 0 }, { q: "Miltä viikko tuntui kertojasta?", opts: ["Väsyttävältä mutta hyvältä", "Liian helpolta", "Pelottavalta"], a: 0 }] },
{ id: "r-b1-sauna", lvl: "B1", t: "Sauna on pyhä paikka", te: "The sauna is a sacred place",
  text: ["Suomessa on arviolta kolme miljoonaa saunaa, eli melkein yksi jokaista kahta asukasta kohti. Saunoja on kerrostaloissa, mökeillä, työpaikoilla ja jopa eduskuntatalossa.", "Saunassa istutaan lauteilla, ja kiukaalle heitetään vettä. Silloin nousee löyly, kuuma höyry, joka tuntuu iholla. Kesällä saunaan viedään usein vihta eli koivunoksista tehty kimppu, jolla vihdotaan selkää.", "Saunassa ei ole tapana puhua kovaäänisesti tai kiirehtiä. Moni suomalainen sanoo, että saunassa ajatukset selkiytyvät ja stressi katoaa. Vanhan sanonnan mukaan saunassa ollaan kuin kirkossa.", "Suomalainen saunaperinne lisättiin Unescon aineettoman kulttuuriperinnön luetteloon vuonna 2020."],
  gloss: { arviolta: "approximately", kohti: "per", lauteilla: "on the sauna benches", kiukaalle: "onto the stove", löyly: "sauna steam", höyry: "vapour", vihta: "bath whisk", koivunoksista: "from birch twigs", kimppu: "bundle", vihdotaan: "one whisks", tapana: "the custom", kovaäänisesti: "loudly", kiirehtiä: "to hurry", selkiytyvät: "become clear", sanonnan: "saying", aineettoman: "intangible", perinne: "tradition" },
  qs: [{ q: "Montako saunaa Suomessa on arviolta?", opts: ["Kolme miljoonaa", "Kolmesataatuhatta", "Kolmekymmentä miljoonaa"], a: 0 }, { q: "Mitä löyly on?", opts: ["Kiukaasta nouseva kuuma höyry", "Koivunoksista tehty kimppu", "Saunan penkki"], a: 0 }, { q: "Milloin saunaperinne lisättiin Unescon luetteloon?", opts: ["2020", "2010", "1920"], a: 0 }] },
{ id: "r-b2-eta", lvl: "B2", t: "Etätyö muuttaa kaupunkeja", te: "Remote work is changing cities",
  text: ["Koronapandemian jälkeen etätyöstä on tullut monelle suomalaiselle pysyvä osa arkea. Tilastojen mukaan lähes kolmannes palkansaajista tekee ainakin osan työstään kotoa käsin.", "Muutos näkyy kaupunkien keskustoissa. Toimistotiloja on jäänyt tyhjilleen, ja lounasravintolat kertovat asiakasmäärien vähentyneen. Samaan aikaan pienemmät kaupungit ja maaseutu ovat houkutelleet muuttajia, jotka eivät enää tarvitse päivittäistä työmatkaa.", "Asiantuntijoiden mielestä etätyöllä on sekä etuja että haittoja. Työntekijät säästävät aikaa ja rahaa, mutta yhteisöllisyys kärsii, kun kollegat näkevät toisiaan harvoin. Erityisesti nuorten työntekijöiden arvellaan menettävän mahdollisuuden oppia kokeneemmilta kollegoilta.", "Monet yritykset ovatkin siirtyneet hybridimalliin, jossa toimistolla käydään esimerkiksi kahtena päivänä viikossa. Tasapainon löytäminen vaatii kuitenkin jatkuvaa keskustelua työnantajien ja työntekijöiden välillä."],
  gloss: { pysyvä: "permanent", arkea: "everyday life", kolmannes: "a third", palkansaajista: "of wage earners", käsin: "(from home)", tyhjilleen: "empty", vähentyneen: "had decreased (reported)", maaseutu: "countryside", houkutelleet: "attracted", asiantuntijoiden: "experts'", etuja: "advantages", haittoja: "disadvantages", yhteisöllisyys: "community spirit", kärsii: "suffers", arvellaan: "it is thought", menettävän: "lose (reported)", kokeneemmilta: "from more experienced", siirtyneet: "moved over", tasapainon: "balance", jatkuvaa: "continuous" },
  qs: [{ q: "Kuinka moni palkansaaja tekee osan työstä kotona?", opts: ["Lähes kolmannes", "Puolet", "Kymmenesosa"], a: 0 }, { q: "Mikä on etätyön haitta tekstin mukaan?", opts: ["Yhteisöllisyys kärsii", "Työmatkat pitenevät", "Palkat laskevat"], a: 0 }, { q: "Mitä hybridimalli tarkoittaa?", opts: ["Toimistolla käydään osan viikosta", "Kaikki työskentelevät kotona", "Työtä tehdään vain iltaisin"], a: 0 }] },
{ id: "r-b2-joka", lvl: "B2", t: "Jokamiehenoikeudet", te: "Everyman's rights",
  text: ["Suomessa jokaisella on oikeus liikkua luonnossa riippumatta siitä, kuka maan omistaa. Näitä oikeuksia kutsutaan jokamiehenoikeuksiksi, ja ne ovat olennainen osa suomalaista elämäntapaa.", "Jokamiehenoikeuksien nojalla saa kävellä, hiihtää ja pyöräillä luonnossa sekä yöpyä tilapäisesti muualla kuin pihapiirin läheisyydessä. Marjojen, sienten ja kukkien poimiminen on sallittua, kunhan kasvit eivät ole rauhoitettuja.", "Oikeuksiin liittyy kuitenkin myös velvollisuuksia. Luontoa ei saa vahingoittaa, eikä lintujen pesiä saa häiritä. Avotulen tekeminen ilman maanomistajan lupaa on kiellettyä, ja metsäpalovaroituksen aikana tulenteko on kokonaan kielletty.", "Ulkomailta tulevat ihmettelevät usein, että metsään voi mennä kysymättä keneltäkään lupaa. Suomalaisille se on itsestäänselvyys, josta pidetään tiukasti kiinni."],
  gloss: { liikkua: "to move about", riippumatta: "regardless", omistaa: "owns", kutsutaan: "are called", olennainen: "essential", nojalla: "by virtue of", yöpyä: "to stay overnight", tilapäisesti: "temporarily", pihapiirin: "of the yard", läheisyydessä: "near", sienten: "of mushrooms", sallittua: "allowed", kunhan: "as long as", rauhoitettuja: "protected", velvollisuuksia: "duties", vahingoittaa: "to damage", pesiä: "nests", häiritä: "to disturb", avotulen: "of an open fire", ihmettelevät: "wonder", kysymättä: "without asking", itsestäänselvyys: "a given", tiukasti: "firmly" },
  qs: [{ q: "Saako metsässä poimia marjoja?", opts: ["Kyllä, jos kasvit eivät ole rauhoitettuja", "Ei koskaan", "Vain maanomistajan luvalla"], a: 0 }, { q: "Mikä on kiellettyä ilman lupaa?", opts: ["Avotulen tekeminen", "Hiihtäminen", "Kävely"], a: 0 }, { q: "Mitä 'kysymättä' tarkoittaa?", opts: ["without asking", "after asking", "in order to ask"], a: 0 }] },
{ id: "r-c1-kieli", lvl: "C1", t: "Kieli ja identiteetti", te: "Language and identity",
  text: ["Kieli ei ole pelkkä viestinnän väline, vaan se on kiinteästi sidoksissa siihen, keitä olemme ja mihin yhteisöihin koemme kuuluvamme. Monikielisissä perheissä kasvaneet kertovat usein vaihtavansa paitsi kieltä myös persoonaa: suomeksi puhuessaan he saattavat kokea olevansa pidättyväisempiä, englanniksi suorasukaisempia.", "Tutkijoiden mukaan ilmiö ei ole pelkkää kuvitelmaa. Kieleen kytkeytyy kulttuurisia odotuksia siitä, miten kohteliaisuutta ilmaistaan, kuinka suoraan erimielisyydestä voi sanoa ja millaista huumoria pidetään sopivana. Uuden kielen oppiminen merkitsee siten myös uusien sosiaalisten sääntöjen omaksumista.", "Aikuisena kieltä opiskeleva saattaa kokea turhautumista, kun ajatukset ovat monimutkaisempia kuin ilmaisukeinot. Tämä vaihe on kuitenkin ohimenevä. Kun sanavarasto karttuu ja rakenteet automatisoituvat, puhuja alkaa vähitellen löytää kielestä oman äänensä.", "Kotoutumisen näkökulmasta on olennaista, ettei kielitaitoa nähdä pelkästään pääsylippuna työelämään. Yhtä tärkeää on se, että kielen kautta syntyy tunne osallisuudesta ja kuulumisesta."],
  gloss: { pelkkä: "mere", väline: "tool", kiinteästi: "closely", sidoksissa: "tied", kuuluvamme: "that we belong (reported)", monikielisissä: "multilingual", vaihtavansa: "that they switch", pidättyväisempiä: "more reserved", suorasukaisempia: "more direct", kuvitelmaa: "imagination", kytkeytyy: "is linked", odotuksia: "expectations", kohteliaisuutta: "politeness", erimielisyydestä: "about disagreement", omaksumista: "adopting", turhautumista: "frustration", ilmaisukeinot: "means of expression", ohimenevä: "passing", karttuu: "accumulates", vähitellen: "gradually", pääsylippuna: "as an entry ticket", osallisuudesta: "of inclusion", kuulumisesta: "of belonging" },
  qs: [{ q: "Mitä monikieliset kertovat kokevansa?", opts: ["Persoonan vaihtuvan kielen mukana", "Unohtavansa äidinkielen", "Puhuvansa aina englantia"], a: 0 }, { q: "Miksi aikuinen oppija turhautuu?", opts: ["Ajatukset ovat monimutkaisempia kuin ilmaisukeinot", "Kielioppi on liian helppoa", "Kukaan ei puhu hänelle"], a: 0 }, { q: "Mikä on tekstin mukaan yhtä tärkeää kuin työllistyminen?", opts: ["Osallisuuden ja kuulumisen tunne", "Hyvä ääntäminen", "Kansalaisuus"], a: 0 }] },
{ id: "r-c2-marras", lvl: "C2", t: "Marraskuu", te: "November (literary prose)",
  text: ["Marraskuu saapui niin kuin aina, kysymättä keneltäkään. Puut seisoivat paljain oksin, ja järven yllä leijui sumu, joka ei tuntunut koskaan nousevan. Valoa riitti tuskin muutamaksi tunniksi; iltapäivällä hämärä jo hiipi pihan poikki ikkunoiden alle.", "Vanha Aino istui keittiönsä pöydän ääressä kahvikuppeineen ja katseli tyhjää rantaa. Kesällä siellä oli ollut lasten naurua ja veneiden kolinaa, nyt vain tuulen huminaa rantakaislikossa. Hän oli ollut vähällä sytyttää kynttilän, mutta jätti sen sikseen. Pimeys ei häntä pelottanut; se oli vanha tuttava.", "Sanotaan, että marraskuu on vuoden raskain kuukausi, mutta Aino ei ollut koskaan ollut samaa mieltä. Hänelle se oli odottamisen aikaa, hiljainen kynnys ennen lunta. Kun ensimmäiset hiutaleet lopulta leijailisivat maahan, maailma muuttuisi yhdessä yössä valkoiseksi ja valoisaksi.", "Hän joi kahvinsa loppuun, nousi hitaasti ja huomasi hymyilevänsä. Talvi tulisi, niin kuin se oli aina tullut."],
  gloss: { paljain: "bare (instructive)", oksin: "with branches (instructive)", leijui: "hovered", sumu: "fog", tuskin: "hardly", hämärä: "dusk", hiipi: "crept", kahvikuppeineen: "with her coffee cup (comitative)", kolinaa: "clatter", huminaa: "rustling", rantakaislikossa: "in the shore reeds", vähällä: "close to", sikseen: "be (left it be)", tuttava: "acquaintance", raskain: "heaviest", kynnys: "threshold", hiutaleet: "flakes", leijailisivat: "would float", valoisaksi: "bright", hymyilevänsä: "that she was smiling" },
  qs: [{ q: "Miten Aino suhtautuu pimeyteen?", opts: ["Se on hänelle vanha tuttava", "Hän pelkää sitä", "Hän sytyttää kaikki valot"], a: 0 }, { q: "Mitä 'kahvikuppeineen' tarkoittaa?", opts: ["with her coffee cup", "without her coffee cup", "into the coffee cup"], a: 0 }, { q: "Mitä marraskuu on Ainolle?", opts: ["Odottamisen aikaa ennen lunta", "Vuoden raskain kuukausi", "Kesän jatkoa"], a: 0 }] }
];

return { grammar: G, vocab: VOC, readers: READERS };
})();
