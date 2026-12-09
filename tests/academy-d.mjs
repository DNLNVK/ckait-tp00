import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {questionFingerprint,chapterFingerprint} from './content-fingerprint.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const bank=JSON.parse(read('questions.json'));
const reviewedQuestions=JSON.parse(read('reviewed-questions.json'));
const lectures=vm.runInNewContext(read('lectures.js')+';lectureData').filter(x=>x.topic==='D');
const {flashcardContent}=vm.runInNewContext(read('flashcards.js')+';({flashcardContent})');
const notes=vm.runInNewContext(read('legal-review.js')+';legalReviewNotes');
const byId=id=>bank.find(x=>x.id===id);
const cards=bank.filter(x=>x.topic==='D');
assert.equal(cards.length,44);
assert.equal(lectures.length,5);
for(const c of cards){
 const r=reviewedQuestions[c.id],items=lectures.flatMap(x=>x.exam).filter(x=>x.id===c.id);
 assert.equal(items.length,1,c.id+' has one chapter assessment');
 assert.equal(items[0].a[items[0].correct],r.options[0],c.id+' chapter key drift');
 if(r.q)assert.equal(items[0].q,r.q,c.id+' chapter prompt drift');
}
const front=id=>flashcardContent(byId(id),reviewedQuestions[id]).front;
const back=id=>flashcardContent(byId(id),reviewedQuestions[id]).back;
assert.match(front('D11'),/smluvním převodu/);
assert.match(front('D12'),/výjimku.*právo stavby/);
assert.doesNotMatch(back('D14'),/vichřic|povod/);
assert.match(back('D23'),/mohl při dostatečné péči zjistit/);
assert.match(front('D28'),/§ 2924/);
assert.doesNotMatch(front('D28'),/vodovodu/);
assert.match(front('D33'),/pozemku.*nestanoví.*jinak/);
assert.match(front('D37'),/řádném a mimořádném/);
assert.doesNotMatch(front('D37'),/uvedených podmínek/);
assert.match(back('D37'),/další zákonné předpoklady/);
assert.match(front('D38'),/vlastním pozemku/);
assert.match(front('D40'),/zavinění/);
assert.match(front('D43'),/právnická osoba/);
assert.match(front('D44'),/fyzické osobě/);
assert.match(back('D44'),/jeden rok až deset let/);
assert.ok(lectures.find(x=>x.code==='D5').blocks.some(b=>b.ids.includes('D44')));
assert.equal(notes.D28.status,'difference');
assert.equal(notes.D41.status,'difference');
assert.equal(notes.D44.status,'qualification');
assert.match(lectures.flatMap(x=>x.exam).find(x=>x.id==='D34').why,/1262/);
console.log('PASS: all 44 D assessment keys and adapted prompts; standalone flashcards and legal qualifications');

const allLectures=vm.runInNewContext(read('lectures.js')+';lectureData');
const d5Index=allLectures.findIndex(x=>x.code==='D5');
const followingChapter=allLectures[d5Index+1];
const followingRevision={[followingChapter.code]:followingChapter.masteryRevision||0};
const learningContext={lectureData:allLectures,profile:{
 masteredLectures:[d5Index,d5Index+1],lectureVersions:{...followingRevision}
}};
vm.createContext(learningContext);
vm.runInContext(read('learning.js')+';globalThis.learningApi={mastered,chapterUnlocked}',learningContext);
assert.ok(!learningContext.learningApi.mastered().includes(d5Index),'old D5 completion does not cover new D44');
assert.ok(learningContext.learningApi.mastered().includes(d5Index+1),'other completed chapters remain completed');
assert.ok(learningContext.learningApi.chapterUnlocked(d5Index+1),'later learning remains accessible');
learningContext.profile.lectureVersions.D5=allLectures[d5Index].masteryRevision;
assert.ok(learningContext.learningApi.mastered().includes(d5Index),'completing current D5 restores mastery');
learningContext.profile={masteredLectures:[]};
assert.equal(learningContext.learningApi.chapterUnlocked(1),false,'new users still need to complete the first chapter');
console.log('PASS: expanded D5 requires current mastery without deleting history or locking later chapters');

const c=byId('D44'),material=flashcardContent(c,reviewedQuestions.D44);
const accepted=questionFingerprint(c,reviewedQuestions.D44,material,allLectures,notes.D44);
assert.notEqual(accepted,questionFingerprint(c,{...reviewedQuestions.D44,options:['Jiný klíč',...reviewedQuestions.D44.options.slice(1)]},material,allLectures,notes.D44));
assert.notEqual(accepted,questionFingerprint(c,reviewedQuestions.D44,{...material,back:'Jiná odpověď'},allLectures,notes.D44));
const changed=JSON.parse(JSON.stringify(allLectures));changed[d5Index].blocks[2].check.why+=' Změna právního výkladu.';
assert.notEqual(accepted,questionFingerprint(c,reviewedQuestions.D44,material,changed,notes.D44));
assert.notEqual(chapterFingerprint(allLectures[d5Index]),chapterFingerprint(changed[d5Index]));
console.log('PASS: content changes invalidate the question and chapter review fingerprints');

const recorded=[];
const profile={history:[]};
const context={bank,reviewedQuestions,legalReviewNotes:notes,reviewedPool:()=>bank,shuffle:a=>[...a],
 profile,adState:()=>({}),adApply:(_,id)=>recorded.push(id),save:()=>{},safeWrite:()=>{},
 clearInterval:()=>{},timer:null,view:()=>{},esc:x=>x,legalNote:()=>'',adExplanation:()=>'',
 $:()=>({}),Date};
vm.createContext(context);
vm.runInContext(read('exam.js')+';globalThis.api={exPools,exCurrent,exFinish,activate:d=>exActive=d}',context);
const {api}=context;
const current=id=>({id,q:reviewedQuestions[id].q||byId(id).q,choices:reviewedQuestions[id].options.slice(0,3),right:0,src:byId(id).src});
assert.ok(api.exCurrent(current('D11')));
assert.equal(api.exCurrent({...current('D11'),q:'Jak se nabývá vlastnictví k nemovitosti?'}),false,'changed prompt with same key');
assert.equal(api.exCurrent({...current('D11'),choices:[reviewedQuestions.D11.options[0],'Odstraněná možnost','Jiná možnost']}),false,'obsolete distractors');
assert.equal(api.exCurrent(current('D28')),false,'excluded question even if its key still matches');
assert.ok(!api.exPools().flat().some(c=>c.id==='D28'));
notes.D11={status:'difference'};
assert.equal(api.exCurrent(current('D11')),false,'new legal difference on a resumed exam');
assert.ok(!api.exPools().flat().some(c=>c.id==='D11'));
delete notes.D11;

const deck=api.exPools().flat().slice(0,30).map(c=>current(c.id));
deck[0]=current('D28');
deck[1]={...current('D11'),q:'Staré zadání se stejnou správnou odpovědí'};
deck[2]=current('D12');
api.activate({id:'stale-exam-regression',start:Date.now(),deck,answers:Array(30).fill(0)});
api.exFinish('submit');
assert.ok(!recorded.includes('D28'),'excluded answer must not update adaptive learning');
assert.ok(!recorded.includes('D11'),'changed question must not update adaptive learning');
assert.ok(recorded.includes('D12'),'unchanged answer still updates adaptive learning');
assert.equal(profile.history.length,1,'original submission is retained in history');
console.log('PASS: resumed simulations detect changed prompts/options and exclusions; adaptive progress skips obsolete items');
