'use strict';
/* Normalized snapshot format; no claim that arbitrary e-Sbirka exports match it. */
function validateSnapshot(d){
 if(!d||d.schema!==1||d.law!=='283/2021 Sb.'||!/^\d{4}-\d{2}-\d{2}$/.test(d.effective)||d.source!=='https://e-sbirka.gov.cz/sb/2021/283/'+d.effective||!Array.isArray(d.entries)||!d.entries.length)throw Error('Neplatná struktura nebo zdroj snímku.');
 const seen=new Set();
 return d.entries.map(e=>{
 if(!e||typeof e.id!=='string'||! /^(?:\d+[a-z]?|priloha-\d+)$/i.test(e.id)||seen.has(e.id)||typeof e.title!=='string'||typeof e.text!=='string'||!e.text.trim())throw Error('Neplatné nebo duplicitní ustanovení.');
 seen.add(e.id);return {id:e.id,title:e.title,text:e.text,tags:typeof e.tags==='string'?e.tags:'',url:d.source,effective:d.effective,source:d.source,imported:true};
 });
}
