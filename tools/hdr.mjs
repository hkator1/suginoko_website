import { chromium } from 'playwright-core';
const exe=`${process.env.HOME}/Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`;
const b=await chromium.launch({executablePath:exe});
for(const [n,base] of [['live','https://suginokoschool.com'],['local','http://localhost:8766']]) for(const w of [1024,768,390,360]){
 const p=await (await b.newContext({viewport:{width:w,height:300}})).newPage(); await p.goto(base+'/about/'.replace('about','園について'),{waitUntil:'networkidle'});
 await p.screenshot({path:`../scratch/compare/hdr-${n}-${w}.png`,clip:{x:0,y:0,width:w,height:200}});
}
await b.close();
