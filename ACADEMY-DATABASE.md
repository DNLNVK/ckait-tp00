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

Další etapa: nástroj pro porovnání dvou vydání ČKAIT a výpis položek dotčených změnou předpisu. Automatická detekce změny je podklad pro kontrolu odborného obsahu.
