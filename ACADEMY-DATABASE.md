# Databáze BuildIQ Academy · TP00

Jediný soubor s aktuálním obsahem Academy je [academy.json](academy.json). Obsahuje všech 609 původních otázek a odpovědí ČKAIT pro Pozemní stavby, studijní formulace a možnosti, 177 samostatně upravených kartiček, právní poznámky, 60 kapitol s kontrolními otázkami a doklady o revizích. Aplikace načítá tento soubor přímo a pro offline studium ho ukládá společně s aplikací.

- `questions` je mapa podle ID otázky. `original` je přepis podkladu včetně odkazu na zdroj. `study` obsahuje studijní znění a možnosti; správná je první možnost u položek používaných k procvičování. `card` a `note` jsou volitelné odchylky kartičky a vysvětlení zdroje. `review` dokumentuje oba průchody kontroly.
- `chapters` je pole v pořadí výuky. Každá položka obsahuje `lesson` a doklad `review`. Vazby na otázky jsou v `lesson.blocks[].ids` a `lesson.exam[].id`; výklad, kapitolový kvíz a samostatná kartička se mohou z pedagogických důvodů formulací lišit.
- [Oficiální přepis vydání ČKAIT](reviews/official-ps-2026-11-25.json) je referenční podklad pro porovnání, nikoli druhý zdroj, z něhož se aplikace načítá.

Obsah měň v databázi, případně zkontroluj všechny navázané položky se stejným ID. Audit kontroluje úplnost, shodu klíčů ověřených kapitol a otisky přijatých revizí. Změny významu po odborné revizi vyžadují nový průchod a aktualizaci dokladu. Přečíslování otázek nebo přesuny kapitol vyžadují samostatnou migraci pokroku; samotný převod ve v0.97.0 pořadí ani ID nemění.

```sh
node tests/academy-audit.mjs
node tests/academy-d.mjs
node tests/adaptive-edition.mjs
```

Od v0.98.0 lze z kořene repozitáře spustit dvě kontroly:

```sh
node tools/academy-changes.mjs vydani --predchozi reviews/official-ps-2026-11-25.json --nove nove-vydani.json
node tools/academy-changes.mjs predpis --cislo 283/2021 --paragraf 171 --alias "stavebního zákona"
```

- **Nové vydání ČKAIT:** vstupem jsou dva přepisy stejného oboru v JSON (pole záznamů `id`, `q`, `a`, `src`). Nástroj hlásí přidání, vyřazení, změnu otázky, klíče nebo zdroje a jednoznačné přečíslování. Nepřiřazené položky a duplicity jsou k ruční kontrole. Přečíslování se určí jen z unikátní shody znění, klíče i zdroje v obou vydáních; při přesunu s úpravou se zobrazí možné protějšky, mají-li stejné znění otázky. U nalezených ID vypíše kapitoly z aktuální databáze.
- **Změna českého předpisu:** zadej číslo a rok novelizovaného předpisu. Volitelné paragrafy zvýrazní položky, kde se paragraf a předpis našly ve stejném textovém poli. Další odkazy na předpis ve výpisu zůstávají. Volitelný alias pomůže dohledat užívaný název bez čísla; u historických podkladů ověř, k jakému předpisu označení skutečně patří. Výpis zahrnuje otázky i kapitoly, které odkazují na otázku nebo mají svůj vlastní odkaz. Strojový výstup s poli a ukázkami zdrojových odkazů získáš přidáním `--json`.
- Výsledek je seznam ke kontrole, nikoli výklad účinného znění. Nástroj sám nestahuje nové vydání, nesleduje změny zákonů, nevyhodnocuje účinnost ani neupravuje databázi, revize či pokrok. Odborná kontrola se pak provede nad označenými položkami a prohledají se případné nepřímé vazby.

Ověřeno na skutečné opravě přepisu: porovnání původních 608 položek s aktuálními 609 ukázalo změněný klíč a odkaz u O19, doplněnou O20 a společnou kapitolu O3. Zbývajících 607 položek zůstalo beze změny.
