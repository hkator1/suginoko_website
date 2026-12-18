import { chromium } from 'playwright-core'; import fs from 'fs';
const exe=`${process.env.HOME}/Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`;
const b=await chromium.launch({executablePath:exe});
for (const base of ['https://suginokoschool.com','http://localhost:8766']){
  const p=await (await b.newContext({viewport:{width:1440,height:900}})).newPage();
  await p.goto(base+'/',{waitUntil:'networkidle'});
  const r=await p.evaluate(()=>{
    const q=s=>{const e=document.querySelector(s);if(!e)return null;const c=getComputedStyle(e),r=e.getBoundingClientRect();return [Math.round(r.x),Math.round(r.width),c.maxWidth,c.paddingLeft,c.marginLeft,c.display].join(' | ')};
    return {body:q('body'),sites:q('.wp-site-blocks'),main:q('main'),content:q('main > .entry-content'),grp:q('main .wp-block-group.alignfull'),cols:q('main .wp-block-columns.alignwide'),img:q('.wp-block-column img'),root:getComputedStyle(document.documentElement).getPropertyValue('--wp--style--global--content-size')+' / '+getComputedStyle(document.documentElement).getPropertyValue('--wp--style--global--wide-size')}
  });
  console.log(base,JSON.stringify(r,null,1));
}
await b.close();
