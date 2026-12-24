// Measures each <img src=/images/...>'s rendered width at 390px and 1440px viewports -> site/images/_opt/sizes.json
// usage: node build.mjs && node tools/serve.mjs 4173 &  then  node tools/measure_img_sizes.mjs
import { chromium } from 'playwright-core'; import fs from 'fs';
const routes=['/','/園について/','/園での生活/','/年間行事/','/給食/','/news/','/入園募集/'];
const d=fs.readdirSync(process.env.HOME+'/Library/Caches/ms-playwright').find(x=>x.startsWith('chromium-'));
const b=await chromium.launch({executablePath:process.env.CHROME||`${process.env.HOME}/Library/Caches/ms-playwright/${d}/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`});
const out={};
for(const [i,w] of [[0,390],[1,1440]]){
  const p=await (await b.newContext({viewport:{width:w,height:900}})).newPage();
  for(const r of routes){
    await p.goto('http://localhost:4173'+r,{waitUntil:'load'}); await p.waitForTimeout(400);
    const rows=await p.$$eval('img',im=>im.map(i=>[i.getAttribute('data-orig-src')||i.getAttribute('src'),Math.round(i.getBoundingClientRect().width)]));
    for(const [src,wd] of rows){ if(!src||!src.startsWith('/images/')||wd<2) continue; (out[src]??=[0,0])[i]=Math.max(out[src][i]||0,wd); }
  }
}
await b.close();
fs.writeFileSync('site/images/_opt/sizes.json',JSON.stringify(out));
console.log(Object.keys(out).length,'images measured');
