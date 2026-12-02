/* Independent learning wording. Null means use the current reviewed question/answer. */
const flashcardOverrides={
  "K1": [
    "Jak je v katastrálním zákoně vymezen pozemek?",
    "Část zemského povrchu oddělená od sousedních částí hranicemi stanovenými zákonem."
  ],
  "K2": [
    "Jaké znaky musí mít budova podle katastrálního zákona?",
    null
  ],
  "K3": [
    "Je trvalá stavba podle občanského zákoníku zpravidla součástí pozemku?",
    "Ano, pokud se neuplatní zákonná výjimka."
  ],
  "K4": [
    "Jaké nemovité věci a právo stavby se evidují v katastru?",
    null
  ],
  "K5": [
    "Jsou cenové údaje součástí obsahu katastru nemovitostí?",
    "Ano, katastr obsahuje také cenové údaje."
  ],
  "K6": [
    "V jaké podobě mohou být písemnosti pro zápis práv do katastru?",
    "V listinné nebo elektronické podobě."
  ],
  "K7": [
    "Ke kterému okamžiku nastávají právní účinky povoleného zápisu do katastru?",
    null
  ],
  "K8": [
    "Kdo je účastníkem vkladového řízení?",
    null
  ],
  "K9": [
    "Jaká ochranná lhůta musí uplynout před povolením vkladu?",
    "Nejméně 20 dnů od odeslání informace o vyznačení plomby."
  ],
  "K10": [
    "Jaké opravné prostředky lze použít proti rozhodnutí o povolení vkladu?",
    null
  ],
  "K11": [
    "Jak se lze bránit proti zamítnutí vkladu a v jaké lhůtě?",
    null
  ],
  "K12": [
    "Co je geometrický plán a k čemu slouží?",
    null
  ],
  "K13": [
    "Kdy musí být geometrický plán součástí listiny pro zápis do katastru?",
    null
  ],
  "K14": [
    "Jaká práva se zapisují do katastru záznamem?",
    null
  ],
  "K15": [
    "K čemu slouží poznámka v katastru nemovitostí?",
    null
  ],
  "K16": [
    "Jakými způsoby lze obnovit katastrální operát?",
    null
  ],
  "K17": [
    "Které katastrální údaje jsou závazné pro právní jednání?",
    null
  ],
  "K18": [
    "Je katastr nemovitostí veřejným seznamem?",
    "Ano, katastr je veřejný seznam. Pro některé údaje platí omezení poskytování."
  ],
  "K19": [
    "Které údaje nelze získat běžným nahlížením do katastru?",
    "Celorepublikový přehled vlastnictví, údaje ze sbírky listin a údaje o dosažených cenách nemovitostí."
  ],
  "K20": [
    "Za jaké podmínky lze získat údaje ze sbírky listin katastru nebo pozemkové knihy?",
    null
  ],
  "K21": [
    "Kdo může získat placený dálkový přístup k elektronickým údajům katastru?",
    null
  ],
  "K22": [
    "Jakou odbornou kvalifikaci vyžaduje výkon zeměměřických činností?",
    null
  ],
  "K23": [
    "Za jakých podmínek mohou zeměměřiči vstupovat na pozemky a do staveb?",
    null
  ],
  "K24": [
    "Které výsledky zeměměřických činností ve výstavbě vyžadují ověření autorizovaným zeměměřickým inženýrem?",
    null
  ],
  "K25": [
    "Kdo ověřuje výsledky zeměměřických činností vyhotovené katastrálními a zeměměřickými orgány při výkonu jejich působnosti?",
    null
  ],
  "K26": [
    "Kdo je autorizovaný zeměměřický inženýr?",
    null
  ],
  "K27": [
    "Pro ověřování jakých výsledků v oblasti výstavby a digitálních technických map uděluje ČKZ autorizaci?",
    null
  ],
  "D22": [
    "Odpovídá zhotovitel stavby za vady způsobené jeho subdodavateli?",
    "Ano, podle studijního klíče odpovídá i za vady způsobené subdodavateli."
  ],
  "E4": [
    "Zahrnuje předpokládaná hodnota veřejné zakázky DPH?",
    "Ne, předpokládaná hodnota se stanoví bez DPH."
  ],
  "F11": [
    "Jaký vztah musí mít podnikatel ke svému odpovědnému zástupci?",
    "Smluvní vztah."
  ],
  "H3": [
    "Je česká technická norma obecně závazná?",
    "Ne, ČSN není obecně závazná."
  ],
  "H8": [
    "Kdo zaručuje tvorbu, vydávání a distribuci ČSN a jejich změny či zrušení?",
    "Stát."
  ],
  "L17": [
    "Je stavba dálnice, silnice nebo místní komunikace součástí pozemku?",
    "Ne, stavba těchto komunikací není součástí pozemku."
  ],
  "L42": [
    "Vyžaduje připojení sousední nemovitosti ke komunikaci sjezdem nebo nájezdem povolení stavebního úřadu?",
    "Ne, podle studijního klíče se toto povolení nevyžaduje."
  ],
  "M1": [
    "Jsou vodovodní a kanalizační přípojky vodními díly?",
    "Ne, nepovažují se za vodní díla."
  ],
  "M2": [
    "Je pitná voda ve veřejném vodovodu součástí stavby vodovodu?",
    "Ne, pitná voda není součástí této stavby."
  ],
  "I26": [
    "Kdy lze při ručním bourání odstranit konstrukční prvek?",
    "Pouze pokud není zatížen."
  ],
  "J5": [
    null,
    "Ano, podle uvedeného studijního podkladu musí být šíření požáru na sousední stavby omezeno."
  ]
};
function flashcardContent(c,r){const v=flashcardOverrides[c.id];return {front:v?.[0]||r?.q||c.q,back:v?.[1]||r?.options?.[0]||c.a,adapted:!!v}}
