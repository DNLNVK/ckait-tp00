/* Recovery only: never edits shared runtime files. Run: node reviews/recovery-hij/recover-hij.cjs */
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'../..');
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(path.join(root,p))).digest('hex');
const original=read('reviews/official-ps-2026-11-25.json');
const bank=read('questions.json'),reviewed=read('reviewed-questions.json');
const requested=['H47','H48','H49','I4','I42','J2'];
const normIDs=['J1','J2','J3','J4','J6','J8','J37','J38','J39'];
const entries=original.filter(q=>'HIJ'.includes(q.topic)).map(q=>({id:q.id,officialPayload:q,baselinePayload:bank.find(b=>b.id===q.id)||null,baselineReviewed:reviewed[q.id]||null,recoveryStatus:'requires-current-payload-and-source-review',normAccessBlocked:normIDs.includes(q.id)}));
const report={schema:1,date:'2026-12-04',status:'recovered-source-inventory-not-restored-legal-review',provenance:{preservedExact:['officialPayload is copied byte-for-byte as parsed values from the available canonical608 JSON','baselinePayload/baselineReviewed are copied from available v47 files'],reconstructed:['Only the prose recovery notes and remembered correction checklist were reconstructed from agent conversation summary.','Original patch-h-i-j.cjs, original per-ID h-i-j-review.json and exact full 18-patch list are unavailable in this environment.'],notClaimed:['No legal acceptance carried over','No original distractors or source-note strings reconstructed as exact','No runtime patch applied']},inputs:Object.fromEntries(['reviews/official-ps-2026-11-25.json','questions.json','reviewed-questions.json'].map(p=>[p,{sha256:sha(p)}])),counts:{officialHIJ:entries.length,baselineHIJ:bank.filter(q=>'HIJ'.includes(q.topic)).length},requestedNewQuestions:entries.filter(e=>requested.includes(e.id)),entries};
fs.writeFileSync(path.join(__dirname,'recovered-source-ledger.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({written:'reviews/recovery-hij/recovered-source-ledger.json',counts:report.counts,sharedRuntimeModified:false}));
