/* Taival: advanced dialogues (B2 – C2). Same format as the core situations. Added to TV_CORE.situations at load. */
(function () {
  const T = (w, r, f, e, pu) => ({ w, r, f, e, pu });
  const K = (f, e, pu, lit, ne) => ({ f, e, pu, lit, ne });
  const D = [
    {
      id: "palkkaneuvottelu", cat: "työ", lvl: "B2", tf: "Palkkaneuvottelu", te: "Negotiating a pay rise",
      sf: "Olet pyytänyt esihenkilöltäsi tapaamisen palkastasi.", se: "You've asked your manager for a meeting about your salary. Argue with facts and agree on a compromise.",
      turns: [
        T("A", "Esihenkilö", "Tervetuloa. Halusit keskustella palkastasi?", "Welcome. You wanted to discuss your salary?", "Tuu vaan. Halusit jutella palkasta?"),
        T("B", "Sinä", "Kyllä. Olen ollut talossa nyt kaksi vuotta, ja vastuuni ovat kasvaneet huomattavasti.", "Yes. I've been with the company for two years now, and my responsibilities have grown considerably.", "Joo. Mä oon ollu talossa nyt kaks vuotta, ja mun vastuut on kasvanu tosi paljon."),
        T("A", "Esihenkilö", "Se on totta. Olet hoitanut uudet asiakkuudet todella hyvin.", "That's true. You've handled the new clients really well.", "Totta. Sä oot hoitanu ne uudet asiakkuudet tosi hyvin."),
        T("B", "Sinä", "Kiitos. Sen vuoksi toivoisin, että palkkaani tarkistettaisiin.", "Thank you. That's why I'd like my salary to be reviewed.", "Kiitti. Siks mä toivoisin, et mun palkkaa tarkistettais."),
        T("A", "Esihenkilö", "Minkä suuruista korotusta olit ajatellut?", "What size of raise did you have in mind?", "Minkä kokosta korotusta sä olit miettiny?"),
        T("B", "Sinä", "Alan keskipalkkojen perusteella noin kahdeksan prosenttia olisi perusteltu.", "Based on average pay in the field, about eight percent would be justified.", "Alan keskipalkkojen perusteella joku kaheksan prosenttii ois perusteltu."),
        T("A", "Esihenkilö", "Ymmärrän, mutta budjetti on tänä vuonna tiukka. Pystyisin tarjoamaan viisi prosenttia.", "I understand, but the budget is tight this year. I could offer five percent.", "Ymmärrän, mut budjetti on tänä vuonna tiukka. Mä pystyisin tarjoo viis prosenttii."),
        T("B", "Sinä", "Voisimmeko sopia viidestä prosentista nyt ja palata asiaan puolen vuoden päästä?", "Could we agree on five percent now and come back to it in six months?", "Voitaisko sopia viidest prosentist nyt ja palata asiaan puolen vuoden päästä?"),
        T("A", "Esihenkilö", "Se kuulostaa reilulta. Kirjataan se kehityskeskustelun muistioon.", "That sounds fair. Let's record it in the notes of your development review.", "Kuulostaa reilulta. Kirjataan se kehityskeskustelun muistioon."),
        T("B", "Sinä", "Hienoa, kiitos joustavuudesta.", "Great, thank you for being flexible.", "Mahtavaa, kiitti joustavuudesta.")
      ],
      key: [
        K("Toivoisin, että palkkaani tarkistettaisiin.", "I'd like my salary to be reviewed.", "Mä toivoisin, et mun palkkaa tarkistettais.", "Wish-would-I, that salary-my review-PASS-would.", "Conditional passive tarkistettaisiin = would be reviewed: very polite."),
        K("Alan keskipalkkojen perusteella korotus olisi perusteltu.", "Based on average pay in the field, a raise would be justified.", "Alan keskipalkkojen perusteella korotus ois perusteltu.", "Field-GEN average-salaries-GEN basis-on raise would-be justified.", "perusteella = on the basis of (postposition with the genitive)."),
        K("Voisimmeko palata asiaan puolen vuoden päästä?", "Could we come back to this in six months?", "Voitaisko palata asiaan puolen vuoden päästä?", "Could-we-Q return matter-into half-GEN year-GEN after?", "päästä = in (time from now), with the genitive.")
      ],
      ne: "Minimum pay in Finland is set by collective agreements (työehtosopimus). Raises above it are negotiated personally, often in the yearly development review (kehityskeskustelu). Arguments built on facts, such as market data and added responsibilities, work better than personal appeals."
    },
    {
      id: "taloyhtion-kokous", cat: "asuminen", lvl: "B2", tf: "Taloyhtiön yhtiökokous", te: "The housing company meeting",
      sf: "Olet taloyhtiön yhtiökokouksessa. Esillä on julkisivuremontti.", se: "You're at the annual meeting of your housing company. The facade renovation is on the agenda.",
      turns: [
        T("A", "Puheenjohtaja", "Seuraavana asialistalla on julkisivuremontti. Onko kysymyksiä?", "Next on the agenda is the facade renovation. Any questions?", "Seuraavaks listalla on julkisivuremontti. Onks kysymyksii?"),
        T("B", "Sinä", "On. Kuinka paljon remontti nostaa vastiketta?", "Yes. How much will the renovation raise the maintenance charge?", "On. Paljon remontti nostaa vastiketta?"),
        T("A", "Puheenjohtaja", "Arvion mukaan noin kaksi euroa neliöltä kuukaudessa.", "The estimate is about two euros per square metre a month.", "Arvion mukaan joku kaks euroo neliöltä kuussa."),
        T("B", "Sinä", "Se on aika paljon. Onko muita vaihtoehtoja selvitetty?", "That's quite a lot. Have other options been looked into?", "Aika paljon. Onks muita vaihtoehtoja selvitetty?"),
        T("A", "Puheenjohtaja", "Kolmelta urakoitsijalta pyydettiin tarjoukset, ja tämä oli edullisin.", "Offers were requested from three contractors, and this was the cheapest.", "Kolmelt urakoitsijalt pyydettiin tarjoukset, ja tää oli halvin."),
        T("B", "Sinä", "Voisivatko osakkaat maksaa osuutensa myös kerralla?", "Could shareholders also pay their share in one go?", "Voisko osakkaat maksaa osuutensa kerralla?"),
        T("A", "Puheenjohtaja", "Kyllä, se on mahdollista. Siitä ilmoitetaan erikseen kirjeellä.", "Yes, that's possible. It will be announced separately by letter.", "Joo, se onnistuu. Siitä ilmotetaan erikseen kirjeellä."),
        T("B", "Sinä", "Hyvä. Toivoisin myös, että remontin aikataulusta tiedotetaan ajoissa.", "Good. I'd also like the renovation schedule to be announced in good time.", "Hyvä. Toivoisin myös, et aikataulusta kerrotaan ajoissa."),
        T("A", "Puheenjohtaja", "Kirjataan se pöytäkirjaan. Äänestetään sitten asiasta.", "We'll record that in the minutes. Let's vote on the matter.", "Kirjataan se pöytäkirjaan. Äänestetään sit.")
      ],
      key: [
        K("Onko muita vaihtoehtoja selvitetty?", "Have other options been looked into?", "Onks muita vaihtoehtoja selvitetty?", "Is-Q other-PART options-PART looked-into?", "Perfect passive in a question: onko selvitetty = has it been looked into."),
        K("Siitä ilmoitetaan erikseen kirjeellä.", "It will be announced separately by letter.", "Siitä ilmotetaan erikseen kirjeellä.", "It-from announce-PASS separately letter-with.", "Passive present for official announcements; ilmoittaa + elative."),
        K("Toivoisin, että aikataulusta tiedotetaan ajoissa.", "I'd like the schedule to be announced in time.", "Toivoisin, et aikataulusta kerrotaan ajoissa.", "Wish-would-I, that schedule-from inform-PASS in-time.", "Conditional toivoisin + että-clause: a polite request.")
      ],
      ne: "In a housing company (taloyhtiö) each flat owner is a shareholder (osakas). The annual general meeting (yhtiökokous) decides on renovations, and the maintenance charge (vastike) pays for them. Tenants can't vote, but they must be told about renovations in advance."
    },
    {
      id: "erikoislaakari", cat: "terveys", lvl: "B2", tf: "Tulokset erikoislääkärillä", te: "Test results with a specialist",
      sf: "Olet erikoislääkärin vastaanotolla kuulemassa laboratoriotuloksia.", se: "You're at a specialist's appointment to hear your lab results and discuss what happens next.",
      turns: [
        T("A", "Lääkäri", "Laboratoriotulokset tulivat. Arvot ovat pääosin normaalit.", "The lab results came in. The values are mostly normal.", "Labratulokset tuli. Arvot on pääosin normaalit."),
        T("B", "Sinä", "Entä kilpirauhasarvot? Niistä oltiin edellisellä kerralla huolissaan.", "What about the thyroid values? There was concern about them last time.", "Entäs kilpirauhasarvot? Niist oltiin viimeks vähän huolissaan."),
        T("A", "Lääkäri", "Ne ovat hieman koholla, mutta eivät vaadi vielä lääkitystä.", "They're slightly elevated but don't require medication yet.", "Ne on vähän koholla, mut ei vielä tarvii lääkitystä."),
        T("B", "Sinä", "Mitä suosittelette sen sijaan?", "What do you recommend instead?", "Mitä te suosittelette sit?"),
        T("A", "Lääkäri", "Seurataan tilannetta. Uusitaan verikokeet kolmen kuukauden kuluttua.", "Let's monitor the situation. We'll repeat the blood tests in three months.", "Seurataan tilannetta. Otetaan uudet verikokeet kolmen kuukauden päästä."),
        T("B", "Sinä", "Pitääkö minun muuttaa ruokavaliota tai elintapoja?", "Do I need to change my diet or lifestyle?", "Pitääks mun muuttaa ruokavaliota tai elintapoja?"),
        T("A", "Lääkäri", "Riittävä uni ja säännöllinen liikunta ovat aina hyväksi. Jos väsymys pahenee, ota heti yhteyttä.", "Enough sleep and regular exercise are always good. If the tiredness gets worse, get in touch right away.", "Riittävä uni ja säännöllinen liikunta on aina hyväks. Jos väsymys pahenee, ota heti yhteyttä."),
        T("B", "Sinä", "Selvä. Näkyvätkö tulokset Omakannassa?", "All right. Will the results be visible in My Kanta?", "Selvä. Näkyyks tulokset Omakannas?"),
        T("A", "Lääkäri", "Ne näkyvät siellä parin päivän kuluessa.", "They'll show up there within a couple of days.", "Ne näkyy siel parin päivän sisäl.")
      ],
      key: [
        K("Uusitaan verikokeet kolmen kuukauden kuluttua.", "We'll repeat the blood tests in three months.", "Otetaan uudet verikokeet kolmen kuukauden päästä.", "Redo-PASS blood-tests three-GEN month-GEN after.", "kuluttua = after (a period), with the genitive; passive uusitaan = we'll redo."),
        K("Arvot ovat hieman koholla.", "The values are slightly elevated.", "Arvot on vähän koholla.", "Values are slightly raised-on.", "olla koholla = to be raised (an adessive expression)."),
        K("Jos väsymys pahenee, ota heti yhteyttä.", "If the tiredness gets worse, get in touch at once.", "Jos väsymys pahenee, ota heti yhteyttä.", "If tiredness worsens, take at-once contact-PART.", "ottaa yhteyttä = to get in touch (always partitive yhteyttä).")
      ],
      ne: "Omakanta (MyKanta, at kanta.fi) is the national service where you can see your prescriptions, lab results and medical records. Finnish doctors often prefer monitoring (seuranta) to medication when values are only slightly off."
    },
    {
      id: "vanhempainvartti", cat: "perhe", lvl: "B2", tf: "Vanhempainvartti", te: "A parent–teacher meeting",
      sf: "Olet lapsesi opettajan kanssa vanhempainvartissa.", se: "You meet your child's teacher for a short parent–teacher talk about how school is going.",
      turns: [
        T("A", "Opettaja", "Kiva, että pääsit tulemaan. Puhutaan vähän Emman koulunkäynnistä.", "Nice that you could come. Let's talk a bit about how Emma is doing at school.", "Kiva et pääsit tulee. Jutellaan vähän Emman koulunkäynnistä."),
        T("B", "Sinä", "Kiitos. Miten hänellä on mennyt?", "Thank you. How has she been getting on?", "Kiitti. Miten sil on menny?"),
        T("A", "Opettaja", "Matematiikassa hän on edistynyt hienosti, mutta lukeminen tuottaa vielä vaikeuksia.", "She's made great progress in maths, but reading still causes difficulties.", "Matikassa se on edistyny hienosti, mut lukeminen on vielä vähän vaikeeta."),
        T("B", "Sinä", "Olemme huomanneet saman kotona. Miten voisimme tukea häntä?", "We've noticed the same at home. How could we support her?", "Me ollaan huomattu sama kotona. Miten me voitais tukee sitä?"),
        T("A", "Opettaja", "Lukekaa yhdessä joka ilta vartin verran. Kirjaston selkokirjat ovat hyviä.", "Read together for about a quarter of an hour every evening. The library's easy-read books are good.", "Lukekaa yhdessä joka ilta joku vartti. Kirjaston selkokirjat on hyvii."),
        T("B", "Sinä", "Entä kannattaisiko hänelle hakea tukiopetusta?", "And would it be worth applying for remedial teaching for her?", "Entäs kannattaisko sille hakee tukiopetusta?"),
        T("A", "Opettaja", "Kyllä. Laitan erityisopettajalle viestin Wilmassa jo tänään.", "Yes. I'll message the special needs teacher in Wilma today.", "Joo. Mä laitan erityisopettajalle viestin Wilmaan jo tänään."),
        T("B", "Sinä", "Kiitos. Seuraamme tilannetta Wilman kautta.", "Thank you. We'll follow things through Wilma.", "Kiitti. Me seurataan tilannetta Wilman kautta.")
      ],
      key: [
        K("Miten voisimme tukea häntä?", "How could we support her?", "Miten me voitais tukee sitä?", "How could-we support her-PART?", "Conditional voisimme for a polite question; tukea takes the partitive."),
        K("Lukeminen tuottaa vielä vaikeuksia.", "Reading still causes difficulties.", "Lukeminen on vielä vähän vaikeeta.", "Reading produces still difficulties-PART.", "-minen noun: lukeminen = reading; vaikeuksia is plural partitive."),
        K("Kannattaisiko hänelle hakea tukiopetusta?", "Would it be worth applying for remedial teaching for her?", "Kannattaisko sille hakee tukiopetusta?", "Worth-would-Q her-for apply remedial-teaching-PART?", "kannattaa + infinitive in the conditional with -ko: a careful question.")
      ],
      ne: "Wilma is the school system parents use for messages, absences and grades. Remedial teaching (tukiopetus) and special needs support (erityisopetus) are free in Finnish schools. A vanhempainvartti is a short, usually 15-minute, meeting."
    },
    {
      id: "kela-oikaisu", cat: "asiointi", lvl: "C1", tf: "Oikaisuvaatimus Kelalle", te: "Appealing a Kela decision",
      sf: "Soitat Kelaan, koska sait kielteisen päätöksen asumistuesta.", se: "You call Kela because your housing allowance was refused. Find out how to request a review.",
      turns: [
        T("A", "Kelan virkailija", "Kela, Laaksonen. Miten voin auttaa?", "Kela, Laaksonen speaking. How can I help?", "Kela, Laaksonen. Miten voin auttaa?"),
        T("B", "Sinä", "Hei. Sain kielteisen päätöksen asumistukihakemukseeni, enkä ymmärrä perustelua.", "Hello. My housing allowance application was refused, and I don't understand the reasoning.", "Moi. Mä sain kielteisen päätöksen asumistukihakemukseen, enkä ymmärrä perusteluu."),
        T("A", "Kelan virkailija", "Katsotaan. Päätöksen mukaan ruokakuntanne tulot ylittävät tukirajan.", "Let's see. According to the decision, your household's income exceeds the limit.", "Katotaan. Päätöksen mukaan teiän ruokakunnan tulot ylittää rajan."),
        T("B", "Sinä", "Laskelmassa on kuitenkin käytetty puolisoni vanhoja tuloja. Hän jäi työttömäksi syyskuussa.", "But the calculation used my spouse's old income. My spouse became unemployed in September.", "Laskelmassa on kuitenki käytetty mun puolison vanhoi tuloi. Se jäi työttömäks syyskuussa."),
        T("A", "Kelan virkailija", "Siinä tapauksessa kannattaa hakea päätökseen oikaisua.", "In that case it's worth requesting a review of the decision.", "Sit kannattaa hakee päätökseen oikasuu."),
        T("B", "Sinä", "Miten se tehdään, ja mihin mennessä?", "How is it done, and by when?", "Miten se tehään, ja mihin mennessä?"),
        T("A", "Kelan virkailija", "Oikaisuvaatimus on tehtävä 30 päivän kuluessa päätöksen tiedoksisaannista. Sen voi lähettää OmaKelassa.", "The request for review must be made within 30 days of receiving the decision. You can send it in OmaKela.", "Oikasuvaatimus pitää tehdä kolmenkympin päivän sisällä siitä, ku sait päätöksen. Sen voi lähettää OmaKelassa."),
        T("B", "Sinä", "Mitä liitteitä tarvitaan?", "What attachments are needed?", "Mitä liitteitä tarvitaan?"),
        T("A", "Kelan virkailija", "Liittäkää mukaan työsuhteen päättymistä koskeva todistus ja ajantasaiset tulotiedot.", "Attach a certificate concerning the end of the employment and up-to-date income details.", "Laittakaa mukaan todistus työsuhteen loppumisesta ja uusimmat tulotiedot."),
        T("B", "Sinä", "Selvä. Lähetän sen vielä tänään. Kiitos selkeästä neuvonnasta.", "All right. I'll send it today. Thank you for the clear advice.", "Selvä. Mä lähetän sen vielä tänään. Kiitti selkeistä ohjeista.")
      ],
      key: [
        K("Oikaisuvaatimus on tehtävä 30 päivän kuluessa.", "The request for review must be made within 30 days.", "Oikasuvaatimus pitää tehdä kuukauden sisällä.", "Review-request is to-be-made 30 day-GEN within.", "on + -ttava = must be done; kuluessa = within (official Finnish)."),
        K("Liittäkää mukaan työsuhteen päättymistä koskeva todistus.", "Attach a certificate concerning the end of the employment.", "Laittakaa mukaan todistus työsuhteen loppumisesta.", "Attach along employment-GEN ending-PART concerning certificate.", "koskeva = concerning: a participle typical of official Finnish."),
        K("Sain kielteisen päätöksen hakemukseeni.", "My application was refused.", "Mä sain kielteisen päätöksen hakemukseen.", "Got-I negative decision application-into-my.", "päätös + illative: päätös hakemukseen = a decision on the application.")
      ],
      ne: "If Kela or another authority makes a decision you disagree with, you have the right to request a review (oikaisuvaatimus), usually within 30 days. The instructions are at the end of every decision letter (muutoksenhakuohje), and appealing is free."
    },
    {
      id: "graduohjaus", cat: "opiskelu", lvl: "C1", tf: "Gradun ohjaustapaaminen", te: "Thesis supervision meeting",
      sf: "Tapaat ohjaajasi keskustellaksesi opinnäytetyösi suunnitelmasta.", se: "You meet your supervisor to discuss your thesis plan: narrowing the topic and choosing a method.",
      turns: [
        T("A", "Ohjaaja", "Luin luonnoksesi. Tutkimuskysymys on kiinnostava, mutta vielä liian laaja.", "I read your draft. The research question is interesting but still too broad.", "Mä luin sun luonnoksen. Tutkimuskysymys on kiinnostava, mut vielä liian laaja."),
        T("B", "Sinä", "Ajattelin itsekin, että rajaus on haasteellinen. Mihin suuntaan sitä kannattaisi tarkentaa?", "I thought so myself; narrowing it down is challenging. Which way would it be worth focusing it?", "Mietin itekki et rajaus on vaikee. Mihin suuntaan sitä kannattais tarkentaa?"),
        T("A", "Ohjaaja", "Keskity yhteen kohderyhmään, vaikkapa työikäisiin maahanmuuttajiin pääkaupunkiseudulla.", "Focus on one target group, for example working-age immigrants in the capital region.", "Keskity yhteen kohderyhmään, vaikka työikäsiin maahanmuuttajiin pääkaupunkiseudulla."),
        T("B", "Sinä", "Entä menetelmä? Olin suunnitellut sekä kyselyä että haastatteluja.", "What about the method? I had planned both a survey and interviews.", "Entäs menetelmä? Mä olin suunnitellu sekä kyselyy et haastatteluja."),
        T("A", "Ohjaaja", "Aikataulusi huomioon ottaen haastattelut riittävät. Laadullinen aineisto on tähän tarkoitukseen rikkaampi.", "Given your schedule, interviews are enough. Qualitative data is richer for this purpose.", "Sun aikataulu huomioon ottaen haastattelut riittää. Laadullinen aineisto on tähän parempi."),
        T("B", "Sinä", "Ymmärrän. Kuinka monta haastattelua olisi riittävä määrä?", "I see. How many interviews would be enough?", "Ymmärrän. Montako haastattelua ois riittävästi?"),
        T("A", "Ohjaaja", "Noin kymmenen, kunhan aineisto alkaa toistaa itseään eli saturoitua.", "About ten, as long as the data starts repeating itself, that is, saturating.", "Joku kymmenen, kunhan aineisto alkaa toistaa itteään eli saturoitua."),
        T("B", "Sinä", "Selvä. Lähetän tarkennetun tutkimussuunnitelman kahden viikon kuluessa.", "All right. I'll send the refined research plan within two weeks.", "Selvä. Mä lähetän tarkennetun suunnitelman parin viikon sisään.")
      ],
      key: [
        K("Aikataulusi huomioon ottaen haastattelut riittävät.", "Given your schedule, interviews are enough.", "Sun aikataulu huomioon ottaen haastattelut riittää.", "Schedule-your account-into taking interviews suffice.", "huomioon ottaen = taking into account: the instructive of the 2nd infinitive (-en)."),
        K("Mihin suuntaan sitä kannattaisi tarkentaa?", "Which way would it be worth focusing it?", "Mihin suuntaan sitä kannattais tarkentaa?", "What-into direction-into it-PART worth-would refine?", "Modal kannattaa in the conditional: a soft request for advice."),
        K("kunhan aineisto alkaa toistaa itseään", "as long as the data starts repeating itself", "kunhan aineisto alkaa toistaa itteään", "as-long-as data starts repeat itself-PART", "Connector kunhan = provided that; itse + partitive + possessive: itseään.")
      ],
      ne: "Finnish university supervision is informal: first names, direct feedback and an expectation that you take the initiative. 'Rajaus', narrowing down the scope, is the most common advice a supervisor gives."
    },
    {
      id: "tyopaikan-konflikti", cat: "työ", lvl: "C1", tf: "Sovittelu työpaikalla", te: "Mediation at work",
      sf: "HR-asiantuntija on kutsunut sinut keskustelemaan tiimin ristiriidasta.", se: "An HR specialist has invited you to talk about a conflict in your team. Stay factual and look for a solution.",
      turns: [
        T("A", "HR-asiantuntija", "Kiitos, että suostuit tähän tapaamiseen. Tarkoituksena on löytää ratkaisu, ei etsiä syyllisiä.", "Thank you for agreeing to this meeting. The aim is to find a solution, not someone to blame.", "Kiitti et suostuit tähän. Tarkotus on löytää ratkasu, ei ettiä syyllisii."),
        T("B", "Sinä", "Arvostan sitä. Minusta tuntuu, ettei työpanostani ole huomioitu tiimissä.", "I appreciate that. I feel my contribution hasn't been recognised in the team.", "Arvostan sitä. Must tuntuu, ettei mun panosta oo huomioitu tiimissä."),
        T("A", "HR-asiantuntija", "Voisitko kertoa jonkin konkreettisen esimerkin?", "Could you give a concrete example?", "Voisitsä kertoo jonkun konkreettisen esimerkin?"),
        T("B", "Sinä", "Viime projektissa ehdotin ratkaisun, joka lopulta otettiin käyttöön, mutta palaverissa se esiteltiin toisen nimissä.", "In the last project I proposed a solution that was eventually adopted, but in the meeting it was presented under someone else's name.", "Viime projektis mä ehdotin ratkasun, joka lopulta otettiin käyttöön, mut palaveris se esiteltiin jonku toisen nimissä."),
        T("A", "HR-asiantuntija", "Ymmärrän, että se on harmittanut. Oletko ottanut asian puheeksi kollegasi kanssa?", "I understand that it has bothered you. Have you raised it with your colleague?", "Ymmärrän et se on harmittanu. Ootsä ottanu sen puheeks sun kollegan kaa?"),
        T("B", "Sinä", "En vielä. Pelkäsin, että tilanne kärjistyisi.", "Not yet. I was afraid the situation would escalate.", "En vielä. Mä pelkäsin et tilanne kärjistyis."),
        T("A", "HR-asiantuntija", "Ehdottaisin yhteistä keskustelua, jossa olisin mukana fasilitaattorina.", "I'd suggest a joint conversation where I'd take part as a facilitator.", "Ehdottaisin yhteistä keskustelua, jossa mä oisin mukana vetäjänä."),
        T("B", "Sinä", "Se sopii minulle, kunhan keskustelu pysyy asiallisena.", "That suits me, as long as the conversation stays professional.", "Käy mulle, kunhan keskustelu pysyy asiallisena.")
      ],
      key: [
        K("Minusta tuntuu, ettei työpanostani ole huomioitu.", "I feel my contribution hasn't been recognised.", "Must tuntuu, ettei mun panosta oo huomioitu.", "Me-from feels, that-not contribution-my is recognised.", "minusta tuntuu = I feel (elative); ettei = että ei; perfect passive."),
        K("Pelkäsin, että tilanne kärjistyisi.", "I was afraid the situation would escalate.", "Mä pelkäsin et tilanne kärjistyis.", "Feared-I, that situation escalate-would.", "The conditional after a past verb of fearing expresses a possible outcome."),
        K("Oletko ottanut asian puheeksi?", "Have you brought the matter up?", "Ootsä ottanu sen puheeks?", "Have-you-Q taken matter speech-to?", "ottaa puheeksi = to bring up (translative of puhe).")
      ],
      ne: "Finnish workplaces value asiallisuus: staying factual and calm. Raising issues early and directly (ottaa puheeksi) is expected, and HR or occupational health care (työterveyshuolto) can mediate."
    },
    {
      id: "saunailta", cat: "arki", lvl: "C2", tf: "Saunailta mökillä", te: "A sauna evening at the cottage",
      sf: "Saunot enosi kanssa Savossa. Eno puhuu savon murretta.", se: "You're in the sauna with your uncle in Savo, eastern Finland. He speaks the local dialect; the spoken lines show it.",
      turns: [
        T("A", "Eno", "No niin, heitetäänkö löylyä?", "Well then, shall we throw some steam?", "No nii, heitetäänkö löylyy?"),
        T("B", "Sinä", "Heitä vain, mutta älä ihan heti täyttä kauhallista.", "Go ahead, but not a full ladle right away.", "Heitä vaan, mut älä ihan heti täyttä kauhallista."),
        T("A", "Eno", "Mitäpä sitä turhia. Saunassa ollaan kuin kirkossa.", "No need to fuss. In the sauna you behave as in church.", "Mitäpä sitä turhija. Saunassa ollaan niinku kirkossa."),
        T("B", "Sinä", "Niin sitä sanotaan. Miten sinulla on kesä mennyt?", "So they say. How has your summer been?", "Nii sitä sanotaan. Mites sulla on kesä menny?"),
        T("A", "Eno", "Ei tässä ole valittamista. Kalaa on tullut, ja mustikoita riittää.", "No complaints. The fish have been biting, and there are plenty of blueberries.", "Eipä tässä valittamista. Kalloo on tullu, ja mustikoita piisaa."),
        T("B", "Sinä", "Sinä olet aina osannut ottaa rennosti.", "You've always known how to take it easy.", "Sä oot aina osannu ottaa iisisti."),
        T("A", "Eno", "Hätäillen ei kala tartu.", "Rushing won't make the fish bite.", "Hätäilemällä ei kala tartu, tiijät sen."),
        T("B", "Sinä", "Totta. Mennäänkö uimaan ennen kuin sauna jäähtyy?", "True. Shall we go for a swim before the sauna cools down?", "Totta. Mennääks uimaan ennen ku sauna jäähtyy?"),
        T("A", "Eno", "Mennään vain. Järvi on lämmin kuin kylpyamme.", "Let's go. The lake is as warm as a bathtub.", "Mennää vua. Järvi on lämmin ku kylpyamme.")
      ],
      key: [
        K("Saunassa ollaan kuin kirkossa.", "In the sauna you behave as in church.", "Saunassa ollaan niinku kirkossa.", "Sauna-in be-PASS as church-in.", "A proverb with the generic passive ollaan."),
        K("Hätäillen ei kala tartu.", "Rushing won't make the fish bite.", "Hätäilemällä ei kala tartu.", "Rushing-by not fish bites.", "Instructive of the 2nd infinitive (literary, proverb style): hätäillen = by rushing."),
        K("Mitäpä sitä turhia.", "Why fuss?", "Mitäpä sitä turhija.", "What-EMPH it-PART needless-PART.", "Particle -pa in a rhetorical question; typical relaxed Savo dialect style.")
      ],
      ne: "Savo dialect (eastern Finland) is famous for drawn-out vowels and indirect humour: mitäpä sitä turhia, why fuss. Typical Savo forms: kalloo (kalaa), piisaa (riittää), vua (vaan), tiijät (tiedät)."
    },
    {
      id: "radiokeskustelu", cat: "yhteiskunta", lvl: "C2", tf: "Radion keskusteluohjelma", te: "A radio debate",
      sf: "Olet asiantuntijavieraana radion keskusteluohjelmassa etätyöstä.", se: "You're the expert guest on a radio talk show about remote work and cities. Hedge, concede and conclude.",
      turns: [
        T("A", "Toimittaja", "Studiossa on kanssani kaupunkitutkija. Onko etätyö pysyvä ilmiö vai ohimenevä trendi?", "With me in the studio is an urban researcher. Is remote work a lasting phenomenon or a passing trend?", "Mun kaa studiossa on kaupunkitutkija. Onks etätyö pysyvä juttu vai ohimenevä trendi?"),
        T("B", "Sinä", "Kaikki viittaa siihen, että se on tullut jäädäkseen, joskin hybridimallin muodossa.", "Everything suggests it's here to stay, albeit in the form of a hybrid model.", "Kaikki viittaa siihen et se on tullu jäädäkseen, tosin hybridinä."),
        T("A", "Toimittaja", "Kriitikoiden mukaan keskustat autioituvat. Onko pelko aiheellinen?", "Critics say city centres are emptying. Is the fear justified?", "Kriitikoiden mukaan keskustat tyhjenee. Onks pelko aiheellinen?"),
        T("B", "Sinä", "Osittain. Toisaalta tyhjentyneitä toimistotiloja muutetaan jo asunnoiksi, mikä elävöittää keskustaa uudella tavalla.", "Partly. On the other hand, empty offices are already being converted into homes, which brings the centre to life in a new way.", "Osittain. Toisaalt tyhjii toimistoja muutetaan jo asunnoiks, mikä tuo keskustaan uutta elämää."),
        T("A", "Toimittaja", "Entä työntekijöiden hyvinvointi? Eikö yksinäisyys lisäänny?", "What about employees' well-being? Doesn't loneliness increase?", "Entäs työntekijöiden jaksaminen? Eiks yksinäisyys lisäänny?"),
        T("B", "Sinä", "Se riippuu paljolti siitä, miten työyhteisöä johdetaan. Pelkkä teknologia ei korvaa kohtaamisia.", "It depends largely on how the work community is led. Technology alone can't replace meeting people.", "Riippuu aika paljon siitä, miten työyhteisöä johdetaan. Pelkkä tekniikka ei korvaa sitä, et nähdään oikeesti."),
        T("A", "Toimittaja", "Jos saisitte antaa päättäjille yhden neuvon, mikä se olisi?", "If you could give decision-makers one piece of advice, what would it be?", "Jos sä saisit antaa päättäjille yhen neuvon, mikä se ois?"),
        T("B", "Sinä", "Kaupunkisuunnittelussa olisi syytä varautua joustavuuteen, sillä tulevaisuutta on vaikea ennustaa.", "Urban planning should allow for flexibility, since the future is hard to predict.", "Kaupunkisuunnittelussa kannattais varautuu joustavuuteen, koska tulevaisuutta on vaikee ennustaa.")
      ],
      key: [
        K("Se on tullut jäädäkseen.", "It's here to stay.", "Se on tullu jäädäkseen.", "It has come stay-to.", "Final construction jäädäkseen: literally 'has come in order to stay'."),
        K("Olisi syytä varautua joustavuuteen, sillä tulevaisuutta on vaikea ennustaa.", "It would be wise to prepare for flexibility, for the future is hard to predict.", "Kannattais varautuu joustavuuteen, koska tulevaisuutta on vaikee ennustaa.", "Would-be reason prepare flexibility-into, for future-PART is hard predict.", "olisi syytä + infinitive = it would be advisable; connector sillä = for (formal)."),
        K("Se riippuu paljolti siitä, miten työyhteisöä johdetaan.", "It depends largely on how the work community is led.", "Riippuu aika paljon siitä, miten työyhteisöä johdetaan.", "It depends largely it-from, how community-PART lead-PASS.", "riippua + elative (rection); passive johdetaan.")
      ],
      ne: "Yle radio debates use careful, formal spoken Finnish: full forms, conditional politeness and connectors like toisaalta, sillä and joskin. Notice how the guest hedges (osittain, riippuu paljolti) before taking a position."
    },
    {
      id: "asuntokauppa", cat: "asuminen", lvl: "C2", tf: "Asuntokauppa", te: "Buying a flat",
      sf: "Neuvottelet kiinteistönvälittäjän kanssa asunnon hinnasta.", se: "You're negotiating the price of a flat with an estate agent after the condition inspection found a problem.",
      turns: [
        T("A", "Kiinteistönvälittäjä", "Kuntotarkastuksessa löytyi kosteutta kylpyhuoneen lattiasta. Se on mainittu raportissa.", "The condition inspection found moisture in the bathroom floor. It's mentioned in the report.", "Kuntotarkastuksessa löyty kosteutta kylppärin lattiasta. Se on mainittu raportissa."),
        T("B", "Sinä", "Siinä tapauksessa pyyntihinta on mielestäni ylimitoitettu.", "In that case, the asking price is too high in my view.", "Sit mun mielestä pyyntihinta on yläkanttiin."),
        T("A", "Kiinteistönvälittäjä", "Myyjä on valmis neuvottelemaan, kunhan tarjous on realistinen.", "The seller is willing to negotiate, as long as the offer is realistic.", "Myyjä on valmis neuvottelemaan, kunhan tarjous on realistinen."),
        T("B", "Sinä", "Tarjoan 285 000 euroa sillä ehdolla, että kosteusvaurio korjataan ennen kaupantekoa.", "I'll offer 285,000 euros on condition that the moisture damage is repaired before the sale.", "Mä tarjoon kakssataakasikymmentäviistuhatta sillä ehdolla, et kosteusvaurio korjataan ennen kauppoja."),
        T("A", "Kiinteistönvälittäjä", "Välitän tarjouksen myyjälle. Sitova tarjous tehdään kirjallisesti, ja käsiraha on yleensä neljä prosenttia.", "I'll pass the offer to the seller. A binding offer is made in writing, and the deposit is usually four percent.", "Välitän tarjouksen myyjälle. Sitova tarjous tehään kirjallisesti, ja käsiraha on yleensä neljä prossaa."),
        T("B", "Sinä", "Entä varainsiirtovero? Kuuluuko se ostajan maksettavaksi?", "What about the transfer tax? Is it the buyer's to pay?", "Entäs varainsiirtovero? Pitääks ostajan maksaa se?"),
        T("A", "Kiinteistönvälittäjä", "Kyllä, se kuuluu ostajalle. Veron määrä riippuu asunnon tyypistä.", "Yes, the buyer pays it. The amount depends on the type of property.", "Joo, se kuuluu ostajalle. Veron määrä riippuu asunnon tyypistä."),
        T("B", "Sinä", "Selvä. Haluan vielä käydä kauppakirjan luonnoksen läpi juristin kanssa.", "Fine. I still want to go through the draft deed of sale with a lawyer.", "Selvä. Haluun vielä käydä kauppakirjan luonnoksen läpi juristin kaa."),
        T("A", "Kiinteistönvälittäjä", "Se on viisasta. Ilmoitan teille heti, kun myyjä on vastannut.", "That's wise. I'll let you know as soon as the seller has replied.", "Viisasta. Ilmotan heti ku myyjä on vastannu.")
      ],
      key: [
        K("Tarjoan sillä ehdolla, että vaurio korjataan.", "I'll make the offer on condition that the damage is repaired.", "Mä tarjoon sillä ehdolla, et vaurio korjataan.", "Offer-I that-with condition-with, that damage repair-PASS.", "sillä ehdolla, että = on condition that; passive korjataan."),
        K("Kuuluuko se ostajan maksettavaksi?", "Is it the buyer's to pay?", "Pitääks ostajan maksaa se?", "Belongs-Q it buyer-GEN to-be-paid?", "Translative of the passive participle: maksettavaksi = to be paid (dense official style)."),
        K("Pyyntihinta on mielestäni ylimitoitettu.", "The asking price is too high in my view.", "Pyyntihinta on mun mielestä yläkanttiin.", "Asking-price is opinion-in-my over-dimensioned.", "mielestäni = in my opinion (elative + possessive suffix).")
      ],
      ne: "Buying a flat in Finland: a condition inspection (kuntotarkastus) is standard, a written binding offer (sitova tarjous) comes with a deposit (käsiraha), and the buyer pays the transfer tax (varainsiirtovero). Read the housing company's disclosure documents (isännöitsijäntodistus) carefully."
    }
  ];
  if (window.TV_CORE) D.forEach(d => window.TV_CORE.situations.push(d));
})();
