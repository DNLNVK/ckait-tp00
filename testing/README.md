# BuildIQ – testovací prostředí

Testovací větev `testing` je oddělena od `main`. Výchozí stav je kopie main, nikoli obnovený nový UI prototyp.

## Verzování
- Testovací vydání: `0.0.001tst`, `0.0.002tst`, … (tři číslice, vzestupně).
- Každé vydání uložit jako samostatný commit a zapsat jeho SHA, datum a popis do `testing/versions.md`. Commit vydání zachovává kompletní strom zdrojů; lze jej stáhnout či obnovit bez duplikování souborů.
- Již vydané verze nepřepisovat, nemažte historii ani nepoužívejte force push. Opravy vydávat pod novým číslem.
- Změny hlavní větve pouze po samostatném schválení uživatele.
- Nový UI prototyp je nutné nejdříve obnovit z původního balíčku; první testovací číslo přidělit až funkčnímu vydání.

## Kalkulačky K01
Desetinný oddělovač výhradně čárka. Výpočty bez předčasného zaokrouhlení.
