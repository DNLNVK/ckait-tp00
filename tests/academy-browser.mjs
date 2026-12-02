import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true});
const base=process.env.ACADEMY_URL||'http://127.0.0.1:8765/';
const errors=[];
const ready=page=>page.waitForFunction(()=>dataStatus==='ready'&&bank.length>0);
const route=(page,name)=>page.locator('#nav button').filter({hasText:name}).click();
try{
 for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  const ctx=await browser.newContext({viewport});const page=await ctx.newPage();page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());
  await page.goto(base);await ready(page);
  await route(page,'Kartičky');await page.locator('#cardTopic').selectOption('K');await page.locator('#startCards').click();
  for(let i=0;i<27;i++){if((await page.locator('section .eyebrow').innerText()).startsWith('K5 ·'))break;await page.locator('#next').click()}
  assert.match(await page.locator('#flip').innerText(),/Jsou cenové údaje/);await page.locator('#flip').click();assert.match(await page.locator('#flip').innerText(),/Ano, katastr obsahuje/);
  await page.locator('#next').click();assert.match(await page.locator('section .eyebrow').innerText(),/OTÁZKA/);
  await route(page,'Testy');await page.locator('#count').fill('2');await page.locator('#start').click();
  for(let i=0;i<2;i++){await page.locator('#options button').first().click();assert.ok(await page.locator('#continue').isEnabled());await page.locator('#continue').click()}
  assert.match(await page.locator('main').innerText(),/VÝSLEDEK TESTU/);
  await route(page,'Nauč mě to');assert.ok(await page.locator('[data-lecture="1"]').isDisabled());await page.locator('[data-lecture="0"]').click();await page.locator('#checkBlock').click();
  const correct=await page.evaluate(()=>lectureData[0].blocks[0].check.a[lectureData[0].blocks[0].check.correct]);const options=page.locator('#options button');const texts=await options.allTextContents();await options.nth(texts.findIndex(x=>x!==correct)).click();assert.ok(await page.locator('#nextBlock').isDisabled());await page.locator('#retry').click();await page.locator('#options button').filter({hasText:correct}).click();assert.ok(await page.locator('#nextBlock').isEnabled());await page.locator('#nextBlock').click();
  await route(page,'Revize učiva');assert.ok(await page.locator('#legalFilter').isVisible());
  await route(page,'Zkouška');assert.ok(await page.locator('#exStart').isEnabled());await page.locator('#exStart').click();assert.equal(await page.locator('.exam-options button').count(),3);await page.locator('#exA0').click();await page.locator('#exFlag').click();await page.locator('#exNext').click();
  await page.reload();await ready(page);await page.locator('#exClock').waitFor();assert.match(await page.locator('#exN0').getAttribute('class'),/answered/);assert.match(await page.locator('#exN0').getAttribute('class'),/flagged/);
  await page.locator('#exSubmit').click();assert.match(await page.locator('main').innerText(),/VÝSLEDEK SIMULACE/);
  await route(page,'Můj pokrok');assert.ok(await page.evaluate(()=>JSON.parse(localStorage.getItem('tp00-profile')).history.length>=2));
  await page.evaluate(()=>navigator.serviceWorker.ready);await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await ctx.setOffline(true);await page.reload();await ready(page);await route(page,'Kartičky');await page.locator('#startCards').click();await page.locator('#flip').click();assert.match(await page.locator('section .eyebrow').innerText(),/ODPOVĚĎ/);
  await ctx.close();console.log('PASS browser flows '+viewport.width+'×'+viewport.height);
 }
 assert.deepEqual(errors,[]);
}finally{await browser.close()}
