import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const code=fs.readFileSync(new URL('../adaptive.js',import.meta.url),'utf8');
const copy=x=>JSON.parse(JSON.stringify(x));
function boot(profile,{changed=false,loading=false}={}){
 const bank=[{id:'A87',q:'New canonical meaning?',a:'New answer',topic:'A'},{id:'A88',q:'Unchanged question?',a:'Answer',topic:'A'}];
 const reviewedQuestions={A87:{q:changed?'Further revised meaning?':'New canonical meaning?',options:['New answer','Wrong answer']},A88:{options:['Answer','Wrong answer']}};
 const context={profile,bank,reviewedQuestions,dataStatus:loading?'loading':'ready',lectureData:[],legalReviewNotes:{},flashcardContent:(c,r)=>({front:r.q||c.q,back:r.options[0]}),chapterCode:i=>'A'+i,contentMigrationMessage:'',save:()=>{},Date};
 vm.createContext(context);vm.runInContext(code+';globalThis.api={adState,adRecord,adSignature,adHistoryCurrent,adHistorySnapshot}',context);return context;
}
const history=[{ids:['A87'],wrong:[],date:'2026-12-01T10:00:00Z',revision:2,score:100}];
const profile={history:copy(history),lectureResults:[{errors:[{id:'A87'}]}],lectureConcepts:{'A1:0':{right:4,wrong:1}},adaptive:{version:1,minutes:45,target:'2027-09-01',items:{A87:{right:9,wrong:0,streak:5,due:9999999999999,last:1}},days:{'2026-12-01':{answers:9,correct:9,chapters:1}}}};
let ctx=boot(profile,{loading:true});assert.ok(ctx.api.adState().items.A87,'loading must not invalidate stored progress');
ctx.dataStatus='ready';assert.equal(Object.keys(ctx.api.adState().items).length,0,'legacy A87 must not become mastery of reindexed A87');
assert.deepEqual(profile.history,history,'history retained');assert.equal(profile.lectureResults.length,1);assert.equal(profile.adaptive.minutes,45);assert.equal(profile.adaptive.days['2026-12-01'].answers,9);assert.equal(Object.keys(profile.lectureConcepts).length,0);
assert.equal(ctx.api.adHistoryCurrent(history[0],'A87'),false,'legacy history is not current question progress');
ctx.api.adRecord('A87',true);ctx.api.adRecord('A88',true);const currentSnapshot=ctx.api.adHistorySnapshot(ctx.bank);assert.ok(ctx.api.adHistoryCurrent(currentSnapshot,'A87'));
const saved=copy(profile);ctx=boot(saved);assert.equal(ctx.api.adState().items.A87.right,1,'second reload retains new progress');assert.equal(Object.keys(ctx.api.adState().items).length,2);
ctx=boot(copy(saved),{changed:true});assert.ok(!ctx.api.adState().items.A87,'changed meaning invalidates its progress');assert.equal(ctx.api.adState().items.A88.right,1,'unchanged item remains');assert.deepEqual(ctx.profile.history,history);
assert.equal(ctx.api.adHistoryCurrent(currentSnapshot,'A87'),false);assert.equal(ctx.api.adHistoryCurrent(currentSnapshot,'A88'),true);
const noAdaptive={history:copy(history),lectureResults:[{errors:[{id:'A87'}]}],lectureConcepts:{}};ctx=boot(noAdaptive);assert.equal(Object.keys(ctx.api.adState().items).length,0,'historical results are never replayed into current IDs');
console.log('PASS adaptive edition migration: history retained, no legacy replay, loading safe, new progress survives reload, one changed item invalidates alone');

// Integration TODO at paused staging checkpoint:
// app.js still needs canonical 608/sourceCompared validation, optional signature
// schema validation, content-review.json load/cache and current-history rendering.
// Fresh quiz/exam histories should use adHistorySnapshot(deck); do not publish
// this staged migration before that integration and browser verification pass.
