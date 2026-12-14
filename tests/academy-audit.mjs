import fs from 'node:fs';import assert from 'node:assert/strict';import vm from 'node:vm';
import {questionFingerprint,chapterFingerprint} from './content-fingerprint.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const bank=JSON.parse(read('questions.json')),review=JSON.parse(read('reviewed-questions.json')),lectures=vm.runInNewContext(read('lectures.js')+';lectureData');
const ids=new Set(bank.map(x=>x.id));assert.equal(ids.size,bank.length);assert.equal(Object.keys(review).length,bank.length);
const officialPsIds=new Set(JSON.parse(read('reviews/official-ps-2026-11-25.json')).map(x=>x.id));
assert.deepEqual(bank.filter(q=>!officialPsIds.has(q.id)).map(q=>q.id),[],'Study bank must stay within the official Pozemní stavby set');
assert.deepEqual([...officialPsIds].filter(id=>!ids.has(id)),[],'Every official Pozemní stavby question must be in the study bank');
const answer=(a,i,label)=>{assert.ok(Array.isArray(a)&&a.length>=2,label);assert.ok(a.every(x=>typeof x==='string'&&x.trim()),label);assert.ok(Number.isInteger(i)&&i>=0&&i<a.length,label);assert.equal(new Set(a.map(x=>x.trim().toLowerCase())).size,a.length,label)};
for(const c of bank){assert.ok(c.q.trim()&&c.a.trim(),c.id);const r=review[c.id];assert.ok(r,c.id);if(r.kind==='reference'){assert.equal(r.options.length,0,c.id);assert.ok(r.reason,c.id)}else{assert.ok([2,4].includes(r.options.length),c.id);answer(r.options,0,c.id)}}
const covered=new Set();let blocks=0,exams=0;
for(const l of lectures){assert.ok(l.blocks.length&&l.exam.length,l.code);for(const b of l.blocks){blocks++;for(const id of b.ids){assert.ok(ids.has(id),id);covered.add(id)}answer(b.check.a,b.check.correct,l.code+' / '+b.title)}for(const e of l.exam){exams++;answer(e.a,e.correct,l.code+' / '+e.q);assert.ok(Number.isInteger(e.block)&&l.blocks[e.block],l.code+' missing block: '+e.q);if(e.id){assert.ok(ids.has(e.id),e.id);assert.notEqual(review[e.id].kind,'reference',e.id)}}}
assert.equal(covered.size,ids.size);
for(const p of ['app.js','learning.js','adaptive.js','exam.js','sw.js','lectures.js'])new vm.Script(read(p),{filename:p});
console.log('PASS: '+bank.length+' questions, '+lectures.length+' chapters, '+blocks+' blocks, '+exams+' exam items; full ID coverage and JS syntax');

const notes = vm.runInNewContext(read('legal-review.js') + ';legalReviewNotes');
const iso = '\\d{4}-\\d{2}-\\d{2}';
const checkedOn = new RegExp('^' + iso + '$');
const period = new RegExp('^(?:' + iso + '(?: až ' + iso + ')?|aktuální znění verze \\d+ k ' + iso + ')$');
for (const [id, note] of Object.entries(notes)) {
  assert.ok(ids.has(id), id);
  assert.ok(['difference', 'qualification', 'blocked'].includes(note.status), id);
  for (const field of ['reference', 'checked', 'source', 'note']) {
    assert.ok(typeof note[field] === 'string' && note[field].trim(), id + ' ' + field);
  }
  assert.ok(checkedOn.test(note.checked), id + ' review date');
  if (note.effective !== undefined) assert.ok(period.test(note.effective), id + ' legal period');
  if (note.status === 'difference') assert.ok(note.exam && note.law, id + ' missing comparison');
  assert.equal(new URL(note.source).protocol, 'https:', id + ' source');
}
console.log('PASS: legal review notes with checked date and optional documented legal period');

const fc=vm.runInNewContext(read('flashcards.js')+';({flashcardOverrides,flashcardContent})');for(const [id,v] of Object.entries(fc.flashcardOverrides)){assert.ok(ids.has(id),id);assert.ok(Array.isArray(v)&&v.length===2&&v.some(x=>typeof x==='string'&&x.trim()));assert.ok(v.every(x=>x===null||typeof x==='string'&&x.trim()))}for(const c of bank){const v=fc.flashcardContent(c,review[c.id]);assert.ok(v.front.trim()&&v.back.trim(),c.id)}assert.equal(fc.flashcardContent(bank.find(c=>c.id==='K5'),review.K5).front,'Jsou cenové údaje součástí obsahu katastru nemovitostí?');console.log('PASS: '+Object.keys(fc.flashcardOverrides).length+' independent flashcard overrides; all cards renderable');

for(const c of bank){if(review[c.id].kind==='reference')continue;const v=fc.flashcardContent(c,review[c.id]);assert.ok(v.front.trim().endsWith('?'),c.id+' incomplete prompt');assert.ok(!/kter[ýáéou].*z (?:uveden|následuj)/i.test(v.front),c.id+' depends on options')}
const ledger=JSON.parse(read('content-review.json'));assert.equal(ledger.schema,1);
let pending=0,total=0;
for(const [group,keys] of [[ledger.questions,bank.map(c=>c.id)],[ledger.chapters,lectures.map(c=>c.code)]]){
 assert.equal(Object.keys(group).length,keys.length);for(const id of keys){total++;const row=group[id];assert.ok(row,id);for(const k of ['pass1','pass2']){const p=row[k];if(p===null)continue;assert.ok(['accepted','blocked'].includes(p.status),id);for(const field of ['document','locator','source','version','checked','findings'])assert.ok(typeof p[field]==='string'&&p[field].trim(),id+' '+field);assert.match(p.checked,/^\d{4}-\d{2}-\d{2}$/)}if(row.pass1?.status!=='accepted'||row.pass2?.status!=='accepted')pending++;if(row.pass2?.status==='accepted')assert.equal(row.pass1?.status,'accepted',id)}
}
const eligible=vm.runInNewContext(read('exam.js')+';exEligible',{reviewedQuestions:review,legalReviewNotes:notes});
for(const [id,row] of Object.entries(ledger.questions)){
 if(row.pass2?.status!=='blocked')continue;
 assert.equal(notes[id]?.status,'blocked',id+' missing unresolved-source notice');
 assert.equal(eligible(id),false,id+' must stay out of the scored simulation');
}
console.log('Content review documentation: '+(total-pending)+' / '+total+' two-pass accepted');
if(process.env.ACADEMY_RELEASE==='1')assert.equal(pending,0,'Academy 1.0 blocked: unfinished two-pass content review');

const grade=vm.runInNewContext(read('exam.js')+';exGrade');for(let g=0;g<=20;g++)for(let s=0;s<=10;s++){const expected=g<=10||s<=5?0:g>=16&&s>=8?2:1;assert.equal(grade(g,s).overall,expected)}console.log('PASS: all 231 exam score combinations');

const html=read('index.html'),worker=read('sw.js');const v=html.match(/name="buildiq-version" content="(\d+\.\d+\.\d+)"/)[1];assert.equal(worker.match(/const VERSION='(\d+\.\d+\.\d+)'/)[1],v);assert.ok(html.includes('id="appVersion">v'+v));for(const m of html.matchAll(/(?:src|href)="([^"?]+)\?v=(\d+\.\d+\.\d+)"/g))assert.equal(m[2],v,m[1]);assert.ok(worker.includes("type==='ACTIVATE'"));console.log('PASS: consistent PWA version '+v);

for(const ch of lectures){if(ledger.chapters[ch.code]?.pass2?.status!=='accepted')continue;for(const b of ch.blocks){assert.ok(b.sourceNotes?.length,ch.code+' missing block sources');for(const id of b.ids){assert.equal(ledger.questions[id]?.pass2?.status,'accepted',id);const ex=ch.exam.filter(e=>e.id===id);assert.ok(ex.length,id+' missing exam item');for(const e of ex)assert.equal(e.a[e.correct],review[id].options[0],id+' key mismatch')}}}console.log('PASS: reviewed chapter evidence and answer consistency');

for(const c of bank){const row=ledger.questions[c.id];if(row.pass2?.status!=='accepted')continue;if(c.topic==='D'||row.contentSha256){assert.equal(row.contentSha256,questionFingerprint(c,review[c.id],fc.flashcardContent(c,review[c.id]),lectures,notes[c.id]),c.id+' changed after content review; repeat both passes');assert.equal(review[c.id].sourceCompared,'2026-11-25',c.id+' missing edition comparison')}}
for(const ch of lectures){const row=ledger.chapters[ch.code];if(row.pass2?.status==='accepted'&&(ch.topic==='D'||row.contentSha256))assert.equal(row.contentSha256,chapterFingerprint(ch),ch.code+' changed after chapter review; repeat both passes')}
console.log('PASS: accepted D reviews bound to current questions, cards, explanations and chapters');

