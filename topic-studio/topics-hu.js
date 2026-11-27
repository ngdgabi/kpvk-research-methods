window.KPVK_RESEARCH_TOPICS_HU = [
  {
    "label": "A fenntartható fejlődés mutatói",
    "title": "A 21. század gazdasági, társadalmi és környezeti kihívásai, fenntarthatóság, fenntartható fejlődés",
    "method": "Meglévő statisztikai adatok másodelemzése",
    "sourceType": "Nyilvános statisztikai idősorok",
    "interest": "Trendek összehasonlítása",
    "question": "Hogyan változott 2015 és 2023 között Magyarországon és Ausztriában az egy főre jutó reál-GDP, az otthonuk megfelelő fűtését anyagilag vállalni nem tudók aránya és a megújuló energia részaránya?",
    "why": "A három idősorból megállapítható, hogy a gazdasági teljesítmény, a fűtési nehézség és az energiaszerkezet mutatója azonos irányban mozdult-e el. Mindegyiket a saját mértékegységében értelmezzük.",
    "unit": "Egy megfigyelési egység egy ország egy adott évben. Egy ország–évhez legfeljebb három mutatóérték tartozik.",
    "sample": "Vizsgáld Magyarországot és Ausztriát 2015-től 2023-ig, mind a kilenc évben. Így 18 ország–év és legfeljebb 54 számszerű érték áll rendelkezésre. A következtetés erre a két szomszédos országra vonatkozik.",
    "collect": [
      "Töltsd le az első eszközben felsorolt három Eurostat-táblát. Mindegyikben éves gyakoriságot, azonos országokat és azonos éveket válassz. Az eredeti fájlokat a letöltés dátumával együtt őrizd meg.",
      "Az adatlap minden sorába egy ország, egy év és egy mutató kerüljön. Másold át a mértékegységet és az eredeti adatjelzést. A hiányzó értéket jelöld NA-val. Definícióváltásnál töltsd ki az összehasonlíthatósági naplót."
    ],
    "pilot": "Először csak Magyarország kezdő és záró évi értékeit keresd ki. Egy társad a rögzített szűrőbeállítások alapján keresse meg önállóan az egyik számot.",
    "analysis": "Készíts három külön vonaldiagramot, mindegyiken két ország adataival. Ha a 2015-ös bázisérték alkalmas rá, az egy főre jutó reál-GDP-t országonként számítsd át 2015 = 100 indexre. A két aránymutató változását a 2023-as és a 2015-ös érték különbségeként, százalékpontban közöld. Látszódjanak az adathiányok és az idősor törései.",
    "claim": "Megadhatod, hogy a vizsgált időszakban a két országban melyik mutató milyen irányban és mennyit változott.",
    "limit": "Az országos átlag elfedi az országon belüli különbségeket. A két együtt mozgó idősor még nem igazolja, hogy a megújuló energia terjedése változtatta meg a fűtési nehézséget. Egy módszertani törés a kezdő és a záró érték összevetését is megkérdőjelezheti.",
    "alt": "Ha csak egy országra van teljes idősorod, hasonlíts össze időszakokat Magyarországon, és szűkítsd a kérdést. A lehetséges magyarázatokat egy jól körülhatárolt energiapolitikai dokumentumcsoport elemzésével vizsgálhatod tovább.",
    "ethics": "Nyilvánosan elérhető, összesített adatokkal dolgozz. A közölt értékek mellett őrizd meg az adatkódot, a lekérdezés napját, a szűrőket és az adatjelzéseket.",
    "timeline": "1. hét – ellenőrizd a szűrőket és a kezdő, illetve záró év adatait. 2. hét – töltsd ki és ellenőrizd az adatlapot. 3. hét – ábrázold a három trendet, jelöld a töréseket, és írj 200 szavas értelmezést.",
    "deliverable": "Három vonaldiagram, országonként és mutatónként egy változástábla, valamint egy mondat az értelmezés korlátjáról.",
    "tools": [
      {
        "name": "Mutatójegyzék és adatkinyerési lap",
        "use": "Az Eurostat adatböngészőjében válaszd a 2015–2023 közötti éveket, Magyarországot és Ausztriát. Egy CSV-sorba egy megfigyelt értéket írj. Az aránymutató meghatározásához a nevező is hozzátartozik.",
        "cols": [
          "Mutató és adatkód",
          "Rögzített beállítás",
          "Mértékegység"
        ],
        "rows": [
          [
            "Gazdasági · sdg_08_10",
            "Egy főre jutó reál-GDP láncvolumenben. Mindkét országnál ugyanazt az euróban kifejezett, azonos referenciaévű idősorváltozatot használd.",
            "Változatlan áras euró/fő. Írd fel a referenciaévet."
          ],
          [
            "Társadalmi · sdg_07_60",
            "Az otthonukat anyagi okból megfelelően fűteni nem tudók aránya. A teljes népességet válaszd a szegénységi helyzet szerinti bontásból.",
            "A népesség százaléka"
          ],
          [
            "Környezeti · sdg_07_40",
            "A megújuló energia részaránya a bruttó végső energiafogyasztásban. Az összes ágazatra vonatkozó értéket válaszd.",
            "A bruttó végső energiafogyasztás százaléka"
          ]
        ],
        "instruction": "A nem elérhető érték helyére írj NA-t. Őrizd meg a forrás jelzését és az indexálás előtti nyers értéket. Add meg az adatforrás tartós hivatkozását és a lekérdezés dátumát.",
        "fields": [
          "ország",
          "év",
          "mutatókód",
          "kiválasztott szűrők",
          "mértékegység és referenciaév",
          "érték vagy NA",
          "eredeti adatjelzés",
          "forrás URL",
          "lekérdezés napja"
        ],
        "sheet": "indicator-extraction",
        "blankRows": [
          [
            "HU",
            "2015",
            "sdg_08_10",
            "",
            "",
            "",
            "",
            "",
            ""
          ],
          [
            "AT",
            "2015",
            "sdg_08_10",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ]
      },
      {
        "name": "Összehasonlíthatósági napló",
        "use": "Külön sorban rögzíts minden olyan döntést, amely befolyásolja a kivonást vagy az időszakok összekapcsolását. A bejegyzésből egy társad is értse meg az indoklást.",
        "cols": [
          "Mit ellenőrizz?",
          "Hogyan dönts?"
        ],
        "rows": [
          [
            "Mértékegység",
            "Ellenőrizd az egységet és a referenciaévet. Növekedés összevetéséhez képezz országonként azonos bázisú GDP-indexet."
          ],
          [
            "Nevező",
            "Ágazati részarányt vagy szegénységi alcsoportot csak azonos tartalmú csoporttal vess össze."
          ],
          [
            "Hiányzó év",
            "Hagyd üresen a vonalat. Ha a kezdő vagy záró érték hiányzik, adj meg másik, pontosan jelzett időszakot, vagy mellőzd a változás számítását."
          ],
          [
            "Törés vagy becslés",
            "Másold át a jelzést, és olvasd el a metaadatot. Feloldatlan törésnél szakítsd meg a vonalat. A becsült és előzetes értékeket jelöld."
          ],
          [
            "A változás iránya",
            "A fűtési nehézség mutatójának növekedése azt jelenti, hogy többen jeleznek nehézséget. Minden mutató irányát külön értelmezd."
          ]
        ],
        "instruction": "Jelzett idősornál rögzítsd a metaadatra mutató hivatkozást és a döntést. Megtarthatod az értéket megjegyzéssel, felbonthatod az időszakot, vagy elhagyhatod a végpontok összevetését.",
        "fields": [
          "ország",
          "mutató",
          "év vagy időszak",
          "kérdéses érték vagy jelzés",
          "metaadat URL",
          "döntés",
          "indoklás",
          "ellenőrző kódja"
        ],
        "sheet": "comparability-log",
        "blankRows": [
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ]
      }
    ],
    "practice": {
      "prompt": "Egy fiktív idősorban a megújuló energia részaránya 18%-ról 24%-ra nő. Egy hallgató úgy véli, ettől biztosan csökkent a fűtési nehézség. Mi állapítható meg a két számból?",
      "options": [
        "A növekedés 6 százalékpont. A fűtési nehézséghez külön idősor szükséges.",
        "A növekedés 6%, és kevesebben küzdenek fűtési nehézséggel.",
        "A háztartások azért váltottak energiahordozót, mert olcsóbb lett az áram."
      ],
      "feedback": "24 − 18 = 6 százalékpont. A relatív növekedés 6/18, vagyis körülbelül 33%. A fűtési nehézség irányát és a háztartások döntéseinek okát ebből az idősorból nem lehet levezetni.",
      "correct": 0
    },
    "sources": [
      [
        "Eurostat · egy főre jutó reál-GDP",
        "https://ec.europa.eu/eurostat/databrowser/view/sdg_08_10/default/line?lang=en"
      ],
      [
        "Eurostat · a lakás megfelelő fűtésének nehézsége szegénységi helyzet szerint",
        "https://ec.europa.eu/eurostat/databrowser/product/view/sdg_07_60"
      ],
      [
        "Eurostat · a megújuló energia részaránya ágazatonként",
        "https://ec.europa.eu/eurostat/databrowser/product/view/sdg_07_40?lang=en"
      ]
    ],
    "id": 1,
    "slug": "sustainability-indicators",
    "staff": "Iván Zádori / Roland Nagy",
    "access": "desk",
    "originalTitle": "Economic, social, and environmental challenges of the 21st century, sustainability, sustainable development"
  },
  {
    "label": "Helyi döntések és globális összefüggések tanulása",
    "title": "Környezeti nevelés, fenntarthatóságra nevelés és globális nevelés",
    "method": "Párosított elő- és utófeladat",
    "sourceType": "Felnőtt tanulók írásbeli válaszai",
    "interest": "Tanulási változás vizsgálata",
    "question": "Hogyan változik a felnőtt tanulók érvelése egy egyetemi beszerzési döntésről a globális ellátási láncokat bemutató rövid foglalkozás után?",
    "why": "Két összevethető feladatból láthatóvá válik, hogyan magyarázza meg ugyanaz a tanuló egy helyi döntés távolabbi következményeit a foglalkozás előtt és után.",
    "unit": "Egy hozzájáruló felnőtt tanuló, akinek a két írásos válasza összepárosítható.",
    "sample": "Egy elérhető, körülbelül 12–20 felnőttből álló csoportot hívj meg. A kutatásban való részvétel önkéntes. Írd le a toborzás körülményeit és a párosítható válaszok számát.",
    "collect": [
      "Adj minden önkéntesnek egy véletlen kódot két példányban. Váltogasd az AB és BA feladatsorrendet. Az első válaszra négy percet adj.",
      "Tarts tízperces foglalkozást egy harmadik termékről, majd add ki a másik négyperces feladatot. Az instrukció és az időkeret legyen azonos. Pontozás előtt keverd össze a válaszokat, a mérési időpontot takard el."
    ],
    "pilot": "Két felnőttel próbáld ki mindkét feladatot. Kérd meg őket, mondják el saját szavaikkal, mit kell tenniük. A vizsgálat előtt pontosítsd a szókincset, az időkeretet és az eltérő nehézségű elemeket.",
    "analysis": "A második eszközzel 0–6 pont között értékelj minden választ. Párosítsd a kódokat, majd személyenként vond ki az előpontszámot az utópontszámból. Közöld a különbségek mediánját, a javulók, a változatlanok és a rosszabb eredményt elérők számát. A hiányos párokat külön számold. Nézd meg, eltér-e az eredmény a két sorrendben.",
    "claim": "Leírhatod, hogyan változott az érvelés minősége a párosítható válaszokat adó önkéntesek körében.",
    "limit": "Egyetlen csoportban a foglalkozás hatása nem különíthető el a gyakorlástól, a feladat nehézségétől vagy az elvárásoktól. Az írásos válasz nem méri a későbbi vásárlási magatartást.",
    "alt": "Ha nincs elérhető csoportod, vizsgáld meg nyilvános óratervekben, milyen lehetőségeket kínálnak a globális összefüggések magyarázatára. A kérdés ilyenkor a feladatok tartalmára vonatkozik.",
    "ethics": "Négyszemközt hívd meg a felnőtteket, a tanulási lehetőséget pedig mindenki kapja meg. A kutatási részvétel önkéntes és független a tanulmányi értékeléstől. Ne készíts név–kód megfeleltetési listát.",
    "timeline": "1. hét – egyeztesd a helyi feltételeket, próbáld ki a két feladatot és a rubrikát. 2. hét – tartsd meg a foglalkozást. 3. hét – takard el az időpontot, pontozzatok néhány választ egymástól függetlenül, majd elemezd a párokat.",
    "deliverable": "Párosított ponttábla 0–6-os skálán, a változások eloszlása és két személyazonosításra nem alkalmas válaszpélda a pontozás indoklásával.",
    "tools": [
      {
        "name": "Párhuzamos tanulói feladatok és foglalkozásvázlat",
        "use": "Nyomtass két lapot azonos véletlen kóddal. A feladat betűjelét és az időpontot a hátoldalra írd. Mindkét válaszra négy perc jut. Az egymást követő tanulók sorrendje AB, BA, AB, BA legyen.",
        "cols": [
          "Tananyag",
          "A résztvevőknek szóló szöveg"
        ],
        "rows": [
          [
            "A feladat · kakaó",
            "Az egyetemi kávézó kakaóbeszállítót választ. Az egyik ajánlat olcsóbb, a másik a termelőknek kedvezőbb feltételekről számol be. Mit kérdeznél vásárlás előtt? Mutass be egy helyi–globális kapcsolatot, az érdekek eltérését és egy bizonyítékot, amely megváltoztathatná a tanácsodat."
          ],
          [
            "B feladat · kávé",
            "Az egyetemi kávézó kávébeszállítót választ. Az egyik ajánlat olcsóbb, a másik a termelőknek kedvezőbb feltételekről számol be. Mit kérdeznél vásárlás előtt? Mutass be egy helyi–globális kapcsolatot, az érdekek eltérését és egy bizonyítékot, amely megváltoztathatná a tanácsodat."
          ],
          [
            "Tízperces foglalkozás · tea",
            "2 percben kövessétek a tea útját a termelőktől az egyetemig. 3 percben térképezzétek fel az érdekeket. 3 percben beszéljétek meg, hogyan hatna az alacsonyabb ár a termelőre, és ezt mivel lehetne ellenőrizni. 2 percben vessetek össze két döntést."
          ],
          [
            "Válaszlap",
            "Véletlen kód ____   A/B   Előtte/utána. Írj 3–5 mondatot a saját érvelésed alapján. Bármelyik kérdést kihagyhatod."
          ]
        ],
        "instruction": "A pontozóknak adott másolatokról távolítsd el az időpontot és a sorrendet. A párosításhoz használt adatokat tartsd külön.",
        "fields": [
          "véletlen kód",
          "sorrend AB vagy BA",
          "időpont",
          "feladat A vagy B",
          "válasz szövege"
        ],
        "blankRows": [
          [
            "",
            "AB",
            "előtte",
            "A",
            ""
          ],
          [
            "",
            "AB",
            "utána",
            "B",
            ""
          ]
        ],
        "sheet": "response-pairs"
      },
      {
        "name": "Érvelési rubrika és párosított pontozólap",
        "use": "Szempontonként válassz egy leírást, majd add össze a három pontszámot. A rövid válaszban is az érvelés minőségét értékeld. Az oktatási célra kidolgozott rubrikát új vizsgálatban először próbáld ki.",
        "cols": [
          "Szempont",
          "0 pont",
          "1 pont",
          "2 pont"
        ],
        "rows": [
          [
            "Helyi–globális kapcsolat",
            "Nincs kapcsolat.",
            "Megnevez egy egyetemi és egy termelői vonatkozást.",
            "Érthető mechanizmust ír le a beszerzés és egy termelői következmény között."
          ],
          [
            "Nézőpontok",
            "Nincs érintetti érdek.",
            "Megnevez egy releváns érdeket.",
            "Két szereplő érdekei között konkrét feszültséget magyaráz meg."
          ],
          [
            "Bizonyíték",
            "Nincs releváns bizonyíték.",
            "Megnevez egy releváns adatforrást vagy mutatót.",
            "Kifejti, milyen eredmény módosítaná az ajánlását."
          ]
        ],
        "instruction": "Négy választ ketten pontozzatok egymástól függetlenül. Jegyezzétek fel a vitás kritériumot, tisztázzátok a szabályt, és pontozzátok újra az érintett válaszokat. Bizonyítékra 2 pontot érhet, ha a tanuló összevetné a termelők tényleges kifizetéseit, és döntését ennek eredményétől teszi függővé.",
        "fields": [
          "véletlen kód",
          "sorrend",
          "időpont",
          "kapcsolat 0–2",
          "nézőpontok 0–2",
          "bizonyíték 0–2",
          "összesen 0–6",
          "pontozó kódja",
          "megjegyzés"
        ],
        "blankRows": [
          [
            "",
            "",
            "előtte",
            "",
            "",
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "utána",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "sheet": "reasoning-scores"
      }
    ],
    "practice": {
      "prompt": "Fiktív elő- és utópontok: K1 2→4, K2 3→3, K3 4→3, K4 2→hiányzik. Melyik összegzés használja a megfelelő nevezőt?",
      "options": [
        "A négy tanulóból kettő javított.",
        "Három teljes párból egy javult. A változás mediánja 0.",
        "A foglalkozás kétpontos javulást eredményezett a csoportban."
      ],
      "feedback": "A három páros különbség +2, 0 és −1, ezek mediánja 0. Egy tanuló javított, egynek változatlan maradt, egynek csökkent a pontszáma. A K4-es pár hiányos.",
      "correct": 1
    },
    "sources": [
      [
        "UNESCO · a fenntarthatóságra nevelés tanulási dimenziói",
        "https://www.unesco.org/en/sustainable-development/education/need-know"
      ],
      [
        "Bhattacherjee · kutatási elrendezések és mérés",
        "https://usq.pressbooks.pub/socialscienceresearch/"
      ]
    ],
    "id": 2,
    "slug": "sustainability-learning",
    "staff": "Iván Zádori",
    "access": "people",
    "originalTitle": "Environmental education, education for sustainability, global education"
  },
  {
    "label": "Környezeti menedzsment és tudatosság az egyetemen",
    "title": "Környezeti menedzsment és környezettudatosság",
    "method": "Strukturált helyszíni megfigyelés és rövid kérdőív",
    "sourceType": "Egyetemi gyűjtőhelyek és felnőtt használóik",
    "interest": "Az intézményi gyakorlat és a tudatosság vizsgálata",
    "question": "Milyen útmutatást találunk két egyetemi épület szelektív gyűjtőhelyein, és a felnőtt használók felismerik-e, hová kell tenni a tiszta irodai papírt a helyi szabály szerint?",
    "why": "A megfigyelés megmutatja, mit biztosít az intézmény. A kérdőívből megismerhető, mit tudnak a használók, és mennyire tartják érthetőnek a feliratokat. A két eredmény együtt kijelölhet egy javítandó részletet.",
    "unit": "Kétféle egység van. A megfigyelésben egy gyűjtőhely egy adott látogatáskor, a kérdőívben egy felnőtt válaszadó. Az összesítéseket az épület kódja kapcsolja össze.",
    "sample": "Válassz két elérhető épületet. Térképezd fel a gyűjtőhelyeket, és előre rögzített szabály szerint jelölj ki legfeljebb hármat épületenként. Mindegyiket kétszer vizsgáld meg. Két idősávban épületenként összesen tíz önkéntes felnőtt válaszára törekedj. Számold a megszólítottakat és a válaszadókat.",
    "collect": [
      "Egyeztesd a helyszíni munkát. A tiszta irodai papírra vonatkozó helyes választ az üzemeltető vagy az írásos helyi útmutató alapján rögzítsd. Mindkét épületben ugyanazt a márkajelzés nélküli helyzetleírást használd.",
      "Kizárólag a gyűjtőhely fizikai állapotát jegyezd fel. A felnőtteket a feliratoktól távol kérdezd meg, mindenkit egyszer. Írd fel az épületkódot és a válaszokat."
    ],
    "pilot": "Két megfigyelő egymástól függetlenül mérjen fel egy gyűjtőhelyet, majd pontosítsák, mit jelent az olvashatóság. Két felnőtt mondja el, hogyan értelmezi a papír elhelyezésére vonatkozó kérdést.",
    "analysis": "Az első látogatás alapján számold meg a különálló gyűjtőhelyeket, az ismétléssel a változást vizsgáld. Épületenként közöld az olvasható feliratú helyek számát az értékelhető helyekhez képest. A helyes felismerések arányának nevezője a 2. kérdés érvényes válaszainak száma. A bizonytalan és a kihagyott válaszok külön is látszódjanak.",
    "claim": "Leírhatod a megfigyelt gyűjtőhelyeken elérhető útmutatást és a megkérdezett felnőttek felismerési teljesítményét.",
    "limit": "A kényelmi mintába könnyebben kerülhetnek rendszeres használók. A gyűjtőhelyek és a válaszadók különböző nevezőket igényelnek. Az épületenkénti hasonlóságból nem következik egy adott ember tényleges hulladékkezelési gyakorlata.",
    "alt": "Ha csak a helyszín érhető el, vizsgáld a kihelyezett útmutatást. Ha csak írásos anyagokhoz férsz hozzá, hasonlítsd össze a közzétett utasításokat, és jelezd, hogy a végrehajtásról nincs helyszíni adatod.",
    "ethics": "Egyeztesd a helyszíni felmérést és a toborzást. Önkéntes felnőtteket kérdezz. Csak a berendezéseket és a név nélküli válaszokat rögzítsd. Emberekről ne készíts képet, és ne kövesd az egyes emberek hulladékkezelési szokásait.",
    "timeline": "1. hét – ellenőrizd a helyi szabályt és térképezd fel a helyeket. 2. hét – két megfigyelési körben és két toborzási idősávban dolgozz. 3. hét – külön összesítsd, majd vesd össze a két adatforrást.",
    "deliverable": "Épületenként egy összehasonlító táblázat a tényleges nevezőkkel, valamint javaslat egy érthetőbb feliratra vagy egy következő vizsgálatra.",
    "tools": [
      {
        "name": "Megfigyelőlap a hulladékgyűjtő helyekhez",
        "use": "Adj kódot az épületnek és a gyűjtőhelynek. Minden látogatáskor a megszokott megközelítési irányból, a tartályok felnyitása nélkül vizsgálódj. A helyszínt írd le, emberek fényképezése nélkül.",
        "cols": [
          "Mező",
          "Rögzítési szabály"
        ],
        "rows": [
          [
            "Látogatás azonosítója",
            "Épület A/B, gyűjtőhely kódja, dátum, idősáv és megfigyelői kód. A második látogatáskor is ugyanazt a helyazonosítót használd."
          ],
          [
            "Papírgyűjtés jelölése",
            "1 = látható jelölés mutatja a tiszta papírhoz jóváhagyott gyűjtőt. 0 = nincs jelölés. NA = a hely nem hozzáférhető."
          ],
          [
            "Olvashatóság",
            "1 = a felirat egy méterről, a megszokott megközelítési irányból elolvasható. 0 = nincs felirat vagy olvashatatlan. NA = nem értékelhető."
          ],
          [
            "Akadály",
            "1 = valamilyen tárgy elzárja a megfelelő nyílást. 0 = nincs látható akadály. NA = nem értékelhető. Hiányzó nyílásnál írj NA-t és indoklást."
          ],
          [
            "Megfigyelési jegyzet",
            "Leíró nyelvet használj, például: a szöveget jobb oldalon takarja egy matrica. Jegyezd fel, ha a két látogatás között megváltozott a jelölés."
          ]
        ],
        "instruction": "Az első látogatás arányszámából hagyd ki a nem hozzáférhető helyeket, és közöld külön a számukat. Az ismételt látogatás ugyanannak a helynek az új megfigyelése.",
        "fields": [
          "épület",
          "gyűjtőhely kódja",
          "látogatás",
          "dátum",
          "idősáv",
          "megfigyelő",
          "papírjelölés 1/0/NA",
          "olvasható 1/0/NA",
          "akadály 1/0/NA",
          "megjegyzés"
        ],
        "sheet": "station-audit",
        "blankRows": [
          [
            "",
            "",
            "1",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "2",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ]
      },
      {
        "name": "Négykérdéses kérdőív felnőtt használóknak",
        "use": "Olvasd fel: Azt vizsgáljuk, mennyire könnyű megállapítani, melyik hulladék melyik gyűjtőbe való. A kérdezés egy percig tart. A részvétel önkéntes, nevet nem kérünk. Folytathatom? Elutasításnál csak a megkeresést számold.",
        "cols": [
          "Kérdés",
          "Szöveg és válaszlehetőségek"
        ],
        "rows": [
          [
            "1 · Helyismeret",
            "Az elmúlt hét napból hány napon használta ezt az épületet? 0 / 1–2 / 3–5 / 6–7 / kihagyom."
          ],
          [
            "2 · Felismerés",
            "Egy tiszta irodai papírlapot szeretne kidobni. A helyi útmutató szerint melyik gyűjtőbe tenné? Papír vagy a helyileg jelölt közös szelektív gyűjtő / vegyes kommunális / szerves hulladék / egyéb, éspedig… / bizonytalan vagyok / kihagyom."
          ],
          [
            "3 · Érthetőség",
            "Legutóbbi látogatásakor mennyire volt érthető a felirat? 1 egyáltalán nem / 2 inkább nem / 3 közepesen / 4 inkább igen / 5 teljesen / nem láttam feliratot / kihagyom."
          ],
          [
            "4 · Javaslat",
            "Mi segítene a megfelelő gyűjtő felismerésében? A válasz tetszőleges, egy rövid kifejezés is elég."
          ]
        ],
        "instruction": "A helyben ellenőrzött helyes választ külön lapon rögzítsd. A 2. kérdés érvényes válaszait sorold helyes, téves és bizonytalan csoportba. A kihagyás nem kerül a nevezőbe. A 3. kérdés sorrendi skála. A 4. válaszait témák szerint csoportosítsd.",
        "fields": [
          "épület",
          "idősáv",
          "válaszazonosító",
          "K1 napok kategóriája",
          "K2 megnevezett gyűjtő",
          "K2 helyes/téves/bizonytalan/kihagyott",
          "K3 érthetőség vagy nem látta",
          "K4 javaslat"
        ],
        "sheet": "awareness-survey",
        "blankRows": [
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ]
      }
    ],
    "practice": {
      "prompt": "Egy fiktív épületben három értékelt gyűjtőhelyből kettőn olvasható a jelölés. Nyolc emberből hat felismeri a megfelelő gyűjtőt. Melyik mondat kezeli helyesen a két megfigyelési egységet?",
      "options": [
        "Tizenegy megfigyelésből nyolc sikeres újrahasznosítást jelez.",
        "Az olvasható feliratok miatt hat felnőtt megfelelően szelektált.",
        "Három gyűjtőhelyből kettőn olvasható volt a felirat, és nyolc válaszadóból hat felismerte a megfelelő gyűjtőt."
      ],
      "feedback": "A gyűjtőhelyeknek és a válaszadóknak külön nevezőjük van. A kérdőív felismerést mér. A tényleges elhelyezéshez más adatfelvételi eszközre lenne szükség.",
      "correct": 2
    },
    "sources": [
      [
        "PTE Zöld Egyetem · szelektív hulladékgyűjtés az egyetemen",
        "https://zoldegyetem.pte.hu/en/news/renewable_selective_waste_collection?theme=pte_bootstrap_zoldegyetem"
      ],
      [
        "OpenStax · kérdőíves és megfigyeléses módszerek",
        "https://openstax.org/books/introduction-sociology-3e/pages/2-2-research-methods"
      ]
    ],
    "id": 3,
    "slug": "campus-environmental-management",
    "staff": "Bernadett Szél / Katalin Keveházi",
    "access": "site",
    "originalTitle": "Environmental management and environmental awareness"
  },
  {
    "label": "Tanulási lehetőségek különböző oktatási környezetekben",
    "title": "Környezeti nevelés és fenntarthatóság az oktatás különböző szintjein és formáiban",
    "method": "Strukturált tartalomelemzés",
    "sourceType": "Óratervek és közösségi tananyagok",
    "interest": "Tananyagok elemzése",
    "question": "Hogyan ösztönzik az élelmiszer-pazarlással foglalkozó középiskolai és háztartásoknak szóló közösségi tananyagok az önálló döntést és az eredmények értékelését?",
    "why": "Azonos kódolási szabályokkal összehasonlítható, mire kérik a tanulót a két oktatási környezetben. Minden döntés visszavezethető egy konkrét feladatutasításra.",
    "unit": "Egy teljes, tanulónak szóló tevékenység az utasítástól az elvárt eredményig.",
    "sample": "Válaszd a Zero Waste Scotland középiskolai csomagját és az amerikai EPA háztartásoknak szóló eszköztárát. Mindkettőből a dokumentum sorrendje szerinti első négy megfelelő tevékenység kerüljön be, vagy az összes, ha négynél kevesebb van. Feltétel a tanulói cselekvés. Hagyd ki a reklámszövegeket, ismétléseket és a kizárólag foglalkozásvezetőnek szóló útmutatást.",
    "collect": [
      "Készíts dokumentumjegyzéket a kiadóról, kiadásról, webcímről, célközönségről, formáról és oldalszámról. Rögzítsd a kizárás okát és a vizsgált verziót vagy a letöltés dátumát.",
      "Kódolás előtt határold le a tevékenységeket, és adj nekik azonosítót. Egy társaddal két azonos tevékenységet egymástól függetlenül kódoljatok. Pontosítsátok a vitás szabályokat, majd haladjatok tovább."
    ],
    "pilot": "Környezetenként egy tevékenységgel tegyél próbát. Az egyik oldalról a másikra átnyúló feladat egy azonosítót kap. Az önálló utasítással és elvárt eredménnyel rendelkező feladatokat különítsd el, és indokold a döntést.",
    "analysis": "Környezetenként közöld a választási és értékelési pontszámok gyakoriságát külön, esetszámmal és nevezővel. Add meg a hiányosan megítélhető feladatok számát. Hasonlíts össze két eltérő példát, és írj le egy feloldott kódolási vitát.",
    "claim": "A kiválasztott anyagokban megjelenő döntési és értékelési lehetőségeket vetheted össze.",
    "limit": "Az ország, a kiadó, a célközönség és a tananyag formája is eltér. Az életkor vagy az oktatási szint önálló hatása ebből nem azonosítható. Az írott lehetőségből nem derül ki, mi történt a foglalkozáson.",
    "alt": "Ha hozzáférsz mindkét környezetben oktató felnőttekhez, félig strukturált interjúval vizsgálhatod ugyanazon feladat helyi átalakítását. Ilyenkor a kérdés az elmondott tapasztalatokra vonatkozik.",
    "ethics": "Nyilvános dokumentumokat elemezz, nevezd meg a forrást, és csak rövid részleteket idézz. Ehhez a tervhez nem szükséges tanulókat vagy háztartástagokat toborozni.",
    "timeline": "1. hét – válassz két csomagot, teszteld a feladathatárokat. 2. hét – kódoljatok, majd egyeztessetek. 3. hét – készíts összesítést, és értelmezz két eltérő utasítást.",
    "deliverable": "Tevékenységjegyzék, két gyakorisági táblázat a nevezőkkel és rövid értelmezés a két oktatási környezetről.",
    "tools": [
      {
        "name": "Kódolási kézikönyv tanulói tevékenységekhez",
        "use": "Olvasd el a teljes feladatot, majd a két szempontot külön kódold. Ha teljes az anyag, de az adott szempont hiányzik, a kód 0. Ha az értékeléshez szükséges rész hiányzik, használj U kódot.",
        "cols": [
          "Pont",
          "A cselekvés megválasztása",
          "Az eredmény értékelése"
        ],
        "rows": [
          [
            "0",
            "A feladat előírja a cselekvést, vagy csak felidézést kér.",
            "A tanulónak nem kell ellenőriznie az eredményt."
          ],
          [
            "1",
            "A tanuló előre megadott lehetőségek közül választ.",
            "A tanuló rögzíti vagy leírja az eredményt."
          ],
          [
            "2",
            "A tanuló megtervezi vagy saját helyzetére szabja a cselekvést.",
            "A tanuló kiinduló értékhez vagy mércéhez viszonyít, majd értelmezi az eltérést."
          ],
          [
            "U",
            "A választás megítéléséhez szükséges utasítás nem hozzáférhető.",
            "Az értékelés megítéléséhez szükséges utasítás nem hozzáférhető."
          ]
        ],
        "instruction": "Kitalált példafeladat: Válassz egyet három tárolási javaslat közül. Mérd meg az élelmiszerhulladékot a hét elején és végén, majd magyarázd meg a különbséget. A választás kódja 1, az értékelésé 2.",
        "fields": [
          "tevékenységazonosító",
          "kódoló",
          "választás 0/1/2/U",
          "választás szöveges bizonyítéka",
          "értékelés 0/1/2/U",
          "értékelés szöveges bizonyítéka",
          "bizonytalanság"
        ],
        "sheet": "independent-coding",
        "blankRows": [
          [
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ]
      },
      {
        "name": "Tevékenységjegyzék és kódolói egyeztetőlap",
        "use": "Minden tevékenység kapjon külön sort. A célközönséget és a környezetet a kiadó leírása alapján add meg. Tartsd meg az eredeti független kódokat a közös döntés mellett.",
        "cols": [
          "Mező",
          "Mit írj be?"
        ],
        "rows": [
          [
            "Dokumentum és hely",
            "Dokumentumazonosító, kiadó, kiadás, oldal vagy szakasz, lekérdezés napja és tartós hivatkozás."
          ],
          [
            "Beválasztás",
            "Tevékenységazonosító, célközönség és elvárt eredmény. Kizáráskor adj okot, például ismétlés, reklám vagy csak az oktatónak szóló rész."
          ],
          [
            "Bizonyíték",
            "Foglald össze röviden az utasítást, vagy idézz belőle röviden az oldalszámmal. Jelöld, ha a feladat másik oldalon folytatódik."
          ],
          [
            "Eltérő kódok",
            "Írd be a két kódoló pontpárját, az egyeztetett pontpárt és azt a szövegrészletet vagy szabályt, amely eldöntötte a vitát."
          ],
          [
            "Nevező",
            "Szempontonként a 0, 1 vagy 2 ponttal értékelt feladatok száma a nevező. Az U-k számát külön add meg. Ha csak három feladat került be, a kiinduló mintanagyság három."
          ]
        ],
        "instruction": "Ha egyedül kódolsz, időbeli eltolással kódolj újra két feladatot. Ez ugyanazon kódoló következetességét mutatja. Két független kódoló egyezéséhez két ember első döntése szükséges.",
        "fields": [
          "tevékenységazonosító",
          "környezet",
          "dokumentum URL",
          "kiadás és dátum",
          "oldal vagy szakasz",
          "tanulói produktum",
          "beválasztási döntés",
          "A kódoló pontpárja",
          "B kódoló pontpárja",
          "végső választáskód",
          "végső értékeléskód",
          "egyeztetés indoka"
        ],
        "sheet": "activity-register",
        "blankRows": [
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ]
      }
    ],
    "practice": {
      "prompt": "Egy kitalált feladat szerint követni kell a megadott receptet, megmérni a maradékot és leírni a tömegét. Milyen kódot adnál a választásra és az értékelésre?",
      "options": [
        "Választás 0, értékelés 1.",
        "Választás 1, értékelés 2.",
        "Választás 2, értékelés 0."
      ],
      "feedback": "A cselekvést előírják, ezért a választás kódja 0. A tömeg rögzítése értelmezés és viszonyítás nélkül az értékelés 1-es szintje.",
      "correct": 0
    },
    "sources": [
      [
        "Zero Waste Scotland · középiskolai oktatási csomag az élelmiszer-pazarlásról",
        "https://www.zerowastescotland.org.uk/resources/food-waste-secondary-school-resources"
      ],
      [
        "Amerikai Környezetvédelmi Hivatal (EPA) · Food Too Good to Waste háztartási eszköztár",
        "https://www.epa.gov/sustainable-management-food/food-too-good-waste-implementation-guide-and-toolkit"
      ]
    ],
    "id": 4,
    "slug": "education-levels-and-forms",
    "staff": "Ildikó Szabó, Liberta Csonka-van Reijswoud",
    "access": "desk",
    "originalTitle": "Environmental education and sustainability at various levels and forms of education"
  },
  {
    "label": "Helyi és nemzetközi jó gyakorlatok",
    "title": "Helyi és nemzetközi tapasztalatok és jó gyakorlatok a környezeti nevelésben",
    "method": "Összehasonlító esettanulmány és az átültethetőség vizsgálata",
    "sourceType": "Programleírások és értékelési adatok",
    "interest": "Egy gyakorlat összehasonlítása és helyi adaptálása",
    "question": "Két online egyetemi fenntarthatósági kurzus mely elemeit lehetne egy rövid KPVK-foglalkozásra átültetni, és milyen bizonyíték indokolná a helyi kipróbálást?",
    "why": "Az egységes esetleírás ugyanazokat a jellemzőket teszi összevethetővé. Az átültethetőség vizsgálata megmutatja, milyen feltételekre és erőforrásokra lenne szükség az új oktatási környezetben.",
    "unit": "Egy név szerint azonosított oktatási program alkot egy esetet. A programról tett különböző állításokhoz külön bizonyítékbejegyzés tartozik.",
    "sample": "Hasonlítsd össze a fenntartható fejlődési célokról szóló pécsi online bevezető kurzust az Edinburgh-i Egyetem Introduction to Sustainability kurzusával. Mindkettő online egyetemi bevezető, de időkeretük, kreditfeltételeik és célközönségük különbözik. Esetenként keress második forrást, és rögzítsd a bizonyítékhiányt.",
    "collect": [
      "Indulj ki az alább hivatkozott két hivatalos dokumentumból. A program pontos címével és az evaluation vagy learning outcomes keresőszavakkal keress további forrást. Jegyezd fel a keresést és a dátumot.",
      "Mindkét kurzusból emelj ki egy konkrét oktatási elemet és a róla közölt bizonyítékot. Ellenőrizd a szerzőséget, és hogy a második forrás csupán átveszi-e a szolgáltató állítását. Keress tanulói munkát vagy leírt módszerű értékelést."
    ],
    "pilot": "Esetenként egy állítást kódoljatok párban. Egyezzetek meg, mi számít dokumentált programelemnek, elérésnek, mért tanulási eredménynek és az átültethetőség bizonyítékának.",
    "analysis": "Először írj egy rövid leírást mindkét esetről, majd hasonlítsd össze ugyanazt az öt mezőt. Minden állításnál értékeld a bizonyítékot, mielőtt véleményt alkotsz arról, alkalmazható-e egy 45 perces KPVK-órán. A nem közölt eredmény maradjon ismeretlen.",
    "claim": "Megindokolhatod egy konkrét oktatási elem helyi kipróbálását, és megadhatod, milyen adattal értékelnéd a próbát.",
    "limit": "A publikált esetek között felülreprezentáltak lehetnek a látható sikerek. A képzések hossza, kreditértéke és közönsége eltér. A jelentkezések száma, a híradások és a szolgáltató leírása önmagában nem bizonyít tanulási hatást vagy általánosan legjobb gyakorlatot.",
    "alt": "Ha elérhetőek felnőtt programkoordinátorok, hozzájárulásukkal kérdezd meg őket a megvalósítás nehézségeiről. Külön mezőben rögzítsd az elmondott tapasztalatot és a független méréssel alátámasztott eredményt.",
    "ethics": "Nyilvános forrásból dolgozz, és tüntesd fel a programleírás szerzőjét. A teljes anyagra a kiadónál hivatkozz. Ha interjúval egészítesz ki egy esetet, előre egyeztess a részvételről és az idézetek névvel vagy név nélkül történő közléséről.",
    "timeline": "1. hét – válassz forrásokat, és próbáld ki az adatkinyerő lapot. 2. hét – külön írd le a két esetet, és ellenőrizd a források eredetét. 3. hét – hasonlítsd össze a bizonyítékokat és tervezd meg a helyi próbát.",
    "deliverable": "Két eset bizonyítéktáblája és 150 szavas feljegyzés arról, milyen feltételekkel próbálnád ki az elemet, és mit mérnél.",
    "tools": [
      {
        "name": "Esettanulmányi adatkinyerő lap",
        "use": "Nyisd meg mindkét hivatalos leírást. A pécsi PDF több kezdeményezést mutat be, az SDG-kurzust a 2. rész tárgyalja. Az edinburgh-i oldalon az Introduction to Sustainability kurzust használd. Mindkettőből ugyanazokat a mezőket töltsd ki.",
        "cols": [
          "Mező",
          "Az elemző kérdése"
        ],
        "rows": [
          [
            "Környezet és célközönség",
            "Kik vehetnek részt, milyen környezetben, milyen időtartamban és milyen kredit- vagy részvételi feltételekkel? A hiányzó információt jelöld ismeretlenként."
          ],
          [
            "Oktatási elem",
            "Pontosan mire kérik a tanulót? Hol olvasható ez? Adj meg oldalt vagy szakaszt. Külön kezeld a felkínált feladatot és a teljesítés bizonyítékát."
          ],
          [
            "Bizonyítékkategória",
            "D = programterv vagy -leírás, R = elérés vagy részvétel, O = mért eredmény, U = ismeretlen. Állításonként egy sort használj."
          ],
          [
            "A bizonyíték minősége",
            "O kódnál rögzítsd a mérőeszközt, a nevezőt, az időpontot és az esetleges összehasonlítást. Ki állította elő az adatot? Független-e tőle a másik forrás?"
          ],
          [
            "Hiány és ellentmondás",
            "Jegyezd fel a sikertelen keresést és egy rivális magyarázatot. Ellentmondáskor őrizd meg mindkét állítást és magyarázd el a bizonytalanságot."
          ]
        ],
        "instruction": "Kiinduló példa: a pécsi leírás féléves, kreditértékű kurzust és vizsgát ismertet. Edinburgh rövid bevezetőt és cselekvést segítő eszköztárat ír le. Ezek a programtervről szólnak. A tanulási eredményhez külön bizonyítékot kell keresni.",
        "fields": [
          "eset",
          "forrás URL",
          "lekérdezés napja",
          "szakasz",
          "közönség és időtartam",
          "oktatási elem vagy állítás",
          "kategória D/R/O/U",
          "mérték és nevező",
          "forrás függetlensége",
          "nyitott kérdés"
        ],
        "blankRows": [
          [
            "Pécs",
            "",
            "",
            "2. rész",
            "",
            "",
            "",
            "",
            "",
            ""
          ],
          [
            "Edinburgh",
            "",
            "",
            "A kurzus tartalma",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ],
        "sheet": "case-evidence"
      },
      {
        "name": "Átültethetőségi és helyi kísérleti adatlap",
        "use": "Válassz egyetlen oktatási elemet. A kérdések után dönts: kipróbálom, átalakítva próbálom ki, vagy elhalasztom. Két mondatban indokolj.",
        "cols": [
          "Kérdés",
          "Mit tartalmazzon a bejegyzés?"
        ],
        "rows": [
          [
            "Mi ültethető át?",
            "Nevezz meg egy tényleges tanulói cselekvést. Például válasszon a hallgató megvalósítható egyetemi akciót, és írja le, miből látszana a siker."
          ],
          [
            "Milyen feltételek számítanak?",
            "Nevezd meg a célcsoportot, az időt, a nyelvet, a költséget, a személyi és digitális feltételeket. Írj le egy lényeges különbséget a két környezet között."
          ],
          [
            "Mi alakítható át?",
            "Mi maradjon és mi változzon egy 45 perces szemináriumban? Például többhetes értékelés helyett öt percben írjanak indokolt döntést a hallgatók."
          ],
          [
            "Mit mérsz a helyi próbán?",
            "Előre add meg az eredményt, a nevezőt és az időpontot. Például az óra végén összegyűjtött feljegyzések közül hány nevez meg megvalósítható akciót és mérhető mutatót."
          ],
          [
            "Mi módosítaná a döntést?",
            "Adj meg egy feltételt, amely meghiúsítaná vagy átalakításra késztetné a próbát. Például nincs alkalom a gyakorlásra, vagy a mérés csak felidézést mér."
          ]
        ],
        "instruction": "Fogalmazz feltételesen. A még ki nem próbált adaptáció javaslat marad. Az eredeti környezetből származó erős bizonyíték mellett is meg kell vizsgálni a helyi feltételeket.",
        "fields": [
          "oktatási elem",
          "fogadó környezet",
          "forrásbizonyíték",
          "környezeti különbség",
          "átalakítás",
          "helyi eredménymutató",
          "nevező és időpont",
          "döntés",
          "felülvizsgálat oka"
        ],
        "sheet": "transfer-pilot",
        "blankRows": [
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ]
      }
    ],
    "practice": {
      "prompt": "Egy fiktív beszámoló 200 kurzusteljesítést közöl, de tanulási eredményt nem mér. Melyik állítást írhatod be a bizonyítéktáblába?",
      "options": [
        "Mind a 200 résztvevő megtanult fenntartható döntéseket hozni.",
        "A beszámoló az elérést dokumentálja. A tanulás és a helyi átültetés további bizonyítékot igényel.",
        "A kurzus hatásosabb egy rövidebb helyi képzésnél."
      ],
      "feedback": "A teljesítések száma az eléréshez tartozik (R). A tanulás vizsgálatához megfigyelhető eredmény kell. A helyi átültetés új kérdés, amelyet egy KPVK-foglalkozáson lehet kipróbálni.",
      "correct": 1
    },
    "sources": [
      [
        "Pécsi Tudományegyetem · online kurzus a fenntartható fejlődési célokról, 2. rész",
        "https://zoldegyetem.pte.hu/sites/zoldegyetem.pte.hu/files/sdg17_17_4_4_university_of_pecs_hungary.pdf"
      ],
      [
        "Edinburgh-i Egyetem · Introduction to Sustainability",
        "https://sustainability.ed.ac.uk/take-action/training/introduction"
      ],
      [
        "Edinburgh-i hallgatói hírek · ugyanazon intézmény beszámolója a kurzusról",
        "https://www.ed.ac.uk/news/students/2024/introduction-to-sustainability-training"
      ]
    ],
    "id": 5,
    "slug": "local-and-international-practice",
    "staff": "Bernadett Szél / Katalin Keveházi",
    "access": "desk",
    "originalTitle": "Local and international experiences and best Practices in environmental education"
  }
];
