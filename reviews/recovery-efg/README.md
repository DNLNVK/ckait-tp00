# Obnova E/F/G, E2 a K24 ze 3. prosince

`proposal.json` je samostatný návrh změn proti právě dostupnému V47. Není to původní ztracený report, kompletní nová revize ani schválení aktuálního snapshotu. `build-proposal.cjs` pouze vytvořil tento návrh; nemění runtime. Nespouštět jej znovu po aplikaci návrhu, protože by se tím přepsaly původní hodnoty `before`.

## Kontrakt aplikace

- `questions[].after.study` nahradí pouze odpovídající položku reviewed-questions.json.
- `after.card` je explicitní dvojice otázka/odpověď pro dané ID v flashcards.js.
- `after.exam[].value` nahrazuje pouze stejné ID v uvedené kapitole lectures.js. Obsahuje individuální právní feedback, nikoli generickou odpověď pro celý blok.
- `after.bankSource`, pokud uveden, navrhuje opravu pouze bibliografické reference `src`. Původní zadání a odpověď v questions.json se tím nenahrazují.
- `blocks[]` uvádí kapitolu, index bloku a cestu k jedinému poli. Vždy nejprve porovnat aktuální hodnotu s `before`, jinak aplikaci zastavit a vyřešit souběžnou změnu.
- Zachovat všechny ostatní otázky, bloky, poznámky, pomocné funkce a všechny soubory mimo vymezená pole.
- K24 musí zachovat status `difference`, odlišný originální klíč a vyloučení ze simulace. Studijní znění se opravuje podle § 12 odst. 2; to nesmí zrušit původ zaznamenaného rozdílu.
- Nově vyjasněné rozdíly původních otázek G8, G9, G29, G32 apod. vyžadují při integraci vlastní pravdivou poznámku v revizním procesu. Nesmí se automaticky prohlásit nová shoda s původním klíčem jen proto, že je studijní znění opraveno.

## Co je doložené a co chybí

Přesné věcné změny mají zákonný URL a locator. Jejich právní čtení proběhlo 3. prosince v původní relaci; hostitelem čitelných úplných zákonných textů byly Zákony pro lidi. Neprohlašujeme, že byly čitelné celé předpisy v e-Sbírce. Přesná oprava E2 byla navržena kolegou LMR a nezávisle přijata tímto recenzentem po přečtení § 73 a § 67 odst. 3. Přesnou opravu K24 nezávisle přijal také d_review_first. Tato historická přijetí nejsou novými hashi ani novým schválením všech dnešních dat.

Úprava příkladu E2 a nové propojené formulace kapitol jsou dnešní rekonstrukce pro konzistenci s věcnými závěry. Je třeba je při integraci zkontrolovat. V47 již obsahuje správný výklad K24 v kapitole K3 a omezení G40 na národní režim; tyto bloky nejsou zbytečně nahrazovány.

B/C/K: rozpracovaný druhý průchod zahrnoval čtení všech 112 studijních otázek, všech alternativ, karet a 11 kapitol včetně kontrol a příkladů. Neproběhlo úplné nezávislé dokončení všech zkouškových otázek a primárních zdrojů. Původní částečný report měl 0 celých otázek a 0 celých kapitol finálně přijatých. Původní hashe nejsou dostupné a nebyly rekonstruovány.

F17: návrh explicitně uvést na kartě NV 278/2008 Sb. podle § 73a živnostenského zákona zůstal bez tohoto druhého nezávislého ověření; není součástí aplikovatelných změn.

Právní stav je 3. prosince 2026. Budoucí změny nejsou tímto automaticky schváleny pro rok 2027. Detailní unijní F-gas prahy nebyly v původní relaci čitelné; není dovoleno jejich ověření domýšlet.
