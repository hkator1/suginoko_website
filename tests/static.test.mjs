// Static/integration checks on dist/ : links, anchors, assets, SEO, no WordPress leftovers.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'fs'; import path from 'path';
const D='dist', allPages=JSON.parse(fs.readFileSync('site/pages.json','utf8').replace(/\{\{(\w+)\}\}/g,(m,k)=>JSON.parse(fs.readFileSync('site/site.json','utf8'))[k]??m)), pages=Object.fromEntries(Object.entries(allPages).filter(([k,v])=>!v.noindex)), nav=JSON.parse(fs.readFileSync('site/nav.json','utf8'));
const file=r=>path.join(D,decodeURIComponent(r),r.endsWith('/')?'index.html':'');
const html=n=>fs.readFileSync(file(pages[n].route),'utf8');
const ids=h=>new Set([...h.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]));
test('six routes exist with expected titles',()=>{
  assert.deepEqual(Object.values(pages).map(p=>p.route).sort(),['/','/news/','/園について/','/園での生活/','/年間行事/','/給食/','/入園募集/'].sort());
  for(const n in pages){assert.ok(fs.existsSync(file(pages[n].route)),n); assert.ok(html(n).includes('<title>'+pages[n].title.replace(/&/g,'&amp;')+'</title>'),n+' title');}
});
test('lang=ja, canonical, description, og present on every page',()=>{for(const n in pages){const h=html(n);assert.match(h,/<html lang="ja">/);assert.match(h,/<link rel="canonical" href="https:\/\/suginokoschool\.com/);assert.match(h,/<meta name="description" content="[^"]+/,n);assert.match(h,/og:title/);}});
test('menu matches nav.json order and labels',()=>{
  const labels=[];(function w(a){for(const i of a){labels.push(i.label);if(i.children)w(i.children)}})(nav.items);
  const h=html('home'); const got=[...h.matchAll(/wp-block-navigation-item__label">([^<]+)</g)].map(m=>m[1]);
  assert.deepEqual(got,labels);
  assert.deepEqual(labels,['トップページ','園について','ごあいさつ','スタッフ紹介','施設紹介','園での生活','クラス案内','保育園','幼稚園','年間行事','給食','お知らせ','見学予約','2027年度 入園募集']);
});
test('every internal link resolves, and every #anchor exists on target page',()=>{
  for(const n in pages){const h=html(n);
    for(const m of h.matchAll(/href="([^"]+)"/g)){const u=m[1];
      if(/^(mailto:|tel:|https?:|#)/.test(u)||u.startsWith('/icons/')||u==='/manifest.webmanifest'||u.startsWith('/css/')||u.startsWith('/images/')||u.startsWith('/js/')) continue;
      const [p,a]=u.split('#'); const f=file(p.endsWith('/')?p:p+'/'); assert.ok(fs.existsSync(f),`${n}: ${u} -> missing page`);
      if(a) assert.ok(ids(fs.readFileSync(f,'utf8')).has(a),`${n}: ${u} -> missing anchor #${a}`);}
    for(const m of h.matchAll(/href="#([^"]+)"/g)) assert.ok(ids(h).has(m[1]),`${n}: local anchor #${m[1]}`);}
});
test('every local asset referenced exists (src, css url)',()=>{
  const refs=new Set();
  for(const n in pages){const h=html(n);for(const m of h.matchAll(/(?:src|href)="(\/(?:images|fonts|css|js)\/[^"?]+)/g))refs.add(m[1]);}
  for(const f of fs.readdirSync(D+'/css'))for(const m of fs.readFileSync(D+'/css/'+f,'utf8').matchAll(/url\(["']?(\/[^)"'?#]+)/g))refs.add(m[1]);
  for(const r of refs) assert.ok(fs.existsSync(path.join(D,decodeURIComponent(r))),'missing '+r);
});
test('no WordPress origin / CDN dependencies or tracking left in output',()=>{
  for(const n in pages){const h=html(n);
    for(const bad of ['mikiko1113','wordpress.com','wp.com','stats.wp','gravatar','jetpack','/wp-content/','page_id='])
      assert.ok(!h.replace(/wp-block-jetpack-map/g,'').toLowerCase().includes(bad),`${n} contains ${bad}`);}
  for(const f of fs.readdirSync(D+'/css')){const c=fs.readFileSync(D+'/css/'+f,'utf8');assert.ok(!/url\(["']?https?:/.test(c),f+' has remote url()');}
});
test('all images have alt attribute; same-origin only',()=>{
  for(const n in pages){for(const m of html(n).matchAll(/<img\b[^>]*>/g)){assert.match(m[0],/\salt="/,n+' '+m[0].slice(0,80));assert.ok(!/src="https?:/.test(m[0]),n+' remote img');}}
});
test('CTA (2027 enrollment) + menu mailto + contact info + enrollment form link',()=>{const h=html('home');assert.match(h,/href="mailto:contact@suginokoschool\.com"/);assert.match(h,/<a class="wp-block-button__link wp-element-button" href="\/入園募集\/">2027年度 入園募集<\/a>/);const FORM='https://docs.google.com/forms/d/1FUva9d7PxhT_SjT_IoJ_9QYQxk0Krh-XTx4yBn5yl64/viewform';assert.ok(h.includes('href="'+FORM+'"'),'form on home');assert.ok(html('enrollment').includes('href="'+FORM+'"'),'form on enrollment page');assert.ok(h.indexOf('sg-notice')>h.indexOf('wp-block-cover')&&h.indexOf('sg-notice')<h.indexOf('<main'),'notice sits between hero and main');const e=html('enrollment');assert.ok(e.includes('href="tel:+14258697651"')&&e.includes('href="mailto:contact@suginokoschool.com"'));assert.ok(!/\{\{/.test(h+e),'unresolved placeholder');for(const s of ['2027年8月31日時点で満2歳～','2027年1月5日（火）10時～1月26日（火）締切','午前8時45分～午後12時45分（給食あり）','＄200（受領後、正式に入園決定となります。）','href="mailto:contact@suginokoschool.com"','href="tel:+14258697651"'])assert.ok(h.includes(s),'home notice: '+s);for(const s of ['(425) 869-7651','8460 160th Ave. NE Redmond, WA 98052','contact@suginokoschool.com','午前8時から午後6時'])assert.ok(h.includes(s),s);});
test('sitemap + robots',()=>{const s=fs.readFileSync(D+'/sitemap.xml','utf8');for(const p of Object.values(pages))assert.ok(s.includes('https://suginokoschool.com'+p.route));assert.ok(!s.includes('hello-world'));assert.match(fs.readFileSync(D+'/robots.txt','utf8'),/Sitemap:/);});
test('single h1-less structure sanity: main landmark + skip link target',()=>{for(const n in pages){const h=html(n);assert.match(h,/<main id="wp--skip-link--target"/);assert.match(h,/href="#wp--skip-link--target"/);}});
test('vercel.json: legacy ?page_id redirects cover all six pages, build settings',()=>{
  const v=JSON.parse(fs.readFileSync('vercel.json','utf8')); assert.equal(v.outputDirectory,'dist'); assert.equal(v.buildCommand,'node build.mjs');
  const map=Object.fromEntries(v.redirects.filter(r=>r.has).map(r=>[r.has[0].value,r.destination]));
  assert.equal(map[4],undefined,'page_id=4 must not redirect (/ -> / loops); home serves directly'); assert.deepEqual(map,{10:'/news/',59:'/園での生活/',179:'/年間行事/',1088:'/給食/',1454:'/園について/'});
  for(const d of Object.values(map)) assert.ok(fs.existsSync(file(d)),d);
});
test('og:image of every page exists locally',()=>{for(const n in pages){const m=html(n).match(/og:image" content="https:\/\/suginokoschool\.com(\/images\/[^"]+)/);if(m)assert.ok(fs.existsSync(D+decodeURIComponent(m[1])),n+' '+m[1]);}});

test('SEO: unique titles & descriptions, one h1, JSON-LD valid, verification meta, noindex 404, icons+manifest',()=>{
  const titles=new Set(),descs=new Set();
  for(const n in pages){const h=html(n);const t=h.match(/<title>(.*?)<\/title>/)[1],d=h.match(/name="description" content="([^"]*)"/)[1];
    assert.ok(!titles.has(t)&&!descs.has(d),n+' duplicate');titles.add(t);descs.add(d);
    assert.ok(t.length<=75&&d.length>=40&&d.length<=200,`${n} lengths ${t.length}/${d.length}`);
    assert.equal((h.match(/<h1[\s>]/g)||[]).length,1,n+' h1 count');
    const ld=JSON.parse(h.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);const types=ld['@graph'].map(x=>JSON.stringify(x['@type']));
    assert.ok(types.some(x=>x.includes('ChildCare'))&&types.some(x=>x.includes('WebSite')),n+' ld types');
    assert.ok(h.includes('google-site-verification')&&h.includes('og:locale" content="ja_JP"')&&h.includes('twitter:image'),n);
    assert.match(h,/<meta name="robots" content="index, follow/);}
  assert.match(fs.readFileSync(D+'/404.html','utf8'),/noindex/);
  for(const f of ['icons/icon-32.png','icons/icon-192.png','icons/icon-512.png','icons/icon-180.png','manifest.webmanifest'])assert.ok(fs.existsSync(D+'/'+f),f);
  const ld=JSON.parse(html('home').match(/ld\+json">(.*?)<\/script>/s)[1])['@graph'][0];assert.equal(ld.telephone,'+1-425-869-7651');assert.equal(ld.address.postalCode,'98052');
});
test('enrollment page content comes from site.json (edit a key → page changes) and nothing is unresolved anywhere in dist',()=>{
  const cfg=JSON.parse(fs.readFileSync('site/site.json','utf8')), h=html('enrollment');
  for(const k of ['enrollAge','enrollOpen','enrollClose','enrollNotify','enrollHours','enrollFee','enrollYear'])assert.ok(h.includes(cfg[k].replace(/&/g,'&amp;')),k+' missing from page');
  const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(d+'/'+e.name):[d+'/'+e.name]);
  for(const f of walk(D).filter(f=>/\.(html|xml|webmanifest|txt)$/.test(f)))assert.ok(!/\{\{\w+\}\}/.test(fs.readFileSync(f,'utf8')),'unresolved placeholder in '+f);
  assert.ok(!/<img[^>]+(flyer\.|\.pdf)/i.test(h)&&!/\.pdf/i.test(h),'no PDF/flyer image on the enrollment page');
});
test('analytics script is on every page exactly once',()=>{for(const n in pages)assert.equal((html(n).match(/\/js\/analytics\.js\?v=/g)||[]).length,1,n);});
