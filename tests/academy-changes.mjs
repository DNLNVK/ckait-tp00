import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {database,read} from './academy-fixture.mjs';
import {compareEditions,regulationImpact} from '../tools/academy-changes.mjs';

const item=(id,q,a='klíč',src='§ 12 zákona 283/2021 Sb.')=>({id,q,a,src,topic:id[0]});
const linked={questions:{A1:{},A2:{},A3:{}},chapters:[
 {lesson:{code:'A1',title:'Kapitola A1',blocks:[{ids:['A1','A3']}],exam:[{id:'A2'}]},review:{}}
]};
const old=[item('A1','První – otázka?'),item('A2','Druhá otázka?'),item('A3','Třetí otázka?'),item('A4','Stejné číslo?'),item('A5','Možný přesun?')];
const next=[item('A1','Nová otázka?'),item('A2','První -  otázka?'),item('A3','Druhá otázka?'),
 item('A4','Stejné číslo?','Jiný klíč'),item('A6','Možný přesun?','Nový klíč')];
const r=compareEditions(old,next,linked);
assert.deepEqual(r.renumbered.map(({from,to})=>[from,to]),[['A1','A2'],['A2','A3']]);
assert.deepEqual(r.renumbered[0].chapters,['A1']);
assert.deepEqual(r.changed.map(({id,fields})=>[id,fields]),[['A4',['a']]]);
assert.deepEqual(r.removed.map(({id,possibleNextIds})=>[id,possibleNextIds]),[['A3',[]],['A5',['A6']]]);
assert.deepEqual(r.added.map(({id,possiblePreviousIds})=>[id,possiblePreviousIds]),[['A1',[]],['A6',['A5']]]);

const dup=compareEditions([item('A1','Duplicitní?'),item('A2','Duplicitní?')],[item('A1','Duplicitní?'),item('A3','Duplicitní?')],linked);
assert.equal(dup.unchanged,1);
assert.deepEqual(dup.renumbered,[]);
assert.deepEqual(dup.ambiguous,[{before:['A2'],after:['A3'],chapters:['A1']}]);
assert.throws(()=>compareEditions([old[0],old[0]],next,linked),/Duplicitní ID/);
assert.throws(()=>compareEditions([{...old[0],topic:'B'}],next,linked),/Okruh/);
assert.throws(()=>compareEditions([],next,linked),/neprázdné/);

const fixture={...linked,questions:{
 A1:{original:{src:'§ 12 zákona č. 283/2021 Sb.'}},
 A2:{review:{pass2:{source:'https://e-sbirka.gov.cz/sb/2021/283?od=2026-01-01',locator:'§ 120'}}},
 A3:{original:{src:'§ 12 zákona č. 1283/2021 Sb.'}},
 A4:{note:{reference:'§ 12 stavebního zákona'}},
 A5:{note:{source:'https://www.zakonyprolidi.cz/cs/2021-2830'}},
 A6:{note:{source:'https://www.zakonyprolidi.cz/cs/2021-283#p12'}},
},chapters:[...linked.chapters,{lesson:{code:'A2',title:'Bez vazby na kartu',blocks:[{ids:[],sourceNotes:['Zákon 283/2021 Sb.']}],exam:[]},review:{}}]};
const impact=regulationImpact(fixture,{regulation:'283/2021 Sb.',sections:['§ 12'],aliases:['stavebního zákona']});
assert.deepEqual(impact.questions.map(({id,priority})=>[id,priority]),[
 ['A1','section-mentioned'],['A2','source-mentioned'],['A4','section-mentioned'],['A6','source-mentioned']
]);
assert.deepEqual(impact.chapters.map(({code,questionIds})=>[code,questionIds]),[['A1',['A1','A2']],['A2',[]]]);
assert.equal(impact.questions.find(x=>x.id==='A4').evidence[0].match,'alias');
assert.throws(()=>regulationImpact(fixture,{regulation:'283'}),/číslo předpisu/);
assert.throws(()=>regulationImpact(fixture,{regulation:'283/2021',sections:['12–15']}),/jednotlivá čísla/);

const officialPath='reviews/official-ps-2026-11-25.json';
const current=JSON.parse(read(officialPath));
const self=compareEditions(current,current,database);
assert.equal(self.unchanged,609);
assert.equal(self.added.length+self.removed.length+self.changed.length+self.ambiguous.length+self.renumbered.length,0);
const cli=spawnSync(process.execPath,['tools/academy-changes.mjs','vydani','--predchozi',officialPath,'--nove',officialPath,'--json'],{
 cwd:new URL('../',import.meta.url),encoding:'utf8'
});
assert.equal(cli.status,0,cli.stderr);
assert.deepEqual(JSON.parse(cli.stdout),self);
console.log('PASS: edition identity, reuses, renumbering, ambiguous duplicates, legal references and CLI');
