# staWEBsity – centrální příkaz NAME-01: dokončení bezpečného přejmenování

**Platnost od 21. 12. 2026.** Závazný pokyn vlastníka z Overview: sjednotit všechna zbývající užití názvu BuildIQ (včetně variant zápisu buildiq, BUILD IQ, BIQ apod.), která lze bezpečně změnit. Pracuje se podle [MASTER_PLAN](MASTER_PLAN.md), [CHAT_RESPONSIBILITIES](CHAT_RESPONSIBILITIES.md), [INTEGRATION_PROTOCOL](INTEGRATION_PROTOCOL.md) a lokálních AGENTS.md. Živý koordinační úkol [NAME-01 #32](https://github.com/DNLNVK/stawebsity/issues/32); vlastníci dílčích prací evidují své úkoly a výsledky dle TASK_REGISTRY.

## 1. Povinný příkaz všem chatům

Při **nejbližším vlastním projektovém úkolu** po načtení MASTER_PLAN načti i tento dokument. Dokud je NAME-01 otevřený, při každém dalším vlastním úkolu zkontroluj, zda se v tvé oblasti vyskytují zbývající případy a zda už někdo jejich řešení nezaregistroval. V rámci své role samostatně zahaj inventuru a bezpečnou nápravu; nečekej na to, až ti uživatel zopakuje stejný pokyn. Prokazatelně bezpečné změny aktivních pojmenování jsou tímto vlastníkem schváleny k přípravě a provedení ve vlastním schváleném vývojovém rozsahu. Při překryvu nejprve koordinuj, při riziku změnu neprováděj a předlož dopad a návrh. Nejde o povolení k novému nasazení, integraci testing → main, veřejnému spuštění, změně infrastruktury mimo schválené práce, změně architektury ani rozšíření rozsahu v1.00.00.

- **Značka pro uživatele:** přesně `staWEBsity` (logo a jeho schválené varianty, staWEBsity Editorial, staWEBsity Signature).
- **Technické názvy:** `stawebsity` (malými písmeny), kde jsou skutečně vhodné a bezpečné; aktuální repozitáře `DNLNVK/stawebsity` a `DNLNVK/stawebsity_testing`.
- Historické názvy a technické kompatibilní identifikátory mohou zůstat pouze tam, kde existuje doložený důvod. Neprováděj globální hledat/nahradit a nepřepisuj historické Git revize.

## 2. Rozhodovací pravidla pro každý výskyt

| Třída | Příklady | Co provést |
|---|---|---|
| A – aktivní viditelný název | Nadpisy, titulky stránek, text rozhraní, přihlášení, hlášky, přístupné popisky, alt text, nápověda, meta popisy, PDF/exporty, ikony/logo dle schváleného masteru, názvy aktuálních dokumentů a šablon, nehistorické odkazy na přejmenované repozitáře. | Opravit ve vlastní oblasti po kontrole závislostí, testech a registraci práce. Použít schválenou identitu, ne pouze nahodit text místo loga. Odkaz před změnou ověřit. Projeví-li se změna v produkčním kandidátu, koordinovat s #15/#26. |
| B – interní technické identifikátory | Nepersistované interní proměnné, CSS třídy, funkce, názvy pomocných souborů/testů apod. | Změnit pouze při prokázaném úplném seznamu všech konzumentů (kód, importy, testy, generátory, CI, dynamické odkazy, obě prostředí) a bezpečné vratnosti. Prakticky nejdřív v testu a selektivně integrovat podle protokolu. Pokud výskyt může ovlivnit vnější nebo uložené rozhraní, patří do C. Nezvyšovat riziko vydání kosmetickou technickou úpravou. |
| C – kompatibilita, data a infrastruktura | localStorage/sessionStorage, IndexedDB, klíče profilu a rozehrané zkoušky (`tp00-profile`, `tp00-exam-draft`, prefixy `buildiq-testing-academy:`, `buildiq-testing-theme`), cookies a relace, Auth/OAuth identifikátory a callbacky, názvy Secrets a proměnných, ID služeb či databází, D1 vazby, Cloudflare Worker/hostname (`buildiq-testing`), API cesty, PWA ID/cache/SW, existující odkazy a exportní formáty, DNS a skutečné adresy, CI/CD integrace. | **Nesahat bez doloženého migračního plánu.** Zachovat funkční identifikátory a starší formáty, oddělení prostředí a zpětnou kompatibilitu. Vlastník oblasti připraví dopady, zálohu/obnovu, kompatibilní přechod a sérii testů; koordinuje s dotčenými rolemi a vyžádá výslovný souhlas před provedením konkrétní migrace. Pokud změna nepřináší užitku nebo je riziková, zachovat jako odůvodněnou výjimku. Nikdy nezveřejňovat citlivé údaje. |
| D – historie, archiv, zdroje | Git historie, staré vydané logomanuály, archivované logotypy a dokumenty, historické názvy Issues/changelogů, původní citace a zdroje. | Ponechat věrná historii. Aktuální odkazy, indexy, popisy a navigaci lze upravit bez ztráty historie. Historické soubory nevydávat za současnou značku. |

Klasifikuj podle skutečné funkce, nikoli podle textového výskytu. Je-li přijatelnost nejistá, použij C. U PWA manifestu jsou viditelný name a short_name A, ale ID/start_url/scope, cache a uložený stav C; u testu jsou viditelná značka a popisek A, ale technický prefix uživatelského úložiště C. Nepřebarvovat identitu, neměnit odborné údaje, výsledky, chování aplikace ani verzi jen kvůli dokumentaci.

## 3. Odpovědnosti a rozsah hledání

Každá role sleduje svou oblast v obou prostředích, pokud to její pravomoc dovoluje. UI/UX vlastní prezentaci a návrhy, vývoj funkční vrstvy, INFRA provozní změny, BRAND master a marketing. Jeden soubor/úkol má dohodnutého vlastníka; sdílené změny koordinovat a neduplikovat. Návrh k úpravě mimo roli předat podle kompetenčního řádu.

| Role / chat | Úkol při nejbližší vlastní práci |
|---|---|
| PM – Overview | Centrální pokyny, odkazy, koordinace, vyhodnocení výjimek a výsledků ve #32. |
| CONCEPT – Koncepční osnova staWEBsity | Aktuální koncepce, roadmapa, pravidla a jejich odkazy; zachovat chronologickou historii a schválený rozsah. |
| BRAND – Vizuální identita staWEBsity | Aktivní master, katalog a odkazy, současné manuály, prezentační a marketingové šablony a exporty; staré originály archivovat, neměnit geometrii schváleného loga. Předat schválené podklady UI/UX. |
| TEST-UX – testUI/UX - staWEBsity | Viditelné texty, titulky, logo, ikony, motivy, rozhraní všech již rozpracovaných testovacích modulů; s TEST-DEV/CALC dohodnout odpovědnost za funkčně sdílené soubory. |
| TEST-DEV – test_Vývoj - staWEBsity | Testovací aplikace, manifest a generované sestavy, aktivní dokumentace, vnitřní kód a testy; bezpečné změny se schváleným testovacím UI, zachování existujícího pokroku, přihlášení a kompatibilních klíčů. |
| PROD-UX – UI/UX - staWEBsity | Vizuální a textová kontrola hlavního kandidáta a aktivních rozhraní; prezentaci bezpečně opravit v koordinaci s PROD-DEV, nevydávat samostatně. |
| PROD-DEV – Vývoj - staWEBsity | Kandidát #26 a hlavní aplikace (včetně Academy a Legislativy), aktuální uživatelské texty, generátor, metadata, odkazy a funkční technické závislosti; dokumentovat případné bezpečné změny a připravovat integraci. |
| INFRA – Infrastructure- staWEBsity | Přezkoumat názvy služeb, deploymentů, Workers, D1, Supabase projektů, domén, repo propojení, certifikátů, veřejných kopií a CI/CD. Nezasahovat do probíhající migrace #29 kosmetickými změnami; nejdříve dokončit aktuální bezpečnostní blokace. Pouhé popisky lze změnit jen s doložením nezávislosti na vlastních identifikátorech; skutečné názvy, adresy a vazby dle C. |
| CALC – Stavební kalkulačky | Aktivní názvy modulu a exportních souborů, staWEBsity Signature, sdílené podklady s TEST-UX/TEST-DEV; zachovat výpočty, formáty uložených dat a tiskové výsledky, nenavyšovat rozsah v1.00.00. |
| LAW-MON – Monitoring legislativy staWEBsity | Aktivní názvosloví hlášení a pokynu monitoringu, pokud je dostupný; žádná změna obsahu předpisů, harmonogramu či rozsahu sledování. Předat případné zjištění odpovědnému chatu. |

## 4. Postup a předání

1. Načti aktuální hlavní i testovací HEAD, relevantní soubory, otevřené Issues/PR a schválené verze. Rozliš hlavní větev, testovací větve, společný release kandidát a skutečně nasazený build; zjištění z jednoho nelze vydávat za stav všech. Prohledej relevantní texty, cesty a metadata case-insensitive, grafické a binární podklady ověř vizuálně. U provozu posuzuj skutečný stav, nikoli jen popis v repozitáři.
2. V oblasti svého úkolu identifikuj A/B/C/D a dotčené závislosti. Odkaz na #32 přidej do existujícího úkolu, pokud rozsah odpovídá, jinak založ vlastní Issue dle MASTER_PLAN. Před vlastním zápisem znovu prověř překryvy a HEAD. Nepřepisuj práci ostatních chatů.
3. Proveď pouze bezpečné schválené A a prokázané B; lze připravit opravu i odděleně, pokud by spojení s aktuálním úkolem způsobilo riziko. Zachovej již schválené podklady a existující uživatelské funkce. Přednost má bezpečné dokončení v1.00.00; rozsah vydání ani migrační kritéria neměň. Nalezené C/D eviduj a C předej k rozhodnutí, nepřidávej experimentální technickou migraci do release kandidáta.
4. Odliš přípravu změny od schváleného přenosu a nasazení. Aplikační verze, cache postup, regresní, prohlížečové, obsahové a bezpečnostní testy, rollback a schválení podle stávajících pravidel. U změn značky zkontroluj aktuální viditelné stránky (včetně přihlášení, obou motivů, mobilu a desktopu), metadata, PDF/ikony, odkazy i skutečný pokrok; neověřenou část výslovně uveď. U změn kódu prokaž že se zachovala funkce a všechny relevantní testy.
5. Do vlastního Issue zapiš prověřený rozsah, klasifikaci nálezů, přesnou revizi a změněné soubory, testy, nezměněné a rizikové výskyty včetně důvodu, zda oprava je jen v návrhu / větvi / main / nasazená; navazující úkol a blokaci. Odkaz na vlastní Issue nebo stručné potvrzení bez nálezu připiš do #32 (bez Secrets a osobních údajů). Pokud se k vlastní oblasti nedostaneš, nezaznamenávej ji jako hotovou.
6. Overview vyhodnotí průběh při každé kontrole. NAME-01 uzavře po ověření, že aktivní uživatelské pojmenování ve všech prověřených aktivních oblastech bylo sjednoceno, bezpečné technické změny dokončeny, přetrvávající výjimky C/D evidovány s důvodem, předání a skutečná nasazení odlišena a stav schválených relevantních testů doložen. Otevřený rizikový migrační návrh není podmínkou kosmetické změny; převést jej do samostatného úkolu s odpovědným chatem a rozhodnutím vlastníka. Dokud je #32 otevřené, příkaz při každém vlastním zadání platí.

Tento příkaz je centrální požadavek při práci chatu; nezpouští jiné konverzace samostatně. Nezaměňovat jeho zápis za již provedenou migraci.
