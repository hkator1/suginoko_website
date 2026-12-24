// Browser E2E against dist/ using Playwright (Chrome for Testing in ~/Library/Caches/ms-playwright or $CHROME).
import test, { before, after } from 'node:test'; import assert from 'node:assert/strict'; import fs from 'fs';
import { chromium } from 'playwright-core'; import { serve } from '../tools/serve.mjs';
const exe=process.env.CHROME||(()=>{const b=process.env.HOME+'/Library/Caches/ms-playwright';const d=fs.readdirSync(b).find(x=>x.startsWith('chromium-'));return `${b}/${d}/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`})();
const PORT=8791, B=`http://localhost:${PORT}`; let srv,br;
const routes=['/','/園について/','/園での生活/','/年間行事/','/給食/','/news/'];
before(async()=>{srv=await serve(PORT);br=await chromium.launch({executablePath:exe});});
after(async()=>{await br.close();srv.close();});
for(const w of [1440,768,390]) test(`no console errors, failed requests or horizontal overflow @${w}`,async()=>{
  const ctx=await br.newContext({viewport:{width:w,height:900}});
  for(const r of routes){const p=await ctx.newPage();const errs=[];
    p.on('console',m=>{if(m.type()==='error'&&!/google\.com|gstatic/.test(m.text()))errs.push(m.text())});
    p.on('requestfailed',q=>{if(!/google\./.test(q.url()))errs.push('FAILED '+q.url())});
    p.on('response',q=>{if(q.status()>=400&&q.url().startsWith(B))errs.push(q.status()+' '+q.url())});
    await p.goto(B+r,{waitUntil:'networkidle'});
    const o=await p.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.clientWidth]);
    assert.ok(o[0]<=o[1],`${r} overflow ${o}`); assert.deepEqual(errs,[],r); await p.close();}
  await ctx.close();});
test('all images load (naturalWidth>0) on every page',async()=>{
  const ctx=await br.newContext({viewport:{width:1440,height:900}});
  for(const r of routes){const p=await ctx.newPage();await p.goto(B+r,{waitUntil:'networkidle'});
    await p.evaluate(()=>document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager'));await p.waitForLoadState('networkidle');await p.waitForTimeout(500);
    const bad=await p.evaluate(()=>[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src));assert.deepEqual(bad,[],r);await p.close();}
  await ctx.close();});
test('desktop: header is horizontal, dropdown opens on hover, CTA mailto',async()=>{
  const p=await (await br.newContext({viewport:{width:1440,height:900}})).newPage();await p.goto(B+'/');
  const tops=await p.$$eval('header .wp-block-navigation__container > li',l=>l.filter(e=>e.offsetParent).map(e=>Math.round(e.getBoundingClientRect().y)));assert.equal(new Set(tops).size,1,'menu items on one row');
  const sub=p.locator('.wp-block-navigation__container > li:nth-child(2) .wp-block-navigation__submenu-container');
  assert.equal(await sub.isVisible(),false); await p.hover('.wp-block-navigation__container > li:nth-child(2)'); assert.equal(await sub.isVisible(),true);
  assert.equal(await p.getAttribute('header .wp-block-buttons a','href'),'/入園募集/');assert.equal(await p.getAttribute('.wp-block-navigation__container > li:nth-last-child(2) a','href'),'mailto:contact@suginokoschool.com');});
test('desktop: keyboard focus opens dropdown, Escape closes',async()=>{
  const p=await (await br.newContext({viewport:{width:1440,height:900}})).newPage();await p.goto(B+'/');
  await p.focus('.wp-block-navigation__container > li:nth-child(2) > a'); await p.keyboard.press('Tab');
  const sub=p.locator('.wp-block-navigation__container > li:nth-child(2) .wp-block-navigation__submenu-container');
  await p.keyboard.press('Enter'); assert.equal(await sub.isVisible(),true); await p.keyboard.press('Escape'); assert.equal(await sub.isVisible(),false);});
test('mobile: hamburger opens overlay, link navigates, Escape closes',async()=>{
  const p=await (await br.newContext({viewport:{width:390,height:800}})).newPage();await p.goto(B+'/');
  assert.equal(await p.locator('.wp-block-navigation__responsive-container-content').isVisible(),false);
  await p.click('.wp-block-navigation__responsive-container-open'); assert.equal(await p.locator('.wp-block-navigation__responsive-container-content').isVisible(),true);
  await p.keyboard.press('Escape'); assert.equal(await p.locator('.wp-block-navigation__responsive-container-content').isVisible(),false);
  await p.click('.wp-block-navigation__responsive-container-open'); await p.click('.wp-block-navigation__responsive-container-content >> text=お知らせ'); await p.waitForURL('**/news/');});
test('anchors scroll to target sections',async()=>{
  const p=await (await br.newContext({viewport:{width:1440,height:900}})).newPage();
  for(const [u,id] of [['/園について/#goaisatsu','goaisatsu'],['/園について/#staff','staff'],['/園について/#shisetsu','shisetsu'],['/園での生活/#hoikuen','hoikuen'],['/園での生活/#yochien','yochien'],['/園での生活/#class','class']]){
    await p.goto(B+u,{waitUntil:'networkidle'});await p.waitForTimeout(300);const y=await p.evaluate(i=>{const e=document.getElementById(i);return e&&Math.round(e.getBoundingClientRect().top)},id);assert.ok(y!==null,u+' missing');assert.ok(Math.abs(y)<400,`${u} top=${y}`);}});
test('home: marquee animates, map iframe present with 500px height',async()=>{
  const p=await (await br.newContext({viewport:{width:1440,height:900}})).newPage();await p.goto(B+'/',{waitUntil:'networkidle'});
  const t1=await p.$eval('#suginoko-track',e=>getComputedStyle(e).transform);await p.waitForTimeout(700);const t2=await p.$eval('#suginoko-track',e=>getComputedStyle(e).transform);assert.notEqual(t1,t2);
  const h=await p.$eval('.suginoko-map iframe',e=>e.getBoundingClientRect().height);assert.equal(Math.round(h),500);});
test('reduced motion stops marquee',async()=>{
  const p=await (await br.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'})).newPage();await p.goto(B+'/',{waitUntil:'networkidle'});
  const t1=await p.$eval('#suginoko-track',e=>getComputedStyle(e).transform);await p.waitForTimeout(600);const t2=await p.$eval('#suginoko-track',e=>getComputedStyle(e).transform);assert.equal(t1,t2);});
test('unknown route gives 404',async()=>{const r=await fetch(B+'/nope/');assert.equal(r.status,404);});
test('events: gallery lightbox opens, navigates, closes',async()=>{
  const p=await (await br.newContext({viewport:{width:1440,height:900}})).newPage();await p.goto(B+'/年間行事/',{waitUntil:'networkidle'});
  const a=p.locator('main a:has(img)').first();const href=await a.getAttribute('href');await a.scrollIntoViewIfNeeded();await a.click();
  const lb=p.locator('.sg-lightbox');assert.equal(await lb.isVisible(),true);assert.ok((await p.getAttribute('.sg-lb-img','src')).endsWith(href.split('/').pop()));
  const first=await p.getAttribute('.sg-lb-img','src');await p.keyboard.press('ArrowRight');assert.notEqual(await p.getAttribute('.sg-lb-img','src'),first);
  await p.keyboard.press('Escape');assert.equal(await lb.isVisible(),false);assert.ok(p.url().endsWith('/')||p.url().includes('%'));});
test('2027 enrollment: header CTA → page; form link opens Google Form (new tab) from home notice and page',async()=>{
  const p=await (await br.newContext({viewport:{width:1440,height:900}})).newPage();await p.goto(B+'/',{waitUntil:'networkidle'});
  assert.equal(await p.locator('.sg-notice').isVisible(),true);
  const form='https://docs.google.com/forms/d/1FUva9d7PxhT_SjT_IoJ_9QYQxk0Krh-XTx4yBn5yl64/viewform';
  assert.equal(await p.getAttribute('.sg-notice .wp-block-button__link','href'),form);assert.equal(await p.getAttribute('.sg-notice .wp-block-button__link','target'),'_blank');
  await p.click('header .wp-block-buttons a');await p.waitForURL('**/入園募集/**');assert.equal(await p.getAttribute('.sgf-button','href'),form);assert.equal(await p.getAttribute('.sgf-qr','href'),form);
  assert.equal(await p.getAttribute('.sgf a[href^=tel]','href'),'tel:+14258697651');});
test('mobile hamburger contains the 2027 enrollment link; desktop menu does not duplicate it',async()=>{
  const m=await (await br.newContext({viewport:{width:390,height:800}})).newPage();await m.goto(B+'/');
  await m.click('.wp-block-navigation__responsive-container-open');await m.click('.wp-block-navigation__responsive-container-content >> text=2027年度 入園募集');await m.waitForURL('**/入園募集/**');
  const d=await (await br.newContext({viewport:{width:1440,height:900}})).newPage();await d.goto(B+'/');
  assert.equal(await d.locator('.wp-block-navigation__container >> text=2027年度 入園募集').isVisible(),false);});
test('enrollment page is native HTML (no flyer image/PDF), content from site.json, all images load, no overflow',async()=>{
  for(const w of [1440,768,390,320]){
    const p=await (await br.newContext({viewport:{width:w,height:900}})).newPage();await p.goto(B+'/入園募集/',{waitUntil:'networkidle'});
    await p.evaluate(()=>document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager'));await p.waitForTimeout(800);
    assert.equal(await p.locator('.sgf-card').count(),4);assert.equal(await p.locator('.sgf h1').count(),1);
    const t=await p.innerText('.sgf');for(const x of ['2027年8月31日','10:00','2027年1月26日','1月29日','午前8時45分','＄200','425-869-7651','contact@suginokoschool.com'])assert.ok(t.includes(x),w+' missing '+x);
    assert.equal(await p.locator('img[src*="2027-kindergarten-flyer"]').count(),0);
    assert.ok(await p.$$eval('.sgf img',a=>a.every(i=>i.complete&&i.naturalWidth>0)),w+' broken img');
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),w+' h-overflow');
    if(w>=1024||w<=600)assert.equal(await p.locator('.sgf-qr').isVisible(),w>=1024,w+' qr visibility');}});
test('lightbox: Back button closes the viewer (stays on page); Esc/close also work and leave no extra history',async()=>{
  const p=await (await br.newContext({viewport:{width:1440,height:900}})).newPage();await p.goto(B+'/年間行事/',{waitUntil:'networkidle'});
  const url=p.url();
  await p.click('main a[href$=".jpg"] img >> nth=0');assert.equal(await p.locator('.sg-lightbox').isVisible(),true);
  await p.goBack();await p.waitForTimeout(200);assert.equal(await p.locator('.sg-lightbox').isVisible(),false);assert.equal(p.url(),url);
  await p.click('main a[href$=".jpg"] img >> nth=0');await p.keyboard.press('Escape');await p.waitForTimeout(200);
  assert.equal(await p.locator('.sg-lightbox').isVisible(),false);assert.equal(p.url(),url);});
