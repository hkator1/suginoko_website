// Live vs local DOM/geometry + pixel comparison.
// usage: node compare.mjs [--local http://localhost:8766] [--live https://suginokoschool.com] [pages...]
import { chromium } from 'playwright-core'; import fs from 'fs'; import { PNG } from 'pngjs'; import pixelmatch from 'pixelmatch';
const args=process.argv.slice(2); const opt=k=>{const i=args.indexOf(k);return i>=0?args.splice(i,2)[1]:null};
const LOCAL=opt('--local')||'http://localhost:8766', LIVE=opt('--live')||'https://suginokoschool.com', OUT=opt('--out')||'../scratch/compare';
const HIDE=opt('--hide'); const only=args;
const exe=`${process.env.HOME}/Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`;
const pages={home:'/',about:'/園について/',class:'/園での生活/',events:'/年間行事/',meals:'/給食/',news:'/news/'};
const W=[1440,768,390]; fs.mkdirSync(OUT,{recursive:true});
const base=u=>decodeURIComponent((u||'').split('?')[0].split('/').pop());
const collect=()=>{
  const R=e=>{const r=e.getBoundingClientRect();return [Math.round(r.x),Math.round(r.y+scrollY),Math.round(r.width),Math.round(r.height)]};
  const out={imgs:[],text:[],links:[],h:document.documentElement.scrollHeight,sw:document.documentElement.scrollWidth};
  document.querySelectorAll('main img, header img').forEach(e=>out.imgs.push({m:!!e.closest('#suginoko-track'),f:(e.currentSrc||e.src),r:R(e),fit:getComputedStyle(e).objectFit,alt:e.alt}));
  document.querySelectorAll('main :is(h1,h2,h3,h4,h5,h6,p,li,figcaption), footer p').forEach(e=>{if(e.closest('.screen-reader-text,.sg-notice,.sg-enroll')||e.classList.contains('screen-reader-text'))return;const t=e.textContent.replace(/\s+/g,' ').trim(); if(t){const c=getComputedStyle(e);out.text.push({t,r:R(e),fs:c.fontSize,col:c.color,ff:c.fontFamily.split(',')[0],fw:c.fontWeight,ta:c.textAlign})}});
  document.querySelectorAll('header a, main a, footer a').forEach(e=>out.links.push({t:e.textContent.replace(/\s+/g,' ').trim(),h:e.getAttribute('href')}));
  return out;
};
async function load(ctx,url,hide){
  const p=await ctx.newPage(); await p.goto(url,{waitUntil:'load',timeout:60000}).catch(e=>console.log('  goto',e.message));
  await p.addStyleTag({content:'*{animation:none!important;transition:none!important}'+(hide&&HIDE?HIDE+'{display:none!important}':'')}); // freeze marquee for stable compare
  await p.evaluate(async()=>{document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager');for(let y=0;y<document.documentElement.scrollHeight;y+=500){scrollTo(0,y);await new Promise(r=>setTimeout(r,80));}scrollTo(0,0)});
  await p.waitForLoadState('networkidle',{timeout:8000}).catch(()=>{}); await p.waitForTimeout(2500);
  return p;
}
const b=await chromium.launch({executablePath:exe}); const report=[];
for(const w of W){
  const ctx=await b.newContext({viewport:{width:w,height:900}});
  for(const [k,path] of Object.entries(pages)){
    if(only.length&&!only.includes(k))continue;
    const [pl,pn]=[await load(ctx,LIVE+path,false),await load(ctx,LOCAL+path,true)];
    const [a,c]=[await pl.evaluate(collect),await pn.evaluate(collect)];
    const issues=[];
    if(Math.abs(a.h-c.h)>4) issues.push(`height live ${a.h} vs local ${c.h}`);
    if(c.sw>w) issues.push(`local horizontal overflow ${c.sw}>${w}`);
    if(a.imgs.length!==c.imgs.length) issues.push(`img count ${a.imgs.length} vs ${c.imgs.length}`);
    a.imgs.forEach((x,i)=>{const y=c.imgs[i]; if(!y)return; if(base(x.f)!==base(y.f)) issues.push(`img#${i} file ${base(x.f)} vs ${base(y.f)}`); else if(!x.m&&x.r.some((v,j)=>Math.abs(v-y.r[j])>3)) issues.push(`img#${i} ${base(x.f)} rect ${x.r} vs ${y.r}`); if((x.alt||'')!==(y.alt||'')) issues.push(`img#${i} alt`);});
    if(a.text.length!==c.text.length) issues.push(`text count ${a.text.length} vs ${c.text.length}`);
    a.text.forEach((x,i)=>{const y=c.text[i]; if(!y)return; if(x.t!==y.t) issues.push(`text#${i} "${x.t.slice(0,30)}" vs "${y.t.slice(0,30)}"`); else{ if(x.r.some((v,j)=>Math.abs(v-y.r[j])>3)) issues.push(`text#${i} "${x.t.slice(0,24)}" rect ${x.r} vs ${y.r}`); for(const f of ['fs','col','ff','fw','ta']) if(x[f]!==y[f]) issues.push(`text#${i} "${x.t.slice(0,24)}" ${f} ${x[f]} vs ${y[f]}`);}});
    const norm=h=>(h||'').replace(/^https?:\/\/(suginokoschool\.com|mikiko1113-koiau\.wordpress\.com)/,'').replace(/%[0-9a-f]{2}/gi,m=>m.toUpperCase());
    if(a.links.length!==c.links.length) issues.push(`link count ${a.links.length} vs ${c.links.length}`);
    a.links.forEach((x,i)=>{const y=c.links[i]; if(y&&(x.t!==y.t||decodeURIComponent(norm(x.h))!==decodeURIComponent(norm(y.h)))) issues.push(`link#${i} ${x.t}→${x.h} vs ${y.t}→${y.h}`)});
    // pixels
    await pl.screenshot({path:`${OUT}/${k}-${w}-live.png`,fullPage:true}); await pn.screenshot({path:`${OUT}/${k}-${w}-local.png`,fullPage:true});
    const A=PNG.sync.read(fs.readFileSync(`${OUT}/${k}-${w}-live.png`)),B=PNG.sync.read(fs.readFileSync(`${OUT}/${k}-${w}-local.png`));
    const hh=Math.min(A.height,B.height); const diff=new PNG({width:A.width,height:hh});
    const n=pixelmatch(A.data.subarray(0,A.width*hh*4),B.data.subarray(0,A.width*hh*4),diff.data,A.width,hh,{threshold:0.15});
    fs.writeFileSync(`${OUT}/${k}-${w}-diff.png`,PNG.sync.write(diff));
    const pct=(100*n/(A.width*hh)).toFixed(2);
    report.push({page:k,w,pct:+pct,issues});
    console.log(`${k} @${w}: pixel diff ${pct}%  issues ${issues.length}`); issues.slice(0,12).forEach(i=>console.log('   -',i));
    await pl.close(); await pn.close();
  }
  await ctx.close();
}
fs.writeFileSync(`${OUT}/report.json`,JSON.stringify(report,null,1)); await b.close();
