const lectureData = [
  {
    "title": "Co je stavba a záměr",
    "subtitle": "Základní pojmy stavebního zákona",
    "minutes": 15,
    "blocks": [
      {
        "title": "Záměr není totéž co stavba",
        "intro": "Nejdřív si ujasníme, co vlastně stavební zákon posuzuje. Záměr je zastřešující pojem, pod který patří nejen samotná výstavba, ale i další činnosti a změny v území.",
        "paragraphs": [
          "Představ si, že vlastník chce na svém pozemku postavit rodinný dům, připojit jej na infrastrukturu a změnit hranice parcel. Neřeší pouze jednotlivé stavební objekty. Řeší celkový záměr, který může zahrnovat více dílčích kroků.",
          "Podle § 4 odst. 1 může být záměrem stavba, soubor staveb, zařízení, údržba dokončené stavby, změna využití území, dělení nebo scelování pozemků i stanovení ochranného pásma. Proto záměr nemusí vždy znamenat, že vznikne nová budova."
        ],
        "example": "Rozdělení jednoho pozemku na dva je záměrem, i když se na něm v daném okamžiku nic nestaví.",
        "key": "Každá stavba je záměrem, ale ne každý záměr je stavbou.",
        "ids": [
          "A1"
        ],
        "check": {
          "q": "Je dělení pozemku záměrem, i když nevznikne nová stavba?",
          "a": [
            "Ano, dělení pozemků patří mezi záměry.",
            "Ne, záměr musí vždy zahrnovat stavební práce.",
            "Pouze pokud je současně povolen rodinný dům."
          ],
          "correct": 0,
          "why": "Záměr je širší právní pojem. Dělení pozemků je v definici výslovně uvedeno."
        }
      },
      {
        "title": "Co rozhoduje o tom, zda jde o stavbu",
        "intro": "Stavbu neposuzujeme jen podle vzhledu nebo podle toho, zda má betonové základy. Důležitý je způsob vzniku, účel a užívání na určitém místě.",
        "paragraphs": [
          "Definice v § 5 odst. 1 zahrnuje stavební dílo vzniklé stavební nebo montážní činností ze stavebních výrobků, materiálů nebo konstrukcí za účelem užívání na určitém místě.",
          "Zákon za stavbu považuje také výrobek plnící funkci stavby. Samotné označení objektu jako výrobek, mobilní objekt nebo kontejner proto není rozhodující. Vždy je nutné posoudit jeho konkrétní funkci a okolnosti umístění.",
          "Pevné spojení se zemí není nezbytnou podmínkou. To ale neznamená, že každý přemístitelný předmět je automaticky stavbou."
        ],
        "example": "Prefabrikovaný objekt dlouhodobě umístěný na pozemku a sloužící jako kancelář může plnit funkci stavby i bez klasických základů.",
        "key": "Funkce a okolnosti jsou důležitější než název výrobku nebo způsob založení.",
        "ids": [
          "A2",
          "A3",
          "A4"
        ],
        "check": {
          "q": "Které tvrzení o stavbě je správné?",
          "a": [
            "Musí mít vždy pevné základy.",
            "Může jí být i výrobek plnící funkci stavby.",
            "Musí mít vždy obvodové stěny a střechu."
          ],
          "correct": 1,
          "why": "Definice stavby zahrnuje výrobek plnící funkci stavby; pevné spojení se zemí není podmínkou."
        }
      },
      {
        "title": "Kategorie, dočasnost a soubor staveb",
        "intro": "Nyní už víme, co stavba je. Další krok je rozlišit její právní kategorii a její vztah k ostatním objektům.",
        "paragraphs": [
          "Zákon rozlišuje čtyři kategorie: drobné, jednoduché, vyhrazené a ostatní stavby. Podrobně se jim budeme věnovat v další kapitole. Dočasnost není pátá kategorie; vyjadřuje časové omezení trvání stavby, které předem stanoví stavební úřad.",
          "Soubor staveb tvoří vzájemně související stavby realizované v rámci jednoho záměru na souvislém území nebo za společným účelem. Hlavní stavba určuje účel výstavby souboru. Vedlejší objekty tento účel doplňují.",
          "Hlavní stavba nemusí být nutně nejdražší či největší. Rozhoduje její význam pro účel celého souboru."
        ],
        "example": "U nového provozního areálu může být hlavní stavbou výrobní hala a její funkci doplňují přípojky, vrátnice a zpevněné plochy. Konkrétní zařazení závisí na záměru.",
        "key": "Kategorie, dočasnost a role v souboru jsou tři různé vlastnosti.",
        "ids": [
          "A5",
          "A6",
          "A8",
          "A9",
          "A10"
        ],
        "check": {
          "q": "Podle čeho se určuje hlavní stavba souboru?",
          "a": [
            "Podle největší zastavěné plochy.",
            "Podle nejvyšší ceny.",
            "Podle toho, která stavba určuje účel výstavby souboru."
          ],
          "correct": 2,
          "why": "Účel souboru je rozhodující, nikoli cena ani rozměry."
        }
      },
      {
        "title": "Změna dokončené stavby",
        "intro": "Stavební právo se netýká pouze novostaveb. Stejně důležité je rozlišit, co se děje s již existujícím objektem.",
        "paragraphs": [
          "Podle okolností zahrnuje pojem stavba také její část nebo změnu dokončené stavby. Pro pochopení otázky A12 je důležité rozlišit nástavbu a stavební úpravu: nástavbou se stavba zvyšuje, zatímco při stavební úpravě se zachovává vnější půdorysné a výškové ohraničení. Přístavba půdorysně rozšiřuje stavbu a je s ní provozně propojena.",
          "Změna v užívání podle § 6 odst. 2 zahrnuje například změnu způsobu užívání, provozního zařízení, způsobu výroby či doby trvání dočasné stavby. Změnu funkce je nutné právně posoudit i tehdy, když se fyzicky nic nestaví. Samotné snížení výšky nelze bez posouzení okolností označit za nástavbu: nástavbou se stavba zvyšuje."
        ],
        "example": "Přidání dalšího podlaží je nástavba. Přestavba vnitřních prostor bez změny vnějšího ohraničení může být stavební úpravou. Přeměna provozovny na byt může představovat změnu v užívání.",
        "key": "Nástavba = nahoru. Přístavba = do půdorysu. Stavební úprava = zachované ohraničení.",
        "ids": [
          "A7",
          "A11",
          "A12"
        ],
        "check": {
          "q": "Jak označíme zvýšení dokončené stavby přidáním podlaží?",
          "a": [
            "Stavební úprava.",
            "Nástavba.",
            "Přístavba."
          ],
          "correct": 1,
          "why": "Nástavbou se stavba zvyšuje; stavební úprava výškové ohraničení zachovává."
        }
      }
    ],
    "exam": [
      {
        "q": "Co zahrnuje pojem záměr?",
        "a": [
          "Jen stavby vyžadující povolení.",
          "Stavby i další zákonem vymezené činnosti a změny v území.",
          "Pouze novostavby."
        ],
        "correct": 1,
        "why": "Viz definice záměru, A1."
      },
      {
        "q": "Je pevné spojení se zemí nezbytnou podmínkou stavby?",
        "a": [
          "Ano, vždy.",
          "Ano, kromě dočasných staveb.",
          "Ne."
        ],
        "correct": 2,
        "why": "A4: pevné spojení se zemí není nezbytné."
      },
      {
        "q": "Jaké čtyři kategorie staveb zná stavební zákon?",
        "a": [
          "Drobné, jednoduché, vyhrazené a ostatní.",
          "Dočasné, trvalé, veřejné a soukromé.",
          "Bytové, občanské, průmyslové a dopravní."
        ],
        "correct": 0,
        "why": "A5, § 5 odst. 2."
      },
      {
        "q": "Co je podle zákona dočasná stavba?",
        "a": [
          "Každá stavba bez základů.",
          "Stavba, kterou chce stavebník někdy odstranit.",
          "Stavba s dobou trvání předem omezenou stavebním úřadem."
        ],
        "correct": 2,
        "why": "A6, § 5 odst. 5."
      },
      {
        "q": "Co určuje hlavní stavbu souboru?",
        "a": [
          "Účel výstavby souboru.",
          "Pořadí realizace.",
          "Cena stavebních prací."
        ],
        "correct": 0,
        "why": "A9, § 5 odst. 4."
      },
      {
        "q": "Může změna v užívání spadat pod změnu dokončené stavby?",
        "a": [
          "Ne, změna musí být vždy fyzická.",
          "Ano.",
          "Jen pokud dojde ke zvýšení stavby."
        ],
        "correct": 1,
        "why": "A11 zahrnuje také změnu v užívání."
      },
      {
        "q": "Jak označíme zvýšení stavby dalším podlažím?",
        "a": [
          "Přístavba.",
          "Údržba.",
          "Nástavba."
        ],
        "correct": 2,
        "why": "A12: stavební úprava nezvyšuje stavbu."
      },
      {
        "q": "Může výrobek plnící funkci stavby být stavbou?",
        "a": [
          "Ano.",
          "Ne, výrobek nelze považovat za stavbu.",
          "Pouze tehdy, má-li základovou desku."
        ],
        "correct": 0,
        "why": "A3, § 5 odst. 1."
      }
    ]
  },
  {
    "title": "Drobné, jednoduché, vyhrazené a ostatní stavby",
    "subtitle": "Co zařazení znamená pro povolení, dokumentaci a realizaci",
    "minutes": 25,
    "blocks": [
      {
        "title": "Jak přemýšlet o čtyřech kategoriích",
        "intro": "V předchozí kapitole jsme se naučili čtyři názvy. Teď si vysvětlíme, proč je jejich rozlišení důležité při přípravě a provádění stavby.",
        "paragraphs": [
          "Zařazení stavby není věcí subjektivního dojmu. Rozhoduje stavební zákon, zejména přílohy č. 1, 2 a 3. Je potřeba zjistit účel objektu a všechny podmínky, které konkrétní položka přílohy stanoví.",
          "Kategorie ovlivňuje povolovací režim, požadavky na dokumentaci, osoby oprávněné stavbu projektovat a provádět i její následné užívání. Označení jednoduchá stavba tedy neznamená, že se při ní obejdeme bez odborné přípravy.",
          "Ostatní stavby tvoří kategorii mimo výslovně vymezené drobné, jednoduché a vyhrazené stavby."
        ],
        "example": "Dvě podobně velké stavby mohou mít odlišný právní režim kvůli svému účelu, umístění nebo dalším podmínkám.",
        "key": "Nejdříve správně zařadit, teprve potom určit povinnosti.",
        "ids": [
          "A5",
          "A79"
        ],
        "check": {
          "q": "Co rozhoduje o právní kategorii stavby?",
          "a": [
            "Pouze její velikost.",
            "Podmínky vymezené zákonem a jeho přílohami.",
            "Pouze její cena."
          ],
          "correct": 1,
          "why": "Právní kategorie se odvozuje ze zákonných kritérií."
        }
      },
      {
        "title": "Drobné stavby: bez povolení neznamená bez pravidel",
        "intro": "Nejdůležitější rozdíl je mezi povolováním záměru a věcnými požadavky na jeho umístění a provedení.",
        "paragraphs": [
          "Drobné stavby ve smyslu zákona nevyžadují povolení. Přesto je třeba respektovat podmínky právních předpisů a požadavky na stavbu. Z absence povolení nelze odvodit, že je možné stavět libovolně.",
          "U změny dispozice bytu nestačí ověřit jen nosné konstrukce. Podle přílohy č. 1 odst. 1 písm. e) musí být zároveň zachován vzhled a způsob užívání, práce nesmí negativně ovlivnit požární bezpečnost a nesmí jít o kulturní památku. Teprve při splnění těchto podmínek jde o stavební úpravu v kategorii drobných staveb.",
          "Podle A66 se povinnost vedení stavebního deníku nebo jednoduchého záznamu vztahuje na stavby vyžadující povolení. To nevylučuje praktickou potřebu dokumentovat průběh prací.",
          "Další konkrétní příklad z přílohy č. 1: doplňkový zahradní sklad na pozemku rodinného domu může být drobnou stavbou, pokud nepřesáhne 40 m² zastavěné plochy, 5 m výšky, jedno nadzemní podlaží a podsklepení do 3 m, souvisí s bydlením, neslouží podnikání, je nejméně 2 m od hranic pozemků a po jeho umístění zůstane alespoň 50 % plochy pozemku schopné vsakovat dešťovou vodu. Jde o souběžné podmínky, nikoli o výběr jedné z nich. Samostatně se posuzuje soulad s dalšími předpisy a územním plánem.",
          "Spočítejme si modelový případ: pozemek rodinného domu má 600 m². Po umístění zahradního skladu o zastavěné ploše 18 m² zůstane 360 m² schopných vsakovat srážkovou vodu, tedy 60 %. Sklad má výšku 3,2 m, jedno nadzemní podlaží, není podsklepený, je 3 m od všech hranic a slouží pouze k uskladnění zahradního náčiní pro domácnost. Při splnění ostatních zákonných požadavků odpovídá uvedené položce drobných staveb. Kdyby byl stejný sklad vzdálený jen 1 m od hranice, nesplní podmínku odstupu této položky; nelze ho automaticky považovat za drobnou stavbu bez povolení. Pokud by šlo o garáž, příslušná výjimka se na ni nevztahuje."
        ],
        "example": "Modelový případ: V běžném bytovém domě, který není kulturní památkou, se přesune nenosná vnitřní příčka. Způsob užívání i vzhled domu zůstává stejný; posouzení potvrdilo, že úprava nemá negativní dopad na požární bezpečnost. Taková úprava splňuje uvedené podmínky drobné stavby a nevyžaduje povolení. Pokud by například příčka byla nosná nebo požárně dělicí a úprava narušila její požární funkci, tento závěr už nelze automaticky použít.",
        "key": "Povolení je procesní požadavek; bezpečné a zákonné provedení je jiná otázka.",
        "ids": [
          "A66",
          "A73",
          "A79"
        ],
        "check": {
          "q": "Znamená absence povolení, že drobná stavba nemusí respektovat požadavky na výstavbu?",
          "a": [
            "Ano, stavebník má volnost.",
            "Ne, povolovací režim a věcné požadavky jsou odlišné.",
            "Ano, pokud je na vlastním pozemku."
          ],
          "correct": 1,
          "why": "Povolení není totéž jako splnění požadavků na výstavbu."
        }
      },
      {
        "title": "Jednoduché stavby: rodinný dům versus garáž",
        "intro": "Právě u jednoduchých staveb se nejčastěji chybuje tím, že se jejich režim zobecní na všechny objekty.",
        "paragraphs": [
          "Otázka A71 stanoví, že dokumentaci pro povolení jednoduché stavby rodinného domu zpracovává projektant. Otázka A74 naopak uvádí příklad jednoduché garáže do 5 m výšky s jedním nadzemním podlažím a podsklepením nejvýše do hloubky 3 m, kde může dokumentaci zpracovat i osoba s předepsaným vzděláním a případnou praxí dle zákona.",
          "Rozdíl se projevuje i v dokumentaci pro provádění stavby. A75 uvádí, že pro rodinný dům je potřeba dokumentace pro provádění stavby. U garáže popsané v A76 není povinná. Nemíchej dokumentaci pro povolení a dokumentaci pro provádění: první slouží k posouzení záměru, druhá k podrobnému provedení.",
          "Při skutečném zařazování garáže je nutné ověřit všechny zákonné podmínky, nikoli pouze vybrané rozměry ze zkušební otázky.",
          "Důležitý detail: garáže jsou z kategorie drobných staveb výslovně vyloučeny (příloha č. 1 odst. 2 písm. c). Nepoužívej tedy na garáž automaticky limit 40 m² platný pro některé jiné doplňkové objekty."
        ],
        "example": "Dva stavebníci plánují garáž a rodinný dům. I když obě stavby patří mezi jednoduché, nelze jim automaticky předepsat stejný rozsah dokumentace ani stejné požadavky na jejího zpracovatele.",
        "key": "Jednoduchá stavba je kategorie, nikoli univerzální výjimka.",
        "ids": [
          "A49",
          "A55",
          "A71",
          "A74",
          "A75",
          "A76"
        ],
        "check": {
          "q": "Stačí podle otázky A75 při provádění jednoduché stavby rodinného domu ověřená dokumentace pro povolení?",
          "a": [
            "Ano, vždy.",
            "Ano, pokud staví stavební podnikatel.",
            "Ne, je nutná dokumentace pro provádění stavby."
          ],
          "correct": 2,
          "why": "Rodinný dům má oproti některým jiným jednoduchým stavbám přísnější požadavky."
        }
      },
      {
        "title": "Kdo stavbu provádí a odborně vede",
        "intro": "Vedle dokumentace je třeba oddělit role stavebníka, stavebního podnikatele, stavbyvedoucího a stavebního dozoru.",
        "paragraphs": [
          "Podle A53 zákon umožňuje u vymezených drobných a jednoduchých staveb svépomoc. Není to univerzální povolení k provádění jakékoli stavby bez odborné osoby.",
          "Stavební podnikatel musí podle A54 zajistit odborné vedení provádění nebo odstraňování stavby stavbyvedoucím. U staveb pro bydlení a jejich změn je podle A30 nutné zajistit stavbyvedoucího; pouhý stavební dozor při nástavbě rodinného domu nestačí.",
          "Při svépomocném provádění zákonem vymezených staveb se zajišťuje stavební dozor, pokud stavebník není sám odborně způsobilý. U staveb pro bydlení a změn kulturních památek je nutné odborné vedení stavbyvedoucím. Zákon navíc ze svépomoci některé drobné a jednoduché stavby vylučuje (§ 159 odst. 2 a 3). Stavební dozor není totéž co stavbyvedoucí ani technický dozor stavebníka."
        ],
        "example": "Při svépomocném provádění nástavby rodinného domu není možné nahradit požadovaného stavbyvedoucího pouhým stavebním dozorem.",
        "key": "Svépomoc neznamená automaticky bez odborného vedení.",
        "ids": [
          "A30",
          "A53",
          "A54"
        ],
        "check": {
          "q": "Stačí při nástavbě rodinného domu pouze stavební dozor?",
          "a": [
            "Ano, pokud jde o svépomoc.",
            "Ne, musí být zajištěn stavbyvedoucí.",
            "Ano, pokud je dům jednoduchou stavbou."
          ],
          "correct": 1,
          "why": "A30 výslovně požaduje stavbyvedoucího."
        }
      },
      {
        "title": "Vyhrazené a ostatní stavby, dokončení a užívání",
        "intro": "Zbývající dvě kategorie mají význam zejména pro určení příslušného úřadu a povinností stavebníka.",
        "paragraphs": [
          "Vyhrazené stavby jsou vymezeny přílohou č. 3. Otázka A70 uvádí Dopravní a energetický stavební úřad. U vyhrazených staveb se vždy zajišťuje dozor projektanta (§ 161 odst. 3). Pozor: dozor projektanta může být povinný i u staveb financovaných z veřejných prostředků, za podmínek § 161 odst. 2, nejde-li o výjimku stanovenou tímto ustanovením.",
          "Dokumentace pro provádění stavby není výhradní povinností vyhrazených staveb. A78 ji vyžaduje také u ostatních staveb a u jednoduchých staveb pro bydlení a rodinnou rekreaci.",
          "Po dokončení následuje otázka užívání. A91 učí, že ne všechny jednoduché stavby potřebují kolaudační rozhodnutí. Zkušební odpověď zdůrazňuje jednoduché stavby pro bydlení a rodinnou rekreaci. V praxi je nutné ověřit konkrétní aktuální zákonné výjimky a příslušné podmínky. Pokud povolovaná stavba kolaudační rozhodnutí nepotřebuje, její dokončení se stavebnímu úřadu neprodleně oznamuje podle § 230 odst. 3; nejde o stejný postup jako u drobné stavby bez povolení."
        ],
        "example": "Zařazení objektu určuje, na který úřad se obrátit, jaké dokumenty zajistit před zahájením stavby a jak postupovat po dokončení.",
        "key": "Povolení, prováděcí dokumentace a kolaudace jsou tři samostatné otázky.",
        "ids": [
          "A56",
          "A70",
          "A78",
          "A91"
        ],
        "check": {
          "q": "Je dokumentace pro provádění povinná výhradně u vyhrazených staveb?",
          "a": [
            "Ano.",
            "Ne, povinná je také u dalších zákonem určených staveb.",
            "Ano, u ostatních staveb je vždy nepovinná."
          ],
          "correct": 1,
          "why": "A78 výslovně zahrnuje i další kategorie."
        }
      }
    ],
    "exam": [
      {
        "q": "Kde se hledají podmínky pro zařazení stavby?",
        "a": [
          "V přílohách stavebního zákona.",
          "Výhradně v katastru nemovitostí.",
          "Pouze v rozpočtu stavby."
        ],
        "correct": 0,
        "why": "Kategorie vycházejí ze zákona a jeho příloh."
      },
      {
        "q": "Které záměry podle A79 nevyžadují povolení?",
        "a": [
          "Všechny jednoduché stavby.",
          "Drobné stavby a zákonem určené změny využití území.",
          "Všechny stavby realizované svépomocí."
        ],
        "correct": 1,
        "why": "A79 rozlišuje drobné stavby a určité změny využití území."
      },
      {
        "q": "Kdo zpracuje dokumentaci pro povolení jednoduchého rodinného domu?",
        "a": [
          "Libovolná osoba se stavební praxí.",
          "Stavebník bez ohledu na kvalifikaci.",
          "Projektant."
        ],
        "correct": 2,
        "why": "A71."
      },
      {
        "q": "Je u jednoduché garáže do 5 m výšky s jedním nadzemním podlažím, podsklepené nejvýše do hloubky 3 m, popsané v A76, povinná dokumentace pro provádění stavby?",
        "a": [
          "Ne.",
          "Ano, vždy.",
          "Pouze proto, že má jedno nadzemní podlaží."
        ],
        "correct": 0,
        "why": "A76 uvádí výjimku pro popsanou garáž."
      },
      {
        "q": "Musí být u nástavby rodinného domu zajištěn stavbyvedoucí?",
        "a": [
          "Ne, vždy stačí stavební dozor.",
          "Ano.",
          "Pouze pokud stavbu provádí více firem."
        ],
        "correct": 1,
        "why": "A30."
      },
      {
        "q": "Který úřad podle A70 rozhoduje o vyhrazených stavbách?",
        "a": [
          "Katastrální úřad.",
          "Živnostenský úřad.",
          "Dopravní a energetický stavební úřad."
        ],
        "correct": 2,
        "why": "A70."
      },
      {
        "q": "Musí být dokumentace pro provádění zpracována i u ostatních staveb?",
        "a": [
          "Ano, podle A78.",
          "Ne, jen u vyhrazených staveb.",
          "Ne, pokud stavbu provádí podnikatel."
        ],
        "correct": 0,
        "why": "A78."
      },
      {
        "q": "Vyžaduje každá jednoduchá stavba kolaudační rozhodnutí?",
        "a": [
          "Ano, bez výjimky.",
          "Ne.",
          "Jen pokud má jedno nadzemní podlaží."
        ],
        "correct": 1,
        "why": "A91: ne všechny jednoduché stavby vyžadují kolaudaci."
      },
      {
        "q": "Může dokumentaci některých jednoduchých staveb zpracovat i jiná zákonem kvalifikovaná osoba než projektant?",
        "a": [
          "Ne, nikdy.",
          "Ano, bez jakéhokoli vzdělání.",
          "Ano, při splnění zákonných podmínek."
        ],
        "correct": 2,
        "why": "A49."
      },
      {
        "q": "Znamená svépomoc vždy možnost stavět bez odborného vedení?",
        "a": [
          "Ne.",
          "Ano, pokud stavba není vyhrazená.",
          "Ano, pokud stavebník vlastní pozemek."
        ],
        "correct": 0,
        "why": "A30 a A53: rozhodují zákonné podmínky."
      }
    ]
  }
];
