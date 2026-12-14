# BuildIQ Academy — pracovní stav

## Aktivní zadání

Dokončit **celý modul Academy** podle schválené osnovy, nikoli skončit po dílčí revizi. V tomto vývojovém chatu znamená uživatelovo „OK“ pokračovat ve vývoji bez dalšího schvalování mezikroků. Legislativní centrum zůstává pozastavené do skutečného dokončení Academy.

## Osnova

1. Stavební právo a povolování (A–B).
2. Autorizace, odpovědnost a podnikání (C–F).
3. Životní prostředí, výrobky a normy (G–H).
4. BOZP a požární ochrana (I–J).
5. Nemovitosti, infrastruktura a geologie (K–N).
6. Energie a technická infrastruktura (O, P, R).

Každá kapitola: úvod, souvislý odborný výklad, hypotetické praktické situace, souvislosti, otázky ČKAIT, zapamatování a procvičení. Dokončení vyžaduje doložení a dva obsahové průchody každého tvrzení i všech možností, kartiček, příkladů a mini testů, funkční návaznosti všech režimů, spolehlivé ukládání/zálohy, mobil/desktop/offline, jednotné UI a finální akceptační testy. Neověřený obsah zůstává blokovaný; nesmí se administrativně přeznačit jako přijatý kvůli dosažení procenta.

## Stav po v0.98.0

Nástroj pro údržbu porovnává dva přepisy vydání ČKAIT a podle odkazů na český předpis sestavuje seznam otázek a kapitol k revizi. Postup a vstupní soubory popisuje [databáze Academy](ACADEMY-DATABASE.md). Obsah ani stav dosavadních revizí se tímto vydáním nemění.

## Stav po v0.97.0

Academy načítá celý obsah z [jedné databáze](academy.json). Převod zachoval ID a pořadí všech 609 otázek, všech 60 kapitol, formulace karet, výklad, právní poznámky i evidenci revizí. Zdroj a postup úprav popisuje [dokumentace databáze](ACADEMY-DATABASE.md). Následuje porovnávání vydání ČKAIT a dohledání dopadů změny předpisu. Doložení zbývajících článků ČSN se převodem nemění.

## Stav po v0.96.0

Aplikace má 609 z 609 otázek TP00. Dvojí revize je dokončena u 600 otázek a 58 z 60 kapitol. U zbývajících devíti otázek z okruhu J čekáme na přímou kontrolu článků ČSN; příslušné dvě kapitoly zůstávají částečně ověřené. [Seznam chybějících ověření](reviews/j-normative-review-v0.96.0.md).

Plán po v0.96.0: zavést jednu kanonickou databázi otázek a podkladů s vazbami na výklad, karty, kvízy, simulaci a evidenci revizí. Porovnání vydání ČKAIT musí rozlišit přidání, vyřazení, přečíslování a věcnou změnu. Změny předpisů mají sestavit seznam dotčených položek podle předpisu, ustanovení a účinnosti. Věcné změny znovu projdou odbornou kontrolou; nezměněné položky si ponechají evidenci a pokrok uživatelů. První kontrola migrace: všech 609 ID a shoda dosavadního chování aplikace.

## Zdrojová inventura 3. 12. 2026

Původní inventura přepisu PS napočítala **608 otázek**: A119, B55, C30, D44, E18, F20, G40, H49, I42, J50, K27, L15, M14, N12, O31, P18, R24. Viz `reviews/official-ps-2026-11-25.json` a metadata `reviews/official-edition-2026-11-25.json`.

Prosincová kontrola O3 odhalila sloučený přepis O19 a O20. Po opravě je v kanonickém přepisu PS **609 otázek** (okruh O: 32). Historická inventura z 3. 12. zachovává tehdejší hodnoty.

Předchozí banka557 není kompletní. Chybí53ID, dva staré identifikátory nejsou v novém seznamu a značná část A je přečíslována. Přesná mapa shod je v `exact_reindex_map`; ostatní kandidáti vyžadují ruční posouzení. Zachovat historii pokroku, ale neuznat staré odpovědi za zvládnutí jiného obsahu pod stejnýmID.

Oficiální PDF lze načíst přes stránku ČKAIT a kliknutí na odkaz, i když přímé otevření PDF selhává. První průchod celé PS byl proveden agentem `d_review_first`; nezaměňovat jeho zdrojové porovnání s právní aktuálností.

## Pracovní checkpoint v47

D1–D44 a pět D přednášek jsou dvojitě zrevidovány; konkrétní evidence v `reviews/d-2026-12-03-v47.md` a ledgeru. Před globální synchronizací: 557otázek, 58kapitol, 143bloků, 576položek závěrečných zkoušek; 101otázek a12kapitol má obě revize přijaty. D28/D41 mají viditelně odlišený původní klíč a zůstávají mimo simulaci. Rozšíření D5 vyžaduje aktuální zvládnutí, ale nemaže historii ani nezamyká pozdější kapitoly. Datové audity a D regresní testy prošly; finální celé Academy zatím neprošlo.

## Paralelní odpovědnosti

- `d_review_second`: právní A119 a8kapitol, včetně přečíslování a dělených účinností.
- `tests_audit`: obsahový B55 a4kapitoly; vyhláška146/2024 je časově omezená a změny2027 se musí oddělit.
- `review_e_f_g`: E/F/G, zákonné a výkladové opravy.
- `d_civil_20_38`: H/I/J, výrobky/normy/BOZP/požár; nedostupné ČSN nelze nahrazovat odhady.
- `review_l_m_n_o_p_r`: L/M/N/O/P/R; mimo jiné nový režim218/2026 od3.12.2026 místo části194/2017, nové O/R otázky.
- `d_review_first`: po globálním prvním průchodu kontrola zachování přijatých C/K a případných změn.
- Root: integrace kanonické banky, příslušných tematických patchů, dokladů revize, migrací pokroku, UX, regresních a prohlížečových testů, GitHub/Pages a závěrečné ověření.

Obsahoví vlastníci zapisují samostatné `reviews/*-review.json` a `scripts/patch-*.cjs`, sdílené banky mění až root při integraci. Samotné procento nebo úspěšný technický test není důkaz odborné správnosti. Přesný název hostitele konsolidace musí být v evidenci; nikdy nepředstírat čtení nedostupné e-Sbírky. Publikované budoucí účinnosti odlišit od znění platného k rozhodnému datu.
