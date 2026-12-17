import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true,...(process.env.ACADEMY_CHROMIUM?{executablePath:process.env.ACADEMY_CHROMIUM}:{})});
const base=process.env.ACADEMY_URL||'http://127.0.0.1:8765/';
const errors=[];
const ready=page=>page.waitForFunction(()=>dataStatus==='ready'&&bank.length>0);
const route=(page,name)=>page.locator('#nav button').filter({hasText:name}).click();
try{
 // A failed load during an upgrade must leave a valid pre-existing profile untouched.
 const upgrade=await browser.newContext({serviceWorkers:'block'}), upgradePage=await upgrade.newPage();
 upgradePage.on('pageerror',e=>errors.push(e.message));
 const oldProfile={passed:[],history:[],masteredLectures:[0],lectureVersions:{A1:99},lecturePages:{0:0}};
 await upgradePage.addInitScript(saved=>{
  localStorage.setItem('tp00-profile',JSON.stringify(saved));
  localStorage.setItem('tp00-bank',JSON.stringify([{id:'Z1',topic:'Z',q:'Vlastní otázka?',a:'Vlastní odpověď.'}]));
 },oldProfile);
 await upgradePage.route('**/academy.json?*',route=>route.fulfill({status:503,body:'Unavailable'}));
 await upgradePage.goto(base);
 await upgradePage.locator('#retryData:enabled').waitFor();
 assert.deepEqual(await upgradePage.evaluate(()=>JSON.parse(localStorage.getItem('tp00-profile'))),oldProfile);
 assert.equal(await upgradePage.evaluate(()=>localStorage.getItem('tp00-profile-recovery')),null);
 await upgradePage.unroute('**/academy.json?*');
 await upgradePage.locator('#retryData').click();await ready(upgradePage);
 assert.deepEqual(await upgradePage.evaluate(()=>mastered()),[0]);
 assert.equal(await upgradePage.evaluate(()=>customBank[0]?.id),'Z1');
 await upgrade.close();
 for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  const ctx=await browser.newContext({viewport});const page=await ctx.newPage();page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());
  await page.goto(base);await ready(page);await page.locator('#updateApp').waitFor();assert.match(await page.locator('#appVersion').innerText(),/^v\d+\.\d+\.\d+$/);
  // Open the affected study views deterministically without changing the saved profile.
  await page.evaluate(()=>quiz([bank.find(question=>question.id==='J1')],false));
  const notice=page.locator('main .legal-note').first();
  await notice.waitFor({state:'visible'});
  assert.match(await notice.innerText(),/Aktuální znění ČSN zatím neověřeno/);
  assert.match(await notice.innerText(),/4\. 12\. 2026/);
  assert.ok(await notice.evaluate(element=>Boolean(
   element.compareDocumentPosition(document.getElementById('options'))&Node.DOCUMENT_POSITION_FOLLOWING
  )));
  const warning=page.locator('.academy-review-warning');
  await warning.waitFor({state:'visible'});
  assert.equal(await warning.locator('.academy-review-warning-icon').getAttribute('aria-hidden'),'true');
  const colors=()=>warning.evaluate(element=>{
   const style=getComputedStyle(element);
   return [style.backgroundColor,style.borderTopColor,style.color];
  });
  const light=await colors();
  assert.equal(light[0],'rgba(244, 202, 92, 0.18)');
  await page.evaluate(()=>document.documentElement.classList.add('dark'));
  const dark=await colors();
  assert.equal(dark[0],'rgba(244, 202, 92, 0.12)');
  assert.notEqual(dark[1],light[1]);
  assert.notEqual(dark[2],light[2]);
  await page.evaluate(()=>document.documentElement.classList.remove('dark'));
  for(const code of ['J1','J2']){
   await page.evaluate(code=>{
    const index=lectureData.findIndex(chapter=>chapter.code===code);
    const {masteredLectures,lecturePages}=profile;
    try{
     profile.masteredLectures=[index-1];
     lectureOpen(index);
    }finally{
     profile.masteredLectures=masteredLectures;
     profile.lecturePages=lecturePages;
     save();
    }
   },code);
   await page.locator('.lecture .legal-note').waitFor({state:'visible'});
  }
  await page.evaluate(()=>go('Domů'));
  if(viewport.width<=700){
   // Test both endpoints and middle routes without relying on Playwright auto-scrolling the nav.
   for(const name of ['Nastavení','Kartičky','Zkouška','Domů','Můj pokrok','Domů']){
    await page.evaluate(n=>go(n),name);
    await page.waitForFunction(n=>{
     const nav=document.getElementById('nav'),btn=nav.querySelector('[aria-current="page"]');
     if(!btn||btn.dataset.route!==n)return false;
     const a=btn.getBoundingClientRect(),r=nav.getBoundingClientRect();
     const target=Math.max(0,Math.min(nav.scrollWidth-nav.clientWidth,nav.scrollLeft+a.left-r.left-nav.clientLeft+a.width/2-nav.clientWidth/2));
     return Math.abs(nav.scrollLeft-target)<=2 && a.left>=r.left-2 && a.right<=r.right+2 && getComputedStyle(btn).backgroundColor==='rgb(85, 206, 128)';
    },name);
    assert.equal(await page.locator('#nav [aria-current="page"]').count(),1);
   }
   await page.locator('#theme').click();
   assert.equal(await page.locator('#nav [aria-current="page"]').evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(85, 206, 128)');
   await page.locator('#theme').click();
  }
const clickPreservingScroll=async selector=>{
 const el=page.locator(selector);
 await el.evaluate(e=>e.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'}));
 await el.evaluate(e=>{e.addEventListener('click',()=>{window.__academyScrollBefore=window.scrollY},{capture:true,once:true})});
 await el.click();
 const before=await page.evaluate(()=>window.__academyScrollBefore);
 assert.ok(before>10,selector+' must exercise a nonzero scroll position');
 await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const after=await page.evaluate(()=>({y:window.scrollY,max:Math.max(0,document.documentElement.scrollHeight-window.innerHeight)}));
 assert.ok(Math.abs(after.y-Math.min(before,after.max))<=2,selector+' scroll changed from '+before+' to '+after.y);
};
  await route(page,'Kartičky');await page.locator('#cardTopic').selectOption('K');await page.locator('#startCards').click();
  for(let i=0;i<27;i++){if((await page.locator('section .eyebrow').innerText()).startsWith('K5 ·'))break;await page.locator('#next').click()}
  assert.match(await page.locator('#flip').innerText(),/Jsou cenové údaje/);await page.setViewportSize({width:viewport.width,height:500});const scrollFixture=await page.addStyleTag({content:'main{padding-top:360px;padding-bottom:500px}'});await clickPreservingScroll('#flip');assert.match(await page.locator('#flip').innerText(),/Ano, katastr obsahuje/);
  await clickPreservingScroll('#next');assert.match(await page.locator('section .eyebrow').innerText(),/OTÁZKA/);
  await route(page,'Testy');await page.locator('#count').fill('2');await page.locator('#start').click();
  for(let i=0;i<2;i++){await page.locator('#options button').first().click();assert.ok(await page.locator('#continue').isEnabled());if(i===0)await clickPreservingScroll('#continue');else await page.locator('#continue').click()}
  assert.match(await page.locator('main').innerText(),/VÝSLEDEK TESTU/);
  await route(page,'Nauč mě to');assert.ok(await page.locator('[data-lecture="1"]').isDisabled());await page.locator('[data-lecture="0"]').click();await page.locator('#checkBlock').click();
  const correct=await page.evaluate(()=>lectureData[0].blocks[0].check.a[lectureData[0].blocks[0].check.correct]);const options=page.locator('#options button');const texts=await options.allTextContents();await options.nth(texts.findIndex(x=>x!==correct)).click();assert.ok(await page.locator('#nextBlock').isDisabled());await clickPreservingScroll('#retry');await page.locator('#options button').filter({hasText:correct}).click();assert.ok(await page.locator('#nextBlock').isEnabled());await page.locator('#nextBlock').click();
  await route(page,'Studijní plán');await page.locator('#adMinutes').selectOption('45');await clickPreservingScroll('#adSave');assert.equal(await page.locator('#adMinutes').inputValue(),'45');
  await scrollFixture.evaluate(e=>e.remove());await page.setViewportSize(viewport);
  await route(page,'Revize učiva');assert.ok(await page.locator('#legalFilter').isVisible());
  await route(page,'Zkouška');assert.ok(await page.locator('#exStart').isEnabled());await page.locator('#exStart').click();assert.equal(await page.locator('.exam-options button').count(),3);
// Short viewport makes the in-exam scroll regression observable even for short questions.
// Padding permits reaching the same scroll offset when the next question is shorter.
await page.setViewportSize({width:viewport.width,height:500});
await page.addStyleTag({content:'main section:has(.exam-options){padding-bottom:500px}'});

await clickPreservingScroll('#exA2');
await clickPreservingScroll('#exClear');
await clickPreservingScroll('#exA2');
await clickPreservingScroll('#exFlag');
await clickPreservingScroll('#exNext');
await clickPreservingScroll('#exPrev');
await clickPreservingScroll('#exNext');
await page.setViewportSize(viewport);

  await page.reload();await ready(page);await page.locator('#exClock').waitFor();assert.match(await page.locator('#exN0').getAttribute('class'),/answered/);assert.match(await page.locator('#exN0').getAttribute('class'),/flagged/);
  await page.locator('#exSubmit').click();assert.match(await page.locator('main').innerText(),/VÝSLEDEK SIMULACE/);
  await route(page,'Můj pokrok');assert.ok(await page.evaluate(()=>JSON.parse(localStorage.getItem('tp00-profile')).history.length>=2));
  await page.evaluate(()=>navigator.serviceWorker.ready);await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await ctx.setOffline(true);await page.reload();await ready(page);await page.locator('#updateApp').click();await page.waitForFunction(()=>document.getElementById('updateStatus').textContent.includes('Offline'));await route(page,'Kartičky');await page.locator('#startCards').click();await page.locator('#flip').click();assert.match(await page.locator('section .eyebrow').innerText(),/ODPOVĚĎ/);
  await ctx.close();console.log('PASS browser flows '+viewport.width+'×'+viewport.height);
 }
 assert.deepEqual(errors,[]);
}finally{await browser.close()}
