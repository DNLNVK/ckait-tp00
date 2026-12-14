import {readFileSync} from 'node:fs';
import {parseArgs} from 'node:util';
import {pathToFileURL} from 'node:url';

const fields=['q','a','src'];
const cmp=(a,b)=>a.localeCompare(b,'cs',{numeric:true});
const normalize=value=>value.normalize('NFC').replace(/[‐‑‒–—−]/g,'-').replace(/\s+/gu,' ').trim();
const matches=(a,b)=>a&&b&&fields.every(key=>normalize(a[key])===normalize(b[key]));
const signature=row=>JSON.stringify(fields.map(key=>normalize(row[key])));
const quit=message=>{throw new Error(message)};

function readEdition(value){
 if(!Array.isArray(value)||!value.length)quit('Vydání musí být neprázdné pole otázek.');
 const rows=new Map();
 for(const row of value){
  if(!row||typeof row.id!=='string'||!/^[A-Z]+\d+$/.test(row.id)||typeof row.q!=='string'||!row.q.trim()||
     typeof row.a!=='string'||!row.a.trim()||typeof row.src!=='string')quit('Neplatný řádek vydání: '+(row?.id??'bez ID'));
  if(rows.has(row.id))quit('Duplicitní ID: '+row.id);
  if(row.topic!==undefined&&row.topic!==row.id.match(/^[A-Z]+/)[0])quit('Okruh neodpovídá ID: '+row.id);
  rows.set(row.id,row);
 }
 return rows;
}

function group(rows,key){
 const result=new Map();
 for(const row of rows){
  const k=key(row);
  if(!result.has(k))result.set(k,[]);
  result.get(k).push(row);
 }
 return result;
}

function links(db){
 const out=new Map();
 for(const {lesson} of db.chapters){
  for(const id of new Set([...lesson.blocks.flatMap(b=>b.ids),...lesson.exam.map(e=>e.id).filter(Boolean)])){
   if(!out.has(id))out.set(id,[]);
   out.get(id).push(lesson.code);
  }
 }
 return out;
}

export function compareEditions(before,after,db){
 const old=readEdition(before),next=readEdition(after),chaptersById=links(db);
 const previousEdition=group(old.values(),signature),nextEdition=group(next.values(),signature);
 const result={before:old.size,after:next.size,unchanged:0,renumbered:[],changed:[],ambiguous:[],removed:[],added:[]};
 const chapterCodes=ids=>[...new Set(ids.flatMap(id=>chaptersById.get(id)??[]))].sort(cmp);
 for(const [id,row] of old){
  if(matches(row,next.get(id))){result.unchanged++;old.delete(id);next.delete(id)}
 }
 // A move takes precedence over comparing whatever happens to reuse the old number.
 // Duplicate wording in either complete edition never establishes a unique move.
 for(const [key,previous] of previousEdition){
  const later=nextEdition.get(key);
  if(!later?.length)continue;
  const from=previous.filter(row=>old.has(row.id)),to=later.filter(row=>next.has(row.id));
  if(!from.length||!to.length)continue;
  const beforeIds=from.map(x=>x.id),afterIds=to.map(x=>x.id),chapters=chapterCodes([...beforeIds,...afterIds]);
  if(previous.length===1&&later.length===1){
   result.renumbered.push({from:beforeIds[0],to:afterIds[0],chapters});
  }else{
   result.ambiguous.push({before:beforeIds,after:afterIds,chapters});
  }
  for(const id of beforeIds)old.delete(id);
  for(const id of afterIds)next.delete(id);
 }
 const oldPrompts=group(old.values(),row=>normalize(row.q)),newPrompts=group(next.values(),row=>normalize(row.q));
 const otherIds=(groups,row)=> (groups.get(normalize(row.q))??[]).map(x=>x.id).filter(id=>id!==row.id).sort(cmp);
 for(const [id,row] of old){
  const revised=next.get(id);
  if(revised){
   result.changed.push({id,fields:fields.filter(key=>normalize(row[key])!==normalize(revised[key])),
    previousPromptElsewhere:otherIds(newPrompts,row),newPromptFromElsewhere:otherIds(oldPrompts,revised),chapters:chapterCodes([id])});
   next.delete(id);
  }else{
   result.removed.push({id,possibleNextIds:otherIds(newPrompts,row),chapters:chapterCodes([id])});
  }
 }
 for(const [id,row] of next)result.added.push({id,possiblePreviousIds:otherIds(oldPrompts,row),chapters:chapterCodes([id])});
 return result;
}

function* strings(value,path=''){
 if(typeof value==='string'){yield [path,normalize(value)];return}
 if(value&&typeof value==='object')for(const [key,child] of Object.entries(value)){
  if(key!=='contentSha256')yield* strings(child,path?path+'.'+key:key);
 }
}

export function regulationImpact(db,{regulation,sections=[],aliases=[]}){
 const parsed=/^(\d+)\s*\/\s*(\d{4})(?:\s*Sb\.?)?$/i.exec(regulation);
 if(!parsed)quit('Zadej číslo předpisu ve tvaru 283/2021.');
 const [,n,y]=parsed;
 const requested=[...new Set(sections.map(s=>s.trim().replace(/^§\s*/,'').toLowerCase()))];
 if(!requested.every(s=>/^\d+[a-z]?$/.test(s)))quit('Zadej jednotlivá čísla paragrafů, například 171 nebo 330a.');
 const escape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 const literal=new RegExp('(?<![\\d/])'+n+'\\s*/\\s*'+y+'(?![\\d/])','i');
 const url=new RegExp('(e-sbirka\\.gov\\.cz/sb/'+y+'/'+n+'|zakonyprolidi\\.cz/cs/'+y+'-'+n+')(?=[/?#]|$)','i');
 const aliasPatterns=aliases.map(a=>{
  const term=normalize(a);
  if(!term)quit('Alias názvu předpisu nesmí být prázdný.');
  return new RegExp('(?<![\\p{L}\\p{N}])'+escape(term)+'(?![\\p{L}\\p{N}])','iu');
 });
 const sectionPatterns=requested.map(s=>[s,new RegExp('§+\\s*'+s+'(?![\\p{L}\\p{N}])','iu')]);
 const lookup=links(db);
 const evidence=value=>Array.from(strings(value)).flatMap(([field,text])=>{
  const ref=literal.exec(text)??url.exec(text);
  const alias=ref?null:aliasPatterns.map(re=>re.exec(text)).find(Boolean);
  if(!ref&&!alias)return [];
  const mention=ref??alias;
  return [{field,match:ref?'number-or-url':'alias',sectionsInSameField:sectionPatterns.filter(([,re])=>re.test(text)).map(([s])=>s),
   excerpt:text.slice(Math.max(0,mention.index-75),mention.index+mention[0].length+85)}];
 });
 const questions=[];
 const byChapter=new Map();
 for(const [id,row] of Object.entries(db.questions)){
  const found=evidence(row);
  if(!found.length)continue;
  const chapters=lookup.get(id)??[];
  const priority=found.some(m=>m.sectionsInSameField.length)?'section-mentioned':'source-mentioned';
  questions.push({id,priority,chapters,evidence:found});
  for(const code of chapters){
   if(!byChapter.has(code))byChapter.set(code,[]);
   byChapter.get(code).push(id);
  }
 }
 const chapters=db.chapters.flatMap(({lesson,review})=>{
  const found=evidence({lesson,review}),questionIds=byChapter.get(lesson.code)??[];
  return found.length||questionIds.length?[{code:lesson.code,title:lesson.title,questionIds,evidence:found}]:[];
 });
 return {regulation:n+'/'+y,requestedSections:requested,aliases,questions,chapters};
}

const usage=`Použití:
  node tools/academy-changes.mjs vydani --predchozi stare.json --nove nove.json [--db academy.json] [--json]
  node tools/academy-changes.mjs predpis --cislo 283/2021 [--paragraf 171] [--alias "stavebního zákona"] [--db academy.json] [--json]
Volby --paragraf a --alias lze opakovat. Výstup je seznam k odborné kontrole; databáze se nemění.`;
const readJson=path=>JSON.parse(readFileSync(path,'utf8'));
const need=(value,name)=>value??quit('Chybí --'+name+'.');
const printList=(title,rows,render)=>{
 console.log('\n'+title+' ('+rows.length+')');
 for(const row of rows)console.log('  '+render(row));
};
const binds=ids=>ids.length?' · kapitoly '+ids.join(', '):'';
const alternatives=ids=>ids.length?' · ručně prověřit '+ids.join(', '):'';

function main([kind,...args]){
 if(!kind||kind==='--help'){console.log(usage);return}
 const options=kind==='vydani'?{predchozi:{type:'string'},nove:{type:'string'}}:
  kind==='predpis'?{cislo:{type:'string'},paragraf:{type:'string',multiple:true},alias:{type:'string',multiple:true}}:quit('Neznámý příkaz '+kind);
 const {values:v}=parseArgs({args,options:{...options,db:{type:'string'},json:{type:'boolean'},help:{type:'boolean'}}});
 if(v.help){console.log(usage);return}
 const db=readJson(v.db??new URL('../academy.json',import.meta.url));
 if(db?.schema!==1||!db.questions||!Array.isArray(db.chapters))quit('Neplatná databáze Academy.');
 if(kind==='vydani'){
  const r=compareEditions(readJson(need(v.predchozi,'predchozi')),readJson(need(v.nove,'nove')),db);
  if(v.json){console.log(JSON.stringify(r,null,2));return}
  console.log(`Otázky: ${r.before} → ${r.after}; beze změny: ${r.unchanged}.`);
  const fieldLabel={q:'znění otázky',a:'odpověď',src:'zdroj'};
  printList('Jednoznačné přečíslování',r.renumbered,x=>x.from+' → '+x.to+binds(x.chapters));
  printList('Změny pod stejným ID',r.changed,x=>x.id+': '+x.fields.map(k=>fieldLabel[k]).join(', ')+binds(x.chapters)+alternatives([...new Set([...x.previousPromptElsewhere,...x.newPromptFromElsewhere])]));
  printList('Nejednoznačné shody',r.ambiguous,x=>x.before.join(', ')+' → '+x.after.join(', ')+binds(x.chapters));
  printList('Vyřazené nebo nespárované',r.removed,x=>x.id+binds(x.chapters)+alternatives(x.possibleNextIds));
  printList('Přidané nebo nespárované',r.added,x=>x.id+binds(x.chapters)+alternatives(x.possiblePreviousIds));
 }else{
  const r=regulationImpact(db,{regulation:need(v.cislo,'cislo'),sections:v.paragraf,aliases:v.alias});
  if(v.json){console.log(JSON.stringify(r,null,2));return}
  console.log('Odkazy na '+r.regulation+(r.requestedSections.length?' · přednostně '+r.requestedSections.map(s=>'§ '+s).join(', '):''));
  if(r.requestedSections.length)printList('Otázky s paragrafem a předpisem ve stejném poli',r.questions.filter(x=>x.priority==='section-mentioned'),x=>x.id+binds(x.chapters));
  printList(r.requestedSections.length?'Další odkazy na předpis':'Otázky k prověření',r.questions.filter(x=>x.priority==='source-mentioned'),x=>x.id+binds(x.chapters));
  printList('Kapitoly k prověření',r.chapters,x=>x.code+' · '+x.title+(x.questionIds.length?' · otázky '+x.questionIds.join(', '):'')+(x.evidence.length?' · přímý odkaz ve výkladu nebo revizi':''));
  console.log('\nNalezené odkazy vyžadují odborné posouzení. Rozsahy paragrafů a nepřímé právní vazby se automaticky nedovozují; další odkazy na předpis zůstávají v přehledu.');
 }
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 try{main(process.argv.slice(2))}catch(e){console.error(e.message);process.exitCode=1}
}
