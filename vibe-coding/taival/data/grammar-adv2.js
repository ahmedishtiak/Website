/* Taival: more B2 – C2 grammar chapters. Added to TV_ADV.grammar at load. */
(function () {
  const G = [];

  /* ================= B2 ================= */
  G.push({
    id: "relatiivilauseet", strand: "lauseet", lvl: "B2",
    tf: "Relatiivilauseet", te: "Relative clauses in full — joka and mikä",
    hf: "Kirja, jonka luin. Talo, jossa asun. Kaikki, mitä sanoit.", he: "kirja, jonka luin · talo, jossa asun · kaikki, mitä sanoit: joka takes every case, mikä has its own jobs.",
    tags: ["joka", "mikä", "relatiivipronomini"],
    body: [
      { k: "p", e: "A relative clause describes a noun: the book that I read, the house where I live. Finnish uses joka for almost all of these, and declines it in every case. Its number comes from the noun it refers to; its case comes from its job inside the relative clause." },
      { k: "box", tone: "key", f: "Luku tulee edeltävästä sanasta, sija omasta lauseesta.", e: "Number from the noun before it, case from its own clause: talo, jossa asun (I live in it → inessive); talot, joissa asumme (plural)." },
      { k: "table", ce: "joka in every case", head: ["Case", "Singular", "Plural", "Example"], rows: [
        [{ e: "nominative" }, "joka", "jotka", "mies, joka soitti"], [{ e: "genitive" }, "jonka", "joiden", "nainen, jonka auto on tuossa"], [{ e: "partitive" }, "jota", "joita", "kirja, jota luen"],
        [{ e: "inessive" }, "jossa", "joissa", "talo, jossa asun"], [{ e: "elative" }, "josta", "joista", "elokuva, josta pidin"], [{ e: "illative" }, "johon", "joihin", "kaupunki, johon muutin"],
        [{ e: "adessive" }, "jolla", "joilla", "ystävä, jolla on koira"], [{ e: "ablative" }, "jolta", "joilta", "opettaja, jolta kysyin"], [{ e: "allative" }, "jolle", "joille", "henkilö, jolle soitin"]
      ], ne: "A comma always comes before the relative clause, and after it too if the main clause continues: Kirja, jonka luin, oli hyvä." },
      { k: "h", e: "When to use mikä" },
      { k: "table", ce: "mikä instead of joka", head: ["Refers to", "Example", "Meaning"], rows: [
        [{ e: "a whole clause" }, "Hän tuli ajoissa, mikä yllätti kaikki.", "He came on time, which surprised everyone."], [{ e: "kaikki, se, jokin, ei mikään" }, "Kaikki, mitä sanoit, on totta.", "Everything you said is true."], [{ e: "a superlative" }, "Se on paras, mitä tiedän.", "It's the best (thing) I know."]
      ], ne: "In speech mikä is used much more widely (talo, mikä on tuolla), but in writing joka is the norm for nouns." },
      { k: "ex", items: [
        { f: "Kaupunki, johon muutin, on pieni.", e: "The town I moved to is small.", n: "muuttaa + illative → johon" },
        { f: "Ihmiset, joiden kanssa työskentelen, ovat mukavia.", e: "The people I work with are nice.", n: "kanssa needs the genitive → joiden kanssa" },
        { f: "Elokuva, josta pidin eniten, voitti palkinnon.", e: "The film I liked most won a prize.", n: "pitää + elative → josta" },
        { f: "Hän ei vastannut, mikä oli outoa.", e: "He didn't answer, which was strange.", n: "mikä refers to the whole clause" }
      ] }
    ],
    mf: "Sija omasta lauseesta, luku edeltävästä sanasta.", me: "Case from its own clause, number from the noun before it.",
    see: ["rektio", "konjunktiot", "lauseenvastikkeet"],
    drills: [
      { t: "mc", q: "Talo, ___ asun, on vanha.", opts: ["jossa", "joka", "johon"], a: 0, xe: "asua + inessive: I live in it → jossa." },
      { t: "mc", q: "Elokuva, ___ pidin, oli pitkä.", opts: ["josta", "jota", "jolle"], a: 0, xe: "pitää + elative → josta." },
      { t: "mc", q: "Kaikki, ___ sanoit, on totta.", opts: ["mitä", "jotka", "joka"], a: 0, xe: "After kaikki use mikä: mitä (partitive)." },
      { t: "type", q: "Ystävät, ___ kanssa matkustin, olivat iloisia. (joka, plural genitive)", a: ["joiden"], xe: "kanssa takes the genitive; plural → joiden." },
      { t: "mc", q: "Hän voitti, ___ ilahdutti kaikkia.", opts: ["mikä", "joka", "jota"], a: 0, xe: "The whole clause is referred to → mikä." },
      { t: "tf", q: "A relative clause is always separated by a comma.", a: true, xe: "Yes, always." }
    ]
  });

  G.push({
    id: "konditionaalin-perfekti", strand: "verbit", lvl: "B2",
    tf: "Konditionaalin perfekti", te: "The conditional perfect — what would have happened",
    hf: "Olisin tullut, jos olisin tiennyt.", he: "Olisin tullut, jos olisin tiennyt = I would have come if I had known.",
    tags: ["konditionaali", "perfekti", "kunpa"],
    body: [
      { k: "p", e: "To talk about something that didn't happen, Finnish combines the conditional of olla with the past participle: olisin tullut. Unlike English, Finnish uses the same form in both halves of the sentence: Olisin tullut, jos olisin tiennyt." },
      { k: "table", ce: "tulla in the conditional perfect", head: ["Person", "Positive", "Negative"], rows: [
        ["minä", "olisin tullut", "en olisi tullut"], ["sinä", "olisit tullut", "et olisi tullut"], ["hän", "olisi tullut", "ei olisi tullut"], ["me", "olisimme tulleet", "emme olisi tulleet"], ["te", "olisitte tulleet", "ette olisi tulleet"], ["he", "olisivat tulleet", "eivät olisi tulleet"], [{ e: "passive" }, "olisi tultu", "ei olisi tultu"]
      ], ne: "Plural subjects take the plural participle: me olisimme tulleet." },
      { k: "box", tone: "key", f: "Kummassakin lauseessa konditionaali: olisin + -nut, jos olisin + -nut.", e: "Use the conditional in both clauses: olisin + -nut … jos olisin + -nut. English uses 'had known' in the if-clause; Finnish does not." },
      { k: "h", e: "Regret and wishes" },
      { k: "table", ce: "Common patterns", head: ["Pattern", "Example", "Meaning"], rows: [
        ["olisi pitänyt + inf", "Minun olisi pitänyt soittaa.", "I should have called."], ["kunpa / jospa + cond. perf.", "Kunpa olisin lähtenyt aiemmin!", "If only I had left earlier!"], ["verb + -pa", "Olisitpa kertonut!", "If only you'd told me!"], ["ei olisi uskonut", "En olisi ikinä uskonut sitä.", "I'd never have believed it."]
      ] },
      { k: "ex", items: [
        { f: "Jos olisin tiennyt, olisin auttanut.", e: "If I had known, I would have helped.", n: "Conditional perfect in both clauses." },
        { f: "Meidän olisi pitänyt varata pöytä.", e: "We should have booked a table.", n: "Necessive: genitive + olisi pitänyt." },
        { f: "Kunpa olisin opiskellut enemmän!", e: "If only I had studied more!", n: "kunpa introduces a wish." },
        { f: "Talo olisi myyty, jos hinta olisi ollut alempi.", e: "The house would have been sold if the price had been lower.", n: "Passive: olisi myyty." }
      ] }
    ],
    mf: "Jos olisin, olisin.", me: "If I had, I would have: olisin in both halves.",
    see: ["konditionaali", "perfekti", "nesessiivilause"],
    drills: [
      { t: "mc", q: "'If I had known, I would have come.'", opts: ["Jos olisin tiennyt, olisin tullut.", "Jos tiesin, olisin tullut.", "Jos olin tiennyt, tulisin."], a: 0, xe: "Conditional perfect in both clauses." },
      { t: "type", q: "'I should have called': Minun olisi ___ soittaa.", a: ["pitänyt"], xe: "olisi pitänyt + basic infinitive." },
      { t: "mc", q: "Me ___ tulleet, jos olisimme voineet.", opts: ["olisimme", "olisin", "olisi"], a: 0, xe: "me → olisimme + plural participle." },
      { t: "trans", q: "Translate: If only you had told me!", a: ["olisitpa kertonut", "kunpa olisit kertonut", "olisitpa kertonut minulle", "kunpa olisit kertonut minulle"], xe: "Olisitpa kertonut! or Kunpa olisit kertonut!" },
      { t: "tf", q: "Finnish uses the plain past ('olin tiennyt') in the jos-clause, like English 'had known'.", a: false, xe: "No: jos olisin tiennyt, with the conditional." }
    ]
  });

  G.push({
    id: "nollapersoona", strand: "lauseet", lvl: "B2",
    tf: "Nollapersoona", te: "The zero person — 'you' and 'one' without a pronoun",
    hf: "Täällä ei saa tupakoida. Jos haluaa oppia, pitää harjoitella.", he: "Täällä ei saa tupakoida · Jos haluaa oppia, pitää harjoitella: a verb with no subject means 'anyone'.",
    tags: ["nollapersoona", "geneerinen", "passiivi"],
    body: [
      { k: "p", e: "Finnish often leaves the subject out entirely and puts the verb in the third person singular. The sentence then applies to anyone in that situation, like English 'you' or 'one': Täällä ei saa tupakoida = You can't smoke here. This is the zero person (nollapersoona)." },
      { k: "box", tone: "key", f: "Nollapersoona = 3. persoonan verbi ilman subjektia: koskee ketä tahansa.", e: "Zero person = a third-person verb with no subject. It means 'anyone in this situation', and the listener can include themselves." },
      { k: "table", ce: "Zero person, passive and spoken sinä", head: ["Form", "Example", "Feel"], rows: [
        [{ e: "zero person" }, "Saunassa tulee hiki.", "In the sauna you sweat (anyone does)."], [{ e: "passive" }, "Saunassa heitetään löylyä.", "In the sauna people throw steam (a known custom)."], [{ e: "spoken sinä" }, "Saunassa sä hikoilet.", "In the sauna you sweat (casual)."]
      ], ne: "The passive describes what people do as a group; the zero person describes what happens to anyone who is in the situation." },
      { k: "h", e: "Typical uses" },
      { k: "ex", items: [
        { f: "Jos haluaa oppia kieltä, pitää harjoitella joka päivä.", e: "If you want to learn a language, you have to practise every day.", n: "Zero person in both clauses." },
        { f: "Täältä näkee koko kaupungin.", e: "You can see the whole city from here.", n: "näkee = anyone can see" },
        { f: "Kun on väsynyt, ei jaksa ajatella.", e: "When you're tired, you can't think.", n: "on väsynyt with no subject" },
        { f: "Tähän pitää täyttää henkilötunnus.", e: "You have to fill in your personal ID here.", n: "pitää with no genitive subject" }
      ] },
      { k: "box", tone: "warn", f: "Älä lisää hän-pronominia: se muuttaa merkityksen.", e: "Don't add hän: Jos hän haluaa oppia means one specific person. The zero person must have no subject at all." }
    ],
    mf: "Ei subjektia, koskee kaikkia.", me: "No subject: it's about everyone.",
    see: ["passiivi", "nesessiivilause", "sanajarjestys"],
    drills: [
      { t: "mc", q: "'You can't smoke here' (general rule)", opts: ["Täällä ei saa tupakoida.", "Täällä hän ei saa tupakoida.", "Täällä et tupakoi."], a: 0, xe: "Zero person: no subject." },
      { t: "mc", q: "Which sentence is in the zero person?", opts: ["Kun on nälkä, syö mitä tahansa.", "Kun hänellä on nälkä, hän syö.", "Kun meillä on nälkä, syömme."], a: 0, xe: "No subject → zero person." },
      { t: "tf", q: "In the zero person the verb is in the third person plural.", a: false, xe: "It's third person singular: saa, näkee, pitää." },
      { t: "mc", q: "Täältä ___ koko järven. (one can see)", opts: ["näkee", "näkevät", "nähdään"], a: 0, xe: "Zero person: näkee." },
      { t: "trans", q: "Translate in the zero person: If you want to learn, you have to practise.", a: ["jos haluaa oppia, pitää harjoitella", "jos haluaa oppia, täytyy harjoitella", "jos haluaa oppia, on harjoiteltava"], xe: "Jos haluaa oppia, pitää harjoitella." }
    ]
  });

  G.push({
    id: "postpositiot", strand: "sijat", lvl: "B2",
    tf: "Postpositiot ja prepositiot", te: "Postpositions and prepositions",
    hf: "talon takana, ystävän kanssa, ennen joulua, ilman sokeria", he: "talon takana · ystävän kanssa · ennen joulua · ilman sokeria: which words come after, which come before, and which case they need.",
    tags: ["postpositio", "prepositio", "genetiivi", "partitiivi"],
    body: [
      { k: "p", e: "Finnish has words like English 'behind', 'with', 'before', but most of them come after the noun (postpositions) and take the genitive: talon takana = behind the house. A smaller group comes before the noun (prepositions) and usually takes the partitive: ennen joulua = before Christmas." },
      { k: "box", tone: "key", f: "Postpositio: genetiivi + sana. Prepositio: sana + partitiivi.", e: "Postposition: genitive + word (talon takana). Preposition: word + partitive (ilman sokeria)." },
      { k: "table", ce: "Common postpositions (+ genitive)", head: ["Word", "Meaning", "Example"], rows: [
        ["takana / taakse / takaa", "behind", "talon takana"], ["edessä / eteen / edestä", "in front of", "aseman edessä"], ["vieressä / viereen", "next to", "ikkunan vieressä"], ["alla / alle / alta", "under", "pöydän alla"],
        ["kanssa", "with (together)", "ystävän kanssa"], ["jälkeen", "after", "lounaan jälkeen"], ["takia / vuoksi", "because of", "sateen takia"], ["mukaan", "according to", "uutisten mukaan"], ["luona / luokse / luota", "at / to / from someone's place", "äidin luona"], ["aikana", "during", "kesän aikana"]
      ], ne: "Many postpositions come in local triplets like the local cases: takana (where), taakse (to where), takaa (from where)." },
      { k: "table", ce: "Common prepositions (+ partitive)", head: ["Word", "Meaning", "Example"], rows: [
        ["ennen", "before", "ennen joulua"], ["ilman", "without", "ilman sokeria"], ["kohti", "towards", "kohti kaupunkia"], ["pitkin", "along", "pitkin rantaa"], ["vastapäätä", "opposite", "vastapäätä asemaa"]
      ], ne: "Some can be both: vastapäätä asemaa or aseman vastapäätä." },
      { k: "box", tone: "tip", f: "Persoonapronominin kanssa käytä omistusliitettä: minun kanssani, takanani.", e: "With personal pronouns add a possessive suffix: minun kanssani (or just kanssani), hänen takanaan, meidän jälkeemme." },
      { k: "ex", items: [
        { f: "Odotan sinua aseman edessä.", e: "I'll wait for you in front of the station.", n: "aseman = genitive" },
        { f: "Juon kahvin aina ilman sokeria.", e: "I always drink coffee without sugar.", n: "ilman + partitive" },
        { f: "Peli peruttiin sateen vuoksi.", e: "The game was cancelled because of the rain.", n: "vuoksi + genitive" },
        { f: "Tule meidän luoksemme kylään!", e: "Come and visit us!", n: "luokse + genitive + possessive suffix" }
      ] }
    ],
    mf: "Perässä genetiivi, edessä partitiivi.", me: "After the noun: genitive. Before the noun: partitive.",
    see: ["genetiivi", "partitiivi", "omistusliitteet"],
    drills: [
      { t: "mc", q: "'behind the house'", opts: ["talon takana", "takana taloa", "talossa takana"], a: 0, xe: "Postposition with the genitive." },
      { t: "mc", q: "'without milk'", opts: ["ilman maitoa", "maidon ilman", "ilman maito"], a: 0, xe: "ilman + partitive." },
      { t: "type", q: "'before Christmas': ennen ___ (joulu)", a: ["joulua"], xe: "ennen + partitive." },
      { t: "mc", q: "'with me'", opts: ["minun kanssani", "minä kanssa", "kanssa minua"], a: 0, xe: "genitive + kanssa + possessive suffix." },
      { t: "mc", q: "Peli peruttiin ___ takia.", opts: ["sateen", "sadetta", "sateessa"], a: 0, xe: "takia takes the genitive." },
      { t: "tf", q: "Most Finnish adpositions are postpositions with the genitive.", a: true, xe: "Yes: takana, kanssa, jälkeen, takia …" }
    ]
  });

  /* ================= C1 ================= */
  G.push({
    id: "pitkat-attribuutit", strand: "laajennus", lvl: "C1",
    tf: "Pitkät attribuutit", te: "Long participle attributes — reading dense written Finnish",
    hf: "eilen illalla Helsingissä pidetyssä kokouksessa", he: "eilen illalla Helsingissä pidetyssä kokouksessa = in the meeting that was held in Helsinki last night.",
    tags: ["partisiippi", "attribuutti", "kirjakieli"],
    body: [
      { k: "p", e: "News and official texts love to pack a whole relative clause in front of a noun: eilen illalla Helsingissä pidetyssä kokouksessa. In English the information follows the noun ('the meeting held in Helsinki last night'); in Finnish it all comes first, ending in a participle that agrees with the noun." },
      { k: "box", tone: "key", f: "Lue lopusta alkuun: substantiivi → partisiippi → muut määreet.", e: "Read it back to front: find the noun, then the participle right before it, then everything else that modifies the participle." },
      { k: "table", ce: "Unpacking long attributes", head: ["Long attribute", "Same as a relative clause", "Participle"], rows: [
        ["nopeasti kasvava yritys", "yritys, joka kasvaa nopeasti", "-va (present active)"], ["ensi vuonna valmistuva rakennus", "rakennus, joka valmistuu ensi vuonna", "-va"], ["kolme vuotta Suomessa asunut opiskelija", "opiskelija, joka on asunut Suomessa kolme vuotta", "-nut (past active)"],
        ["eilen pidetty kokous", "kokous, joka pidettiin eilen", "-ttu (past passive)"], ["ensi viikolla käsiteltävä asia", "asia, joka käsitellään ensi viikolla", "-ttava (present passive)"], ["kunnan vuonna 2020 aloittama hanke", "hanke, jonka kunta aloitti vuonna 2020", "-ma (agent)"]
      ] },
      { k: "p", e: "The whole attribute agrees with the noun in case and number, so only the participle changes: eilen pidetty kokous → eilen pidetyssä kokouksessa → eilen pidetyt kokoukset." },
      { k: "box", tone: "tip", f: "Kirjoittaessa älä kasaa liikaa: kaksi tai kolme määrettä riittää.", e: "When you write, don't overload the attribute. Two or three modifiers are fine; beyond that a relative clause is kinder to the reader." },
      { k: "ex", items: [
        { f: "Lukuisten tutkimusten osoittama yhteys on kiistaton.", e: "The connection shown by numerous studies is undeniable.", n: "agent participle osoittama" },
        { f: "Viime vuonna voimaan tullut laki muutti käytäntöjä.", e: "The law that came into force last year changed practices.", n: "past active participle tullut" },
        { f: "Kokouksessa käsiteltävät asiat on lueteltu liitteessä.", e: "The matters to be discussed at the meeting are listed in the appendix.", n: "present passive participle käsiteltävät" }
      ] }
    ],
    mf: "Lopusta alkuun.", me: "Read it from the end.",
    see: ["partisiipit", "agenttipartisiippi", "kirjakieli-virkakieli"],
    drills: [
      { t: "mc", q: "'eilen pidetty kokous' means …", opts: ["the meeting that was held yesterday", "the meeting that will be held tomorrow", "the meeting holding yesterday"], a: 0, xe: "-ttu = past passive: was held." },
      { t: "mc", q: "'ensi vuonna valmistuva rakennus'", opts: ["the building that will be finished next year", "the building finished last year", "the building being built"], a: 0, xe: "-va + future time expression." },
      { t: "mc", q: "Unpack: 'kolme vuotta Suomessa asunut opiskelija'", opts: ["opiskelija, joka on asunut Suomessa kolme vuotta", "opiskelija, joka asuu Suomessa kolme vuotta", "opiskelija, jota asutettiin Suomeen"], a: 0, xe: "-nut = has lived." },
      { t: "type", q: "Inessive of 'eilen pidetty kokous': eilen ___ kokouksessa", a: ["pidetyssä"], xe: "The participle agrees: pidetyssä kokouksessa." },
      { t: "tf", q: "In a long attribute, the modifiers come after the noun.", a: false, xe: "Everything comes before the noun in Finnish." }
    ]
  });

  G.push({
    id: "paikallissijat-abstrakti", strand: "sijat", lvl: "C1",
    tf: "Paikallissijojen abstraktit käytöt", te: "Abstract uses of the local cases",
    hf: "pitää jostakin, tutustua johonkin, kysyä joltakin, olla flunssassa", he: "pitää jostakin · tutustua johonkin · kysyä joltakin · olla flunssassa: in, out, onto and off, used for feelings, states and relations.",
    tags: ["paikallissijat", "rektio", "abstrakti"],
    body: [
      { k: "p", e: "The six local cases are not only about places. Finnish uses the same 'where / from where / to where' logic for feelings, topics, states and relationships. Once you see the logic, many 'irregular' verb cases become predictable." },
      { k: "table", ce: "The logic behind abstract uses", head: ["Case", "Abstract idea", "Examples"], rows: [
        [{ e: "elative -sta" }, "source, topic", [["pitää jostakin","like"],["puhua jostakin",""],["kiinnostua jostakin",""],["unelmoida jostakin",""]]], [{ e: "illative -Vn" }, "goal, target", "tutustua johonkin, uskoa johonkin, rakastua johonkin, osallistua johonkin"],
        [{ e: "inessive -ssa" }, "state, situation", "olla flunssassa, olla pulassa, olla ajatuksissaan, olla töissä"], [{ e: "ablative -lta" }, "sensation; asking from", "näyttää joltakin, tuntua joltakin, maistua joltakin, kysyä joltakulta"],
        [{ e: "allative -lle" }, "recipient, direction of feeling", "soittaa jollekulle, nauraa jollekin, suuttua jollekulle"], [{ e: "adessive -lla" }, "means, state, time", "maksaa kortilla, olla lomalla, olla hyvällä tuulella"]
      ] },
      { k: "box", tone: "key", f: "Mistä? = lähde tai aihe. Mihin? = kohde. Missä? = tila.", e: "Elative = where it comes from or what it's about. Illative = where it's aimed. Inessive = the state you're in." },
      { k: "ex", items: [
        { f: "Kiinnostuin suomen kielestä jo lapsena.", e: "I became interested in Finnish as a child.", n: "kiinnostua + elative" },
        { f: "Tutustuin häneen kurssilla.", e: "I got to know him on a course.", n: "tutustua + illative" },
        { f: "Keitto maistuu valkosipulilta.", e: "The soup tastes of garlic.", n: "maistua + ablative" },
        { f: "Hän on tänään hyvällä tuulella.", e: "She's in a good mood today.", n: "adessive for a state" },
        { f: "Älä suutu minulle!", e: "Don't get angry with me!", n: "suuttua + allative" }
      ] },
      { k: "box", tone: "tip", e: "When you learn a new verb, learn its case with it: pitää + -sta, tutustua + -Vn. A good dictionary shows it as pitää jstak, tutustua jhk." }
    ],
    mf: "Mistä, mihin, missä — myös ajatuksissa.", me: "From, to, in: also in your head.",
    see: ["rektio", "paikallissijat", "sisapaikallissijat", "ulkopaikallissijat"],
    drills: [
      { t: "mc", q: "Pidän ___ (suklaa).", opts: ["suklaasta", "suklaaseen", "suklaalla"], a: 0, xe: "pitää + elative." },
      { t: "mc", q: "Tutustuin ___ (uusi kollega).", opts: ["uuteen kollegaan", "uudesta kollegasta", "uudella kollegalla"], a: 0, xe: "tutustua + illative." },
      { t: "mc", q: "Tämä näyttää ___ (hyvä).", opts: ["hyvältä", "hyvään", "hyvässä"], a: 0, xe: "näyttää + ablative." },
      { t: "type", q: "'I'm in a good mood': Olen hyvällä ___ (tuuli)", a: ["tuulella"], xe: "olla hyvällä tuulella (adessive)." },
      { t: "mc", q: "Älä naura ___ (minä)!", opts: ["minulle", "minusta", "minuun"], a: 0, xe: "nauraa + allative." },
      { t: "tf", q: "The elative often marks the topic of talk or feeling: puhua jostakin.", a: true, xe: "Yes." }
    ]
  });

  G.push({
    id: "partitiivi-syventava", strand: "sijat", lvl: "C1",
    tf: "Partitiivi syvemmin", te: "The partitive in depth — aspect, predicatives and quantity",
    hf: "Luin kirjaa / Luin kirjan · Kahvi on kuumaa · Kengät ovat mustat", he: "luin kirjaa / luin kirjan · kahvi on kuumaa · kengät ovat mustat: when the partitive is about time, matter or kind.",
    tags: ["partitiivi", "aspekti", "predikatiivi"],
    body: [
      { k: "p", e: "At A1 you learned that the partitive means 'some' or 'not all'. At C1 you need its finer jobs: it marks an unfinished action, a substance described by an adjective, and a member of a class." },
      { k: "table", ce: "Object: finished or not", head: ["Sentence", "Meaning", "Why"], rows: [
        ["Luin kirjan.", "I read the book (to the end).", "resultative: total object"], ["Luin kirjaa.", "I was reading the book.", "unfinished: partitive"], ["Rakastan sinua.", "I love you.", "verbs of emotion are never finished"], ["Odotan bussia.", "I'm waiting for the bus.", "process verbs: always partitive"]
      ], ne: "Always-partitive verbs include rakastaa, odottaa, auttaa, ajatella, etsiä, kiittää, pelätä and onnitella." },
      { k: "table", ce: "Predicatives", head: ["Sentence", "Meaning", "Why"], rows: [
        ["Kahvi on kuumaa.", "The coffee is hot.", "a substance (mass noun) → partitive"], ["Pulla on hyvä.", "The bun is good.", "a countable thing → nominative"], ["Kengät ovat mustat.", "The shoes are black.", "a set or pair → nominative plural"], ["Kengät ovat mustia.", "The shoes are black ones.", "a classification → partitive plural"]
      ] },
      { k: "box", tone: "key", f: "Partitiivi kertoo keskeneräisyydestä, ainemaisuudesta tai luokkaan kuulumisesta.", e: "The partitive signals one of three things: unfinished (luin kirjaa), substance (kahvi on kuumaa) or membership of a group (ne ovat mustia)." },
      { k: "ex", items: [
        { f: "Rakensimme taloa kaksi vuotta.", e: "We were building the house for two years.", n: "unfinished during that time" },
        { f: "Rakensimme talon kahdessa vuodessa.", e: "We built the house in two years.", n: "finished: total object" },
        { f: "Vesi on kylmää, mutta sauna on lämmin.", e: "The water is cold, but the sauna is warm.", n: "vesi = substance; sauna = a thing" },
        { f: "Nämä tomaatit ovat kotimaisia.", e: "These tomatoes are domestic ones.", n: "classification → partitive plural" }
      ] }
    ],
    mf: "Kesken, ainetta tai luokkaa.", me: "Unfinished, stuff, or kind: that's the partitive.",
    see: ["partitiivi", "akkusatiivi-objekti", "monikko"],
    drills: [
      { t: "mc", q: "'I was reading the book (not finished)'", opts: ["Luin kirjaa.", "Luin kirjan.", "Luin kirja."], a: 0, xe: "Unfinished → partitive." },
      { t: "mc", q: "Maito on ___ (kylmä).", opts: ["kylmää", "kylmä", "kylmän"], a: 0, xe: "Mass noun → partitive predicative." },
      { t: "mc", q: "Odotan ___ (juna).", opts: ["junaa", "junan", "juna"], a: 0, xe: "odottaa always takes the partitive." },
      { t: "mc", q: "'We built the house in a year.'", opts: ["Rakensimme talon vuodessa.", "Rakensimme taloa vuodessa.", "Rakensimme talo vuodessa."], a: 0, xe: "Finished result → total object." },
      { t: "tf", q: "'Kengät ovat mustia' classifies the shoes as black ones.", a: true, xe: "Yes: partitive plural classifies." }
    ]
  });

  G.push({
    id: "itse-refleksiivi", strand: "laajennus", lvl: "C1",
    tf: "Itse, refleksiivisyys ja toisiaan", te: "itse, reflexives and 'each other'",
    hf: "Pesin itseni. Hän kehui itseään. He auttavat toisiaan.", he: "pesin itseni · hän kehui itseään · he auttavat toisiaan: myself, yourself, each other.",
    tags: ["itse", "refleksiivi", "toisiaan"],
    body: [
      { k: "p", e: "itse does two jobs. As an emphasiser it means 'myself, in person': minä itse, itse presidentti. As a reflexive pronoun it declines and takes a possessive suffix: itseni (myself), itseään (himself, herself)." },
      { k: "table", ce: "itse as a reflexive", head: ["Person", "Total object", "Partitive", "Elative"], rows: [
        ["minä", "itseni", "itseäni", "itsestäni"], ["sinä", "itsesi", "itseäsi", "itsestäsi"], ["hän", "itsensä", "itseään", "itsestään"], ["me", "itsemme", "itseämme", "itsestämme"], ["te", "itsenne", "itseänne", "itsestänne"], ["he", "itsensä", "itseään", "itsestään"]
      ], ne: "Other cases follow the same pattern: itselleni (for myself), itseeni (into myself), itselläni (on myself)." },
      { k: "box", tone: "key", f: "itse + omistusliite viittaa subjektiin: hän kehui itseään.", e: "Reflexive itse needs a possessive suffix that matches the subject: Hän kehui itseään = He praised himself (not someone else)." },
      { k: "h", e: "Reciprocal: toinen toistaan, toisiaan" },
      { k: "p", e: "'Each other' is toisiaan (or more formally toinen toistaan), with the case the verb requires: He auttavat toisiaan (partitive), He puhuvat toisilleen (allative), He pitävät toisistaan (elative)." },
      { k: "ex", items: [
        { f: "Pidä huolta itsestäsi!", e: "Take care of yourself!", n: "pitää huolta + elative + -si" },
        { f: "Hän teki kaiken itse.", e: "She did everything herself.", n: "emphatic itse, no suffix" },
        { f: "Lapset leikkivät keskenään.", e: "The children are playing among themselves.", n: "keskenään = among themselves" },
        { f: "He eivät puhu toisilleen.", e: "They don't talk to each other.", n: "puhua + allative → toisilleen" }
      ] },
      { k: "box", tone: "spoken", e: "In speech itse is often itte: Mä tein sen itte. Pidä huolta ittestäs!" }
    ],
    mf: "Itse + pääte = itseensä päin.", me: "itse + suffix points back to the subject.",
    see: ["omistusliitteet", "persoonapronominit", "rektio"],
    drills: [
      { t: "mc", q: "'Take care of yourself!'", opts: ["Pidä huolta itsestäsi!", "Pidä huolta itse!", "Pidä huolta sinusta!"], a: 0, xe: "pitää huolta + elative + possessive." },
      { t: "type", q: "'He praised himself': Hän kehui ___ (itse, partitive)", a: ["itseään", "itseänsä"], xe: "itseään (or itseänsä)." },
      { t: "mc", q: "'They help each other.'", opts: ["He auttavat toisiaan.", "He auttavat itseään.", "He auttavat toisen."], a: 0, xe: "Reciprocal → toisiaan." },
      { t: "mc", q: "Tein sen ___ . (myself, emphatic)", opts: ["itse", "itseni", "itseäni"], a: 0, xe: "Emphatic itse has no suffix." },
      { t: "mc", q: "He pitävät ___ . (like each other)", opts: ["toisistaan", "toisiaan", "toisilleen"], a: 0, xe: "pitää + elative → toisistaan." }
    ]
  });

  /* ================= C2 ================= */
  G.push({
    id: "pilkku", strand: "laajennus", lvl: "C2",
    tf: "Pilkkusäännöt", te: "Comma rules — punctuation that Finns actually check",
    hf: "Sivulauseen eteen aina pilkku. Ja-sanan eteen yleensä ei.", he: "A comma always before a subordinate clause, usually none before ja: two rules cover most cases.",
    tags: ["pilkku", "välimerkit", "kirjoittaminen"],
    body: [
      { k: "p", e: "Finnish comma rules are grammatical, not about where you would pause. That makes them learnable: if you can recognise a clause, you know where the comma goes. At C2, and in the YKI upper level, misplaced commas are noticed." },
      { k: "box", tone: "key", f: "Pilkku erottaa lauseet toisistaan, paitsi kun ne liittyvät ja-, tai-, sekä- tai eli-sanalla.", e: "A comma separates clauses, except when two main clauses are joined by ja, tai, sekä or eli." },
      { k: "table", ce: "Comma or no comma", head: ["Situation", "Example", "Comma?"], rows: [
        [{ e: "before a subordinate clause" }, "Tiedän, että hän tulee.", { e: "yes, always" }], [{ e: "after a subordinate clause that comes first" }, "Kun tulin kotiin, söin.", { e: "yes" }], [{ e: "main clauses + mutta, vaan, sillä, joten" }, "Olin väsynyt, mutta jatkoin.", { e: "yes" }],
        [{ e: "main clauses + ja, tai" }, "Hän luki ja minä kirjoitin.", { e: "no" }], [{ e: "participial construction" }, "Tultuani kotiin söin.", { e: "no" }], [{ e: "kuin + a clause with a verb" }, "Se oli helpompaa, kuin olin luullut.", { e: "yes" }],
        [{ e: "kuin + a single word" }, "Hän on pidempi kuin minä.", { e: "no" }], [{ e: "address and interjection" }, "Hei, Matti, tule tänne!", { e: "yes" }]
      ] },
      { k: "box", tone: "warn", f: "Älä laita pilkkua subjektin ja verbin väliin.", e: "Never put a comma between a subject and its verb, however long the subject is: Kaikki kokouksessa olleet ihmiset (no comma) äänestivät." },
      { k: "ex", items: [
        { f: "Jos sataa, jäämme kotiin.", e: "If it rains, we'll stay at home.", n: "subordinate clause first → comma" },
        { f: "Hän sanoi, että hän tulee, mutta ei tullut.", e: "He said he'd come, but he didn't.", n: "comma before että and before mutta" },
        { f: "Join kahvia ja luin lehteä.", e: "I drank coffee and read the paper.", n: "ja joins → no comma" }
      ] }
    ],
    mf: "Sivulause saa aina pilkun.", me: "A subordinate clause always gets its comma.",
    see: ["konjunktiot", "relatiivilauseet", "lauseenvastikkeet"],
    drills: [
      { t: "mc", q: "Which is correct?", opts: ["Tiedän, että hän tulee.", "Tiedän että, hän tulee.", "Tiedän että hän tulee."], a: 0, xe: "Comma before että." },
      { t: "mc", q: "Which is correct?", opts: ["Hän luki ja minä kirjoitin.", "Hän luki, ja minä kirjoitin.", "Hän luki ja, minä kirjoitin."], a: 0, xe: "No comma before ja joining main clauses." },
      { t: "tf", q: "'Tultuani kotiin söin' needs a comma after kotiin.", a: false, xe: "Participial constructions don't take a comma." },
      { t: "mc", q: "Which is correct?", opts: ["Olin väsynyt, mutta jatkoin.", "Olin väsynyt mutta, jatkoin.", "Olin, väsynyt mutta jatkoin."], a: 0, xe: "Comma before mutta." },
      { t: "tf", q: "'Hän on pidempi kuin minä' needs a comma before kuin.", a: false, xe: "kuin + single word → no comma." }
    ]
  });

  G.push({
    id: "yhdyssanat", strand: "laajennus", lvl: "C2",
    tf: "Yhdyssanat ja yhdysmerkki", te: "Compound words and the hyphen",
    hf: "isoäiti ≠ iso äiti · linja-auto · EU-maa · kesä- ja talvivaatteet", he: "isoäiti ≠ iso äiti · linja-auto · EU-maa · kesä- ja talvivaatteet: one word, two words or a hyphen?",
    tags: ["yhdyssana", "yhdysmerkki", "oikeinkirjoitus"],
    body: [
      { k: "p", e: "Finnish writes compounds as one word, and spacing changes meaning: isoäiti is a grandmother, iso äiti is a big mother. Finns notice compound errors more than almost any other mistake, so this is worth getting right." },
      { k: "box", tone: "key", f: "Jos yhdistelmä on yksi käsite, se kirjoitetaan yhteen.", e: "If the combination names one concept, write it as one word: kirjakauppa, punaviini, työpaikka." },
      { k: "table", ce: "When to use a hyphen", head: ["Rule", "Examples"], rows: [
        [{ e: "the same vowel meets across the boundary" }, "linja-auto, palo-ovi, kirja-arvostelu"], [{ e: "abbreviations, numbers, symbols" }, "EU-maa, 5-vuotias, PDF-tiedosto"], [{ e: "a shared part is left out" }, "kesä- ja talvivaatteet, äidin- ja isänpuoleinen"], [{ e: "proper names as the first part" }, "Nokia-yhtiö, Suomi-kuva"]
      ] },
      { k: "table", ce: "Spacing changes meaning", head: ["One word", "Two words"], rows: [
        [["isoäiti","grandmother"], ["iso äiti","big mother"]], [["vanhapiika","spinster"], ["vanha piika","old maid-servant"]], [["pikkulapsi","infant"], ["pikku lapsi","a little child"]], [["suurkaupunki","metropolis"], ["suuri kaupunki","a big city"]]
      ] },
      { k: "box", tone: "tip", f: "Genetiivialkuiset yhdyssanat ovat yleisiä: auringonlasku, maailmanloppu.", e: "Many compounds start with a genitive: auringonlasku (sunset), maailmanloppu (end of the world), kaupungintalo (city hall). Still one word." },
      { k: "ex", items: [
        { f: "Ostin isoäidille syntymäpäivälahjan.", e: "I bought a birthday present for my grandmother.", n: "isoäiti and syntymäpäivälahja: compounds" },
        { f: "Tarvitsen sekä kesä- että talvikengät.", e: "I need both summer and winter shoes.", n: "the shared part is replaced by a hyphen" },
        { f: "Hän on 7-vuotias.", e: "She's seven years old.", n: "a number + hyphen" }
      ] }
    ],
    mf: "Yksi käsite, yksi sana.", me: "One concept, one word.",
    see: ["johtaminen", "johtaminen-syventava"],
    drills: [
      { t: "mc", q: "'bus' in Finnish", opts: ["linja-auto", "linjaauto", "linja auto"], a: 0, xe: "Same vowel meets → hyphen." },
      { t: "mc", q: "'grandmother'", opts: ["isoäiti", "iso äiti", "iso-äiti"], a: 0, xe: "One concept → one word." },
      { t: "mc", q: "'an EU country'", opts: ["EU-maa", "EU maa", "EUmaa"], a: 0, xe: "Abbreviation + hyphen." },
      { t: "mc", q: "'summer and winter clothes'", opts: ["kesä- ja talvivaatteet", "kesä ja talvi vaatteet", "kesävaatteet ja talvi"], a: 0, xe: "Shared part replaced by a hyphen." },
      { t: "tf", q: "'auringonlasku' (sunset) is written as one word even though the first part is a genitive.", a: true, xe: "Yes." }
    ]
  });

  G.push({
    id: "anglismit", strand: "laajennus", lvl: "C2",
    tf: "Anglismit ja hyvä suomi", te: "Anglicisms and natural Finnish",
    hf: "Ei 'se tekee järkeä' vaan 'se on järkevää'.", he: "Not 'se tekee järkeä' but 'se on järkevää': spotting English in Finnish clothes.",
    tags: ["anglismi", "tyyli", "käännöslaina"],
    body: [
      { k: "p", e: "Advanced learners, and many Finns, start translating English structures word for word. The result is understandable but sounds foreign or bureaucratic. Language editors call these anglicisms, and good Finnish avoids them." },
      { k: "table", ce: "English structures and their Finnish equivalents", head: ["Avoid", "Use instead", "English"], rows: [
        ["Se tekee järkeä.", "Se on järkevää. / Siinä on järkeä.", "It makes sense."], ["Hän omaa hyvät taidot.", "Hänellä on hyvät taidot.", "He has good skills."], ["Kokous ottaa paikkansa maanantaina.", "Kokous pidetään maanantaina.", "The meeting takes place on Monday."],
        ["Talo maalattiin yrityksen toimesta.", "Yritys maalasi talon.", "The house was painted by the company."], ["Olen menossa tekemään sen huomenna.", "Teen sen huomenna.", "I'm going to do it tomorrow."], ["Päivän lopussa …", "Loppujen lopuksi …", "At the end of the day …"],
        ["Se tekee eron.", "Sillä on merkitystä.", "It makes a difference."], ["ottaa annettuna", "pitää itsestäänselvänä", "to take for granted"]
      ] },
      { k: "box", tone: "key", f: "Jos lause kuulostaa käännetyltä, etsi suomen oma rakenne: omistus, passiivi tai preesens.", e: "If a sentence sounds translated, reach for Finnish's own tools: the possession construction (minulla on), the active or passive voice, and the present tense for the future." },
      { k: "box", tone: "tip", e: "The Institute for the Languages of Finland (Kotus) publishes advice on good Finnish in its online Kielitoimiston ohjepankki. It's the reference editors use." },
      { k: "ex", items: [
        { f: "Hänellä on pitkä kokemus alalta.", e: "She has long experience in the field.", n: "not: hän omaa" },
        { f: "Juhlat pidetään lauantaina.", e: "The party takes place on Saturday.", n: "not: ottavat paikkansa" },
        { f: "Siinä on järkeä.", e: "That makes sense.", n: "not: se tekee järkeä" }
      ] }
    ],
    mf: "Älä käännä, ajattele suomeksi.", me: "Don't translate: think in Finnish.",
    see: ["kirjakieli-virkakieli", "passiivi-laajennus", "omistuslause"],
    drills: [
      { t: "mc", q: "Natural Finnish for 'It makes sense.'", opts: ["Siinä on järkeä.", "Se tekee järkeä.", "Se ottaa järkeä."], a: 0, xe: "Se tekee järkeä is an anglicism." },
      { t: "mc", q: "Natural Finnish for 'He has good skills.'", opts: ["Hänellä on hyvät taidot.", "Hän omaa hyvät taidot.", "Hän pitää hyvät taidot."], a: 0, xe: "Use the possession construction." },
      { t: "mc", q: "'The meeting takes place on Monday.'", opts: ["Kokous pidetään maanantaina.", "Kokous ottaa paikkansa maanantaina.", "Kokous tekee paikan maanantaina."], a: 0, xe: "ottaa paikkansa is a calque." },
      { t: "tf", q: "'Talo maalattiin yrityksen toimesta' is recommended style.", a: false, xe: "Prefer the active: Yritys maalasi talon." },
      { t: "mc", q: "'I'm going to do it tomorrow.'", opts: ["Teen sen huomenna.", "Olen menossa tekemään sen huomenna.", "Menen tekemään sen huomenna."], a: 0, xe: "The present tense covers the future." }
    ]
  });

  G.push({
    id: "retoriikka", strand: "laajennus", lvl: "C2",
    tf: "Retoriikka ja vakuuttaminen", te: "Rhetoric and persuasion in Finnish",
    hf: "Kolmen lista, kontrasti, retorinen kysymys ja me-puhe.", he: "The list of three, contrast, the rhetorical question and 'we' talk: how Finnish speeches persuade.",
    tags: ["retoriikka", "puhe", "kirjoittaminen"],
    body: [
      { k: "p", e: "Persuasive Finnish relies on understatement more than on superlatives. Finnish audiences distrust hype; credibility comes from facts, modest wording and a calm structure. The classic rhetorical devices still work, used sparingly." },
      { k: "table", ce: "Devices and how Finnish uses them", head: ["Device", "Example", "Effect"], rows: [
        [{ e: "list of three" }, "Tarvitsemme rohkeutta, osaamista ja yhteistyötä.", "rhythm, completeness"], [{ e: "contrast (ei … vaan)" }, "Kyse ei ole kustannuksesta vaan investoinnista.", "reframing"], [{ e: "rhetorical question" }, "Kuka meistä ei haluaisi turvallista arkea?", "invites agreement"],
        [{ e: "inclusive 'we' and the passive" }, "Me kaikki hyödymme tästä. Tehdään se yhdessä.", "shared ownership"], [{ e: "understatement" }, "Tulos ei ole huono.", "credible, Finnish-style praise"], [{ e: "repetition" }, "Meidän on toimittava nyt. Nyt, ei huomenna.", "emphasis"]
      ] },
      { k: "box", tone: "key", f: "Suomalaista vakuuttaa asiallisuus, ei liioittelu.", e: "Finnish audiences are persuaded by being factual, not by exaggeration. One well-chosen number beats three adjectives." },
      { k: "table", ce: "Formulas for speeches", head: ["Purpose", "Formula"], rows: [
        [{ e: "opening (formal)" }, "Arvoisa puheenjohtaja, hyvät kuulijat!"], [{ e: "opening (relaxed)" }, "Hyvät ystävät!"], [{ e: "moving on" }, "Seuraavaksi haluaisin nostaa esiin …"], [{ e: "concluding" }, "Lopuksi totean, että … / Kiitos mielenkiinnostanne."]
      ] },
      { k: "ex", items: [
        { f: "Kyse ei ole menosta vaan investoinnista tulevaisuuteen.", e: "This is not an expense but an investment in the future.", n: "ei … vaan contrast" },
        { f: "Olisiko nyt oikea hetki toimia?", e: "Might now be the right moment to act?", n: "a soft rhetorical question with the conditional" },
        { f: "Tulokset eivät ole lainkaan hassumpia.", e: "The results are not bad at all.", n: "understatement as praise" }
      ] }
    ],
    mf: "Vähemmän adjektiiveja, enemmän tosiasioita.", me: "Fewer adjectives, more facts.",
    see: ["konnektorit-c1", "modaaliverbit", "sanajarjestys-info"],
    drills: [
      { t: "mc", q: "Which device is 'Kyse ei ole kustannuksesta vaan investoinnista'?", opts: ["Contrast", "List of three", "Repetition"], a: 0, xe: "ei … vaan reframes by contrast." },
      { t: "mc", q: "A typical Finnish way to praise", opts: ["Tulos ei ole huono.", "Tulos on maailman paras!", "Tulos on täydellinen ja uskomaton."], a: 0, xe: "Understatement sounds credible." },
      { t: "mc", q: "Formal opening of a speech", opts: ["Arvoisa puheenjohtaja, hyvät kuulijat!", "Moi kaikki!", "Hei vaan!"], a: 0, xe: "The formal formula." },
      { t: "tf", q: "Finnish audiences are usually persuaded by strong superlatives.", a: false, xe: "Factual, modest wording works better." }
    ]
  });

  if (window.TV_ADV) G.forEach(g => window.TV_ADV.grammar.push(g));
})();
