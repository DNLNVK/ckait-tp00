# staWEBsity – Development Master Plan
Revize 7 — 2026-12-22. Centrální koncepce pro hlavní i testovací repozitář.
Hlavní: DNLNVK/stawebsity; testovací: DNLNVK/stawebsity_testing. Dokumentace není vydání aplikace.

## Závazný název a identita (19. 12. 2026)
Jediný platný název projektu a značky je **staWEBsity** (přesně tento zápis). Pro všechny nové návrhy, dokumenty, uživatelské texty a komunikaci používej staWEBsity; názvy BuildIQ a BIQ patří výhradně do historie nebo do dosud nemigrovaných technických identifikátorů. Závazný master: [staWEBsity – logo rev. 01, logomanuál rev. 02](../../assets/brand/logos/stawebsity/README.md). Designový systém se nově nazývá staWEBsity Editorial, standard exportů staWEBsity Signature; principy, barvy a typografie rozhraní se nemění. Repozitáře byly na pokyn vlastníka přejmenovány na DNLNVK/stawebsity a DNLNVK/stawebsity_testing. Ostatní technické cesty, klíče, názvy interních tokenů, nasazení a existující odkazy zůstávají kompatibilní do samostatně schválené migrace. Původní grafika je archiv, nikoli souběžná značka. Přejmenování a revize manuálu nejsou vydáním nové aplikace (#19).

## Povinná bezpečná migrace názvu (NAME-01, 21. 12. 2026)
Na výslovný pokyn vlastníka platí [NAME_MIGRATION.md](NAME_MIGRATION.md): každý projektový chat při nejbližším a následném vlastním zadání načte příkaz a samostatně prověří a bezpečně sjednotí zbývající aktivní výskyty BuildIQ/BIQ ve své kompetenci, dokud je [#32](https://github.com/DNLNVK/stawebsity/issues/32) otevřené. Příprava bezpečných změn je schválena; skutečné přenosy a nasazení se nadále schvalují podle integračního protokolu. Technické identifikátory s rizikem pro data, přihlášení, adresy a kompatibilitu a historické archivy se nemění naslepo. Priority a podmínky vydání v1.00.00 zůstávají závazné.

## Efektivita práce a šetrné využívání limitů ChatGPT (GOV-03, 22. 12. 2026)
Závazné pro všechny projektové role a oba repozitáře, včetně Overview, monitoringu a nových chatů. Cílem je maximální užitečný výsledek při nejnižší potřebné spotřebě limitů ChatGPT (včetně pětihodinového a týdenního limitu), nikoli nejnižší kvalita. Evidence [#33](https://github.com/DNLNVK/stawebsity/issues/33).

- Používej nejjednodušší dostatečný postup a přiměřenou hloubku analýzy. Nejprve ověř skutečný stav a rozsah, řeš příčinu, neprováděj zbytečné přepisování, plošné audity, experimenty mimo zadání ani opakované pokusy bez nové informace. U rozsáhlého nebo rizikového úkolu zvol ucelené etapy s ověřitelným výstupem.
- Šetři kontext, volání nástrojů a opakovanou práci: načti povinné aktuální dokumenty a registry, další zdroje cíleně podle úkolu. Sluč nezávislé čtecí kontroly a související bezpečné kroky, používej automatizované testy, skripty a přesné diffy místo ručního procházení. Zachovej předepsanou kontrolu HEAD a Issues před zápisem, povinné čerstvé ověření a pravidlo dvou pokusů při nedostupnosti GitHubu.
- Kde je to možné a již povolené, využij přímý přístup agenta ke konkrétní stránce nebo službě (oficiální konektor, API, CLI – např. GitHub a Cloudflare Wrangler – či podporované automatizované testování webu). Přímé napojení preferuj před opakovaným ručním klikáním a předáváním snímků uživateli, je-li bezpečné a efektivní. Prohlížeč použij zejména pro chybějící přímou možnost, skutečnou kontrolu UI a přihlašování či nutný ruční krok. INFRA koordinuje technické propojení a nejnižší potřebná oprávnění; ostatní role využívají jen své schválené přístupy. Nevytvářej ani nerozšiřuj oprávnění, neobcházej autentizaci, potvrzení, ochranu prostředí nebo souhlasy a neukládej citlivé údaje do repozitáře. Uživatel zasahuje jen tehdy, když to vyžaduje oprávnění, rozhodnutí nebo nezbytná živá kontrola.
- Využívej doložené výsledky ostatních chatů a CI vztahující se k přesné revizi a odpovídajícím podmínkám. Neopakuj stejnou kontrolu bez důvodu, ale zopakuj dotčené a všechny povinné kontroly po změně nebo je-li evidence neúplná. Nevydávej simulaci za živý test.
- Dokončuj schválené související kroky v rámci jednoho pracovního běhu, pokud je lze bezpečně zvládnout; nevyžaduj průběžná „OK“, která nejsou potřebným schválením. Nerozděluj uměle práci mezi více chatů nebo agentů ani nespouštěj nadbytečnou paralelní práci. Při blokaci po předepsaných pokusech ulož dosažený stav, SHA, výsledky a konkrétní další krok do Issue; pokračuj až s potřebnou informací nebo souhlasem.
- Pokud lze zvolit model nebo režim, použij nejméně náročný, který je pro konkrétní úkol spolehlivě dostatečný; případnou potřebnou změnu modelu navrhni jen tehdy, když má reálný přínos. Neuváděj vymyšlené údaje o kreditech, zbývajícím limitu nebo garantované úspoře. Stručné, věcné reporty; detailní doklady ponechávej v příslušném Issue/PR, pokud uživatel nepožaduje podrobnosti.

Úspora nikdy neospravedlňuje vynechání povinné dokumentace, odborné dvojí kontroly, funkčních, regresních, bezpečnostních a provozních testů, ochrany dat, koordinace, schválení ani evidence. Pravidlo nemění kompetence, priority, NAME-01, architekturu, verzování a podmínky vydání. Platí také při stručných pokynech „OK“, „pokračuj“ a „kontrola“.

## Závazná dokumentace
Centrální zdroj pro oba repozitáře je větev main hlavního repozitáře. Před každým projektovým zadáním načti aktuální MASTER_PLAN a kompetenční řád, urči vlastní roli a rozsah; před vývojovým krokem načti všechny relevantní závazné dokumenty, nikoli starou kopii. Platí i při „OK“ či „pokračuj“.
- [CHAT_RESPONSIBILITIES.md](CHAT_RESPONSIBILITIES.md) – závazné role, kompetenční brána, přesměrování a předávání úkolů; Overview je projektový manažer.
- [NAME_MIGRATION.md](NAME_MIGRATION.md) – povinný příkaz pro každý chat při každém projektovém zadání po dobu NAME-01, i při „OK“ a „pokračuj“; bezpečné dokončení přejmenování.
- [PROJECT_VISION.md](PROJECT_VISION.md) – identita, cíle, hranice, priority.
- [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) – schválený staWEBsity Editorial, obě prostředí a exporty.
- [BRAND_IDENTITY.md](BRAND_IDENTITY.md) – vnější identita a koordinace společných značkových aktiv.
- [MARKETING_STRATEGY.md](MARKETING_STRATEGY.md) – rámec marketingu a komunikace; návrhy kampaní nejsou automaticky schváleny.
- [CONTENT_STANDARD.md](CONTENT_STANDARD.md) – odborné zdroje, revize, licence, články.
- [TASK_REGISTRY.md](TASK_REGISTRY.md) – odkazy na jediný živý registr Issues a PR.
- [INTEGRATION_PROTOCOL.md](INTEGRATION_PROTOCOL.md) – závazný přenos změn.
- [AGENTS.md hlavní](../../AGENTS.md) a [AGENTS.md testing](https://github.com/DNLNVK/stawebsity_testing/blob/main/AGENTS.md) – lokální technická pravidla; neztratit je při přenosu.
- [DECISION_LOG.md](DECISION_LOG.md) – referenční historie schválení.
- [FUTURE_IDEAS.md](FUTURE_IDEAS.md) – nezávazné náměty, nikoli autorizace implementace.

Při rozporu závazných dokumentů zastav a vyžádej rozhodnutí uživatele; bez načtení nezapisuj. Změny koncepce pouze po schválení uživatelem a evidenci rozhodnutí. staWEBsity nemá oficiální slogan; „Mezi školou a stavbou“ je interní filozofie. Tento dokument řídí vývoj a priority, nikoli automatické nasazení.

## Vnější identita a marketing
Odpovídá chat Vizuální identita – staWEBsity. Práce je dokumentační a kreativní nadstavbou stávající koncepce, nemění vývojové priority ani UI/UX kompetence. Využívá společný registr Issues; závazné výsledky schvaluje uživatel a zaznamenávají se v DECISION_LOG. Všechny chaty načítají relevantní nové dokumenty při práci se značkou, veřejnými texty či společnými aktivy. Bez samovolného nasazení nebo zveřejnění.

## Roadmapa
00 Infrastruktura, koordinace a testy (průběžně).
01 Academy: dokončit ověřenou databázi TP00, výuku, testy, Nauč mě to a závěrečnou zkoušku. Centrální data se stabilními ID, zdroji, účinností a historií změn; při aktualizaci analyzovat rozdíly a všechny závislé výklady.
02 Stavební zákon: vyhledávání, paragrafy, zdroje, účinnost a změny.
03 Kalkulačky: plochy, objemy, zemní práce, převody, materiály, PDF.
04 Integrace schváleného vizuálu a společných komponent.
05 Stabilizace, kompletní testy a výslovně schválené vydání v1.00.00.
06 Encyklopedie, vysvětlení stavebních technologií (nikoli předepisování technologických postupů) a oprávněně použitelné detaily.
07 Účty, ukládání a případně nativní aplikace.
Priority 01–03 určují pořadí dokončování, nikoli zákaz paralelního vývoje. 06–07 jsou náměty, nikoli autorizace implementace. Stav dokončení vždy ověřit v kódu a Issues; zde se nepředpokládá.

## Povinný postup každého chatu
0. Použij kompetenční bránu [CHAT_RESPONSIBILITIES](CHAT_RESPONSIBILITIES.md). Požadavek mimo vlastní roli neprováděj; uveď přesný odpovědný chat a konkrétní předání. Při nejasnosti koordinuj s Overview. Žádná role nemění potřebná schválení ani integrační pravidla.
1. Načti tento dokument, AGENTS.md cílového repozitáře, [NAME_MIGRATION.md](NAME_MIGRATION.md) po dobu otevřeného NAME-01, všechny relevantní závazné dokumenty, aktuální HEAD, verzi, otevřené Issues a PR v obou repozitářích. Pokud nelze ověřit, nezapisuj.
2. Vymez úkol, soubory, závislosti a akceptační kritéria. Založ Issue [IN PROGRESS] v cílovém repozitáři s vlastníkem (chat/modul), výchozím SHA a rozsahem. Odkazuj na související Issues druhého repozitáře. Issues jsou jediný živý registr, nikoli duplicitní tabulka. TASK_REGISTRY.md je pouze rozcestník.
3. Znovu prověř překryvy. Při kolizi koordinuj, nepřepisuj cizí práci. Registr je kooperativní, ne automatický zámek.
4. Pracuj z aktuálního základu, ideálně v samostatné větvi. Zachovej nesouvisející změny. Koncepční chat bez výslovného zadání neimplementuje.
5. Ověř funkčnost, obsah, mobilní i desktopové UX a regresní testy. Nové funkce mají nové testy. Nezaměňuj neprovedený test za úspěch.
6. Před zápisem znovu načti HEAD a Issues; při změně základu integruj rozdíl a opakuj testy. Žádný force push; používej ochranu proti souběžnému přepsání (expected SHA nebo PR s kontrolou aktuálního základu). Při nemožnosti bezpečného zápisu zastav.
7. Zvyš aplikační verzi pouze při vydání změny aplikace: testing v0.0.XXXtst, hlavní vývoj v0.XX.XX, ostrá v1.XX.XX až po schválení. Odvoď číslo z aktuální verze; sjednoť zobrazení a existující changelog/archiv.
8. Ověř zápis a nasazení, pokud je součástí úkolu. Do Issue zapiš SHA, verzi, testy, neověřené části a další krok. Uzavři až po splnění kritérií.
9. Změny koncepce a schválená rozhodnutí zaznamenej zde nebo v navazujícím dokumentu s datem a odkazem na schválení. Náměty odděluj od závazných rozhodnutí.

## Přenos testing → hlavní / ostrá
Závazný [INTEGRATION_PROTOCOL.md](INTEGRATION_PROTOCOL.md) obsahuje původní úplný postup A–F, beze změny procesu.

## Kvalita a design
Ověřené zdroje, dvojí kontrola odborného obsahu a výpočtů; žádné domýšlení, nepublikovat ČSN. U právních informací uvádět účinnost a zdroj. Bez ověření neoznačovat za správné. Nezavádět simulace ani poradce bez změny koncepce.
Mobile-first, čisté světlé UI, antracitový text, IQ zelený akcent, jemná technická skica s plynulým fade, jednotná navigace a komponenty. Respektuj detailní standardy UI-GEO, UI-PDF, CALC-NUM a UI-INT v AGENTS.md testovacího repozitáře; neztrácej je při integraci. Desetinná čárka, plná vnitřní přesnost, testy krajních hodnot, export odpovídá výpočtu.
## Registr
GitHub Issues v obou repozitářích: PLANNED, IN PROGRESS, BLOCKED, TESTING, READY FOR INTEGRATION, DONE. ID je repo#číslo. Nezveřejňuj citlivá data. Neuzavírej cizí úkoly. Neuloženou práci jiných chatů nelze automaticky zjistit.
## Rozhodnutí
2026-12-22: GOV-03 (#33) – vlastník zadal efektivní práci a šetrné využívání limitů ChatGPT ve všech rolích, včetně přednostního využití schváleného přímého napojení agenta na služby a stránky. Bez oslabení kvality, bezpečnosti nebo povinných kontrol.
2026-12-21: NAME-01 (#32) – vlastník výslovně zadal bezpečné dokončení přejmenování ve všech oblastech, prováděné odpovědnými chaty při nejbližší vlastní práci. Podrobnosti a hranice v NAME_MIGRATION.md. Bez změny podmínek vydání, technické kompatibility nebo priorit.
2026-12-21: na výslovné zadání vlastníka je Overview generálním chatem a projektovým manažerem; kompetence, hranice, povinné přesměrování a předávání upravuje CHAT_RESPONSIBILITIES (GOV-01, #30). Identifikátory repozitářů aktualizovány dle potvrzeného přejmenování. Bez změny aplikace, architektury či priorit.
2026-12-14: centrální plán v hlavním repozitáři; existující Issues jako živý registr; selektivní integrace se schválením. Detailní členění bylo schváleno a zavedeno v rev. 2; viz DECISION_LOG. Technologické postupy jako realizační návody jsou zamítnuty, vysvětlení technologií zůstává.
