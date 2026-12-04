// Czech study wording keyed to the November 2026 PS edition.
// The published exam prompt and answer stay in official-ps-2026-11-25.json.
const regulation = 'https://www.zakonyprolidi.cz/cs/2024-146/zneni-20260701';
const statute = 'https://www.zakonyprolidi.cz/cs/2021-283/zneni-20261201';
const edition = '2026-11-25';
const checkedOn = '2026-12-04';
const effective = '2026-07-01';
const future = 'Vyhlášku č. 146/2024 Sb. ruší od 1. 1. 2027 čl. LXXXIV bod 10 zákona č. 215/2026 Sb. Čas posouzení a přechodná ustanovení proto patří ke každému použití tohoto prosincového výkladu.';

function item(chapter, block, locator, q, options, why, details = {}) {
  return {chapter, block, locator, q, options, why, url: regulation, effective, ...details};
}

const questions = {
  B3: item('B2',1,'§ 13 písm. l) stavebního zákona',
    'Jaká je nejmenší plocha obytné místnosti, kuchyně posuzované jako obytná místnost a jediné obytné místnosti bytu?',
    ['Postupně 8 m², 12 m² a 16 m².','Pro všechny tři případy 8 m².','Postupně 12 m², 8 m² a 12 m².','Pro obytnou místnost 8 m² a pro oba další případy 10 m².'],
    'Stejná místnost o 10 m² může dosáhnout obecného plošného minima. Jako obytná kuchyň nebo jediná obytná místnost bytu je příliš malá. Vedle plochy se posuzuje také účel, osvětlení, větrání, vytápění a hluk.',
    {url:statute,effective:'2026-12-01',qualification:'Podklad uvádí obecné minimum 8 m². Zákon stanoví i zvláštní případy pro kuchyň a byt s jedinou obytnou místností.'}),
  B5: item('B2',1,'§ 3 písm. a)',
    'Podle čeho se ve vyhlášce pozná podkroví?',
    ['Vnitřní prostor je ohraničen převážně konstrukcí šikmé střechy.','Je to každé poslední podlaží včetně plného podlaží pod plochou střechou.','Rozhoduje výhradně jeho využití jako skladu.','Rozhoduje výhradně výška podlahy nad okolním terénem.'],
    'Pojem vychází z tvaru a ohraničení prostoru. Změna využití z půdy na obytnou místnost sama o sobě neurčí, zda jde o podkroví.'),
  B8: item('B2',2,'§ 20 odst. 4 a 5 a příloha č. 4',
    'Jaký odstupový úhel používá vyhláška při posouzení zastínění okna sousední budovy podle § 20 odst. 4?',
    ['45° při současném splnění geometrických podmínek přílohy č. 4.','25° jako jedinou požadovanou hodnotu ve všech směrech.','60° měřených vždy od hřebene nové stavby.','90° od hranice pozemku bez ohledu na okna.'],
    'Posuzuje se stávající okno, poloha překážky a souvislá půdorysná výseč. Samotné změření sklonu střechy nestačí. Pro stavbu ve stavební proluce stanoví odstavec 5 vlastní postup.'),
  B11: item('B1',2,'§ 11 odst. 4',
    'Co musí při umístění stavby na hranici pozemku zajistit řešení střechy vůči sousednímu pozemku?',
    ['Srážková voda ze stavby ani padající sníh nesmějí dopadat na sousední pozemek způsobem, který ustanovení zakazuje.','Na sousední pozemek lze odvést vodu, pokud se zachytí sníh.','Rozhoduje pouze vzdálenost okapu od oken souseda.','U stavby přesně na hranici žádná taková povinnost nevzniká.'],
    'Vedle omezení otvorů ve stěně na hranici je samostatně nutné zabránit stékání vody a spadu sněhu ze stavby k sousedovi. Samotná plná stěna tuto podmínku neřeší.'),
  B13: item('B1',1,'§ 12 odst. 4',
    'Které tři prostorové údaje se při návrhu souběhu a křížení sítí technické infrastruktury kontrolují?',
    ['Vodorovný odstup v souběhu, svislý odstup při křížení a krytí sítí.','Výhradně vodorovné odstupy v půdorysu.','Pouze pořadí sítí a vlastnictví pozemků.','Délka trasy, vzdálenost k hranici katastru a počet přípojek.'],
    'Dvě trasy se mohou v půdorysu protínat správně, přesto může být v místě křížení nedostatečný svislý odstup. Samostatnou veličinou je krytí.'),
  B14: item('B1',1,'§ 12 odst. 1 až 3',
    'Jaké pravidlo platí pro umístění sítí v zastavěném území a zastavitelné ploše a na který případ se obecné pravidlo nevztahuje?',
    ['Obecně pod terénem. Výčet výjimek zahrnuje například elektroenergetické vedení 110 kV a vyšší.','Všechna vedení se vždy ukládají pod zem bez výjimek.','Všechna vedení do 110 kV musí být nad terénem.','Obecné pravidlo se týká pouze přípojek uvnitř budov.'],
    'Základní poloha a vyjmenované výjimky jsou dvě oddělené části ustanovení. Mezi další výjimky patří nadzemní stožáry a zařízení veřejné komunikační sítě.'),
  B21: item('B2',4,'§ 19 odst. 1',
    'Jak vyhláška váže návrh větrání stavby na její užívání?',
    ['Podle účelu stavby se zajistí vhodný způsob větrání, kvalita vzduchu a regulace přiváděného množství.','Každá stavba musí mít výhradně nucené větrání.','Otevřené okno splňuje všechny požadavky u každého provozu.','Požadavek na kvalitu vzduchu platí jen při chlazení.'],
    'Vyhláška připouští přirozené, nucené i kombinované větrání. Rozhodující je výsledek pro daný účel stavby.'),
  B22: item('B2',4,'§ 19 odst. 3',
    'Co určuje potřebné množství přiváděného venkovního vzduchu v pobytové místnosti?',
    ['Počet osob, jejich činnost a požadavky dalších použitelných právních předpisů.','Jen půdorysná plocha bez ohledu na obsazenost.','Výhradně minimální výška parapetu.','Pouze venkovní teplota.'],
    'Učebna a pohybová místnost se stejnou podlahovou plochou mohou mít rozdílné obsazení i činnost. Ustanovení neudává jeden univerzální průtok pro všechny pobytové místnosti.'),
  B23: item('B2',2,'§ 20 odst. 1',
    'Jaký poměr ploch podle § 20 odst. 1 vyhoví obecnému požadavku na denní osvětlení obytného nebo pobytového prostoru?',
    ['Plocha osvětlovacích stavebních otvorů v součtu dosahuje alespoň desetiny podlahové plochy prostoru.','Součet ploch otvorů je nejvýše desetinou podlahové plochy.','Každé jednotlivé okno má přesně 1 m².','Poměr se vždy počítá k ploše celé fasády.'],
    'U prostoru s podlahou 30 m² odpovídá desetina 3 m² osvětlovacích stavebních otvorů. Pobytové místnosti staveb pro výchovu a vzdělávání řeší jiný předpis.'),
  B24: item('B2',2,'§ 20 odst. 3',
    'Jaký požadavek se vztahuje na pobytovou místnost sociálních služeb a hernu mateřské školy s výjimkami uvedenými v § 20 odst. 3?',
    ['Při návrhu a provedení se zajistí proslunění.','Denní světlo může být vždy nahrazeno pouze umělým osvětlením.','Rozhoduje pouze noční osvětlení fasády.','Předpis proslunění těchto místností neupravuje.'],
    'Proslunění je samostatný požadavek. Výslovné výjimky se týkají zázemí a výdejny lesní mateřské školy.'),
  B29: item('B3',0,'§ 29 odst. 1 a příloha č. 14',
    'Z čeho vychází posouzení přístupnosti stavby podle jejího druhu a účelu?',
    ['Z požadavků normy uvedené v příloze č. 14, pokud vyhláška nestanoví jinak.','Pouze z požadavků provozovatele bez vazby na předpis.','Pouze z toho, zda stavba má veřejná parkovací místa.','Jen z počtu podlaží bez ohledu na účel.'],
    'Ustanovení odkazuje na normu a současně připouští zvláštní řešení samotnou vyhláškou. Z tohoto odkazu nelze odečíst konkrétní rozměry.'),
  B34: item('B3',0,'§ 29 odst. 4',
    'Jak se podle § 29 odst. 4 zajišťuje orientace osoby se zrakovým postižením při příchodu například k nemocnici nebo soudu?',
    ['Příchod je vybaven akustickým prvkem.','Postačuje vždy barevný nápis nad vstupem.','Jediným požadavkem je širší parkovací místo.','Příchod musí vést výhradně po eskalátoru.'],
    'Zvukové označení pomáhá najít cíl trasy. Odstavec obsahuje výčet dotčených staveb. Přístupová trasa a vodicí linie jsou další, samostatné otázky.'),
  B46: item('B4',2,'§ 43 odst. 5',
    'Jak má být stavba pro bydlení propojena s infrastrukturou elektronických komunikací?',
    ['Přípojkou elektronických komunikací nebo fyzickou infrastrukturou spojující stavbu s uličním prostranstvím.','Vždy výhradně již aktivovanou optickou službou od konkrétního operátora.','Výhradně bezdrátovým tarifem obyvatele.','Stačí vnitřní síť bez jakéhokoli spojení s uličním prostranstvím.'],
    'Druhou možnost představuje připravená fyzická infrastruktura. Z ustanovení nelze odvodit povinnost uzavřít konkrétní smlouvu na datové služby.'),
  B48: item('B2',4,'§ 19 odst. 2',
    'Jaká dvě alternativní minima větrání platí pro obytnou místnost v době pobytu osob?',
    ['Intenzita 0,5 h⁻¹ nebo přívod venkovního vzduchu 25 m³ za hodinu na osobu.','0,5 h⁻¹ a současně 25 m³ za hodinu na osobu v každém případě.','25 m³ za den na celou místnost.','Pět výměn za hodinu bez ohledu na zvolený způsob průkazu.'],
    'Intenzita vyjadřuje výměnu vzduchu vztaženou k objemu místnosti. Druhá cesta vyjadřuje průtok na osobu. Ustanovení je spojuje slovem „nebo“.'),
  B52: item('B2',4,'§ 52 odst. 5',
    'Jaký minimální objem vzduchu připadá na jednu osobu v pobytové místnosti základní školy, střední školy nebo konzervatoře?',
    ['5,3 m³ na osobu.','5,3 m² na osobu.','5,3 m³ za hodinu na osobu.','12 m³ pro všechny uvedené školy.'],
    'Jde o objem místnosti připadající na osobu. U 20 osob odpovídá hodnotě 106 m³. Výpočet kubatury neříká, jaký průtok čerstvého vzduchu učebna potřebuje.',
    {qualification:'Hodnota v klíči ČKAIT je správná. Pro tyto školy ji v prosincovém znění uvádí odstavec 5. Odstavec 6 citovaný v podkladu řeší jinou kategorii prostor.'}),
  B53: item('B4',2,'příloha č. 7 bod 1',
    'Které rozhraní vyžaduje příloha č. 7 bod 1 pro běžný dobíjecí bod na střídavý proud pro elektrická vozidla?',
    ['Alespoň zásuvku nebo vozidlovou zásuvkovou přípojku typu 2.','Pouze konektor CHAdeMO.','Vždy výhradně Combo 2 pro stejnosměrný proud.','Výhradně palubní zásuvku 12 V.'],
    'Bod 1 vymezuje běžný bod na střídavý proud. Pro další případy včetně některých dobíjecích bodů pro vozidla kategorie L má příloha samostatná ustanovení.'),
  B86: item('B4',1,'§ 79 odst. 2 a příloha č. 8 část 10',
    'Jak se v prosincovém znění vyhlášky určuje minimální odstup studny od možného zdroje znečištění?',
    ['Podle druhu zdroje a propustnosti prostředí v části 10 přílohy č. 8.','Pro všechny zdroje i prostředí platí vždy 12 m.','Odstup se určuje jen podle hloubky studny.','Rozhoduje pouze vzdálenost od hranice obce.'],
    'V tabulkách se nejprve rozliší prostředí a pak zdroj možného znečištění. Odstupy se použijí také při umisťování nového zdroje vůči studni.')
};

const ventilationBlock = {
  title:'Větrání místnosti a její objem',
  intro:'V projektu učebny mohou být vedle sebe dva údaje s jednotkou m³. Jeden popisuje samotnou místnost, druhý vyjadřuje množství vyměněného vzduchu za určitý čas.',
  paragraphs:[
    'Počet lidí a jejich činnost patří k výchozím údajům pro větrání pobytové místnosti. Podle účelu stavby lze využít přirozené nebo nucené větrání i jejich kombinaci. Pro vzdělávací stavby se navíc uplatní pravidla určená pro tento provoz.',
    'Obytná místnost má po dobu pobytu osob dvě alternativy podle § 19 odst. 2. Jedna vychází z výměny jejího objemu za hodinu, druhá z přívodu venkovního vzduchu na osobu. Bez znalosti počtu lidí a objemu nelze obě veličiny libovolně zaměňovat.',
    'U pobytové místnosti základní školy, střední školy nebo konzervatoře řeší § 52 odst. 5 jinou veličinu. Předepisuje minimální kubaturu na osobu. Dostatečně velká učebna stále potřebuje vyřešené větrání.'
  ],
  example:'V modelové učebně základní školy bude 20 osob. Čistě pro ověření minima 5,3 m³ na osobu vychází objem 106 m³. Tento údaj se v projektu neuvádí jako průtok 106 m³/h.',
  key:'Rozlišuj objem v m³, průtok v m³/h a intenzitu výměny v h⁻¹.',
  ids:['B21','B22','B48','B52'],
  check:{q:'Co prokazuje výpočet 20 × 5,3 = 106 m³ v modelové učebně pro 20 osob?',a:['Minimální kubaturu pro daný počet osob.','Požadovaný hodinový průtok čerstvého vzduchu.','Počet výměn za hodinu.'],correct:0,why:'Výsledek je objem. K určení průtoku nebo intenzity by musel výpočet zahrnovat i čas.'},
  sourceNotes:['Vyhláška č. 146/2024 Sb., § 19 odst. 1–4 a § 52 odst. 5; znění účinné k 4. 12. 2026.']
};
module.exports = {questions, ventilationBlock, regulation, statute, future, checkedOn, edition};
