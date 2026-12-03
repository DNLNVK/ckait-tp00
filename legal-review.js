const legalReviewNotes={
  "A9": {
    "status": "difference",
    "checked": "2026-12-02",
    "effective": "2026-12-01",
    "reference": "§ 5 odst. 4 zákona č. 283/2021 Sb.",
    "source": "https://e-sbirka.gov.cz/sb/2021/283?odkazId=214785403",
    "exam": "Hlavní stavba určuje účel, druh stavby a příslušnost stavebního úřadu.",
    "law": "Znění označené e-Sbírkou jako účinné od 1. 12. 2026 vymezuje hlavní stavbu podle účelu výstavby souboru.",
    "note": "Rozdíl mezi časovými zněními; přesnou účinnost nové definice je třeba dále prověřit."
  },
  "K21": {
    "status": "qualification",
    "checked": "2026-12-03",
    "effective": "2024-07-01",
    "reference": "§ 11 odst. 2 a 5 vyhlášky č. 358/2013 Sb.",
    "source": "https://e-sbirka.gov.cz/sb/2013/358?odkazId=39359471",
    "exam": "Placený dálkový přístup může získat každý, kdo písemně požádá o jeho zřízení.",
    "law": "Při zřizování účtu se podává písemná žádost a prokazuje totožnost. Jednorázový výstup uhrazený online má výjimku z pravidel odstavců 2 až 4.",
    "note": "Zkušební klíč popisuje zřízení účtu, nikoli všechny způsoby poskytování údajů. ČÚZK nabízí také DPN."
  },
  "K24": {
    "status": "difference",
    "checked": "2026-12-03",
    "effective": "2026-11-01",
    "reference": "§ 12 odst. 2 zákona č. 200/1994 Sb.",
    "source": "https://e-sbirka.gov.cz/sb/1994/200?odkazId=214755589&zalozka=text",
    "exam": "Výčet končí geodetickou částí dokumentace skutečného provedení stavby.",
    "law": "Výčet nyní končí dokumentací zaměření prostorové polohy, rozměru a tvaru dokončené stavby nebo technologického zařízení stavby.",
    "note": "Rozdíl doložen již ve znění od 1. 11. 2026; stejné ustanovení je v konsolidaci od 3. 12. 2026. Uvedené datum označuje ověřené znění, nikoli nutně první účinnost změny. Zkouškový klíč zachován; položka vyřazena ze simulace."
  },
  "C4": {
    "status": "qualification",
    "checked": "2026-12-03",
    "effective": "2024-01-01",
    "reference": "§ 2 odst. 5 zákona č. 360/1992 Sb.",
    "source": "https://e-sbirka.gov.cz/sb/1992/360?odkazId=28057985",
    "exam": "Podnikající osoby musí zajistit výkon vybraných činností autorizovanými osobami.",
    "law": "Zákon stanoví tuto podmínku s výhradou případů, kdy sám upravuje jiný režim.",
    "note": "Například registrované osoby podle části šesté. Klíč zachován."
  },
  "C17": {
    "status": "qualification",
    "checked": "2026-12-03",
    "effective": "2024-01-01",
    "reference": "§ 13 odst. 3 zákona č. 360/1992 Sb.",
    "source": "https://e-sbirka.gov.cz/sb/1992/360?odkazId=28057985",
    "exam": "Podpis a otisk razítka nebo elektronické autorizační razítko s kvalifikovaným elektronickým podpisem.",
    "law": "Elektronický způsob vyžaduje i předepsané identifikační údaje a kvalifikované elektronické časové razítko.",
    "note": "Nejde o novou změnu, nýbrž o zkrácení zákonného požadavku v otázce ČKAIT."
  },
  "C29": {
    "status": "qualification",
    "checked": "2026-12-03",
    "effective": "2024-01-01",
    "reference": "§ 20 odst. 1 zákona č. 360/1992 Sb.",
    "source": "https://e-sbirka.gov.cz/sb/1992/360?odkazId=28057985",
    "exam": "Výčet čtyř disciplinárních opatření.",
    "law": "Ustanovení obsahuje podmínku, že nejde o trestný čin.",
    "note": "Maxima 300 000 Kč a tří let odpovídají aktuálnímu znění. Čl. XX novely č. 215/2026 Sb. mění od 1. 1. 2027 oznamovací povinnost v § 22, nikoli tento výčet."
  }
};
const legalEdition='2026-11-25';
function legalNote(id){const n=legalReviewNotes[id];if(!n)return '';return '<aside class="legal-note"><strong>'+ (n.status==='qualification'?'Upřesnění zkušebního podkladu':'Rozdíl mezi podkladem ČKAIT a účinným zněním')+'</strong><p><b>ČKAIT ('+esc(legalEdition)+'):</b> '+esc(n.exam)+'</p><p><b>Legislativa ('+esc(n.effective)+'):</b> '+esc(n.law)+'</p><p>'+esc(n.note)+'</p><small>'+esc(n.reference)+' · kontrola '+esc(n.checked)+'</small><p><a href="'+esc(n.source)+'" target="_blank" rel="noopener">Ověřit v e-Sbírce</a></p></aside>'}
function legalReviewOverview(){let all=bank.map(c=>({c,r:reviewedQuestions[c.id],n:legalReviewNotes[c.id]}));let compared=all.filter(x=>x.r?.sourceCompared===legalEdition).length;view('<div class="pagehead"><span class="eyebrow">ODBORNÁ REVIZE</span><h2>ČKAIT a legislativa</h2><p>Testy hodnotí podle studijního klíče, nikoli podle samostatné právní poznámky. Nepřítomnost poznámky neznamená soulad s právem.</p></div><section><p>'+compared+' / '+all.length+' otázek označeno jako porovnané s vydáním ČKAIT. Evidované poznámky: '+all.filter(x=>x.n).length+' / '+all.length+'.</p><p>Revize právní účinnosti je nedokončená.</p><label>Filtrovat <select id="legalFilter"><option value="difference">Zjištěné rozdíly</option><option value="qualification">Upřesnění</option><option value="pending">Bez evidované poznámky</option><option value="all">Všechny</option></select></label><div id="legalRows"></div></section>');const draw=()=>{let mode=$('legalFilter').value;let rows=all.filter(x=>mode==='all'||(mode==='pending'?!x.n:x.n?.status===mode));$('legalRows').innerHTML=rows.map(({c,r,n})=>'<details class="source"><summary>'+esc(c.id+' · '+(r?.q||c.q))+'</summary><p><b>Studijní klíč:</b> '+esc(r?.options?.[0]||c.a)+'</p><small>'+esc(c.src||'')+' · '+(n?(n.status==='qualification'?'Upřesnění':'Rozdíl zaznamenán'):'Bez evidované poznámky; stav kontroly viz evidence')+'</small>'+legalNote(c.id)+'</details>').join('')||'<p>Žádné položky.</p>'};$('legalFilter').onchange=draw;draw()}
