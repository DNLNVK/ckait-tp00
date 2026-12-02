const C='tp00-v36';
const ASSETS=['./index.html','./style.css','./app.js','./legal-review.js','./flashcards.js','./lectures.js','./learning.js','./adaptive.js','./exam.js','./manifest.json','./icon.svg','./questions.json','./reviewed-questions.json','./legislativa/index.html','./legislativa/data.js','./legislativa/app.js','./legislativa/style.css','./legislativa/snapshot.js','./legislativa/snapshot-schema.json','./legislativa/courses.js','./legislativa/training.js'];
const root=new URL(self.registration.scope);
const canonical=p=>new URL(p,root).href;
const CORE=new Set(ASSETS.map(canonical));
const key=u=>{const x=new URL(u);x.search='';x.hash='';if(x.href===root.href)x.pathname+='index.html';else if(x.pathname===root.pathname+'legislativa/')x.pathname+='index.html';return x.href};
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await Promise.all(ASSETS.map(async p=>{const u=new URL(p,root);u.searchParams.set('v','36');const r=await fetch(u,{cache:'reload'});if(!r.ok)throw Error('Asset '+p+': '+r.status);await c.put(canonical(p),r)}));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{await Promise.all((await caches.keys()).filter(k=>k.startsWith('tp00-')&&k!==C).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==root.origin)return;const k=key(r.url);if(!CORE.has(k))return;e.respondWith((async()=>{const c=await caches.open(C);if(r.mode==='navigate'){try{const u=new URL(k);u.searchParams.set('v','36');const fresh=await fetch(u,{cache:'no-store'});if(fresh.ok)return fresh}catch{}return (await c.match(k))||Response.error()}return (await c.match(k))||fetch(r,{cache:'reload'})})())});
