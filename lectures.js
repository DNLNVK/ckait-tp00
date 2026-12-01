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
        "why": "Viz definice záměru, A1.",
        "block": 0
      },
      {
        "q": "Je pevné spojení se zemí nezbytnou podmínkou stavby?",
        "a": [
          "Ano, vždy.",
          "Ano, kromě dočasných staveb.",
          "Ne."
        ],
        "correct": 2,
        "why": "A4: pevné spojení se zemí není nezbytné.",
        "block": 1
      },
      {
        "q": "Jaké čtyři kategorie staveb zná stavební zákon?",
        "a": [
          "Drobné, jednoduché, vyhrazené a ostatní.",
          "Dočasné, trvalé, veřejné a soukromé.",
          "Bytové, občanské, průmyslové a dopravní."
        ],
        "correct": 0,
        "why": "A5, § 5 odst. 2.",
        "block": 2
      },
      {
        "q": "Co je podle zákona dočasná stavba?",
        "a": [
          "Každá stavba bez základů.",
          "Stavba, kterou chce stavebník někdy odstranit.",
          "Stavba s dobou trvání předem omezenou stavebním úřadem."
        ],
        "correct": 2,
        "why": "A6, § 5 odst. 5.",
        "block": 2
      },
      {
        "q": "Co určuje hlavní stavbu souboru?",
        "a": [
          "Účel výstavby souboru.",
          "Pořadí realizace.",
          "Cena stavebních prací."
        ],
        "correct": 0,
        "why": "A9, § 5 odst. 4.",
        "block": 2
      },
      {
        "q": "Může změna v užívání spadat pod změnu dokončené stavby?",
        "a": [
          "Ne, změna musí být vždy fyzická.",
          "Ano.",
          "Jen pokud dojde ke zvýšení stavby."
        ],
        "correct": 1,
        "why": "A11 zahrnuje také změnu v užívání.",
        "block": 3
      },
      {
        "q": "Jak označíme zvýšení stavby dalším podlažím?",
        "a": [
          "Přístavba.",
          "Údržba.",
          "Nástavba."
        ],
        "correct": 2,
        "why": "A12: stavební úprava nezvyšuje stavbu.",
        "block": 3
      },
      {
        "q": "Může výrobek plnící funkci stavby být stavbou?",
        "a": [
          "Ano.",
          "Ne, výrobek nelze považovat za stavbu.",
          "Pouze tehdy, má-li základovou desku."
        ],
        "correct": 0,
        "why": "A3, § 5 odst. 1.",
        "block": 1
      }
    ],
    "topic": "A",
    "code": "A1",
    "source": "ČKAIT, V4, 30. 7. 2026; zákon č. 283/2021 Sb. (výukový komentář)."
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
        "why": "A79 rozlišuje drobné stavby a určité změny využití území.",
        "block": 0
      },
      {
        "q": "Kdo zpracuje dokumentaci pro povolení jednoduchého rodinného domu?",
        "a": [
          "Libovolná osoba se stavební praxí.",
          "Stavebník bez ohledu na kvalifikaci.",
          "Projektant."
        ],
        "correct": 2,
        "why": "A71.",
        "block": 2
      },
      {
        "q": "Je u jednoduché garáže do 5 m výšky s jedním nadzemním podlažím, podsklepené nejvýše do hloubky 3 m, popsané v A76, povinná dokumentace pro provádění stavby?",
        "a": [
          "Ne.",
          "Ano, vždy.",
          "Pouze proto, že má jedno nadzemní podlaží."
        ],
        "correct": 0,
        "why": "A76 uvádí výjimku pro popsanou garáž.",
        "block": 2
      },
      {
        "q": "Musí být u nástavby rodinného domu zajištěn stavbyvedoucí?",
        "a": [
          "Ne, vždy stačí stavební dozor.",
          "Ano.",
          "Pouze pokud stavbu provádí více firem."
        ],
        "correct": 1,
        "why": "A30.",
        "block": 3
      },
      {
        "q": "Který úřad podle A70 rozhoduje o vyhrazených stavbách?",
        "a": [
          "Katastrální úřad.",
          "Živnostenský úřad.",
          "Dopravní a energetický stavební úřad."
        ],
        "correct": 2,
        "why": "A70.",
        "block": 4
      },
      {
        "q": "Musí být dokumentace pro provádění zpracována i u ostatních staveb?",
        "a": [
          "Ano, podle A78.",
          "Ne, jen u vyhrazených staveb.",
          "Ne, pokud stavbu provádí podnikatel."
        ],
        "correct": 0,
        "why": "A78.",
        "block": 4
      },
      {
        "q": "Vyžaduje každá jednoduchá stavba kolaudační rozhodnutí?",
        "a": [
          "Ano, bez výjimky.",
          "Ne.",
          "Jen pokud má jedno nadzemní podlaží."
        ],
        "correct": 1,
        "why": "A91: ne všechny jednoduché stavby vyžadují kolaudaci.",
        "block": 4
      },
      {
        "q": "Může dokumentaci některých jednoduchých staveb zpracovat i jiná zákonem kvalifikovaná osoba než projektant?",
        "a": [
          "Ne, nikdy.",
          "Ano, bez jakéhokoli vzdělání.",
          "Ano, při splnění zákonných podmínek."
        ],
        "correct": 2,
        "why": "A49.",
        "block": 2
      },
      {
        "q": "Znamená svépomoc vždy možnost stavět bez odborného vedení?",
        "a": [
          "Ne.",
          "Ano, pokud stavba není vyhrazená.",
          "Ano, pokud stavebník vlastní pozemek."
        ],
        "correct": 0,
        "why": "A30 a A53: rozhodují zákonné podmínky.",
        "block": 3
      }
    ],
    "topic": "A",
    "code": "A2",
    "source": "ČKAIT, V4, 30. 7. 2026; zákon č. 283/2021 Sb. (výukový komentář)."
  },
  {
    "title": "Stavební pozemek, budova a bydlení",
    "subtitle": "A3 · Prostorové pojmy a základní parametry bydlení",
    "minutes": 25,
    "topic": "A",
    "blocks": [
      {
        "title": "Staveniště a stavební pozemek",
        "intro": "Nejdřív si představ výkres situace a pak skutečný prostor, kde probíhají práce. Nejde o stejnou věc.",
        "paragraphs": [
          "Stavební pozemek je plocha určená k zastavění. Nemusí být totožný s parcelou katastru: může zahrnovat část parcely nebo několik pozemků. Katastr popisuje evidované nemovitosti; stavební zákon pracuje i s funkčním vymezením záměru.",
          "Staveniště je naopak místo, kde se realizují nebo odstraňují stavby, zařízení či terénní úpravy, případně probíhá údržba. Proto vzniká i při demolici. Jeho rozsah může podle § 9 zahrnovat též další potřebné plochy vymezené stavebním úřadem.",
          "Rodinný dům nelze podle § 143 odst. 4 umístit mimo stavební pozemek. Výjimka pro zařízení staveniště a připojení na technickou infrastrukturu a komunikace není výjimkou pro samotný dům."
        ],
        "example": "Stavebník má dvě sousední parcely, které společně tvoří stavební pozemek. Na části jedné bude dům, na druhé zahrada. Při stavbě bude navíc potřebovat dočasný pracovní prostor; jeho využití musí být právně a organizačně vyřešeno. Samotné vlastnictví sousední parcely neznamená automaticky možnost rozšířit na ni staveniště.",
        "key": "Pozemek určuje prostor záměru, staveniště prostor provádění nebo odstraňování.",
        "ids": [
          "A13",
          "A14",
          "A45"
        ],
        "check": {
          "q": "Je místo, kde se odstraňuje stará budova, staveništěm?",
          "a": [
            "Ano, demolice rovněž spadá do definice staveniště.",
            "Ne, staveniště vzniká až výstavbou nové budovy.",
            "Ne, pokud dosud nebylo vydáno povolení novostavby."
          ],
          "correct": 0,
          "why": "Definice v § 9 zahrnuje i odstraňování stavby."
        }
      },
      {
        "title": "Uliční čára, stavební čára a proluka",
        "intro": "Tyto pojmy určují vztah objektu k okolnímu prostoru, nikoli jeho konstrukční systém.",
        "paragraphs": [
          "Uliční čára odděluje pozemky od veřejného prostranství. Stavební čára popisuje polohu hrany stavby vůči nezastavěné části pozemku v úrovni terénu. Obě čáry mohou být totožné, ale často mezi nimi zůstává předzahrádka.",
          "Při návrhu nestačí zakreslit objekt k hranici parcely. Je nutné respektovat příslušnou regulaci umístění a charakter okolní zástavby. Stavební proluka je volný prostor uvnitř souvislé zástavby určený k zastavění; může jít i o nezastavěné nároží.",
          "Ne každý volný pozemek je prolukou. Rozhodující je jeho vztah ke stávající souvislé zástavbě a určení k zastavění."
        ],
        "example": "Mezi chodníkem a fasádami řady domů jsou předzahrádky hluboké 4 m. Pokud hranice pozemků s veřejným prostranstvím probíhá u chodníku, odpovídá uliční čáře. Linie fasád o 4 m dále je stavební čára. Volný pozemek mezi domy může být stavební prolukou, je-li určen k zastavění.",
        "key": "Uliční čára = hranice veřejného prostranství; stavební čára = poloha hrany stavby.",
        "ids": [
          "A15",
          "A16",
          "A17"
        ],
        "check": {
          "q": "Co určuje uliční čára?",
          "a": [
            "Hranici mezi pozemky a veřejným prostranstvím.",
            "Vždy polohu přední fasády domu.",
            "Hranici mezi dvěma místnostmi stavby."
          ],
          "correct": 0,
          "why": "Poloha fasády je otázkou stavební čáry; obě linie se nemusí překrývat."
        }
      },
      {
        "title": "Budova, rodinný dům a počet podlaží",
        "intro": "Stavba je širší pojem než budova. U rodinného domu je navíc potřeba současně splnit několik podmínek.",
        "paragraphs": [
          "Budova je podle § 13 nadzemní prostorově soustředěná stavba, včetně její podzemní části, převážně uzavřená stěnami a střechou. Otevřený přístřešek může být stavbou, ale nesplňuje definici budovy pouze tím, že má střechu.",
          "Rodinný dům musí sloužit bydlení více než polovinou podlahové plochy, smí mít maximálně tři samostatné byty a nejvýše dvě nadzemní a jedno podzemní podlaží s podkrovím, nebo variantu třetího nadzemního podlaží ustoupeného alespoň o 2 m od vnějšího líce stěny orientované k uliční čáře. Jde o kritéria § 13 písm. c), ne o automatické povolení stavby.",
          "Zaměnit definici rodinného domu za pravidla územního plánu je častá chyba. I když stavba definici splní, místní regulace může její výšku či tvar omezit."
        ],
        "example": "Dům má dva byty, převažující podlahovou plochu pro bydlení a dvě plná nadzemní podlaží. Třetí podlaží je na straně orientované k uliční čáře ustoupené o 2,3 m, podzemní podlaží je jedno. Popsané parametry odpovídají definici rodinného domu; soulad se zbytkem požadavků je nutné posoudit zvlášť.",
        "key": "Maximálně tři byty a zákonné podmínky podlaží; ustoupení třetího NP alespoň 2 m na příslušné straně.",
        "ids": [
          "A18",
          "A19",
          "A20"
        ],
        "check": {
          "q": "Dům má čtyři samostatné byty a jinak splňuje všechny rozměrové podmínky rodinného domu. Je rodinným domem podle § 13 písm. c)?",
          "a": [
            "Ne, překračuje maximální počet tří bytů.",
            "Ano, rozhoduje výhradně výška.",
            "Ano, pokud má každý byt samostatný vchod."
          ],
          "correct": 0,
          "why": "Počet bytů je samostatná podmínka definice."
        }
      },
      {
        "title": "Obytná místnost, přístupnost a zastavěná plocha",
        "intro": "V této části se naučíme nezaměňovat plochu místnosti, zastavěnou plochu objektu a požadavky na přístupnost.",
        "paragraphs": [
          "Obytná místnost musí splňovat požadavky na bydlení a mít alespoň 8 m², pokud byt obsahuje více obytných místností. Tvoří-li byt jediná obytná místnost, činí minimum 16 m². Samotná výměra nezaručuje splnění ostatních požadavků, například na osvětlení, větrání nebo vytápění. Kuchyň je obytnou místností, pokud má nejméně 12 m² a splní příslušné požadavky. Proto nelze osmimetrové minimum bez dalšího přenést na kuchyň.",
          "Přístupnost sleduje bezpečné samostatné užívání stavby i pozemku. Týká se nejen lidí na vozíku, ale také osob se smyslovým postižením, seniorů, těhotných žen a osob doprovázejících malé dítě. Přístupnost při užívání je také jedním ze základních požadavků na stavby podle § 145.",
          "Zastavěnou plochu určuje půdorysný průmět vnějších obrysů nadzemních i podzemních podlaží. Zahrnuje lodžie a arkýře; u zastřešené části bez svislých obvodových konstrukcí vychází z průmětu střechy. Nejde o součet podlahových ploch jednotlivých podlaží. Překrývající se průměty se nepočítají opakovaně. U poloodkrytého objektu se zastavěná plocha vymezuje obalovými čarami vnějšího líce svislých konstrukcí; u zastřešené části bez obvodových svislých konstrukcí průmětem střešní konstrukce. Podlahová plocha se naopak určuje podle vnitřních rozměrů prostorů; u šikmých stěn nebo stropu má § 13 písm. n) zvláštní pravidlo."
        ],
        "example": "Dvoupodlažní budova má obě podlaží o shodném vnějším obrysu 10 × 8 m a žádné přesahy ani větší podzemní část. Zastavěná plocha je 80 m², nikoli 160 m². V jednopokojovém bytě s jedinou obytnou místností o 12 m² není splněno minimum 16 m².",
        "key": "Plochy mají různé definice; obecně 8 m², kuchyň nejméně 12 m², jediná obytná místnost bytu nejméně 16 m².",
        "ids": [
          "A21",
          "A22",
          "A23",
          "A24",
          "A25",
          "A46"
        ],
        "check": {
          "q": "Byt má jedinou obytnou místnost o 12 m². Splňuje minimální plochu této obytné místnosti?",
          "a": [
            "Ne, musí mít alespoň 16 m².",
            "Ano, stačí 8 m².",
            "Ano, pokud je v přízemí."
          ],
          "correct": 0,
          "why": "U jediného obytného pokoje je minimum 16 m²; další podmínky se posuzují samostatně."
        }
      }
    ],
    "exam": [
      {
        "id": "A13",
        "q": "Rozumí se staveništěm také místo, na kterém se stavba odstraňuje?",
        "a": [
          "Ano",
          "Ne"
        ],
        "correct": 0,
        "why": "Pozemek určuje prostor záměru, staveniště prostor provádění nebo odstraňování. Právní opora: § 9 odst. 1 stavebního zákona.",
        "block": 0
      },
      {
        "id": "A14",
        "q": "Stavebním pozemkem se rozumí…",
        "a": [
          "pozemek, jeho část nebo soubor pozemků vymezený a určený k zastavění",
          "jakýkoli pozemek ve vlastnictví stavebníka",
          "výhradně samostatná parcela již zastavěná budovou",
          "pozemek, který je vždy totožný s jednou parcelou"
        ],
        "correct": 0,
        "why": "Pozemek určuje prostor záměru, staveniště prostor provádění nebo odstraňování. Právní opora: § 12 písm. b) stavebního zákona.",
        "block": 0
      },
      {
        "id": "A15",
        "q": "Uliční čarou se rozumí…",
        "a": [
          "hranice mezi pozemky a veřejným prostranstvím",
          "hranice mezi stavbou a nezastavěnou částí pozemku",
          "osa pozemní komunikace",
          "hranice zastavěného území obce"
        ],
        "correct": 0,
        "why": "Uliční čára = hranice veřejného prostranství; stavební čára = poloha hrany stavby. Právní opora: § 12 písm. m) stavebního zákona.",
        "block": 1
      },
      {
        "id": "A16",
        "q": "Stavební čarou se rozumí…",
        "a": [
          "rozhraní mezi stavbou a nezastavěnou částí pozemku, která určuje polohu hrany stavby ve výši rostlého nebo upraveného terénu",
          "hranice mezi soukromým pozemkem a veřejným prostranstvím",
          "osa ulice",
          "hranice katastrálního území"
        ],
        "correct": 0,
        "why": "Uliční čára = hranice veřejného prostranství; stavební čára = poloha hrany stavby. Právní opora: § 12 písm. n) stavebního zákona.",
        "block": 1
      },
      {
        "id": "A17",
        "q": "Stavební prolukou se rozumí…",
        "a": [
          "nezastavěný prostor ve stávající souvislé zástavbě, včetně nezastavěného nároží, který je určen k zastavění",
          "každý nezastavěný pozemek mimo souvislou zástavbu",
          "mezera mezi stavbami určená výhradně k zachování zeleně",
          "prostor uvnitř již dokončené stavby"
        ],
        "correct": 0,
        "why": "Uliční čára = hranice veřejného prostranství; stavební čára = poloha hrany stavby. Právní opora: § 12 písm. o) stavebního zákona.",
        "block": 1
      },
      {
        "id": "A18",
        "q": "Může být budova stavebně otevřená (např. přístřešek)?",
        "a": [
          "ne, budova musí být navenek převážně uzavřená obvodovými stěnami a střešní konstrukcí.",
          "Ano, pokud má střechu.",
          "Ano, pokud je pevně spojena se zemí.",
          "Ano, pokud je evidována v katastru."
        ],
        "correct": 0,
        "why": "Maximálně tři byty a zákonné podmínky podlaží; ustoupení třetího NP alespoň 2 m na příslušné straně. Právní opora: § 13 písm. a) stavebního zákona.",
        "block": 2
      },
      {
        "id": "A19",
        "q": "Je rodinným domem stavba pro bydlení, která obsahuje i třetí nadzemní podlaží?",
        "a": [
          "Ano, pokud je třetí nadzemní podlaží ustoupené od vnějšího líce obvodové stěny budovy orientované k uliční čáře alespoň o 2 metry",
          "Ano, i bez ustoupení třetího podlaží.",
          "Ano, pokud je třetí podlaží ustoupeno pouze o 0,5 m.",
          "Ne, rodinný dům třetí nadzemní podlaží mít nikdy nemůže."
        ],
        "correct": 0,
        "why": "Maximálně tři byty a zákonné podmínky podlaží; ustoupení třetího NP alespoň 2 m na příslušné straně. Právní opora: § 13 písm. c) stavebního zákona.",
        "block": 2
      },
      {
        "id": "A20",
        "q": "Jaký je maximální počet samostatných bytů v rodinném domě?",
        "a": [
          "tři",
          "jeden",
          "dva",
          "čtyři"
        ],
        "correct": 0,
        "why": "Maximálně tři byty a zákonné podmínky podlaží; ustoupení třetího NP alespoň 2 m na příslušné straně. Právní opora: § 13 písm. c) stavebního zákona.",
        "block": 2
      },
      {
        "id": "A21",
        "q": "Přístupností se rozumí…",
        "a": [
          "vytváření podmínek pro samostatné a bezpečné využití pozemků a staveb osobami s omezenou schopností pohybu nebo orientace s cílem bezbariérového užívání",
          "zajištění příjezdu vozidel bez ohledu na potřeby osob",
          "pouze možnost vstupu do veřejných budov",
          "výhradně přizpůsobení stavby osobám na vozíku bez zohlednění dalších skupin"
        ],
        "correct": 0,
        "why": "Plochy mají různé definice; 8 m² ve vícepokojovém bytě, 16 m² u jediné obytné místnosti. Právní opora: § 13 písm. d) stavebního zákona.",
        "block": 3
      },
      {
        "id": "A22",
        "q": "Jaká je nejmenší možná podlahová plocha obytné místnosti v případě, že byt tvoří více než jedna obytná místnost?",
        "a": [
          "8 m2",
          "6 m²",
          "12 m²",
          "16 m²"
        ],
        "correct": 0,
        "why": "Plochy mají různé definice; 8 m² ve vícepokojovém bytě, 16 m² u jediné obytné místnosti. Právní opora: § 13 písm. i) a l) stavebního zákona.",
        "block": 3
      },
      {
        "id": "A23",
        "q": "Jaká je nejmenší možná podlahová plocha obytné místnosti v případě, že byt tvoří pouze jedna obytná místnost?",
        "a": [
          "16 m2",
          "8 m²",
          "12 m²",
          "20 m²"
        ],
        "correct": 0,
        "why": "Plochy mají různé definice; 8 m² ve vícepokojovém bytě, 16 m² u jediné obytné místnosti. Právní opora: § 13 písm. i) a l) stavebního zákona.",
        "block": 3
      },
      {
        "id": "A24",
        "q": "Patří mezi osoby s omezenou schopností pohybu a orientace také osoba doprovázející dítě v kočárku nebo dítě do 3 let?",
        "a": [
          "Ano",
          "Ne"
        ],
        "correct": 0,
        "why": "Plochy mají různé definice; 8 m² ve vícepokojovém bytě, 16 m² u jediné obytné místnosti. Právní opora: § 13 písm. d) stavebního zákona.",
        "block": 3
      },
      {
        "id": "A25",
        "q": "Započítávají se plochy lodžií a arkýřů do zastavěné plochy stavby?",
        "a": [
          "Ano",
          "Ne"
        ],
        "correct": 0,
        "why": "Plochy mají různé definice; 8 m² ve vícepokojovém bytě, 16 m² u jediné obytné místnosti. Právní opora: § 13 písm. o) stavebního zákona.",
        "block": 3
      },
      {
        "id": "A45",
        "q": "Lze mimo stavební pozemek umístit i stavbu rodinného domu?",
        "a": [
          "Ne, mimo stavební pozemek lze umístit jen stavby zařízení staveniště a připojení staveb na sítě technické infrastruktury a pozemní komunikace",
          "Ano, pokud je stavebník vlastníkem sousedního pozemku.",
          "Ano, pokud dům nepřesahuje dvě podlaží.",
          "Ano, pokud se jedná o jednoduchou stavbu."
        ],
        "correct": 0,
        "why": "Pozemek určuje prostor záměru, staveniště prostor provádění nebo odstraňování. Právní opora: § 143 odst. 4 stavebního zákona.",
        "block": 0
      },
      {
        "id": "A46",
        "q": "Patří mezi základní požadavky na stavby také přístupnost při užívání?",
        "a": [
          "Ano",
          "Ne"
        ],
        "correct": 0,
        "why": "Plochy mají různé definice; 8 m² ve vícepokojovém bytě, 16 m² u jediné obytné místnosti. Právní opora: § 145 odst. 1 písm. e) stavebního zákona.",
        "block": 3
      }
    ],
    "code": "A3",
    "source": "ČKAIT, V4, 30. 7. 2026; zákon č. 283/2021 Sb. (výukový komentář)."
  },
  {
    "title": "Územní plánování a požadavky na výstavbu",
    "subtitle": "A4 · Od celostátní koncepce k umístění konkrétní stavby",
    "minutes": 20,
    "topic": "A",
    "blocks": [
      {
        "title": "Hierarchie plánovacích dokumentů",
        "intro": "Územní plánování postupuje od širších souvislostí k detailu konkrétního místa. Nejdříve se nauč rozlišovat nástroje, které tento postup zajišťují.",
        "paragraphs": [
          "Čtyři druhy územně plánovací dokumentace jsou územní rozvojový plán, zásady územního rozvoje, územní plán a regulační plán. Jejich typická posloupnost jde od celostátního a krajského měřítka k obecnímu a detailnímu řešení.",
          "Bezprostředně nadřazený dokument regulačního plánu je územní plán. Pro územní plán jsou jím zásady územního rozvoje. Územní studie sice slouží jako plánovací podklad, není však jedním ze čtyř druhů územně plánovací dokumentace. Územní studii musí podle § 156 odst. 1 zpracovat projektant.",
          "Územní plán zpravidla řeší funkční a prostorové uspořádání obce, regulační plán řeší vymezené území podrobněji. Při posuzování záměru je třeba zjistit, jaké dokumenty a regulativy pro místo skutečně platí."
        ],
        "example": "Obecní územní plán vymezí plochu bydlení. Regulační plán pro její konkrétní část může upřesnit polohu staveb, veřejných prostor a infrastruktury. Podrobný dokument musí respektovat nadřazené řešení.",
        "key": "ÚRP → ZÚR → ÚP → RP; územní studie není územně plánovací dokumentací.",
        "ids": [
          "A35",
          "A36",
          "A37",
          "A48"
        ],
        "check": {
          "q": "Co je bezprostředně nadřazenou dokumentací regulačního plánu?",
          "a": [
            "Územní plán.",
            "Územní studie.",
            "Dokumentace pro povolení stavby."
          ],
          "correct": 0,
          "why": "Podle § 12 písm. p) je bezprostředně nadřazeným dokumentem územní plán."
        }
      },
      {
        "title": "Stavební uzávěra a plánovací smlouva",
        "intro": "Oba nástroje souvisejí s budoucím využitím území, ale fungují zcela odlišně.",
        "paragraphs": [
          "Stavební uzávěra dočasně omezuje nebo zakazuje stavební činnost ve vymezeném území v nezbytném rozsahu, aby výstavba nezmařila připravované řešení územního plánování. Není obecným zákazem jakékoliv stavební činnosti na neomezenou dobu.",
          "Plánovací smlouva vyjadřuje vzájemné závazky a součinnost při realizaci konkrétního záměru. Umožňuje předem dohodnout postup, například při řešení potřebné infrastruktury, ale není sama povolením stavby.",
          "Rozlišuj tedy opatření, které omezuje určité činnosti v území, od smlouvy, která upravuje spolupráci účastníků."
        ],
        "example": "Obec připravuje novou koncepci veřejné komunikace. Uzávěra může v potřebném rozsahu zabránit výstavbě, která by budoucí trasu zablokovala. Jinde může stavebník s obcí uzavřít plánovací smlouvu týkající se spolupráce na infrastruktuře.",
        "key": "Uzávěra omezuje stavební činnost; plánovací smlouva sjednává vzájemnou součinnost.",
        "ids": [
          "A38",
          "A39"
        ],
        "check": {
          "q": "Nahrazuje plánovací smlouva povolení záměru?",
          "a": [
            "Ne, jde o odlišný právní nástroj.",
            "Ano, automaticky.",
            "Ano, pokud je stavebníkem vlastník pozemku."
          ],
          "correct": 0,
          "why": "Smluvní závazky nenahrazují potřebná správní rozhodnutí."
        }
      },
      {
        "title": "Požadavky, odstupy a zákonné výjimky",
        "intro": "Povolení stavby není totéž co splnění technických a územních požadavků. Ty se musí řešit i u záměrů bez povolení.",
        "paragraphs": [
          "Požadavky na výstavbu se týkají vymezování pozemků, umístění staveb a technického řešení. Vzájemný odstup musí mimo jiné umožnit údržbu. Není tedy správné mechanicky použít jedno číslo na všechny stavební situace.",
          "U změn dokončených staveb se požadavky podle § 137 odst. 4 uplatňují v rozsahu, v němž to nevylučují závažné územně technické či stavebně technické důvody nebo jiný veřejný zájem. Jde o posouzení konkrétní situace, nikoli paušální osvobození.",
          "Výjimka je možná jen tam, kde ji prováděcí předpis výslovně připouští a jsou splněny zákonné podmínky ochrany zdraví, bezpečnosti, životního prostředí a okolních pozemků a staveb. Praha, Brno a Ostrava mají zákonné zmocnění k vlastní úpravě podrobných požadavků v příslušném rozsahu.",
          "Je-li výjimka potřebná k povolení záměru, žádost o ni se podle § 228 odst. 2 zahrnuje do žádosti o povolení záměru; nevydává se namísto povolení."
        ],
        "example": "Při úpravě starého objektu se zjistí, že některý současný parametr nelze bez zásadního stavebního zásahu dodržet. Projektant musí konkrétní důvod odborně posoudit a doložit; nelze jednoduše prohlásit, že pro rekonstrukce pravidla neplatí.",
        "key": "Výjimka není automatická. Rozhoduje přípustnost v konkrétním ustanovení a splnění podmínek.",
        "ids": [
          "A40",
          "A41",
          "A42",
          "A43",
          "A44",
          "A86"
        ],
        "check": {
          "q": "Lze povolit výjimku z libovolného technického požadavku, pokud o ni stavebník požádá?",
          "a": [
            "Ne, předpis ji musí výslovně umožňovat a musí být splněny další podmínky.",
            "Ano, postačí žádost.",
            "Ano, stačí souhlas projektanta."
          ],
          "correct": 0,
          "why": "Podmínky výjimky určuje § 138."
        }
      }
    ],
    "exam": [
      {
        "id": "A35",
        "q": "Nejblíže nadřazenou územně plánovací dokumentací se pro regulační plán rozumí…",
        "a": [
          "územní plán",
          "územní rozvojový plán",
          "zásady územního rozvoje",
          "územní studie"
        ],
        "correct": 0,
        "why": "ÚRP → ZÚR → ÚP → RP; územní studie není územně plánovací dokumentací. Právní opora: § 12 písm. p) bod 1 stavebního zákona.",
        "block": 0
      },
      {
        "id": "A36",
        "q": "Nejblíže nadřazenou územně plánovací dokumentací se pro územní plán rozumí…",
        "a": [
          "zásady územního rozvoje",
          "regulační plán",
          "územní studie",
          "pasport stavby"
        ],
        "correct": 0,
        "why": "ÚRP → ZÚR → ÚP → RP; územní studie není územně plánovací dokumentací. Právní opora: § 12 písm. p) bod 2 stavebního zákona.",
        "block": 0
      },
      {
        "id": "A37",
        "q": "Územně plánovací dokumentací je…",
        "a": [
          "územní rozvojový plán, zásady územního rozvoje, územní plán a regulační plán",
          "pouze územní plán a územní studie",
          "pouze stavební povolení a regulační plán",
          "pouze územní rozvojový plán a pasport stavby"
        ],
        "correct": 0,
        "why": "ÚRP → ZÚR → ÚP → RP; územní studie není územně plánovací dokumentací. Právní opora: § 61 písm. c) stavebního zákona.",
        "block": 0
      },
      {
        "id": "A38",
        "q": "K čemu slouží územní opatření o stavební uzávěře?",
        "a": [
          "k omezení nebo zakázání stavební činnosti v nezbytném rozsahu ve vymezeném území, pokud by mohla ztížit nebo znemožnit jeho budoucí využití podle připravované územně plánovací dokumentace",
          "k trvalému zákazu jakékoli údržby všech staveb v obci",
          "k automatickému odnětí vlastnického práva",
          "k vydání kolaudačního rozhodnutí bez kontroly"
        ],
        "correct": 0,
        "why": "Uzávěra omezuje stavební činnost; plánovací smlouva sjednává vzájemnou součinnost. Právní opora: § 123 odst. 1 stavebního zákona.",
        "block": 1
      },
      {
        "id": "A39",
        "q": "Co je obsahem plánovací smlouvy?",
        "a": [
          "vzájemná povinnost stran poskytnout si součinnost při uskutečnění ve smlouvě uvedeného záměru a postupovat při jeho uskutečňování ujednaným způsobem",
          "výhradně dohoda o převodu vlastnického práva",
          "pouze jednostranné rozhodnutí stavebního úřadu",
          "výhradně stanovení ceny za projektovou dokumentaci"
        ],
        "correct": 0,
        "why": "Uzávěra omezuje stavební činnost; plánovací smlouva sjednává vzájemnou součinnost. Právní opora: § 130 odst. 1 a § 131 stavebního zákona.",
        "block": 1
      },
      {
        "id": "A40",
        "q": "Požadavky na výstavbu se rozumí…",
        "a": [
          "požadavky na vymezování pozemků, požadavky na umisťování staveb a technické požadavky na stavby",
          "pouze technické požadavky na nosné konstrukce",
          "pouze požadavky na vzhled fasád",
          "pouze požadavky na vymezování pozemků"
        ],
        "correct": 0,
        "why": "Výjimka není automatická. Rozhoduje přípustnost v konkrétním ustanovení a splnění podmínek. Právní opora: § 137 odst. 1 stavebního zákona.",
        "block": 2
      },
      {
        "id": "A41",
        "q": "Musí se požadavky na výstavbu uplatnit v celém rozsahu také na změny dokončených staveb?",
        "a": [
          "nemusí, uplatní se jen v rozsahu, v jakém to závažné územně technické nebo stavebně technické důvody nebo jiný veřejný zájem nevylučují",
          "Ano, vždy bez výjimky.",
          "Ne, nikdy se na změny neuplatňují.",
          "Uplatní se výhradně na změny stavby ve vlastnictví státu."
        ],
        "correct": 0,
        "why": "Výjimka není automatická. Rozhoduje přípustnost v konkrétním ustanovení a splnění podmínek. Právní opora: § 137 odst. 4 stavebního zákona.",
        "block": 2
      },
      {
        "id": "A42",
        "q": "Lze povolit výjimky z požadavků na výstavbu?",
        "a": [
          "Ano, výjimku lze povolit, avšak pouze z těch ustanovení prováděcího právního předpisu, ze kterých tento předpis povolení výjimky výslovně umožňuje",
          "Ano, z libovolného požadavku bez zákonného omezení.",
          "Ne, výjimky nelze povolit nikdy.",
          "Ano, pokud s výjimkou souhlasí pouze stavebník."
        ],
        "correct": 0,
        "why": "Výjimka není automatická. Rozhoduje přípustnost v konkrétním ustanovení a splnění podmínek. Právní opora: § 138 stavebního zákona.",
        "block": 2
      },
      {
        "id": "A43",
        "q": "Které územní samosprávné celky mohou vydat nařízení, v němž stanoví podrobné požadavky na výstavbu pro své území odlišně od celostátní vyhlášky?",
        "a": [
          "pouze hlavní město Praha, statutární město Brno a statutární město Ostrava",
          "všechny obce",
          "všechny kraje",
          "pouze hlavní město Praha"
        ],
        "correct": 0,
        "why": "Výjimka není automatická. Rozhoduje přípustnost v konkrétním ustanovení a splnění podmínek. Právní opora: § 137 odst. 1, § 152 odst. 2 a § 333 odst. 3 stavebního zákona.",
        "block": 2
      },
      {
        "id": "A44",
        "q": "Jaký je základní požadavek na vzájemné odstupy staveb?",
        "a": [
          "musí umožňovat údržbu staveb",
          "musí být vždy přesně 2 m",
          "musí být vždy alespoň 10 m",
          "musí být shodné u všech kategorií staveb"
        ],
        "correct": 0,
        "why": "Výjimka není automatická. Rozhoduje přípustnost v konkrétním ustanovení a splnění podmínek. Právní opora: § 144 odst. 2 stavebního zákona.",
        "block": 2
      },
      {
        "id": "A48",
        "q": "Musí být územní studie vždy zpracována projektantem?",
        "a": [
          "Ano",
          "Ne"
        ],
        "correct": 0,
        "why": "ÚRP → ZÚR → ÚP → RP; územní studie není územně plánovací dokumentací. Právní opora: § 156 odst. 1 stavebního zákona.",
        "block": 0
      },
      {
        "id": "A86",
        "q": "Je žádost o výjimku z požadavků na výstavbu součástí žádosti o povolení záměru nebo ji lze podat samostatně?",
        "a": [
          "žádost o výjimku z požadavků na výstavbu je součástí žádosti o povolení záměru",
          "vždy se podává samostatně až po kolaudaci",
          "vždy se podává samostatně před žádostí o povolení",
          "žádost o výjimku se nahrazuje souhlasem projektanta"
        ],
        "correct": 0,
        "why": "Výjimka není automatická. Rozhoduje přípustnost v konkrétním ustanovení a splnění podmínek. Právní opora: § 228 odst. 2 stavebního zákona.",
        "block": 2
      }
    ],
    "code": "A4",
    "source": "ČKAIT, V4, 30. 7. 2026; zákon č. 283/2021 Sb. (výukový komentář)."
  },
  {
    "title": "Účastníci výstavby a jejich odpovědnost",
    "subtitle": "A5 · Kdo objednává, projektuje, provádí a odborně vede",
    "minutes": 30,
    "topic": "A",
    "blocks": [
      {
        "title": "Stavebník, zhotovitel a stavební podnikatel",
        "intro": "Jedna stavba zahrnuje různé role. Zákonná odpovědnost se neurčuje pouze podle názvu pracovní pozice.",
        "paragraphs": [
          "Stavebník je v zákonném smyslu osoba, která žádá pro sebe o povolení záměru či odstranění, nebo osoba, která stavbu, zařízení či terénní úpravu sama provádí nebo odstraňuje, pokud nejde o stavebního podnikatele jednajícího v rámci podnikání. Stavebníkem tedy může být i osoba, která staví pro sebe svépomocí nebo odstraňuje objekt.",
          "Zhotovitelem je stavební podnikatel; při svépomocné výstavbě tuto roli plní stavebník. Stavební podnikatel musí mít oprávnění k příslušné podnikatelské činnosti. Živnostenské oprávnění firmy a osobní autorizace odborně odpovědné osoby jsou dvě odlišné věci.",
          "Stavebník zajišťuje splnění svých zákonných povinností, včetně potřebné dokumentace. Zhotovitel odpovídá za provádění a organizuje práci v rámci svých povinností. Stavbyvedoucí zajišťuje odborné vedení."
        ],
        "example": "Investor objedná výstavbu haly u stavební firmy. Investor vystupuje jako stavebník, firma jako zhotovitel a určená autorizovaná fyzická osoba jako stavbyvedoucí. Nejde o tři názvy téže funkce.",
        "key": "Stavebník zajišťuje záměr, zhotovitel jej provádí, stavbyvedoucí odborně vede provádění.",
        "ids": [
          "A26",
          "A27",
          "A33",
          "A53",
          "A54"
        ],
        "check": {
          "q": "Kdo je zhotovitelem u dovolené svépomocné výstavby?",
          "a": [
            "Stavebník.",
            "Automaticky obec.",
            "Vždy projektant."
          ],
          "correct": 0,
          "why": "§ 14 rozlišuje dodavatelské provádění a svépomoc."
        }
      },
      {
        "title": "Projektant, stavbyvedoucí a různé druhy dozoru",
        "intro": "Slovo dozor se v praxi používá pro několik činností. Pro zkoušku je nutné oddělit jejich účel a kvalifikaci.",
        "paragraphs": [
          "Projektant a stavbyvedoucí jsou fyzické osoby s příslušným oprávněním podle autorizačního zákona. První odpovídá za odborný návrh v rozsahu své činnosti, druhý za odborné vedení provádění nebo odstraňování.",
          "Stavební dozor je odborný dohled při svépomocném provádění či odstraňování. Nemusí ho vždy vykonávat autorizovaná osoba; § 165 vyžaduje příslušné vysokoškolské vzdělání, nebo stavební střední vzdělání s maturitou a nejméně tři roky praxe při provádění staveb. U bydlení nelze požadovaného stavbyvedoucího nahradit pouhým stavebním dozorem.",
          "Dozor projektanta sleduje soulad provádění s dokumentací. Technický dozor stavebníka naopak není sám o sobě vybranou činností podle § 155; samostatné požadavky na jeho kvalifikaci mohou nastat, například u veřejného financování."
        ],
        "example": "Při stavbě rodinného domu svépomocí stavebník přizve zkušenou osobu s maturitou a praxí. Ta může splňovat požadavky na stavební dozor, avšak pro odborné vedení této stavby musí být zajištěn stavbyvedoucí s příslušnou autorizací.",
        "key": "Stavební dozor ≠ stavbyvedoucí ≠ dozor projektanta ≠ technický dozor stavebníka.",
        "ids": [
          "A28",
          "A29",
          "A30",
          "A31",
          "A32",
          "A34",
          "A51"
        ],
        "check": {
          "q": "Stačí u nástavby rodinného domu osoba splňující kvalifikaci pro stavební dozor, ale bez oprávnění stavbyvedoucího?",
          "a": [
            "Ne, musí být zajištěno odborné vedení stavbyvedoucím.",
            "Ano, pokud má osoba maturitu.",
            "Ano, pokud práce probíhají o víkendech."
          ],
          "correct": 0,
          "why": "U staveb pro bydlení platí odlišná podmínka odborného vedení."
        }
      },
      {
        "title": "Vybrané činnosti a odborná způsobilost",
        "intro": "Zákon vyhrazuje některé odborné činnosti osobám s předepsaným oprávněním, protože jejich chyby mohou mít zásadní dopady.",
        "paragraphs": [
          "Mezi vybrané činnosti patří projektové činnosti v zákonném rozsahu, odborné vedení stavby a jejího odstraňování, ověřování příslušných výsledků zeměměřických činností ve výstavbě a výkon dozoru projektanta. Přesný rozsah a výjimky jsou uvedeny v § 155 až 157.",
          "Dokumentace pro odstranění stavby do tohoto rámce patří s výjimkami pro zákonem stanovené jednoduché stavby. U některých jednoduchých staveb smí příslušnou dokumentaci zpracovat i osoba s vymezenou kvalifikací bez autorizace. Tento režim nelze rozšířit na jakoukoli projektovou práci.",
          "Výkon vybraných činností bez požadovaného oprávnění může představovat přestupek. Samotná zkušenost s prováděním staveb nenahrazuje zákonné oprávnění.",
          "U jednoduché stavby rodinného domu je projektant požadován. Totéž platí pro příklad stavební úpravy kostela prohlášeného za kulturní památku, při níž se zasahuje do nosné konstrukce. Pro jednoduchou garáž do 5 m výšky s jedním nadzemním podlažím a podsklepením nejvýše do 3 m se podle podkladu uplatní výjimka: dokumentaci pro povolení může zpracovat i osoba s příslušným vysokoškolským vzděláním nebo stavební maturitou a nejméně tříletou praxí v projektování."
        ],
        "example": "Technik se stavebním vzděláním a praxí připravuje dokumentaci jednoduché garáže spadající do zákonné výjimky. To mu nedává právo automaticky zpracovat projekt rodinného domu nebo působit jako stavbyvedoucí bez příslušného oprávnění.",
        "key": "U vybrané činnosti ověř konkrétní zákonný rozsah, oprávnění a případnou výjimku.",
        "ids": [
          "A47",
          "A49",
          "A50",
          "A52",
          "A65",
          "A71",
          "A72",
          "A74"
        ],
        "check": {
          "q": "Opravňuje výjimka pro zpracování dokumentace některé jednoduché garáže k projektování všech staveb?",
          "a": [
            "Ne, výjimka má zákonem stanovený rozsah.",
            "Ano, pokud má osoba tři roky praxe.",
            "Ano, pokud má stavebník souhlas sousedů."
          ],
          "correct": 0,
          "why": "Výjimky nelze přenášet mimo jejich zákonné vymezení."
        }
      },
      {
        "title": "Odpovědnost na staveništi",
        "intro": "Odborné vedení se projevuje konkrétními rozhodnutími a reakcí na zjištěné závady, nikoli jen podpisem v deníku.",
        "paragraphs": [
          "Projektant je při návrhu odpovědný za splnění požadavků na výstavbu a jedná v součinnosti s úřadem a dotčenými orgány. Neodpovídá za odchylku vzniklou při provádění, kterou neschválil; tím se však neruší jeho odpovědnost za vlastní návrh.",
          "Stavbyvedoucí musí vést práce podle příslušné ověřené dokumentace a zajistit řádné uspořádání a provoz staveniště včetně vytyčení tras technické infrastruktury. Pokud závady při odborném vedení nelze odstranit, oznamuje je neprodleně stavebnímu úřadu.",
          "V praxi je důležité dokumentovat nesoulad, zajistit bezpečnost a postupovat podle pravidel změny záměru, ne provést změnu pouze na základě ústního pokynu.",
          "Stavebník je povinen zajistit dostupnost příslušné ověřené dokumentace pro povolení a dokumentace pro provádění na stavbě nebo staveništi, pokud je vyžadována. Tím není dotčena povinnost stavbyvedoucího podle těchto podkladů odborně vést práce."
        ],
        "example": "Při přípravě výkopu se zjistí nesoulad mezi podklady o sítích a skutečnou situací. Stavbyvedoucí nesmí pokračovat tak, jako by riziko neexistovalo. Zajistí odborné ověření, bezpečný postup a vyřešení nesouladu s odpovědnými osobami; neodstranitelnou závadu oznámí stavebnímu úřadu.",
        "key": "Odpovědnost projektanta za návrh a stavbyvedoucího za odborné vedení se doplňují.",
        "ids": [
          "A57",
          "A58",
          "A59",
          "A60",
          "A61",
          "A62",
          "A63"
        ],
        "check": {
          "q": "Komu stavbyvedoucí neprodleně oznámí závadu, kterou se při vedení stavby nepodařilo odstranit?",
          "a": [
            "Stavebnímu úřadu.",
            "Pouze dodavateli materiálu.",
            "Výhradně vlastníkovi sousední stavby."
          ],
          "correct": 0,
          "why": "§ 164 odst. 2 výslovně určuje stavební úřad."
        }
      }
    ],
    "exam": [
      {
        "id": "A26",
        "q": "Rozumí se stavebníkem též osoba, která pro sebe žádá vydání povolení odstranění stavby nebo stavbu odstraňuje?",
        "a": [
          "Ano",
          "Ne"
        ],
        "correct": 0,
        "why": "Stavebník zajišťuje záměr, zhotovitel jej provádí, stavbyvedoucí odborně vede provádění. Právní opora: § 14 písm. a) stavebního zákona.",
        "block": 0
      },
      {
        "id": "A27",
        "q": "Zhotovitelem se rozumí…",
        "a": [
          "stavební podnikatel a v případě svépomocné formy výstavby se zhotovitelem rozumí stavebník",
          "výhradně osoba, která stavbu vlastní",
          "výhradně projektant stavby",
          "pouze stavební podnikatel, i při svépomocné výstavbě"
        ],
        "correct": 0,
        "why": "Stavebník zajišťuje záměr, zhotovitel jej provádí, stavbyvedoucí odborně vede provádění. Právní opora: § 14 písm. e) stavebního zákona.",
        "block": 0
      },
      {
        "id": "A28",
        "q": "Stavebním dozorem se rozumí…",
        "a": [
          "odborný dozor nad prováděním nebo odstraňováním stavby, zařízení anebo terénní úpravy svépomocí",
          "kontrola stavebním úřadem v průběhu správního řízení",
          "dozor projektanta nad souladem s projektovou dokumentací",
          "kontrola plnění smlouvy investorem bez ohledu na způsob výstavby"
        ],
        "correct": 0,
        "why": "Stavební dozor ≠ stavbyvedoucí ≠ dozor projektanta ≠ technický dozor stavebníka. Právní opora: § 14 písm. g) stavebního zákona.",
        "block": 1
      },
      {
        "id": "A29",
        "q": "Musí stavební dozor vykonávat autorizovaná osoba?",
        "a": [
          "Ne, postačí fyzická osoba, která má vysokoškolské vzdělání stavebního nebo architektonického směru nebo střední vzdělání stavebního směru s maturitní zkouškou a alespoň 3 roky praxe při provádění staveb",
          "Ano, vždy.",
          "Ne, postačí jakékoli základní vzdělání bez praxe.",
          "Ne, postačí živnostenské oprávnění bez odborného vzdělání."
        ],
        "correct": 0,
        "why": "Stavební dozor ≠ stavbyvedoucí ≠ dozor projektanta ≠ technický dozor stavebníka. Právní opora: § 14 písm. g) a § 165 odst. 1 stavebního zákona.",
        "block": 1
      },
      {
        "id": "A31",
        "q": "Stavbyvedoucím se rozumí…",
        "a": [
          "fyzická osoba oprávněná podle autorizačního zákona k odbornému vedení provádění nebo odstraňování stavby",
          "každý zaměstnanec stavebního podnikatele",
          "osoba oprávněná pouze ke zpracování rozpočtu",
          "osoba pověřená výhradně kontrolou nákladů stavebníka"
        ],
        "correct": 0,
        "why": "Stavební dozor ≠ stavbyvedoucí ≠ dozor projektanta ≠ technický dozor stavebníka. Právní opora: § 14 písm. f) stavebního zákona.",
        "block": 1
      },
      {
        "id": "A32",
        "q": "Projektantem se rozumí…",
        "a": [
          "fyzická osoba oprávněná podle autorizačního zákona ke zpracování územně plánovací dokumentace, územní studie a projektové dokumentace",
          "každý absolvent stavební školy bez ohledu na oprávnění",
          "osoba pověřená výhradně řízením stavebních prací",
          "jakýkoli vlastník stavby"
        ],
        "correct": 0,
        "why": "Stavební dozor ≠ stavbyvedoucí ≠ dozor projektanta ≠ technický dozor stavebníka. Právní opora: § 14 písm. b) stavebního zákona.",
        "block": 1
      },
      {
        "id": "A34",
        "q": "Dozorem projektanta se rozumí…",
        "a": [
          "průběžný odborný dozor nad souladem realizace dokumentace pro provádění záměru s dokumentací o povolení záměru a nad prováděním záměru v souladu s dokumentací pro provedení záměru",
          "kontrola výhradně účetních dokladů",
          "správní kontrola stavebního úřadu",
          "výhradně kontrola bezpečnosti práce bez vazby na dokumentaci"
        ],
        "correct": 0,
        "why": "Stavební dozor ≠ stavbyvedoucí ≠ dozor projektanta ≠ technický dozor stavebníka. Právní opora: § 14 písm. h) stavebního zákona.",
        "block": 1
      },
      {
        "id": "A47",
        "q": "Patří mezi vybrané činnosti ověřování výsledků zeměměřických činností ve výstavbě a výkon dozoru projektanta?",
        "a": [
          "Ano",
          "Ne"
        ],
        "correct": 0,
        "why": "U vybrané činnosti ověř konkrétní zákonný rozsah, oprávnění a případnou výjimku. Právní opora: § 155 písm. c) a d) stavebního zákona.",
        "block": 2
      },
      {
        "id": "A50",
        "q": "Je vybranou činností ve výstavbě také zpracování dokumentace pro odstranění stavby?",
        "a": [
          "Ano, s výjimkou zpracování dokumentace pro odstranění některých jednoduchých staveb",
          "Ne, odstranění stavby nikdy není vybranou činností.",
          "Ano, bez jakékoli výjimky.",
          "Ano, ale pouze u drobných staveb."
        ],
        "correct": 0,
        "why": "U vybrané činnosti ověř konkrétní zákonný rozsah, oprávnění a případnou výjimku. Právní opora: § 155 písm. a) a § 157 odst. 1 písm. e) stavebního zákona.",
        "block": 2
      },
      {
        "id": "A51",
        "q": "Je výkon technického dozoru stavebníka vybranou činností?",
        "a": [
          "Ne, stavební zákon výkon technického dozoru stavebníka mezi vybrané činnosti nezařazuje",
          "Ano, vždy.",
          "Ano, výhradně u staveb financovaných soukromě.",
          "Ano, pokud je technický dozor vykonáván za úplatu."
        ],
        "correct": 0,
        "why": "Stavební dozor ≠ stavbyvedoucí ≠ dozor projektanta ≠ technický dozor stavebníka. Právní opora: § 155 stavebního zákona.",
        "block": 1
      },
      {
        "id": "A52",
        "q": "Patří mezi vybrané činnosti odborné vedení provádění stavby, její změny a odborné vedení odstraňování stavby?",
        "a": [
          "Ano",
          "Ne"
        ],
        "correct": 0,
        "why": "U vybrané činnosti ověř konkrétní zákonný rozsah, oprávnění a případnou výjimku. Právní opora: § 155 písm. b) stavebního zákona.",
        "block": 2
      },
      {
        "id": "A57",
        "q": "Kdo má povinnost zajistit, aby na stavbě nebo na staveništi byla k dispozici ověřená dokumentace pro povolení stavby a dokumentace pro provádění stavby?",
        "a": [
          "stavebník",
          "stavební úřad",
          "katastrální úřad",
          "vlastník sousedního pozemku"
        ],
        "correct": 0,
        "why": "Odpovědnost projektanta za návrh a stavbyvedoucího za odborné vedení se doplňují. Právní opora: § 160 odst. 2 písm. e) stavebního zákona.",
        "block": 3
      },
      {
        "id": "A59",
        "q": "Kdo je odpovědný při návrhu stavby za splnění požadavků na výstavbu?",
        "a": [
          "projektant",
          "stavební úřad",
          "zhotovitel stavebních prací bez účasti na návrhu",
          "dodavatel stavebních výrobků"
        ],
        "correct": 0,
        "why": "Odpovědnost projektanta za návrh a stavbyvedoucího za odborné vedení se doplňují. Právní opora: § 162 odst. 1 stavebního zákona.",
        "block": 3
      },
      {
        "id": "A60",
        "q": "Odpovídá projektant za odchylky od projektové dokumentace, ke kterým došlo při provádění stavby a které neschválil?",
        "a": [
          "neodpovídá",
          "odpovídá vždy bez ohledu na souhlas",
          "odpovídá, pokud stavba ještě nebyla kolaudována",
          "odpovídá automaticky u každé stavby pro bydlení"
        ],
        "correct": 0,
        "why": "Odpovědnost projektanta za návrh a stavbyvedoucího za odborné vedení se doplňují. Právní opora: § 162 odst. 4 stavebního zákona.",
        "block": 3
      },
      {
        "id": "A62",
        "q": "Kdo je povinen zajistit řádné uspořádání staveniště a provozu na něm a vytyčení tras technické infrastruktury na staveništi?",
        "a": [
          "stavbyvedoucí",
          "projektant, který se nepodílí na provádění stavby",
          "katastrální úřad",
          "stavební úřad jako organizátor provozu staveniště"
        ],
        "correct": 0,
        "why": "Odpovědnost projektanta za návrh a stavbyvedoucího za odborné vedení se doplňují. Právní opora: § 164 odst. 1 písm. c) a f) stavebního zákona.",
        "block": 3
      },
      {
        "id": "A63",
        "q": "Komu je stavbyvedoucí povinen neprodleně oznámit závady, které se nepodařilo odstranit při vedení stavby?",
        "a": [
          "stavebnímu úřadu",
          "dodavateli stavebních výrobků",
          "vlastníkovi sousedního pozemku",
          "katastrálnímu úřadu"
        ],
        "correct": 0,
        "why": "Odpovědnost projektanta za návrh a stavbyvedoucího za odborné vedení se doplňují. Právní opora: § 164 odst. 2 stavebního zákona.",
        "block": 3
      },
      {
        "id": "A65",
        "q": "Může fyzická osoba provádět vybrané činnosti ve výstavbě bez oprávnění podle autorizačního zákona?",
        "a": [
          "Ne, jedná se o přestupek",
          "Ano, stačí souhlas stavebníka.",
          "Ano, pokud má osoba stavební živnost.",
          "Ano, pokud jde o jednoduchou stavbu."
        ],
        "correct": 0,
        "why": "U vybrané činnosti ověř konkrétní zákonný rozsah, oprávnění a případnou výjimku. Právní opora: § 303 odst. 1 a 5 a § 155 stavebního zákona.",
        "block": 2
      }
    ],
    "code": "A5",
    "source": "ČKAIT, V4, 30. 7. 2026; zákon č. 283/2021 Sb. (výukový komentář)."
  },
  {
    "title": "Dokumentace, stavební deník a stavební úřady",
    "subtitle": "A6 · Podklady potřebné před zahájením, při provádění a po dokončení",
    "minutes": 20,
    "topic": "A",
    "blocks": [
      {
        "title": "Dokumentace pro povolení a pro provádění",
        "intro": "Projekt pro správní posouzení záměru a podrobný podklad pro realizaci nemají totožný účel.",
        "paragraphs": [
          "Dokumentace pro povolení vymezuje záměr v rozsahu potřebném pro jeho posouzení. Dokumentace pro provádění podrobněji řeší realizaci, konstrukce a technické vazby. U zákonem vymezených staveb musí stavebník tuto dokumentaci zajistit před zahájením prací.",
          "Rodinný dům vyžaduje dokumentaci pro provádění; u vymezené jednoduché garáže zákon tuto povinnost nestanoví. Ověřená povolovací dokumentace sama o sobě nenahrazuje povinnou prováděcí dokumentaci. U nepovinné dokumentace může být podrobnější technický podklad přesto užitečný.",
          "Prováděcí dokumentace nepodléhá schválení stavebním úřadem tak jako povolovací dokumentace. Nesmí však sloužit jako způsob, jak bez potřebného povolení změnit povolený záměr. U stavby musí být dostupné požadované podklady.",
          "Zopakujme otázky A71 až A74: dokumentaci pro povolení rodinného domu i popsaného zásahu do nosné konstrukce kulturní památky zpracuje projektant. U zákonem vymezené jednoduché garáže se připouští i příslušně kvalifikovaná osoba. U drobné stavební úpravy bytu, která splňuje všechny podmínky vysvětlené v A2, se dokumentace pro povolení nezpracovává, protože povolení není potřeba."
        ],
        "example": "Rodinný dům má povolené základní rozměry a konstrukční řešení. Před realizací stavebník zajistí prováděcí dokumentaci obsahující potřebné podrobnosti. Pokud prováděcí návrh mění povolený rozsah domu, musí se samostatně vyřešit příslušný postup změny.",
        "key": "Povolovací dokumentace vymezuje schválený záměr; prováděcí dokumentace slouží k realizaci.",
        "ids": [
          "A55",
          "A57",
          "A71",
          "A72",
          "A73",
          "A74",
          "A75",
          "A76",
          "A77",
          "A78"
        ],
        "check": {
          "q": "Musí stavebník zajistit dokumentaci pro provádění jednoduché stavby rodinného domu?",
          "a": [
            "Ano, samotná ověřená dokumentace pro povolení nestačí.",
            "Ne, jednoduché stavby ji nikdy nepotřebují.",
            "Ne, pokud má stavební firma vlastní rozpočet."
          ],
          "correct": 0,
          "why": "§ 157 a § 160 rozlišují povolovací a prováděcí dokumentaci."
        }
      },
      {
        "title": "Deník, záznamy a archivace",
        "intro": "Stavební deník je průběžný doklad o realizaci, nikoli náhrada dokumentace nebo povolení.",
        "paragraphs": [
          "Podle zkušebního podkladu se při provádění stavby vyžadující povolení vede stavební deník, případně u zákonem určených jednoduchých staveb jednoduchý záznam. Povinnost zajišťuje zhotovitel. Stavebník i další oprávněné osoby mohou podle § 166 provádět záznamy.",
          "U drobných staveb bez povolení nevzniká uvedená zákonná povinnost vést stavební deník. Vedení vlastního záznamu ale může být vhodné pro kontrolu kvality a smluvních vztahů.",
          "Po dokončení se dokumentace nesmí automaticky zlikvidovat. Vlastník uchovává ověřenou povolovací a prováděcí dokumentaci po celou dobu existence stavby; pro stavební deník zákon stanoví samostatnou desetiletou dobu uchovávání od právní moci kolaudace, případně dokončení, pokud se kolaudace nevyžaduje."
        ],
        "example": "Při zakrývání konstrukce se v deníku zaznamená provedení, zjištění a relevantní kontrola. Později vlastník potřebuje dokumentaci pro rekonstrukci; uplynutí desetileté lhůty deníku neznamená, že smí vyhodit dokumentaci stavby.",
        "key": "Povinnost vést záznam má zhotovitel; dokumentaci stavby uchovává vlastník po dobu jejího trvání.",
        "ids": [
          "A64",
          "A66",
          "A67"
        ],
        "check": {
          "q": "Po deseti letech od kolaudace chce vlastník zlikvidovat ověřenou dokumentaci stále existující stavby. Je to v pořádku?",
          "a": [
            "Ne, dokumentaci uchovává po celou dobu trvání stavby.",
            "Ano, desetiletá lhůta platí pro veškeré doklady.",
            "Ano, pokud stavbu dosud nepřestavoval."
          ],
          "correct": 0,
          "why": "Desetiletou lhůtu deníku nezaměňuj s dobou uchovávání dokumentace."
        }
      },
      {
        "title": "Příslušnost stavebních úřadů",
        "intro": "U každého záměru je třeba vědět, který správní orgán jej projednává. Ne každý stavební úřad má stejnou věcnou působnost.",
        "paragraphs": [
          "Podklad ČKAIT rozlišuje ministerstva pro místní rozvoj, dopravy a průmyslu a obchodu, Dopravní a energetický stavební úřad (DESÚ), krajské, obecní a jiné stavební úřady. Jinými stavebními úřady jsou podle zkouškového podkladu ministerstva obrany, vnitra a spravedlnosti.",
          "Vyhrazené stavby spadají podle podkladu do působnosti DESÚ; konkrétní věcnou příslušnost je vždy nutné posoudit včetně zvláštních ustanovení. Rámcová povolení vydávají DESÚ a krajské stavební úřady v jejich působnosti.",
          "Pozor na změny organizačního uspořádání stavební správy. Pro tuto výuku platí zkušební podklad V4 z 30. 7. 2026; před zkouškou je potřeba ověřit aktuální znění a nová vydání otázek."
        ],
        "example": "Pro plánovaný objekt investor nejprve určí právní kategorii a druh stavby, teprve poté příslušný úřad. Nelze automaticky podávat všechny žádosti na nejbližší obecní úřad.",
        "key": "Příslušnost vyplývá z druhu záměru a zákonných kompetencí, ne pouze z místa stavby.",
        "ids": [
          "A68",
          "A69",
          "A70",
          "A83"
        ],
        "check": {
          "q": "Který úřad podle studijního podkladu obecně rozhoduje o vyhrazených stavbách?",
          "a": [
            "Dopravní a energetický stavební úřad.",
            "Katastrální úřad.",
            "Živnostenský úřad."
          ],
          "correct": 0,
          "why": "Otázka A70 vychází z § 17 a § 33 a přílohy č. 3."
        }
      }
    ],
    "exam": [
      {
        "id": "A55",
        "q": "Je stavebník povinen před zahájením každé stavby, která podléhá povolení, zajistit vypracování dokumentace pro provádění stavby?",
        "a": [
          "Ne, tuto povinnost nemá u některých jednoduchých staveb vymezených ve stavebním zákoně",
          "Ano, bez jakékoli výjimky.",
          "Ne, dokumentace pro provádění není povinná u žádné stavby.",
          "Ne, tuto dokumentaci je nutné zajistit až po dokončení."
        ],
        "correct": 0,
        "why": "Povolovací dokumentace vymezuje schválený záměr; prováděcí dokumentace slouží k realizaci. Právní opora: § 160 odst. 2 stavebního zákona a příloha č. 2 ke stavebnímu zákonu.",
        "block": 0
      },
      {
        "id": "A64",
        "q": "Kdo je povinen při provádění nebo odstraňování stavby vést stavební deník nebo jednoduchý záznam o stavbě?",
        "a": [
          "zhotovitel",
          "projektant",
          "stavební úřad",
          "vlastník sousední stavby"
        ],
        "correct": 0,
        "why": "Povinnost vést záznam má zhotovitel; dokumentaci stavby uchovává vlastník po dobu jejího trvání. Právní opora: § 163 odst. 2 písm. d) stavebního zákona.",
        "block": 1
      },
      {
        "id": "A66",
        "q": "Musí být veden stavební deník nebo jednoduchý záznam o stavbě při provádění drobných staveb?",
        "a": [
          "nemusí, povinnost vést tyto dokumenty se vztahuje pouze na provádění staveb vyžadujících povolení",
          "musí, bez výjimky",
          "musí, vždy formou plného stavebního deníku",
          "nemusí u žádné stavby bez ohledu na povolení"
        ],
        "correct": 0,
        "why": "Povinnost vést záznam má zhotovitel; dokumentaci stavby uchovává vlastník po dobu jejího trvání. Právní opora: § 166 odst. 1 a § 171 stavebního zákona a příloha č. 1 ke stavebnímu zákonu.",
        "block": 1
      },
      {
        "id": "A67",
        "q": "Jak dlouho je vlastník stavby povinen uchovávat ověřenou dokumentaci pro povolení stavby a dokumentaci pro provádění stavby?",
        "a": [
          "po celou dobu trvání stavby",
          "do kolaudace",
          "pět let od dokončení",
          "deset let od vydání povolení"
        ],
        "correct": 0,
        "why": "Povinnost vést záznam má zhotovitel; dokumentaci stavby uchovává vlastník po dobu jejího trvání. Právní opora: § 167 písm. d) stavebního zákona.",
        "block": 1
      },
      {
        "id": "A68",
        "q": "Které správní orgány jsou stavebními úřady?",
        "a": [
          "Ministerstvo pro místní rozvoj, Ministerstvo dopravy, Ministerstvo průmyslu a obchodu, Dopravní a energetický stavební úřad, krajské stavební úřady, obecní stavební úřady a jiné stavební úřady",
          "pouze obecní a krajské stavební úřady",
          "pouze Ministerstvo pro místní rozvoj a katastrální úřady",
          "pouze Ministerstvo dopravy a obecní úřady"
        ],
        "correct": 0,
        "why": "Příslušnost vyplývá z druhu záměru a zákonných kompetencí, ne pouze z místa stavby. Právní opora: § 30 odst. 1 stavebního zákona.",
        "block": 2
      },
      {
        "id": "A69",
        "q": "Které správní orgány jsou jinými stavebními úřady?",
        "a": [
          "Ministerstvo obrany, Ministerstvo vnitra a Ministerstvo spravedlnosti",
          "Ministerstvo financí, Ministerstvo kultury a Ministerstvo zdravotnictví",
          "Ministerstvo dopravy, Ministerstvo zemědělství a Ministerstvo školství",
          "výhradně Ministerstvo pro místní rozvoj"
        ],
        "correct": 0,
        "why": "Příslušnost vyplývá z druhu záměru a zákonných kompetencí, ne pouze z místa stavby. Právní opora: §35 stavebního zákona.",
        "block": 2
      },
      {
        "id": "A70",
        "q": "Který stavební úřad je příslušný rozhodovat o vyhrazených stavbách?",
        "a": [
          "Dopravní a energetický stavební úřad",
          "katastrální úřad",
          "obecní živnostenský úřad",
          "výhradně obecní stavební úřad"
        ],
        "correct": 0,
        "why": "Příslušnost vyplývá z druhu záměru a zákonných kompetencí, ne pouze z místa stavby. Právní opora: § 17 a 33 stavebního zákona a příloha č. 3 ke stavebnímu zákonu.",
        "block": 2
      },
      {
        "id": "A71",
        "q": "Kdo může zpracovat dokumentaci pro povolení jednoduché stavby rodinného domu?",
        "a": [
          "Pouze projektant",
          "každý absolvent střední stavební školy bez praxe",
          "každý stavebník",
          "stavební podnikatel bez ohledu na kvalifikaci k projektování"
        ],
        "correct": 0,
        "why": "Povolovací dokumentace vymezuje schválený záměr; prováděcí dokumentace slouží k realizaci. Právní opora: § 157 odst. 1 písm. a) stavebního zákona.",
        "block": 0
      },
      {
        "id": "A72",
        "q": "Kdo může zpracovat dokumentaci pro povolení stavby v případě stavební úpravy kostela, který byl prohlášen za kulturní památku za předpokladu, že při stavební úpravě dojde k zásahu do nosné konstrukce stavby?",
        "a": [
          "Pouze projektant",
          "každý vlastník kulturní památky",
          "každý stavební podnikatel bez projektantského oprávnění",
          "osoba bez odborného vzdělání se souhlasem vlastníka"
        ],
        "correct": 0,
        "why": "Povolovací dokumentace vymezuje schválený záměr; prováděcí dokumentace slouží k realizaci. Právní opora: § 157 odst. 1 písm. a) stavebního zákona.",
        "block": 0
      },
      {
        "id": "A73",
        "q": "Je nutná dokumentace pro povolení změny dispozice bytu, pokud se nezasahuje do nosných konstrukcí, nemění se vzhled ani způsob užívání, nedojde k negativnímu ovlivnění požární bezpečnosti a stavba není kulturní památkou?",
        "a": [
          "Ne, jedná se o drobnou stavbu, pro kterou se dokumentace nezpracovává.",
          "Ano, vždy i při splnění uvedených podmínek.",
          "Ano, protože každá změna dispozice bytu vyžaduje povolení.",
          "Ano, pokud se mění poloha nenosné příčky."
        ],
        "correct": 0,
        "why": "Povolovací dokumentace vymezuje schválený záměr; prováděcí dokumentace slouží k realizaci. Právní opora: § 171 stavebního zákona.",
        "block": 0
      },
      {
        "id": "A74",
        "q": "Kdo může zpracovat dokumentaci pro povolení jednoduché stavby garáže do 5 m výšky s jedním nadzemním podlažím, podsklepené nejvýše do hloubky 3 m?",
        "a": [
          "Projektant i osoba, která má vysokoškolské vzdělání stavebního nebo architektonického směru anebo střední vzdělání stavebního směru s maturitní zkouškou a alespoň 3 roky praxe v projektování staveb",
          "výhradně projektant",
          "každá osoba bez odborného vzdělání",
          "výhradně autorizovaný zeměměřický inženýr"
        ],
        "correct": 0,
        "why": "Povolovací dokumentace vymezuje schválený záměr; prováděcí dokumentace slouží k realizaci. Právní opora: § 157 odst. 1 písm. a) stavebního zákona.",
        "block": 0
      },
      {
        "id": "A75",
        "q": "Je možné provádět jednoduchou stavbu rodinného domu pouze na základě ověřené dokumentace pro povolení stavby?",
        "a": [
          "Ne, pro stavbu musí být zpracována dokumentace pro provádění stavby.",
          "Ano, vždy.",
          "Ano, pokud se jedná o svépomoc.",
          "Ano, pokud je stavba jednoduchá."
        ],
        "correct": 0,
        "why": "Povolovací dokumentace vymezuje schválený záměr; prováděcí dokumentace slouží k realizaci. Právní opora: § 157 odst. 1 písm. d) stavebního zákona.",
        "block": 0
      },
      {
        "id": "A76",
        "q": "Je nutné zpracovat pro stavbu garáže do 5 m výšky s jedním nadzemním podlažím, podsklepené nejvýše do hloubky 3 m, dokumentaci pro provádění stavby?",
        "a": [
          "Ne, dokumentace pro provádění stavby není u této stavby povinná.",
          "Ano, u každé garáže bez výjimky.",
          "Ano, pokud má jedno nadzemní podlaží.",
          "Ano, protože každá jednoduchá stavba vyžaduje prováděcí dokumentaci."
        ],
        "correct": 0,
        "why": "Povolovací dokumentace vymezuje schválený záměr; prováděcí dokumentace slouží k realizaci. Právní opora: § 157 odst. 1 písm. d) stavebního zákona.",
        "block": 0
      },
      {
        "id": "A77",
        "q": "Vyžaduje dokumentace pro provádění stavby schválení stavebního úřadu?",
        "a": [
          "Ne",
          "Ano"
        ],
        "correct": 0,
        "why": "Povolovací dokumentace vymezuje schválený záměr; prováděcí dokumentace slouží k realizaci. Právní opora: § 160 odst. 2 písm. a) stavebního zákona.",
        "block": 0
      },
      {
        "id": "A78",
        "q": "Je nutné dokumentaci pro provádění stavby zpracovat pouze u vyhrazených staveb?",
        "a": [
          "Ne, je nutné ji vyhotovit i u ostatních staveb a jednoduchých staveb pro bydlení a rodinnou rekreaci.",
          "Ano, ostatní stavby ji nepotřebují.",
          "Ano, jednoduché stavby ji nikdy nepotřebují.",
          "Ne, musí být zpracována i u všech drobných staveb bez výjimky."
        ],
        "correct": 0,
        "why": "Povolovací dokumentace vymezuje schválený záměr; prováděcí dokumentace slouží k realizaci. Právní opora: § 157 odst. 1 písm. d) stavebního zákona.",
        "block": 0
      },
      {
        "id": "A83",
        "q": "Který stavební úřad rámcové povolení vydává?",
        "a": [
          "Dopravní a energetický stavební úřad a krajské stavební úřady",
          "výhradně obecní stavební úřady",
          "katastrální úřady",
          "výhradně živnostenské úřady"
        ],
        "correct": 0,
        "why": "Příslušnost vyplývá z druhu záměru a zákonných kompetencí, ne pouze z místa stavby. Právní opora: § 33 odst. 2 písm. c) a § 34 písm. b) stavebního zákona.",
        "block": 2
      }
    ],
    "code": "A6",
    "source": "ČKAIT, V4, 30. 7. 2026; zákon č. 283/2021 Sb. (výukový komentář)."
  },
  {
    "title": "Povolení záměru a změny během realizace",
    "subtitle": "A7 · Jak vzniká oprávnění stavět a co dělat při změně",
    "minutes": 25,
    "topic": "A",
    "blocks": [
      {
        "title": "Kdy je povolení potřeba",
        "intro": "Záměr obvykle vyžaduje povolení, pokud zákon nestanoví výjimku. Nejdřív se musí správně určit jeho druh.",
        "paragraphs": [
          "Drobné stavby a některé změny využití území povolení nevyžadují. Výjimky jsou vymezené konkrétními podmínkami. U terénních úprav podle § 214 není rozhodující jen výška nebo hloubka, ale i plocha a další podmínky.",
          "Podklad A80 uvádí terénní úpravu do 1,5 m na ploše 450 m² bez společné hranice s veřejnou komunikací. Přesto vyžaduje povolení, protože překračuje plošný limit 300 m² příslušné výjimky. U konkrétního záměru ověř také charakter pozemku a nakládání s odpady.",
          "Povolení dělení nebo scelování pozemků se nevydává, pokud bylo schváleno pozemkovými úpravami. Rámcové povolení není povolením provedení záměru."
        ],
        "example": "Majitel upravuje terén na ploše 450 m², maximální výška navážky je 1,2 m. Pozemek nehraničí s veřejnou komunikací. Menší výška sama nestačí: uvedená plocha překračuje limit 300 m². Než začne pracovat, musí vyřešit příslušné povolení.",
        "key": "Podmínky výjimek se posuzují současně; rámcové povolení samo k realizaci neopravňuje.",
        "ids": [
          "A79",
          "A80",
          "A81",
          "A82"
        ],
        "check": {
          "q": "Terénní úprava splňuje výškový limit, ale překračuje plošný limit příslušné výjimky. Lze se spolehnout na tuto výjimku?",
          "a": [
            "Ne, musí splnit všechny její podmínky.",
            "Ano, rozhoduje pouze výška.",
            "Ano, pokud stavebník pozemek vlastní."
          ],
          "correct": 0,
          "why": "§ 214 stanoví souběžné podmínky výjimek."
        }
      },
      {
        "title": "Žádost, elektronická dokumentace a výjimka",
        "intro": "Žádost je formální krok, který zahajuje povolovací postup. Nezaměňuj formu žádosti s formou dokumentace.",
        "paragraphs": [
          "Žádost o povolení záměru se podle podkladu podává na stanoveném formuláři. Projektová dokumentace pro povolení se vkládá elektronicky do evidence elektronických dokumentací. Přechodná pravidla a praktické postupy digitálního stavebního řízení je vhodné před zkouškou znovu ověřit.",
          "Je-li k povolení záměru nutná výjimka z požadavků na výstavbu, žádost o ni tvoří podle § 228 součást žádosti o povolení. Výjimku může úřad povolit pouze za zákonných podmínek.",
          "Před podáním musí být správně vymezen záměr a připraveny potřebné podklady. Samotná žádost neopravňuje zahájit práce, které vyžadují povolení."
        ],
        "example": "Projektant zjistí, že řešení vyžaduje přípustnou výjimku z konkrétního technického požadavku. Stavebník žádost o výjimku zahrne do žádosti o povolení a doloží její podmínky. Není správné realizovat řešení s tím, že se výjimka vyřeší až při kolaudaci.",
        "key": "Předepsaný formulář, elektronická projektová dokumentace a případná žádost o výjimku mají vlastní pravidla.",
        "ids": [
          "A84",
          "A85",
          "A86"
        ],
        "check": {
          "q": "Kdy se podle § 228 uplatňuje žádost o výjimku potřebnou k povolení záměru?",
          "a": [
            "Jako součást žádosti o povolení záměru.",
            "Až po dokončení stavby.",
            "Výhradně ústně během stavby."
          ],
          "correct": 0,
          "why": "Výjimka je součástí povolovacího řízení."
        }
      },
      {
        "title": "Platnost povolení: 2, 5 a 10 let",
        "intro": "Čísla se dobře pamatují, pokud rozumíš tomu, od kterého okamžiku běží a co je spouští.",
        "paragraphs": [
          "Výchozí doba platnosti povolení je dva roky od právní moci. Úřad může v odůvodněném případě určit delší počáteční dobu, nejvýše pět let. Pokud se provádění zahájí za platnosti povolení, uplatní se podle § 198 desetiletá doba počítaná od právní moci povolení nebo rozhodnutí o prodloužení jeho platnosti.",
          "Deset let tedy neběží od data prvního výkopu. Stavebník může před skončením platnosti požádat o prodloužení; zákon stanoví možnost opakovaného prodloužení vždy nejvýše o další dva roky. U vyhrazených staveb platí zvláštní pravidlo.",
          "Rozlišuj datum vydání rozhodnutí a právní moc. Pro výpočet platnosti je v uvedených případech rozhodující právní moc."
        ],
        "example": "Povolení nabylo právní moci 1. 4. 2026 a jeho počáteční platnost byla dva roky. Stavba je řádně zahájena 1. 3. 2028. Při použití obecného pravidla bez dalšího prodloužení se desetiletá doba počítá od 1. 4. 2026, tedy nikoli až od března 2028. Jde o výukový příklad podle znění § 198 použitého v podkladu; u skutečného budoucího záměru ověř rozhodné znění zákona.",
        "key": "2 roky základ, až 5 let odůvodněná počáteční platnost, 10 let při včasném zahájení od právní moci příslušného rozhodnutí.",
        "ids": [
          "A87"
        ],
        "check": {
          "q": "Od kdy se při včasném zahájení provádění počítá desetiletá doba podle obecného pravidla?",
          "a": [
            "Od právní moci povolení nebo rozhodnutí o prodloužení jeho platnosti.",
            "Od prvního výkopu.",
            "Od dokončení hrubé stavby."
          ],
          "correct": 0,
          "why": "§ 198 odst. 1 určuje počátek doby."
        }
      },
      {
        "title": "Změna záměru před dokončením a nepodstatná odchylka",
        "intro": "Skutečnost na stavbě se může lišit od projektu. Rozhodující je, jaký druh změny nastává a jaké má důsledky.",
        "paragraphs": [
          "Změna oproti povolení nebo ověřené dokumentaci je změnou záměru před dokončením, pro kterou se obecně vyžaduje povolení. Pouhý zápis do deníku ani odsouhlasení rozpočtové změny nenahrazuje požadované správní rozhodnutí.",
          "§ 224 odst. 3 odlišuje nepodstatné odchylky: nesmí měnit půdorysný ani výškový rozsah, zasahovat do nosných konstrukcí, měnit užívání ani ovlivňovat požární bezpečnost. Všechny podmínky se posuzují společně. Takové odchylky se řeší v kolaudačním řízení v příslušném rozsahu.",
          "Důležité je změnu nejprve odborně vyhodnotit a právně zařadit. Nelze automaticky tvrdit, že drobná změna rozměru je nepodstatná jen proto, že má malý vliv na cenu."
        ],
        "example": "Investor chce během výstavby prodloužit budovu o 1 m. Tím se mění půdorysný rozsah, takže nejde o nepodstatnou odchylku podle uvedeného ustanovení. Před realizací se musí vyřešit povolení změny. Naproti tomu přesun nenosné příčky může být nepodstatný, pokud splní i ostatní podmínky.",
        "key": "Nepodstatnost není otázka ceny ani centimetrové tolerance; musí být splněna všechna kritéria § 224 odst. 3.",
        "ids": [
          "A88",
          "A89",
          "A90",
          "A61"
        ],
        "check": {
          "q": "Je prodloužení budovy o 1 m nepodstatnou odchylkou podle § 224 odst. 3?",
          "a": [
            "Ne, mění půdorysný rozsah stavby.",
            "Ano, pokud jde o méně než 2 m.",
            "Ano, pokud je změna zapsána v deníku."
          ],
          "correct": 0,
          "why": "Změna půdorysného rozsahu vylučuje tento režim."
        }
      }
    ],
    "exam": [
      {
        "id": "A79",
        "q": "Které záměry nevyžadují povolení?",
        "a": [
          "drobné stavby a změny využití území, u kterých tak stanoví stavební zákon",
          "všechny jednoduché stavby",
          "všechny stavby prováděné svépomocí",
          "všechny stavby na pozemku ve vlastnictví stavebníka"
        ],
        "correct": 0,
        "why": "Podmínky výjimek se posuzují současně; rámcové povolení samo k realizaci neopravňuje. Právní opora: § 171 a 214 stavebního zákona.",
        "block": 0
      },
      {
        "id": "A80",
        "q": "Vyžaduje povolení změny využití území terénní úprava do 1,5 m výšky o výměře 450 m2 na pozemku, který nemá společnou hranici s veřejnou pozemní komunikací?",
        "a": [
          "Ano vyžaduje, protože má větší výměru než 300 m2",
          "Ne, výměra nemá žádný význam.",
          "Ne, postačí výška do 1,5 m bez ohledu na výměru.",
          "Ne, protože pozemek nehraničí s veřejnou komunikací."
        ],
        "correct": 0,
        "why": "Podmínky výjimek se posuzují současně; rámcové povolení samo k realizaci neopravňuje. Právní opora: § 213 písm. a) a § 214 odst. 1 písm. a) stavebního zákona.",
        "block": 0
      },
      {
        "id": "A81",
        "q": "Kdy se povolení dělení nebo scelování pozemků nevydává?",
        "a": [
          "pokud je dělení nebo scelování pozemků schváleno pozemkovými úpravami",
          "pokud jsou všichni vlastníci téže rodiny",
          "pokud je pozemek větší než 1 000 m²",
          "pokud dělení navrhl stavební podnikatel"
        ],
        "correct": 0,
        "why": "Podmínky výjimek se posuzují současně; rámcové povolení samo k realizaci neopravňuje. Právní opora: § 216 odst. 3 stavebního zákona.",
        "block": 0
      },
      {
        "id": "A82",
        "q": "Umožňuje rámcové povolení provedení záměru?",
        "a": [
          "neumožňuje, rámcové povolení není povolením záměru",
          "umožňuje provést záměr bez dalšího povolení",
          "umožňuje provést všechny stavební práce po podpisu investora",
          "nahrazuje povolení záměru vždy u vyhrazených staveb"
        ],
        "correct": 0,
        "why": "Podmínky výjimek se posuzují současně; rámcové povolení samo k realizaci neopravňuje. Právní opora: § 221 odst. 2 stavebního zákona.",
        "block": 0
      },
      {
        "id": "A84",
        "q": "Jak lze podat žádost o povolení záměru?",
        "a": [
          "žádost lze podat pouze na stanoveném formuláři",
          "pouze ústním oznámením",
          "výhradně libovolným neformálním dopisem bez formuláře",
          "pouze zápisem do stavebního deníku"
        ],
        "correct": 0,
        "why": "Předepsaný formulář, elektronická projektová dokumentace a případná žádost o výjimku mají vlastní pravidla. Právní opora: § 172 odst. 2 stavebního zákona.",
        "block": 1
      },
      {
        "id": "A85",
        "q": "Je možné projektovou dokumentaci pro povolení stavby předložit stavebnímu úřadu v listinné podobě?",
        "a": [
          "Ne, musí být vložena v elektronické podobě do evidence elektronických dokumentací",
          "Ano, projektová dokumentace musí být vždy listinná.",
          "Ano, listinná podoba je jedinou přípustnou formou.",
          "Ano, elektronická evidence se projektové dokumentace netýká."
        ],
        "correct": 0,
        "why": "Předepsaný formulář, elektronická projektová dokumentace a případná žádost o výjimku mají vlastní pravidla. Právní opora: § 172 odst. 4 stavebního zákona.",
        "block": 1
      },
      {
        "id": "A86",
        "q": "Je žádost o výjimku z požadavků na výstavbu součástí žádosti o povolení záměru nebo ji lze podat samostatně?",
        "a": [
          "žádost o výjimku z požadavků na výstavbu je součástí žádosti o povolení záměru",
          "vždy se podává samostatně až po kolaudaci",
          "vždy se podává samostatně před žádostí o povolení",
          "žádost o výjimku se nahrazuje souhlasem projektanta"
        ],
        "correct": 0,
        "why": "Předepsaný formulář, elektronická projektová dokumentace a případná žádost o výjimku mají vlastní pravidla. Právní opora: § 228 odst. 2 stavebního zákona.",
        "block": 1
      },
      {
        "id": "A87",
        "q": "Jak dlouhou dobu platí povolení stavby?",
        "a": [
          "Povolení stavby platí 2 roky, nejdéle 5 let ode dne nabytí právní moci; bylo-li provádění stavby zahájeno v době jeho platnosti, prodlužuje se doba platnosti povolení na 10 let ode dne právní moci povolení nebo rozhodnutí o prodloužení jeho platnosti.",
          "vždy pouze jeden rok bez možnosti prodloužení",
          "vždy deset let bez ohledu na zahájení stavby",
          "bez časového omezení od právní moci"
        ],
        "correct": 0,
        "why": "2 roky základ, až 5 let odůvodněná počáteční platnost, 10 let při včasném zahájení od právní moci příslušného rozhodnutí. Právní opora: § 198 odst. 1 stavebního zákona.",
        "block": 2
      },
      {
        "id": "A88",
        "q": "Co se ve stavebním zákoně rozumí změnou záměru před dokončením?",
        "a": [
          "Změna záměru oproti jeho povolení nebo oproti dokumentaci pro povolení stavby ověřené stavebním úřadem.",
          "každá změna ceny stavby",
          "výhradně změna vlastníka stavebního pozemku",
          "pouze změna termínu dodávky materiálu"
        ],
        "correct": 0,
        "why": "Nepodstatnost není otázka ceny ani centimetrové tolerance; musí být splněna všechna kritéria § 224 odst. 3. Právní opora: § 224 odst. 1 stavebního zákona.",
        "block": 3
      },
      {
        "id": "A89",
        "q": "Vyžaduje změna záměru před dokončením povolení?",
        "a": [
          "Ano, změnu záměru před dokončením lze realizovat jen na základě povolení",
          "Ne, stačí souhlas projektanta.",
          "Ne, změnu lze vždy provést bez povolení.",
          "Ne, pokud se změna zaznamená pouze do stavebního deníku."
        ],
        "correct": 0,
        "why": "Nepodstatnost není otázka ceny ani centimetrové tolerance; musí být splněna všechna kritéria § 224 odst. 3. Právní opora: § 224 odst. 2 stavebního zákona.",
        "block": 3
      },
      {
        "id": "A90",
        "q": "Jaké odchylky od ověřené projektové dokumentace stavby se nepovažují za změnu stavby a projednávají se v kolaudačním řízení?",
        "a": [
          "nepodstatné odchylky, například ty, při kterých se nemění půdorysný ani výškový rozsah stavby",
          "změna půdorysu a výškového rozsahu bez dalšího posouzení",
          "každá odchylka bez ohledu na její dopady",
          "výhradně odchylky měnící účel stavby"
        ],
        "correct": 0,
        "why": "Nepodstatnost není otázka ceny ani centimetrové tolerance; musí být splněna všechna kritéria § 224 odst. 3. Právní opora: § 224 odst. 3 stavebního zákona.",
        "block": 3
      }
    ],
    "code": "A7",
    "source": "ČKAIT, V4, 30. 7. 2026; zákon č. 283/2021 Sb. (výukový komentář)."
  },
  {
    "title": "Kolaudace, užívání, odstranění a kontrola",
    "subtitle": "A8 · Co následuje po provedení stavby a při porušení pravidel",
    "minutes": 25,
    "topic": "A",
    "blocks": [
      {
        "title": "Kolaudace a dokončení stavby",
        "intro": "Dokončení stavebních prací ještě samo o sobě neznamená oprávnění stavbu užívat.",
        "paragraphs": [
          "Obecně lze stavbu vyžadující povolení užívat na základě kolaudačního rozhodnutí k určenému účelu. Zkouškový podklad A91 uvádí výjimku pro jednoduché stavby s tím, že stavby pro bydlení a rodinnou rekreaci kolaudaci vyžadují.",
          "U povolené stavby, která kolaudační rozhodnutí nepotřebuje, je možné užívání po dokončení v souladu s povoleným účelem; dokončení se neprodleně oznámí stavebnímu úřadu. Kolaudace ověřuje soulad skutečného provedení a způsobilost k užívání v zákonném rozsahu.",
          "Pokud se během provádění změnily technické normy, posuzuje se stavba podle norem platných při ověření dokumentace pro povolení (§ 233 odst. 3). Závěrečná kontrolní prohlídka se provádí, je-li pro ověření skutečného stavu nezbytná."
        ],
        "example": "Dva stavebníci dokončili rodinný dům a jednoduchou garáž, která nepodléhá kolaudaci. První musí řešit kolaudační rozhodnutí, druhý oznámení dokončení. V obou případech je rozhodující konkrétní právní kategorie a účel.",
        "key": "Povolení záměru a kolaudační rozhodnutí jsou odlišné fáze; ne každá jednoduchá stavba se kolauduje.",
        "ids": [
          "A91",
          "A92",
          "A93"
        ],
        "check": {
          "q": "Musí být u každé kolaudace bez výjimky provedena závěrečná kontrolní prohlídka?",
          "a": [
            "Ne, záleží na nezbytnosti ověření skutečného provedení a zákonných pravidlech.",
            "Ano, vždy bez výjimky.",
            "Ne, závěrečná prohlídka je zakázána."
          ],
          "correct": 0,
          "why": "§ 234 odst. 1 váže prohlídku na potřebu ověřit skutečné provedení."
        }
      },
      {
        "title": "Samostatná část stavby, zkušební provoz a změna užívání",
        "intro": "Stavbu lze v některých situacích užívat po částech nebo ověřovat její funkčnost. Změnu účelu je nutné posuzovat zvlášť.",
        "paragraphs": [
          "Kolaudační rozhodnutí může zahrnovat samostatně uživatelnou část stavby, pokud tím nevzniká ohrožení zdraví, bezpečnosti osob či zvířat ani životního prostředí. Nestačí, že je část vizuálně dokončená; rozhoduje její skutečná samostatná použitelnost.",
          "Zkušební provoz slouží k ověření funkčnosti dokončené stavby. Odlišuje se od předčasného užívání, které se může povolit před dokončením za stanovených podmínek.",
          "Pokud změna v užívání vyžaduje stavební úpravu podléhající povolení, nestačí samostatné povolení změny užívání podle běžného režimu. Je nutné vyřešit i povolovanou stavební úpravu."
        ],
        "example": "Dokončený trakt objektu má samostatný bezpečný přístup, funkční technické systémy a bezpečné oddělení od nedokončené části. Může připadat v úvahu kolaudace samostatné části, ale musí být splněny zákonné podmínky. Při zkušebním provozu dokončené technologie se naopak ověřuje její funkčnost.",
        "key": "Kolaudace části = samostatná bezpečná uživatelnost. Zkušební provoz = ověření funkčnosti.",
        "ids": [
          "A94",
          "A95",
          "A96"
        ],
        "check": {
          "q": "Co je účelem zkušebního provozu?",
          "a": [
            "Ověření funkčnosti dokončené stavby.",
            "Povolení libovolné nedokončené stavby k trvalému užívání.",
            "Nahrazení povinné dokumentace."
          ],
          "correct": 0,
          "why": "§ 237 vymezuje účel zkušebního provozu."
        }
      },
      {
        "title": "Odstranění stavby a dodatečné povolení",
        "intro": "Bourání se posuzuje samostatně. Ani drobná stavba nemusí být vždy odstranitelná bez povolení.",
        "paragraphs": [
          "Povolení odstranění se podle § 247 vyžaduje u staveb podléhajících povolení nebo obsahujících azbest. U drobné stavby s azbestem tedy nestačí argument, že k jejímu postavení nebylo potřeba povolení.",
          "Stavební úřad může nařídit odstranění z důvodů uvedených v § 250, například při nedokončení stavby v době platnosti povolení či pro rozpor s právními předpisy. I nepovolovaná stavba může být v rozporu s právem; pokud povinný uvede takovou stavbu do souladu, zákon v § 254 odst. 3 stanoví, že ji úřad nenařídí odstranit.",
          "Dodatečné povolení stavby provedené bez potřebného povolení nebo v rozporu s ním je možné jen po podání žádosti a splnění zákonných podmínek. Zaplacení pokuty samo o sobě stavbu nelegalizuje."
        ],
        "example": "Na pozemku je starý drobný objekt se střešní krytinou obsahující azbest. Před jeho odstraněním je nutné zajistit povolení odstranění a splnit další pravidla bezpečného nakládání s azbestem. Nejde o práci, kterou lze posoudit jen podle velikosti objektu.",
        "key": "Azbest zakládá povinnost povolení odstranění; dodatečné povolení není automatické.",
        "ids": [
          "A97",
          "A98",
          "A99",
          "A100",
          "A101"
        ],
        "check": {
          "q": "Potřebuje drobná stavba obsahující azbest povolení odstranění?",
          "a": [
            "Ano.",
            "Ne, drobné stavby ho nikdy nepotřebují.",
            "Ne, pokud ji odstraňuje vlastník."
          ],
          "correct": 0,
          "why": "§ 247 výslovně zahrnuje stavby obsahující azbest."
        }
      },
      {
        "title": "Stavební kontrola a opatření k nápravě",
        "intro": "Odpovědnost za stavbu nekončí kolaudací. Stavební úřad může kontrolovat plnění povinností a řešit závadný stav.",
        "paragraphs": [
          "Na výzvu stavebního úřadu se kontroly účastní stavebník; je-li to nezbytné, také další osoby podle zákona, například projektant nebo stavbyvedoucí. Kontrola není náhradou jejich průběžných povinností.",
          "Je-li to nezbytné k ochraně zákonem chráněného veřejného zájmu, může stavební úřad nařídit opatření k nápravě, včetně udržovacích prací při nedostatečné údržbě. Rozhodující je zákonný důvod, nikoli jen subjektivní estetický názor úřadu.",
          "Vlastník musí udržovat stavbu po dobu její existence. Zjištěné bezpečnostní závady je třeba řešit včas; samotné stáří stavby nezbavuje vlastníka povinnosti údržby."
        ],
        "example": "Z fasády objektu u veřejného chodníku se uvolňují části omítky a hrozí jejich pád. Vlastník musí nebezpečí řešit. Je-li potřebná ochrana veřejného zájmu, může stavební úřad uložit opatření k nápravě.",
        "key": "Kontrola zjišťuje stav; opatření k nápravě ukládá konkrétní povinnost k ochraně veřejného zájmu.",
        "ids": [
          "A102",
          "A103"
        ],
        "check": {
          "q": "Může stavební úřad nařídit udržovací práce při nebezpečném zanedbání stavby?",
          "a": [
            "Ano, je-li to nezbytné k ochraně zákonem chráněného veřejného zájmu.",
            "Ne, vlastník nemusí stavbu udržovat.",
            "Ano, ale pouze pokud vlastník požádá o novou kolaudaci."
          ],
          "correct": 0,
          "why": "§ 295 stanoví možnost opatření k nápravě."
        }
      }
    ],
    "exam": [
      {
        "id": "A91",
        "q": "Vyžadují všechny jednoduché stavby kolaudační rozhodnutí?",
        "a": [
          "Ne, kolaudační rozhodnutí vyžadují pouze jednoduché stavby pro bydlení a rodinnou rekreaci",
          "Ano, všechny bez výjimky.",
          "Ne, žádná jednoduchá stavba nevyžaduje kolaudaci.",
          "Ano, pokud jsou financované ze soukromých prostředků."
        ],
        "correct": 0,
        "why": "Povolení záměru a kolaudační rozhodnutí jsou odlišné fáze; ne každá jednoduchá stavba se kolauduje. Právní opora: § 230 odst. 2 stavebního zákona a odstavec 1 písm. a) až c) a odstavec 2 písm. d) přílohy č. 2 ke stavebnímu zákonu.",
        "block": 0
      },
      {
        "id": "A92",
        "q": "Podle kterých technických norem se posuzuje kolaudovaná stavba, došlo-li během jejího provádění ke změně technických norem?",
        "a": [
          "Stavba se při kolaudaci posuzuje podle technických norem, které platily v době, kdy byla dokumentace pro její povolení ověřena stavebním úřadem.",
          "výhradně podle norem platných v den podání žádosti o kolaudaci",
          "výhradně podle norem platných při výběru zhotovitele",
          "podle norem zvolených libovolně stavebníkem"
        ],
        "correct": 0,
        "why": "Povolení záměru a kolaudační rozhodnutí jsou odlišné fáze; ne každá jednoduchá stavba se kolauduje. Právní opora: § 233 odst. 3 stavebního zákona.",
        "block": 0
      },
      {
        "id": "A93",
        "q": "Musí být v rámci kolaudace stavby provedena závěrečná kontrolní prohlídka?",
        "a": [
          "Nemusí, pokud to není nezbytné pro ověření skutečného provedení stavby.",
          "Ano, vždy bez výjimky.",
          "Ne, nikdy se nesmí provádět.",
          "Ano, i když ověření skutečného provedení není potřebné."
        ],
        "correct": 0,
        "why": "Povolení záměru a kolaudační rozhodnutí jsou odlišné fáze; ne každá jednoduchá stavba se kolauduje. Právní opora: § 234 odst. 1 a § 10 odst. 2 stavebního zákona.",
        "block": 0
      },
      {
        "id": "A94",
        "q": "Lze kolaudační rozhodnutí vydat i pro část stavby?",
        "a": [
          "Ano, pokud ji lze užívat samostatně, neohrozí-li to bezpečnost a zdraví osob nebo zvířat anebo životní prostředí",
          "Ne, kolaudovat lze vždy jen celý záměr.",
          "Ano, i pokud část nelze samostatně užívat.",
          "Ano, bez ohledu na bezpečnost a zdraví."
        ],
        "correct": 0,
        "why": "Kolaudace části = samostatná bezpečná uživatelnost. Zkušební provoz = ověření funkčnosti. Právní opora: § 235 odst. 5 stavebního zákona.",
        "block": 1
      },
      {
        "id": "A95",
        "q": "Co je účelem zkušebního provozu?",
        "a": [
          "zkušebním provozem se ověřuje funkčnost dokončené stavby",
          "ověřit vlastnické vztahy k pozemku",
          "nahradit projektovou dokumentaci",
          "stanovit konečnou cenu stavebních prací"
        ],
        "correct": 0,
        "why": "Kolaudace části = samostatná bezpečná uživatelnost. Zkušební provoz = ověření funkčnosti. Právní opora: § 237 odst. 1 stavebního zákona.",
        "block": 1
      },
      {
        "id": "A96",
        "q": "Kdy nelze povolit změnu v užívání stavby (rekolaudaci)?",
        "a": [
          "pokud je změna v užívání stavby podmíněna úpravou stavby, která vyžaduje povolení",
          "pokud jde o stavbu v soukromém vlastnictví",
          "pokud není nutná žádná stavební úprava",
          "pokud změnu navrhuje vlastník stavby"
        ],
        "correct": 0,
        "why": "Kolaudace části = samostatná bezpečná uživatelnost. Zkušební provoz = ověření funkčnosti. Právní opora: § 239 odst. 1 stavebního zákona.",
        "block": 1
      },
      {
        "id": "A97",
        "q": "Kterou stavbu je možné odstranit pouze na základě povolení odstranění stavby?",
        "a": [
          "stavbu, která podléhá povolení nebo obsahuje azbest",
          "pouze stavbu s číslem popisným",
          "pouze budovu ve veřejném vlastnictví",
          "každou drobnou stavbu bez ohledu na azbest"
        ],
        "correct": 0,
        "why": "Azbest zakládá povinnost povolení odstranění; dodatečné povolení není automatické. Právní opora: § 247 odst. 1 stavebního zákona.",
        "block": 2
      },
      {
        "id": "A98",
        "q": "Vyžadují drobné stavby povolení odstranění?",
        "a": [
          "Ano, pokud obsahují azbest",
          "Ano, všechny bez výjimky.",
          "Ne, ani pokud obsahují azbest.",
          "Ano, pouze pokud jsou zděné."
        ],
        "correct": 0,
        "why": "Azbest zakládá povinnost povolení odstranění; dodatečné povolení není automatické. Právní opora: § 247 odst. 1 stavebního zákona a příloha č. 1 ke stavebnímu zákonu.",
        "block": 2
      },
      {
        "id": "A99",
        "q": "Nařídí stavební úřad odstranění stavby také proto, že nebyla dokončena v době platnosti povolení?",
        "a": [
          "Ano, je to jeden z důvodů pro nařízení odstranění stavby",
          "Ne, nedokončení v době platnosti povolení nikdy není důvodem.",
          "Ne, pokud je stavba rozestavěná.",
          "Ne, pokud bylo vydáno jakékoli povolení."
        ],
        "correct": 0,
        "why": "Azbest zakládá povinnost povolení odstranění; dodatečné povolení není automatické. Právní opora: § 250 odst. 1 písm. f) a § 198 stavebního zákona.",
        "block": 2
      },
      {
        "id": "A100",
        "q": "Lze stavbu provedenou bez povolení nebo v rozporu s ním dodatečně povolit?",
        "a": [
          "Ano, ale pouze pokud povinný (vlastník stavby nebo stavebník) o dodatečné povolení požádal a splnil podmínky pro jeho vydání",
          "Ano, automaticky po dokončení bez žádosti.",
          "Ne, dodatečné povolení není nikdy možné.",
          "Ano, stačí zaplatit pokutu bez splnění podmínek."
        ],
        "correct": 0,
        "why": "Azbest zakládá povinnost povolení odstranění; dodatečné povolení není automatické. Právní opora: § 254 odst. 1 stavebního zákona.",
        "block": 2
      },
      {
        "id": "A101",
        "q": "Lze nařídit odstranění stavby, která nevyžaduje povolení?",
        "a": [
          "Ano, pokud je prováděna nebo byla provedena v rozporu s právními předpisy",
          "Ne, stavbu bez povolení nelze nikdy odstranit nařízením.",
          "Ano, každou takovou stavbu bez ohledu na zákonnost.",
          "Ne, pokud je stavebník vlastníkem pozemku."
        ],
        "correct": 0,
        "why": "Azbest zakládá povinnost povolení odstranění; dodatečné povolení není automatické. Právní opora: § 250 odst. 1 písm. d) stavebního zákona.",
        "block": 2
      },
      {
        "id": "A102",
        "q": "Kdo je povinen zúčastnit se na výzvu stavebního úřadu jím prováděné kontroly?",
        "a": [
          "stavebník, a je-li to nezbytné též další osoby uvedené ve stavebním zákoně, například projektant nebo stavbyvedoucí",
          "výhradně vlastník sousední nemovitosti",
          "výhradně projektant, nikoli stavebník",
          "výhradně dodavatel materiálu"
        ],
        "correct": 0,
        "why": "Kontrola zjišťuje stav; opatření k nápravě ukládá konkrétní povinnost k ochraně veřejného zájmu. Právní opora: § 292 odst. 3 stavebního zákona.",
        "block": 3
      },
      {
        "id": "A103",
        "q": "Kdy může stavební úřad nařídit vlastníku stavby provedení udržovacích prací na stavbě?",
        "a": [
          "pokud je to nezbytné k ochraně zákonem chráněného veřejného zájmu, zejména v případě nedostatečné údržby stavby",
          "kdykoli bez existence veřejného zájmu",
          "pouze na žádost zhotovitele",
          "výhradně tehdy, když vlastník plánuje prodej stavby"
        ],
        "correct": 0,
        "why": "Kontrola zjišťuje stav; opatření k nápravě ukládá konkrétní povinnost k ochraně veřejného zájmu. Právní opora: § 295 odst. 1 písm. a) a § 167 písm. a) stavebního zákona.",
        "block": 3
      }
    ],
    "code": "A8",
    "source": "ČKAIT, V4, 30. 7. 2026; zákon č. 283/2021 Sb. (výukový komentář)."
  }
];
