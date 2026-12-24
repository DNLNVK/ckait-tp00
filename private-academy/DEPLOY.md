# Nasazení chráněné staWEBsity Academy

Sestavení bere Academy z kořene hlavního repozitáře. Worker zveřejňuje přihlašovací formulář a vyžaduje ověřenou relaci pro studijní soubory a API. Soukromá distribuce vynechává service worker a manifest, aby offline cache neposkytovala chráněné soubory po odhlášení. Studijní rozhraní v této distribuci obsahuje pouze Academy a její přihlášení.

1. Pro test integračního kandidáta použij oddělený Worker a testovací D1. Nastav proměnné přihlášení podle README v provozním nastavení Workeru.
2. Z kořene repozitáře spusť `node private-academy/prepare-deploy.mjs` s proměnnou `BUILD_IQ_D1_DATABASE_ID` nastavenou na příslušnou databázi.
3. Nasaď příkazem `npx --yes wrangler@4.175.0 deploy --config private-academy/wrangler.jsonc`. Pro integrační smoke test použij parametr `--name` s názvem odděleného Workeru. Náhledové adresy jsou vypnuté.
4. Ověř v odhlášeném okně ochranu `/academy/`, `/academy/academy.json` a `/api/progress`. Poté ověř přihlášení, načtení existujícího profilu a jeho aktualizaci na dalším zařízení.
5. Při přechodu zachovej produkční D1 s již uloženým pokrokem a otestuj přístup z cílové adresy. Existující lokální data na jiné doméně lze přenést ručním exportem a obnovou profilu. Před obnovou si ověř, kterou historii chceš převzít.
6. Zkontroluj veřejné kopie Academy včetně GitHub Pages a zdrojových souborů. Zpřístupnění soukromého Workeru a stažení veřejných kopií koordinuj s vydáním.

Návrat proveď obnovením předchozího chráněného nasazení Workeru a revertem integračního PR. Databázi ponech ve verzi se sloupci `slot`, `revision` a `profile`. Veřejnou verzi nepoužívej jako náhradní cestu k soukromému obsahu.


## Příprava ostré sestavy staWEBsity

Spusť `node private-academy/prepare-deploy.mjs --production` s identifikátorem produkční databáze v `BUILD_IQ_D1_DATABASE_ID`. Vygenerovaný soubor `wrangler.jsonc` cílí na `stawebsity-academy` a databázi `buildiq-academy-production`. Produkční režim nemá veřejnou adresu workers.dev ani náhledové adresy.

Před prvním nasazením ověř shodu revize s úkolem vydání #15. Na samostatném Workeru nastav produkční přihlášení podle README. Pro ověření před vydáním použij schválenou chráněnou adresu. Veřejnou doménu připoj až po schválení vydání. Pro ostré nasazení používej vygenerovaný soubor a nepřepisuj cílové jméno parametrem `--name`.
