const legalReviewNotes={
  "A9": {
    "status": "difference",
    "checked": "2026-12-02",
    "effective": "2026-12-01",
    "reference": "§ 5 odst. 4 zákona č. 283/2021 Sb.",
    "source": "https://e-sbirka.gov.cz/sb/2021/283?odkazId=215247737&predmetneDatum=2026-11-30",
    "exam": "Hlavní stavba určuje účel, druh stavby a příslušnost stavebního úřadu.",
    "law": "Znění označené e-Sbírkou jako účinné od 1. 12. 2026 vymezuje hlavní stavbu podle účelu výstavby souboru.",
    "note": "Rozdíl mezi časovými zněními; další datum účinnosti této konkrétní změny ještě není ověřeno."
  }
};
const legalEdition='2026-11-25';
function legalNote(id){const n=legalReviewNotes[id];if(!n)return '';return '<aside class="legal-note"><strong>Rozdíl mezi podkladem ČKAIT a účinným zněním</strong><p><b>ČKAIT ('+esc(legalEdition)+'):</b> '+esc(n.exam)+'</p><p><b>Legislativa ('+esc(n.effective)+'):</b> '+esc(n.law)+'</p><p>'+esc(n.note)+'</p><small>'+esc(n.reference)+' · kontrola '+esc(n.checked)+'</small><p><a href="'+esc(n.source)+'" target="_blank" rel="noopener">Ověřit v e-Sbírce</a></p></aside>'}
function legalReviewOverview(){let all=bank.map(c=>({c,r:reviewedQuestions[c.id],n:legalReviewNotes[c.id]}));let compared=all.filter(x=>x.r?.sourceCompared===legalEdition).length;view('<div class="pagehead"><span class="eyebrow">ODBORNÁ REVIZE</span><h2>ČKAIT a legislativa</h2><p>Testy hodnotí podle studijního klíče, nikoli podle samostatné právní poznámky. Nepřítomnost poznámky neznamená soulad s právem.</p></div><section><p>'+compared+' / '+all.length+' otázek označeno jako porovnané s vydáním ČKAIT. Samostatná právní kontrola: '+all.filter(x=>x.n).length+' / '+all.length+'.</p><p>Revize právní účinnosti je nedokončená.</p><label>Filtrovat <select id="legalFilter"><option value="difference">Zjištěné rozdíly</option><option value="pending">Právně neověřené</option><option value="all">Všechny</option></select></label><div id="legalRows"></div></section>');const draw=()=>{let mode=$('legalFilter').value;let rows=all.filter(x=>mode==='all'||(mode==='difference'?!!x.n:!x.n));$('legalRows').innerHTML=rows.map(({c,r,n})=>'<details class="source"><summary>'+esc(c.id+' · '+(r?.q||c.q))+'</summary><p><b>Studijní klíč:</b> '+esc(r?.options?.[0]||c.a)+'</p><small>'+esc(c.src||'')+' · '+(n?'Rozdíl zaznamenán':'Právní kontrola dosud neprovedena')+'</small>'+legalNote(c.id)+'</details>').join('')||'<p>Žádné položky.</p>'};$('legalFilter').onchange=draw;draw()}
