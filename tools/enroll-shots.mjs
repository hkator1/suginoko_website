// usage: node tools/enroll-shots.mjs <outDir>   (needs `node tools/serve.mjs 4173` running)
// Screenshots the native enrollment page (.sgf) at desktop/tablet/mobile widths for QA.
import { chromium } from 'playwright-core';
import fs from 'fs';
const out=process.argv[2]||'scratch/enroll-shots'; fs.mkdirSync(out,{recursive:true});
const d=fs.readdirSync(process.env.HOME+'/Library/Caches/ms-playwright').find(x=>x.startsWith('chromium-'));
const b=await chromium.launch({executablePath:`${process.env.HOME}/Library/Caches/ms-playwright/${d}/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`});
for(const [n,w] of [['desktop',1440],['tablet',820],['mobile',390]]){
  const p=await (await b.newContext({viewport:{width:w,height:900},deviceScaleFactor:2})).newPage();
  await p.goto('http://localhost:4173/入園募集/',{waitUntil:'networkidle'});
  await p.evaluate(()=>document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager'));
  await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1200);
  await p.screenshot({path:`${out}/${n}-full.png`,fullPage:true});
  await p.locator('.sgf').screenshot({path:`${out}/${n}-sheet.png`});
}
await b.close();
