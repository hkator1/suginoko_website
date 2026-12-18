import { chromium } from 'playwright-core';
const exe=`${process.env.HOME}/Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`;
const b=await chromium.launch({executablePath:exe});
for(const w of [1440,768,390]){const p=await (await b.newContext({viewport:{width:w,height:900}})).newPage(); await p.goto('https://suginokoschool.com/',{waitUntil:'load'}); await p.waitForTimeout(4000);
 console.log(w,JSON.stringify(await p.evaluate(()=>{const e=document.querySelector('.wp-block-jetpack-map');const r=e.getBoundingClientRect();const c=getComputedStyle(e);return {w:r.width,h:r.height,cls:e.className,style:e.getAttribute('style'),kids:[...e.children].map(k=>k.tagName+'.'+k.className+':'+Math.round(k.getBoundingClientRect().height)),next:e.nextElementSibling.outerHTML.slice(0,60)}})));}
await b.close();
