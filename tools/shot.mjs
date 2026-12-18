// usage: node shot.mjs <baseUrl> <outDir> [pages...]
import { chromium } from 'playwright-core';
import fs from 'fs';
const [base, out, ...only] = process.argv.slice(2);
const exe = process.env.CHROME || fs.readdirSync(process.env.HOME+'/Library/Caches/ms-playwright').filter(d=>d.startsWith('chromium-'))
  .map(d=>`${process.env.HOME}/Library/Caches/ms-playwright/${d}/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`)[0];
const pages = {home:'/',about:'/園について/',class:'/園での生活/',events:'/年間行事/',meals:'/給食/',news:'/news/'};
fs.mkdirSync(out,{recursive:true});
const b = await chromium.launch({executablePath: exe});
for (const w of [1440,768,390]) {
  const ctx = await b.newContext({viewport:{width:w,height:900}});
  const p = await ctx.newPage();
  for (const [k,path] of Object.entries(pages)) {
    if (only.length && !only.includes(k)) continue;
    await p.goto(base+path,{waitUntil:'networkidle'}).catch(e=>console.log('goto',k,e.message));
    // trigger lazy images
    await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,60));}window.scrollTo(0,0);});
    await p.waitForTimeout(800);
    await p.screenshot({path:`${out}/${k}-${w}.png`,fullPage:true});
    const m = await p.evaluate(()=>({h:document.documentElement.scrollHeight,sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth}));
    console.log(k,w,JSON.stringify(m));
  }
  await ctx.close();
}
await b.close();
