const VERSION='0.0.001tst', PREFIX='buildiq-testing-'+encodeURIComponent(self.registration.scope)+'-', C=PREFIX+VERSION;
const ASSETS=['./index.html','./academy.html','./design.css','./portal.js','./assets/buildiq-sketch.webp','./assets/icon-academy.png','./assets/icon-law.png','./assets/icon-library.png','./assets/icon-calculator.png','./style.css','./app.js','./legal-review.js','./flashcards.js','./lectures.js','./learning.js','./adaptive.js','./exam.js','./manifest.json','./icon.svg','./questions.json','./reviewed-questions.json','./content-review.json','./legislativa/index.html','./legislativa/data.js','./legislativa/app.js','./legislativa/style.css','./legislativa/snapshot.js','./legislativa/snapshot-schema.json','./legislativa/courses.js','./legislativa/training.js'];
const root=new URL(self.registration.scope);
const canonical=p=>new URL(p,root).href;
const CORE=new Set(ASSETS.map(canonical));
const key=u=>{const x=new URL(u);x.search='';x.hash='';if(x.href===root.href)x.pathname+='index.html';else if(x.pathname===root.pathname+'legislativa/')x.pathname+='index.html';return x.href};
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await Promise.all(ASSETS.map(async p=>{const u=new URL(p,root);u.searchParams.set('v',VERSION);const r=await fetch(u,{cache:'reload'});if(!r.ok)throw Error('Asset '+p+': '+r.status);await c.put(canonical(p),r)}));/* A replacement worker waits until the user applies it or old windows close. */})()));
self.addEventListener('message',e=>{if(e.data?.type==='VERSION')e.ports[0]?.postMessage({version:VERSION});if(e.data?.type==='ACTIVATE')e.waitUntil(self.skipWaiting())});
self.addEventListener('activate',e=>e.waitUntil((async()=>{await Promise.all((await caches.keys()).filter(k=>k.startsWith(PREFIX)&&k!==C).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==root.origin)return;const k=key(r.url);if(!CORE.has(k))return;e.respondWith((async()=>{const c=await caches.open(C);return (await c.match(k))||Response.error()})())});

