# staWEBsity – závazný integrační protokol
Převzato beze změny procesu z MASTER_PLAN rev. 1. Platí současně s aktuálním [MASTER_PLAN](MASTER_PLAN.md) a AGENTS.md.

A. Založ integrační Issue s přesným rozsahem, zdrojovým SHA, seznamem souborů, závislostmi, akceptačními kritérii a odkazem na testy.
B. Vyžádej výslovné schválení konkrétního přenosu uživatelem. Schválení prototypu není automatické schválení nasazení.
C. Vytvoř integrační větev z aktuálního hlavního HEAD. Přenes pouze schválené změny a potřebné závislosti (selektivní patch, cherry-pick pokud kompatibilní historie, nebo adaptace). Nikdy nepřepisuj celý hlavní repozitář testingem.
D. Prověř konflikty, společné komponenty, data, navigaci, verze, cache/PWA, mobilní a desktopové UX. Proveď jednotkové, integrační a regresní testy včetně ostatních modulů. Zaznamenej skutečné výsledky; při neúspěchu nepřenášej do main.
E. Otevři PR s rozdílem, výsledky a plánem návratu (revert integračního commitu/PR, případně obnovit kompatibilní data). Před sloučením znovu ověř HEAD a schválený rozsah. Změny mimo rozsah vyžadují nové schválení.
F. Po schválení a úspěšných kontrolách začleň, aktualizuj verzi/changelog, ověř nasazení a uzavři Issue. Uveď zdrojový i cílový SHA. Testing zachovej; zpětně synchronizuj jen potřebné změny samostatným úkolem.

