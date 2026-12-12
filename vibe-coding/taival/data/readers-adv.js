/* Taival: advanced graded readers (B2 – C2). Added to TV_ADV.readers at load. */
(function () {
  const R = [
    {
      id: "r-b2-pyorat", lvl: "B2", genre: "News", t: "Kaupunkipyörät palaavat kaduille", te: "City bikes return to the streets",
      text: [
        "Helsingin ja Espoon kaupunkipyöräkausi alkaa jälleen huhtikuun alussa. Asemia on kaikkiaan satoja, ja pyöriä on lisätty erityisesti uusille asuinalueille, joilta kantakaupunkiin on aiemmin ollut hankala päästä.",
        "Kaupunkipyörät ovat osoittautuneet suosituiksi. Viime kaudella niillä ajettiin miljoonia matkoja, ja keskimääräinen matka kesti noin vartin. Käyttäjien mukaan pyörä on usein nopein tapa liikkua lyhyitä matkoja, varsinkin ruuhka-aikaan.",
        "Kaupunki toivoo, että kaupunkipyörät vähentäisivät autoilua ja sitä kautta liikenteen päästöjä. Kriitikoiden mielestä järjestelmä on kuitenkin liian kallis veronmaksajille, eikä se juuri palvele ikääntyneitä asukkaita.",
        "Koko kauden käyttöoikeuden voi ostaa verkosta, ja lisäksi tarjolla on päivä- ja viikkopasseja. Yksittäisen matkan enimmäisaika on puoli tuntia, minkä jälkeen peritään lisämaksu."
      ],
      gloss: { kausi: "season", jälleen: "again", kaikkiaan: "in total", asuinalueille: "to residential areas", kantakaupunkiin: "to the inner city", hankala: "awkward, difficult", osoittautuneet: "proved (to be)", keskimääräinen: "average", "ruuhka-aikaan": "at rush hour", vähentäisivät: "would reduce", kautta: "via, through", päästöjä: "emissions", veronmaksajille: "for taxpayers", ikääntyneitä: "elderly", käyttöoikeuden: "right of use", tarjolla: "on offer", enimmäisaika: "maximum time", peritään: "is charged", lisämaksu: "extra fee" },
      qs: [{ q: "Milloin kaupunkipyöräkausi alkaa?", opts: ["Huhtikuun alussa", "Toukokuun lopussa", "Maaliskuussa"], a: 0 }, { q: "Mitä kaupunki toivoo pyöriltä?", opts: ["Että ne vähentäisivät autoilua", "Että ne tuottaisivat voittoa", "Että ne korvaisivat metron"], a: 0 }, { q: "Mitä tapahtuu, jos matka kestää yli puoli tuntia?", opts: ["Peritään lisämaksu", "Pyörä lukittuu", "Matka on ilmainen"], a: 0 }]
    },
    {
      id: "r-b2-hiljaisuus", lvl: "B2", genre: "Column", t: "Hiljaisuus ei ole tylyyttä", te: "Silence isn't rudeness",
      text: [
        "Ulkomaalaiset ystäväni kysyvät usein, miksi suomalaiset eivät puhu hississä tai bussipysäkillä. Kysymys on aiheellinen. Moni maahan muuttanut on kokenut hiljaisuuden aluksi kylmäksi, jopa loukkaavaksi.",
        "Suomalaiselle hiljaisuus on kuitenkin usein kohteliaisuutta. Toisen tilaa kunnioitetaan olemalla puhumatta, ja turhaa jutustelua pidetään jopa vähän epäilyttävänä. Kun suomalainen sanoo jotain, hän yleensä myös tarkoittaa sitä.",
        "Tämä ei tarkoita, etteivätkö suomalaiset osaisi olla lämpimiä. Saunan lauteilla, mökin terassilla tai työpaikan pikkujouluissa sama ihminen saattaa puhua tuntikausia. Ratkaisevaa on tilanne, ei ihminen.",
        "Jos siis hississä on hiljaista, älä ota sitä henkilökohtaisesti. Hymy ja nyökkäys riittävät mainiosti. Ja jos haluat tutustua suomalaiseen, kutsu hänet kahville – mieluiten kahden kesken."
      ],
      gloss: { tylyyttä: "rudeness", aiheellinen: "justified", "maahan": "(maahan muuttanut = immigrant)", muuttanut: "moved", kokenut: "experienced", loukkaavaksi: "offensive", kohteliaisuutta: "politeness", tilaa: "space", kunnioitetaan: "is respected", puhumatta: "without speaking", jutustelua: "small talk", epäilyttävänä: "suspicious", etteivätkö: "that … would not", lauteilla: "on the sauna benches", pikkujouluissa: "at the Christmas party", tuntikausia: "for hours", ratkaisevaa: "decisive", henkilökohtaisesti: "personally", nyökkäys: "nod", mainiosti: "splendidly", kesken: "(kahden kesken = just the two of you)" },
      qs: [{ q: "Millaiseksi moni maahanmuuttaja on aluksi kokenut hiljaisuuden?", opts: ["Kylmäksi", "Hauskaksi", "Rentouttavaksi"], a: 0 }, { q: "Mitä hiljaisuus usein on suomalaiselle?", opts: ["Kohteliaisuutta", "Vihaisuutta", "Ujoutta"], a: 0 }, { q: "Mitä kirjoittaja neuvoo hississä?", opts: ["Hymyile ja nyökkää", "Aloita pitkä keskustelu", "Vältä katsekontaktia"], a: 0 }]
    },
    {
      id: "r-b2-tyottomyys", lvl: "B2", genre: "Practical guide", t: "Jos jäät työttömäksi", te: "If you lose your job",
      text: [
        "Jos työsuhteesi päättyy, ilmoittaudu työnhakijaksi heti ensimmäisenä työttömyyspäivänä. Ilmoittautuminen tehdään verkossa kunnan työllisyyspalveluihin. Työttömyysetuutta voi saada aikaisintaan siitä päivästä alkaen, jona olet ilmoittautunut.",
        "Etuutta haetaan joko työttömyyskassasta tai Kelasta. Jos olet ollut kassan jäsen riittävän pitkään, voit saada ansiosidonnaista päivärahaa, joka määräytyy aiempien tulojesi mukaan. Muussa tapauksessa Kela maksaa peruspäivärahaa tai työmarkkinatukea.",
        "Hakemukseen tarvitaan yleensä työtodistus sekä tiedot viimeisimmistä palkoista. Hakemus kannattaa jättää pian, sillä etuutta ei makseta takautuvasti kovin pitkältä ajalta.",
        "Työnhakijana sinun on oltava aktiivinen: haettava tarjottuja työpaikkoja ja osallistuttava sovittuihin palveluihin. Jos laiminlyöt velvollisuutesi, etuuteen voi tulla katkos."
      ],
      gloss: { työsuhteesi: "your employment", päättyy: "ends", ilmoittaudu: "register", työnhakijaksi: "as a job seeker", kunnan: "the municipality's", työllisyyspalveluihin: "to the employment services", työttömyysetuutta: "unemployment benefit", aikaisintaan: "at the earliest", työttömyyskassasta: "from an unemployment fund", ansiosidonnaista: "earnings-related", päivärahaa: "daily allowance", määräytyy: "is determined", peruspäivärahaa: "basic daily allowance", työmarkkinatukea: "labour market subsidy", takautuvasti: "retroactively", osallistuttava: "must take part", laiminlyöt: "you neglect", velvollisuutesi: "your obligations", katkos: "break, gap" },
      qs: [{ q: "Milloin työnhakijaksi pitää ilmoittautua?", opts: ["Ensimmäisenä työttömyyspäivänä", "Kuukauden kuluttua", "Kun hakemus on käsitelty"], a: 0 }, { q: "Mikä määrää ansiosidonnaisen päivärahan suuruuden?", opts: ["Aiemmat tulot", "Ikä", "Perheen koko"], a: 0 }, { q: "Mitä voi tapahtua, jos laiminlyö velvollisuutensa?", opts: ["Etuuteen voi tulla katkos", "Saa lisää rahaa", "Ei mitään"], a: 0 }]
    },
    {
      id: "r-b2-uni", lvl: "B2", genre: "Popular science", t: "Uni rakentaa muistia", te: "Sleep builds memory",
      text: [
        "Moni pitää unta hukkaan heitettynä aikana, mutta tutkijoiden mukaan aivot tekevät yöllä tärkeää työtä. Unen aikana päivällä opitut asiat siirtyvät lyhytkestoisesta muistista pitkäkestoiseen.",
        "Erityisen tärkeää on syvä uni, jota esiintyy eniten yön alkupuolella. Sen aikana aivot vahvistavat hermosolujen välisiä yhteyksiä, joita oppiminen on luonut. Siksi koetta edeltävä valvominen on huono strategia.",
        "Myös päiväunet voivat tehostaa oppimista. Jo puolen tunnin torkut parantavat tutkimusten mukaan vireyttä ja keskittymiskykyä. Liian pitkät päiväunet voivat kuitenkin häiritä yöunta.",
        "Kielenoppijalle tämä tarkoittaa yksinkertaista neuvoa: kertaa uudet sanat illalla ja nuku hyvin. Aamulla huomaat, että moni asia on yllättäen jäänyt mieleen."
      ],
      gloss: { hukkaan: "(hukkaan heitetty = wasted)", heitettynä: "thrown", aivot: "the brain", siirtyvät: "move", lyhytkestoisesta: "from short-term", pitkäkestoiseen: "into long-term", syvä: "deep", esiintyy: "occurs", alkupuolella: "in the first half", vahvistavat: "strengthen", hermosolujen: "of nerve cells", välisiä: "between", edeltävä: "preceding", valvominen: "staying awake", tehostaa: "enhance", torkut: "a nap", vireyttä: "alertness", keskittymiskykyä: "ability to concentrate", kertaa: "revise", mieleen: "(jäänyt mieleen = stuck in memory)" },
      qs: [{ q: "Mitä unen aikana tapahtuu opituille asioille?", opts: ["Ne siirtyvät pitkäkestoiseen muistiin", "Ne unohtuvat", "Ne muuttuvat uniksi"], a: 0 }, { q: "Milloin syvää unta on eniten?", opts: ["Yön alkupuolella", "Aamulla", "Päiväunilla"], a: 0 }, { q: "Mitä kielenoppijalle neuvotaan?", opts: ["Kertaa illalla ja nuku hyvin", "Valvo ennen koetta", "Nuku pitkät päiväunet"], a: 0 }]
    },
    {
      id: "r-c1-talvisota", lvl: "C1", genre: "History", t: "Talvisodan perintö", te: "The legacy of the Winter War",
      text: [
        "Talvisota syttyi 30. marraskuuta 1939, kun Neuvostoliitto hyökkäsi Suomeen. Sota kesti 105 päivää ja päättyi Moskovan rauhaan maaliskuussa 1940. Vaikka Suomi menetti merkittäviä alueita, muun muassa suuren osan Karjalasta, maa säilytti itsenäisyytensä.",
        "Sodan muisto on muovannut suomalaista identiteettiä syvällisesti. Käsite talvisodan henki viittaa yksimielisyyteen, joka syntyi vain kaksi vuosikymmentä sisällissodan jälkeen: eri yhteiskuntaluokat ja poliittiset leirit asettuivat puolustamaan yhteistä isänmaata.",
        "Karjalasta joutui lähtemään yli 400 000 ihmistä, ja heidän asuttamisensa muualle Suomeen oli valtava ponnistus. Siirtokarjalaisten kokemukset kulkevat yhä monissa suvuissa tarinoina menetetystä kodista.",
        "Historioitsijat ovat sittemmin korostaneet, ettei talvisodan kertomus ole yksiselitteinen. Sankaritarinan rinnalla on alettu tarkastella myös sodan inhimillisiä kustannuksia, rintamalla koettuja traumoja ja sitä, miten muistoa on eri aikoina käytetty poliittisiin tarkoituksiin."
      ],
      gloss: { syttyi: "broke out", hyökkäsi: "attacked", menetti: "lost", merkittäviä: "significant", alueita: "territories", säilytti: "preserved", muovannut: "shaped", syvällisesti: "profoundly", henki: "spirit", yksimielisyyteen: "to unanimity, unity", sisällissodan: "of the civil war", yhteiskuntaluokat: "social classes", leirit: "camps", isänmaata: "fatherland", asuttamisensa: "their resettlement", ponnistus: "effort", siirtokarjalaisten: "of the Karelian evacuees", suvuissa: "in families", sittemmin: "since then", yksiselitteinen: "unambiguous", rinnalla: "alongside", inhimillisiä: "human", rintamalla: "at the front" },
      qs: [{ q: "Kuinka kauan talvisota kesti?", opts: ["105 päivää", "Kaksi vuotta", "30 päivää"], a: 0 }, { q: "Mihin käsite \"talvisodan henki\" viittaa?", opts: ["Kansan yksimielisyyteen", "Kylmään talveen", "Rauhansopimukseen"], a: 0 }, { q: "Mitä historioitsijat ovat viime aikoina korostaneet?", opts: ["Että kertomus ei ole yksiselitteinen", "Että sota oli lyhyt", "Että Karjala palautettiin"], a: 0 }]
    },
    {
      id: "r-c1-huoltosuhde", lvl: "C1", genre: "Economy", t: "Hyvinvointivaltio ikääntyvässä Suomessa", te: "The welfare state in an ageing Finland",
      text: [
        "Suomen väestö ikääntyy nopeammin kuin useimpien Euroopan maiden. Syntyvyys on laskenut ennätyksellisen alas, ja suuret ikäluokat ovat siirtyneet eläkkeelle. Tämä heikentää niin sanottua huoltosuhdetta eli työikäisten määrää suhteessa lapsiin ja ikääntyneisiin.",
        "Hyvinvointivaltion palvelut, kuten terveydenhuolto ja koulutus, rahoitetaan pääosin verotuloilla. Kun veronmaksajia on suhteessa vähemmän ja palveluja tarvitsevia enemmän, rahoituspohja kapenee. Ekonomistien mukaan ilman rakenteellisia uudistuksia julkinen velka uhkaa kasvaa kestämättömäksi.",
        "Ratkaisuksi on ehdotettu muun muassa työperäisen maahanmuuton lisäämistä, työurien pidentämistä ja tuottavuuden parantamista digitalisaation avulla. Jokaiseen keinoon liittyy kuitenkin omat haasteensa: kotoutuminen vie aikaa, eikä teknologia yksin korvaa hoitotyötä.",
        "Keskustelussa on harvoin kyse siitä, halutaanko hyvinvointivaltio säilyttää, vaan siitä, millä keinoin se tehdään. Vastaus edellyttää poliittista rohkeutta ja kykyä katsoa vaalikausien yli."
      ],
      gloss: { ikääntyy: "is ageing", syntyvyys: "birth rate", ennätyksellisen: "record(-ly)", ikäluokat: "(suuret ikäluokat = baby boomers)", eläkkeelle: "into retirement", heikentää: "weakens", huoltosuhdetta: "dependency ratio", suhteessa: "in relation", rahoitetaan: "is funded", pääosin: "mainly", rahoituspohja: "funding base", kapenee: "narrows", rakenteellisia: "structural", julkinen: "public", kestämättömäksi: "unsustainable", työperäisen: "work-based", työurien: "of careers", tuottavuuden: "of productivity", keinoon: "to a means", hoitotyötä: "care work", edellyttää: "requires", vaalikausien: "electoral terms" },
      qs: [{ q: "Mitä huoltosuhde tarkoittaa?", opts: ["Työikäisten määrää suhteessa lapsiin ja ikääntyneisiin", "Lääkärien määrää", "Eläkkeiden suuruutta"], a: 0 }, { q: "Miksi rahoituspohja kapenee?", opts: ["Veronmaksajia on suhteessa vähemmän", "Verot nousevat", "Palveluja lakkautetaan"], a: 0 }, { q: "Mistä keskustelussa tekstin mukaan yleensä on kyse?", opts: ["Millä keinoin hyvinvointivaltio säilytetään", "Pitäisikö se lopettaa", "Kuka maksaa velan"], a: 0 }]
    },
    {
      id: "r-c1-vuokra", lvl: "C1", genre: "Legal text", t: "Vuokrasopimuksen irtisanominen", te: "Ending a rental contract",
      text: [
        "Toistaiseksi voimassa olevan vuokrasopimuksen voi irtisanoa kumpi tahansa osapuoli. Irtisanominen on tehtävä todisteellisesti, esimerkiksi kirjallisesti, jotta sen ajankohta voidaan tarvittaessa näyttää toteen.",
        "Vuokralaisen irtisanomisaika on yksi kuukausi. Vuokranantajan irtisanomisaika on kolme kuukautta, jos vuokrasuhde on kestänyt alle vuoden, ja kuusi kuukautta, jos se on kestänyt pidempään. Irtisanomisaika lasketaan sen kalenterikuukauden viimeisestä päivästä, jonka aikana irtisanominen on tehty.",
        "Määräaikaista vuokrasopimusta ei pääsääntöisesti voi irtisanoa, vaan se päättyy sovittuna päivänä. Poikkeuksena ovat tilanteet, joissa toinen osapuoli on olennaisesti rikkonut sopimusta.",
        "Vuokranantajan on ilmoitettava irtisanomisen syy. Jos syy on kohtuuton, tuomioistuin voi vuokralaisen vaatimuksesta julistaa irtisanomisen tehottomaksi."
      ],
      gloss: { toistaiseksi: "until further notice", voimassa: "valid, in force", irtisanoa: "to terminate", osapuoli: "party", todisteellisesti: "verifiably", ajankohta: "point in time", tarvittaessa: "if necessary", toteen: "(näyttää toteen = prove)", irtisanomisaika: "notice period", vuokrasuhde: "tenancy", lasketaan: "is counted", kalenterikuukauden: "of the calendar month", määräaikaista: "fixed-term", pääsääntöisesti: "as a rule", poikkeuksena: "as an exception", olennaisesti: "materially", rikkonut: "breached", kohtuuton: "unreasonable", tuomioistuin: "court", vaatimuksesta: "at the request", julistaa: "declare", tehottomaksi: "ineffective" },
      qs: [{ q: "Mikä on vuokralaisen irtisanomisaika?", opts: ["Yksi kuukausi", "Kolme kuukautta", "Kuusi kuukautta"], a: 0 }, { q: "Mistä irtisanomisaika lasketaan?", opts: ["Kalenterikuukauden viimeisestä päivästä", "Irtisanomispäivästä", "Seuraavan kuun 15. päivästä"], a: 0 }, { q: "Voiko määräaikaisen sopimuksen yleensä irtisanoa?", opts: ["Ei pääsääntöisesti", "Kyllä, aina", "Vain talvella"], a: 0 }]
    },
    {
      id: "r-c2-kotiinpaluu", lvl: "C2", genre: "Literary prose", t: "Kotiinpaluu", te: "Homecoming",
      text: [
        "Juna hiljensi vauhtiaan, ja ikkunan takana vilahti asema, jonka nimen hän oli tuntenut koko ikänsä mutta jota ei ollut nähnyt kahteenkymmeneen vuoteen. Laituri oli lyhentynyt, tai sitten hän itse oli kasvanut; muisti ei ollut koskaan ollut luotettava mittari.",
        "Isän talo seisoi yhä mäen päällä harmaana ja hiljaisena kuin vanha koira, joka ei enää jaksa nousta tervehtimään. Pihakoivu oli kaadettu. Sen paikalla kasvoi nokkosia, ja hän ajatteli, että juuri niin muistotkin toimivat: kun jotain poistaa, tilalle versoo jotain muuta, harvoin parempaa.",
        "Ovi oli lukossa. Avain lepäsi edelleen räystään alla ruosteisena ja uskollisena, ikään kuin talo olisi koko ajan odottanut hänen palaavan. Hän seisoi kynnyksellä pitkään ennen kuin uskaltautui sisään.",
        "Keittiössä tuoksui kylmä uuni ja jokin kaukainen, tunnistamaton – ehkä isän piippu, ehkä vain hänen oma kaipuunsa, joka oli vuosien mittaan oppinut tuoksumaan. Hän istuutui pöydän ääreen tyhjin käsin, kuin olisi tullut kylään, eikä tiennyt, kenen luo."
      ],
      gloss: { hiljensi: "slowed", vauhtiaan: "its speed", vilahti: "flashed past", laituri: "platform", lyhentynyt: "become shorter", luotettava: "reliable", mittari: "gauge", jaksa: "has the strength", tervehtimään: "to greet", pihakoivu: "the yard birch", kaadettu: "felled", nokkosia: "nettles", versoo: "sprouts", räystään: "of the eaves", ruosteisena: "rusty", uskollisena: "faithful", ikään: "(ikään kuin = as if)", kynnyksellä: "on the threshold", uskaltautui: "ventured", tunnistamaton: "unrecognisable", piippu: "pipe", kaipuunsa: "his/her longing", mittaan: "(vuosien mittaan = over the years)", tyhjin: "(tyhjin käsin = empty-handed)", kylään: "visiting", luo: "(kenen luo = to whose place)" },
      qs: [{ q: "Kuinka kauan kertoja ei ollut nähnyt asemaa?", opts: ["Kaksikymmentä vuotta", "Kaksi vuotta", "Viisi vuotta"], a: 0 }, { q: "Mihin talo rinnastetaan?", opts: ["Vanhaan koiraan", "Linnaan", "Junaan"], a: 0 }, { q: "Mitä \"tyhjin käsin\" tarkoittaa?", opts: ["empty-handed", "with full hands", "with bare hands"], a: 0 }]
    },
    {
      id: "r-c2-sisu", lvl: "C2", genre: "Essay", t: "Sisu – myytti vai voimavara?", te: "Sisu: myth or resource?",
      text: [
        "Harva suomalainen sana on saanut yhtä paljon kansainvälistä huomiota kuin sisu. Sitä on tarjottu selitykseksi niin talvisodan torjuntavoitoille kuin suomalaisten urheilumenestykselle, ja viime vuosina se on päätynyt jopa itsehoito-oppaiden kansiin.",
        "Käsitteen suosio ei kuitenkaan tee siitä yksiselitteistä. Sisu voidaan ymmärtää sitkeytenä, joka auttaa kestämään vastoinkäymisiä, mutta yhtä hyvin itsepäisyytenä, joka estää pyytämästä apua. Tutkijat ovatkin varoittaneet romantisoimasta ominaisuutta, jonka varjopuolena voi olla uupumus ja yksinäinen pärjääminen.",
        "Sisun esittäminen kansallisena ominaisuutena on myös ongelmallista. Kansakuntia ei voi pelkistää yhteen luonteenpiirteeseen, eikä sinnikkyys ole minkään kansan yksinoikeus. Kenties sisu kertoo vähemmän suomalaisista itsestään ja enemmän siitä tarinasta, jonka he ovat halunneet itsestään kertoa.",
        "Silti sanalla on arvonsa. Parhaimmillaan sisu ei ole hammasta purren eteenpäin puskemista vaan kykyä jatkaa järkevästi silloinkin, kun loppu ei vielä näy – ja ymmärrystä siitä, milloin on viisasta pysähtyä."
      ],
      gloss: { huomiota: "attention", tarjottu: "offered", torjuntavoitoille: "for defensive victories", urheilumenestykselle: "for sporting success", päätynyt: "ended up", "itsehoito-oppaiden": "of self-help guides", kansiin: "onto the covers", yksiselitteistä: "unambiguous", sitkeytenä: "as perseverance", vastoinkäymisiä: "adversities", itsepäisyytenä: "as stubbornness", varoittaneet: "warned", romantisoimasta: "against romanticising", ominaisuutta: "a trait", varjopuolena: "as a downside", uupumus: "burnout", pärjääminen: "coping alone", pelkistää: "reduce", luonteenpiirteeseen: "to a character trait", sinnikkyys: "persistence", yksinoikeus: "monopoly", purren: "(hammasta purren = with gritted teeth)", puskemista: "pushing" },
      qs: [{ q: "Minkä selitykseksi sisua on tarjottu?", opts: ["Torjuntavoittojen ja urheilumenestyksen", "Talouskasvun", "Kieliopin"], a: 0 }, { q: "Mikä voi olla sisun varjopuoli?", opts: ["Uupumus ja yksinäinen pärjääminen", "Liika avuliaisuus", "Laiskuus"], a: 0 }, { q: "Mitä sisu on kirjoittajan mukaan parhaimmillaan?", opts: ["Kykyä jatkaa järkevästi ja tietää, milloin pysähtyä", "Periksiantamattomuutta hinnalla millä hyvänsä", "Suomalaisten yksinoikeus"], a: 0 }]
    },
    {
      id: "r-c2-kalevala", lvl: "C2", genre: "Cultural essay", t: "Kalevalan kaiku", te: "The echo of the Kalevala",
      text: [
        "Kun Elias Lönnrot julkaisi Kalevalan vuonna 1835, Suomi oli Venäjän keisarikunnan autonominen suuriruhtinaskunta, ja sivistyneistö puhui pääasiassa ruotsia. Itä-Suomesta ja Vienan Karjalasta kerätyistä runoista koottu eepos antoi suomen kielelle arvovaltaa, jota sillä ei ollut aiemmin ollut.",
        "Laajennettu Uusi Kalevala ilmestyi vuonna 1849, ja sen avausrivit tuntee yhä lähes jokainen suomalainen: ”Mieleni minun tekevi, aivoni ajattelevi.” Runomitta, niin sanottu kalevalamitta, on nelipolvista trokeeta, jossa alkusointu ja kertaus luovat lumoavan rytmin.",
        "Kalevalan vaikutus ulottuu kauas kirjallisuuden ulkopuolelle. Akseli Gallen-Kallelan maalaukset, Jean Sibeliuksen sävellykset ja jopa J. R. R. Tolkienin keksimä haltiakieli ammensivat siitä aineksia. Kansalliseepos oli kuin peili, johon kansakunta katsoi ja näki itsensä ensimmäistä kertaa.",
        "Nykylukijalle Kalevala ei ole helppo. Sen kieli on vanhahtavaa, ja monet sanat ovat murteellisia tai kokonaan unohtuneita. Silti sen säkeissä elää jotain, mikä tuntuu edelleen tutulta: luottamus sanan voimaan."
      ],
      gloss: { julkaisi: "published", keisarikunnan: "of the empire", suuriruhtinaskunta: "grand duchy", sivistyneistö: "the educated class", pääasiassa: "mainly", kerätyistä: "collected", koottu: "compiled", eepos: "epic", arvovaltaa: "prestige", laajennettu: "expanded", ilmestyi: "appeared", avausrivit: "opening lines", tekevi: "(old form of tekee) makes, wants", ajattelevi: "(old form of ajattelee) thinks", runomitta: "metre", nelipolvista: "four-foot", trokeeta: "trochee", alkusointu: "alliteration", kertaus: "repetition", lumoavan: "enchanting", ulottuu: "extends", sävellykset: "compositions", haltiakieli: "elvish language", ammensivat: "drew", aineksia: "material", vanhahtavaa: "archaic", murteellisia: "dialectal", säkeissä: "in the verses", luottamus: "trust" },
      qs: [{ q: "Milloin ensimmäinen Kalevala julkaistiin?", opts: ["1835", "1849", "1917"], a: 0 }, { q: "Mikä on kalevalamitta?", opts: ["Nelipolvista trokeeta", "Riimitöntä proosaa", "Jambista pentametriä"], a: 0 }, { q: "Mikä Kalevalan säkeissä tuntuu tekstin mukaan yhä tutulta?", opts: ["Luottamus sanan voimaan", "Ruotsin kieli", "Venäjän valta"], a: 0 }]
    }
  ];
  if (window.TV_ADV) R.forEach(r => window.TV_ADV.readers.push(r));
})();
