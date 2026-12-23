/* Comparison words: basic, "more" (komparatiivi) and "most" (superlatiivi), with an example for each.
   [basic, English, more, most, "more" example, English, "most" example, English, extras]
   extras: alt = other accepted spellings, c / s = a note for a "more" / "most" form the usual rule does not explain. */
window.TV_COMPARE = [
  { id: "irr", t: "Irregular", h: "Learn these by heart. They are the ones you will use most.", rows: [
    ["hyvä", "good", "parempi", "paras", "Tämä kahvi on parempi kuin tuo.", "This coffee is better than that one.", "Tämä on kaupungin paras ravintola.", "This is the best restaurant in town.", { c: "hyvä changes completely: parempi.", s: "paras is irregular. Its stem is parhaa-: parhaan, parhaassa." }],
    ["pitkä", "long; tall", "pidempi", "pisin", "Veljeni on pidempi kuin minä.", "My brother is taller than me.", "Kemijoki on Suomen pisin joki.", "The Kemijoki is Finland's longest river.", { alt: ["pitempi"], c: "Both pidempi and pitempi are correct.", s: "tk turns into s: pisin." }],
    ["paljon", "a lot, much", "enemmän", "eniten", "Tarvitsen enemmän aikaa.", "I need more time.", "Kuka teistä lukee eniten?", "Which of you reads the most?", { c: "paljon changes completely: enemmän.", s: "Irregular adverbs end in -iten: eniten." }],
    ["vähän", "a little, few", "vähemmän", "vähiten", "Tänä vuonna satoi vähemmän lunta kuin viime vuonna.", "Less snow fell this year than last year.", "Tämä auto kuluttaa vähiten bensaa.", "This car uses the least petrol.", { c: "It rhymes with its opposite: enemmän – vähemmän.", s: "It rhymes with its opposite: eniten – vähiten." }],
    ["hyvin", "well", "paremmin", "parhaiten", "Nukuin viime yönä paremmin.", "I slept better last night.", "Aino laulaa kuorossa parhaiten.", "Aino sings best in the choir.", { c: "The adverb of parempi: how something is done.", s: "The adverb of paras: stem parhaa-, ending -iten." }],
    ["mielellään", "gladly", "mieluummin", "mieluiten", "Juon mieluummin teetä kuin kahvia.", "I would rather drink tea than coffee.", "Mitä teet mieluiten vapaa-ajalla?", "What do you most like to do in your free time?", { c: "mieluummin means “rather”.", s: "mieluiten means “most gladly, best of all”." }],
    ["lähellä", "near", "lähempänä", "lähimpänä", "Asun nyt lähempänä työpaikkaa.", "I live closer to work now.", "Kuka asuu lähimpänä koulua?", "Who lives nearest to the school?", { c: "Places compare with -mpänä: lähempänä.", s: "Places use -impänä for “most”: lähimpänä." }],
    ["kaukana", "far away", "kauempana", "kauimpana", "Kauppa on kauempana kuin asema.", "The shop is further away than the station.", "Talomme on kauimpana tiestä.", "Our house is furthest from the road.", { c: "Places compare with -mpana: kauempana.", s: "Places use -impana for “most”: kauimpana." }]
  ] },
  { id: "add", t: "Just add -mpi", h: "The stem stays the same: iso → isompi. Before -in, a final a or ä drops: nopea → nopein.", rows: [
    ["iso", "big", "isompi", "isoin", "Uusi asuntomme on isompi kuin vanha.", "Our new flat is bigger than the old one.", "Kenellä on isoin laukku?", "Who has the biggest bag?"],
    ["huono", "bad", "huonompi", "huonoin", "Sää on tänään huonompi kuin eilen.", "The weather is worse today than yesterday.", "Tämä on vuoden huonoin elokuva.", "This is the worst film of the year."],
    ["nopea", "fast", "nopeampi", "nopein", "Juna on nopeampi kuin bussi.", "The train is faster than the bus.", "Kuka on luokan nopein juoksija?", "Who is the fastest runner in the class?"],
    ["vaikea", "difficult", "vaikeampi", "vaikein", "Tämä tehtävä on vaikeampi kuin edellinen.", "This task is more difficult than the previous one.", "Viimeinen kysymys oli vaikein.", "The last question was the most difficult."],
    ["tärkeä", "important", "tärkeämpi", "tärkein", "Terveys on tärkeämpi kuin raha.", "Health is more important than money.", "Perhe on minulle tärkein asia.", "Family is the most important thing to me."],
    ["mukava", "comfortable; nice", "mukavampi", "mukavin", "Tämä tuoli on mukavampi kuin tuo.", "This chair is more comfortable than that one.", "Tämä on talon mukavin sohva.", "This is the most comfortable sofa in the house."],
    ["korkea", "high; tall", "korkeampi", "korkein", "Tämä torni on korkeampi kuin kirkko.", "This tower is taller than the church.", "Halti on Suomen korkein tunturi.", "Halti is Finland's highest fell."],
    ["pimeä", "dark (no light)", "pimeämpi", "pimein", "Marraskuu on pimeämpi kuin syyskuu.", "November is darker than September.", "Joulukuu on vuoden pimein kuukausi.", "December is the darkest month of the year."],
    ["rohkea", "brave", "rohkeampi", "rohkein", "Olet rohkeampi kuin luulet.", "You are braver than you think.", "Pikkusisko oli meistä rohkein.", "My little sister was the bravest of us."],
    ["vapaa", "free", "vapaampi", "vapain", "Kesällä aikatauluni on vapaampi.", "In summer my schedule is freer.", "Sunnuntai on viikkoni vapain päivä.", "Sunday is the freest day of my week."],
    ["kiinnostava", "interesting", "kiinnostavampi", "kiinnostavin", "Kirja on kiinnostavampi kuin elokuva.", "The book is more interesting than the film.", "Historia on minusta kiinnostavin aine.", "I think history is the most interesting subject."],
    ["painava", "heavy", "painavampi", "painavin", "Sinun laukkusi on painavampi kuin minun.", "Your bag is heavier than mine.", "Tämä laatikko on kaikista painavin.", "This box is the heaviest of all."],
    ["ahkera", "hard-working", "ahkerampi", "ahkerin", "Siskoni on ahkerampi kuin minä.", "My sister is more hard-working than me.", "Liisa on luokan ahkerin oppilas.", "Liisa is the most hard-working pupil in the class."],
    ["makea", "sweet", "makeampi", "makein", "Mansikka on makeampi kuin puolukka.", "A strawberry is sweeter than a lingonberry.", "Tämä kakku on kaikista makein.", "This cake is the sweetest of all."],
    ["leveä", "wide", "leveämpi", "levein", "Uusi tie on leveämpi kuin vanha.", "The new road is wider than the old one.", "Tämä on kaupungin levein katu.", "This is the widest street in the city."],
    ["kapea", "narrow", "kapeampi", "kapein", "Tämä ovi on kapeampi kuin tuo.", "This door is narrower than that one.", "Tämä on kaupungin kapein katu.", "This is the narrowest street in the city."]
  ] },
  { id: "ae", t: "a, ä → e", h: "Two-syllable words ending in -a or -ä change it to e before -mpi: vanha → vanhempi.", rows: [
    ["vanha", "old", "vanhempi", "vanhin", "Isoveljeni on kolme vuotta vanhempi kuin minä.", "My big brother is three years older than me.", "Turku on Suomen vanhin kaupunki.", "Turku is Finland's oldest city."],
    ["kylmä", "cold", "kylmempi", "kylmin", "Tänään on kylmempi kuin eilen.", "It is colder today than yesterday.", "Helmikuu on usein vuoden kylmin kuukausi.", "February is often the coldest month of the year."],
    ["kuuma", "hot", "kuumempi", "kuumin", "Heinäkuu oli kuumempi kuin kesäkuu.", "July was hotter than June.", "Tämä on saunan kuumin paikka.", "This is the hottest spot in the sauna."],
    ["hauska", "fun; funny", "hauskempi", "hauskin", "Tämä peli on hauskempi kuin tuo.", "This game is more fun than that one.", "Se oli kesän hauskin päivä.", "It was the most fun day of the summer."],
    ["vahva", "strong", "vahvempi", "vahvin", "Karhu on vahvempi kuin susi.", "A bear is stronger than a wolf.", "Kuka on maailman vahvin mies?", "Who is the strongest man in the world?"],
    ["varma", "sure, certain", "varmempi", "varmin", "Nyt olen varmempi kuin ennen.", "Now I am surer than before.", "Juna on varmin tapa ehtiä ajoissa.", "The train is the surest way to get there on time."],
    ["kova", "hard; loud", "kovempi", "kovin", "Timantti on kovempi kuin lasi.", "Diamond is harder than glass.", "Timantti on luonnon kovin aine.", "Diamond is the hardest substance in nature."],
    ["ruma", "ugly", "rumempi", "rumin", "Tämä takki on rumempi kuin tuo.", "This coat is uglier than that one.", "Se on kadun rumin talo.", "It is the ugliest house on the street."],
    ["tyhjä", "empty", "tyhjempi", "tyhjin", "Bussi oli tyhjempi kuin eilen.", "The bus was emptier than yesterday.", "Tämä on junan tyhjin vaunu.", "This is the emptiest carriage on the train."],
    ["köyhä", "poor", "köyhempi", "köyhin", "Maa oli ennen köyhempi kuin nyt.", "The country used to be poorer than it is now.", "Se oli silloin Euroopan köyhin maa.", "At that time it was the poorest country in Europe."],
    ["kuiva", "dry", "kuivempi", "kuivin", "Tämä kesä on kuivempi kuin viime kesä.", "This summer is drier than last summer.", "Kevät on vuoden kuivin aika.", "Spring is the driest time of the year."],
    ["tumma", "dark (colour)", "tummempi", "tummin", "Tämä sininen on tummempi kuin tuo.", "This blue is darker than that one.", "Tämä on kaupan tummin leipä.", "This is the darkest bread in the shop."],
    ["laiska", "lazy", "laiskempi", "laiskin", "Kissa on laiskempi kuin koira.", "The cat is lazier than the dog.", "Kuka on perheen laiskin?", "Who is the laziest in the family?"]
  ] },
  { id: "weak", t: "Weaker consonant", h: "The consonant weakens in both forms: helppo → helpompi, halpa → halvempi.", rows: [
    ["helppo", "easy", "helpompi", "helpoin", "Tämä harjoitus on helpompi kuin edellinen.", "This exercise is easier than the previous one.", "Valitse helpoin vaihtoehto.", "Choose the easiest option."],
    ["halpa", "cheap", "halvempi", "halvin", "Bussi on halvempi kuin taksi.", "The bus is cheaper than a taxi.", "Mikä on halvin lippu?", "Which is the cheapest ticket?"],
    ["heikko", "weak", "heikompi", "heikoin", "Signaali on täällä heikompi kuin kaupungissa.", "The signal is weaker here than in the city.", "Matematiikka oli koulussa heikoin aineeni.", "Maths was my weakest subject at school."],
    ["tarkka", "precise, exact", "tarkempi", "tarkin", "Uusi kartta on tarkempi kuin vanha.", "The new map is more precise than the old one.", "Tämä on talon tarkin kello.", "This is the most accurate clock in the house."],
    ["märkä", "wet", "märempi", "märin", "Takkini on märempi kuin sinun.", "My coat is wetter than yours.", "Lokakuu oli syksyn märin kuukausi.", "October was the wettest month of the autumn."]
  ] },
  { id: "stem", t: "Different stem", h: "Use the stem (vartalo), not the basic form: kallis → kallii- → kalliimpi, iloinen → iloise- → iloisempi.", rows: [
    ["pieni", "small", "pienempi", "pienin", "Tämä huone on pienempi kuin keittiö.", "This room is smaller than the kitchen.", "Tämä on kaupan pienin koko.", "This is the smallest size in the shop."],
    ["suuri", "big, great", "suurempi", "suurin", "Espoo on suurempi kuin Turku.", "Espoo is bigger than Turku.", "Helsinki on Suomen suurin kaupunki.", "Helsinki is Finland's biggest city."],
    ["nuori", "young", "nuorempi", "nuorin", "Siskoni on nuorempi kuin minä.", "My sister is younger than me.", "Olen perheen nuorin.", "I am the youngest in the family."],
    ["uusi", "new", "uudempi", "uusin", "Tämä malli on uudempi kuin tuo.", "This model is newer than that one.", "Onko tämä uusin versio?", "Is this the newest version?", { s: "Before i the stem has s again: uude- → uus- + in." }],
    ["kaunis", "beautiful", "kauniimpi", "kaunein", "Järvi on illalla kauniimpi kuin päivällä.", "The lake is more beautiful in the evening than in the daytime.", "Tämä on Suomen kaunein järvi.", "This is the most beautiful lake in Finland."],
    ["kallis", "expensive", "kalliimpi", "kallein", "Taksi on kalliimpi kuin bussi.", "A taxi is more expensive than the bus.", "Tämä on kaupan kallein takki.", "This is the most expensive coat in the shop."],
    ["hidas", "slow", "hitaampi", "hitain", "Bussi on hitaampi kuin juna.", "The bus is slower than the train.", "Tämä on toimiston hitain tietokone.", "This is the slowest computer in the office."],
    ["lämmin", "warm", "lämpimämpi", "lämpimin", "Olohuone on lämpimämpi kuin makuuhuone.", "The living room is warmer than the bedroom.", "Heinäkuu on vuoden lämpimin kuukausi.", "July is the warmest month of the year."],
    ["lyhyt", "short", "lyhyempi", "lyhyin", "Helmikuu on lyhyempi kuin tammikuu.", "February is shorter than January.", "Helmikuu on vuoden lyhyin kuukausi.", "February is the shortest month of the year.", { alt: ["lyhempi", "lyhin"] }],
    ["kevyt", "light (not heavy)", "kevyempi", "kevyin", "Uusi puhelin on kevyempi kuin vanha.", "The new phone is lighter than the old one.", "Tämä on kaupan kevyin reppu.", "This is the lightest backpack in the shop."],
    ["rikas", "rich", "rikkaampi", "rikkain", "Hän on rikkaampi kuin luulin.", "He or she is richer than I thought.", "Kuka on maailman rikkain ihminen?", "Who is the richest person in the world?"],
    ["puhdas", "clean", "puhtaampi", "puhtain", "Ilma on maalla puhtaampi kuin kaupungissa.", "The air is cleaner in the country than in the city.", "Tämä on Suomen puhtain ranta.", "This is the cleanest beach in Finland."],
    ["kirkas", "bright; clear", "kirkkaampi", "kirkkain", "Uusi lamppu on kirkkaampi kuin vanha.", "The new lamp is brighter than the old one.", "Sirius on yötaivaan kirkkain tähti.", "Sirius is the brightest star in the night sky."],
    ["iloinen", "happy, cheerful", "iloisempi", "iloisin", "Olet tänään iloisempi kuin eilen.", "You are happier today than yesterday.", "Se oli elämäni iloisin päivä.", "It was the happiest day of my life."],
    ["onnellinen", "happy (content)", "onnellisempi", "onnellisin", "Olen täällä onnellisempi kuin ennen.", "I am happier here than before.", "Suomi on maailman onnellisin maa.", "Finland is the happiest country in the world."],
    ["surullinen", "sad", "surullisempi", "surullisin", "Loppu oli surullisempi kuin alku.", "The end was sadder than the beginning.", "Tämä on levyn surullisin laulu.", "This is the saddest song on the record."],
    ["ystävällinen", "friendly, kind", "ystävällisempi", "ystävällisin", "Uusi naapuri on ystävällisempi kuin entinen.", "The new neighbour is friendlier than the previous one.", "Hän on työpaikan ystävällisin ihminen.", "He or she is the friendliest person at work."],
    ["kiireinen", "busy", "kiireisempi", "kiireisin", "Perjantai on kiireisempi kuin maanantai.", "Friday is busier than Monday.", "Joulukuu on vuoden kiireisin kuukausi.", "December is the busiest month of the year."],
    ["hiljainen", "quiet", "hiljaisempi", "hiljaisin", "Kirjasto on hiljaisempi kuin kahvila.", "The library is quieter than the café.", "Tämä on hotellin hiljaisin huone.", "This is the quietest room in the hotel."],
    ["tavallinen", "ordinary, common", "tavallisempi", "tavallisin", "Tämä nimi on tavallisempi kuin tuo.", "This name is more common than that one.", "Korhonen on Suomen tavallisin sukunimi.", "Korhonen is the most common surname in Finland."],
    ["likainen", "dirty", "likaisempi", "likaisin", "Auto on likaisempi kuin viime viikolla.", "The car is dirtier than last week.", "Tämä on talon likaisin ikkuna.", "This is the dirtiest window in the house."],
    ["avoin", "open", "avoimempi", "avoimin", "Keskustelu oli tänään avoimempi kuin ennen.", "The discussion was more open today than before.", "Hän on ryhmän avoimin ihminen.", "He or she is the most open person in the group."],
    ["väsynyt", "tired", "väsyneempi", "väsynein", "Olen tänään väsyneempi kuin eilen.", "I am more tired today than yesterday.", "Kuka teistä on väsynein?", "Which of you is the most tired?"],
    ["terve", "healthy", "terveempi", "tervein", "Olen nyt terveempi kuin ennen.", "I am healthier now than before.", "Hän on meistä tervein.", "He or she is the healthiest of us."]
  ] },
  { id: "adv", t: "Adverbs · how", h: "Words that tell how something is done never end in -mpi. They end in -mmin and -immin: Juna kulkee nopeammin.", rows: [
    ["nopeasti", "quickly", "nopeammin", "nopeimmin", "Juna kulkee nopeammin kuin bussi.", "The train goes faster than the bus.", "Kuka juoksee nopeimmin?", "Who runs fastest?"],
    ["hitaasti", "slowly", "hitaammin", "hitaimmin", "Voisitko puhua hitaammin?", "Could you speak more slowly?", "Isoisä kävelee meistä hitaimmin.", "Grandfather walks the slowest of us."],
    ["usein", "often", "useammin", "useimmin", "Käyn nykyään useammin salilla.", "I go to the gym more often these days.", "Kuka teistä käy useimmin saunassa?", "Which of you goes to the sauna most often?"],
    ["helposti", "easily", "helpommin", "helpoimmin", "Opin sanat helpommin kuvien avulla.", "I learn words more easily with pictures.", "Miten sinne pääsee helpoimmin?", "What is the easiest way to get there?"],
    ["selvästi", "clearly", "selvemmin", "selvimmin", "Voisitko sanoa sen selvemmin?", "Could you say it more clearly?", "Tämä kirja selittää asian selvimmin.", "This book explains it most clearly."],
    ["kauniisti", "beautifully", "kauniimmin", "kauneimmin", "Kirjoitat kauniimmin kuin minä.", "You write more beautifully than me.", "Kuka laulaa kauneimmin?", "Who sings most beautifully?"],
    ["aikaisin", "early", "aikaisemmin", "aikaisimmin", "Heräsin tänään aikaisemmin kuin eilen.", "I woke up earlier today than yesterday.", "Kuka tulee aina aikaisimmin töihin?", "Who always comes to work earliest?"],
    ["huonosti", "badly", "huonommin", "huonoimmin", "Nukuin viime yönä huonommin kuin yleensä.", "I slept worse than usual last night.", "Nukun aina huonoimmin matkoilla.", "I always sleep worst when I travel."]
  ] }
];
