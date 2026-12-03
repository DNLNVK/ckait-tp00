import {createHash} from 'node:crypto';
const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
const digest=x=>createHash('sha256').update(JSON.stringify(canonical(x))).digest('hex');
// Review acceptance covers the rendered card, all choices, feedback, legal notes
// and the teaching block supplying the explanation, not merely the answer key.
export const questionFingerprint=(question,review,flashcard,lectures,legalNote)=>digest({
 question,review,flashcard,legalNote:legalNote||null,
 teaching:lectures.filter(l=>l.blocks.some(b=>b.ids.includes(question.id))||l.exam.some(e=>e.id===question.id)).map(l=>({code:l.code,blocks:l.blocks.filter(b=>b.ids.includes(question.id)),exam:l.exam.filter(e=>e.id===question.id)}))
});
export const chapterFingerprint=chapter=>digest(chapter);
