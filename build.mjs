// Static site builder: site/ -> dist/. No dependencies. Usage: node build.mjs
import fs from 'fs'; import path from 'path';
const S='site', D='dist', SITE='https://suginokoschool.com';
const rd=f=>fs.readFileSync(path.join(S,f),'utf8');
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const cfg=JSON.parse(rd('site.json')); const subRaw=s=>s.replace(/\{\{(\w+)\}\}/g,(m,k)=>k in cfg?String(cfg[k]):m); const sub=s=>s.replace(/\{\{(\w+)\}\}/g,(m,k)=>k in cfg?esc(String(cfg[k])):m);
const deep=o=>typeof o==='string'?subRaw(o):Array.isArray(o)?o.map(deep):o&&typeof o==='object'?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,deep(v)])):o; const pages=deep(JSON.parse(rd('pages.json'))), nav=JSON.parse(rd('nav.json'));
const chev='<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" focusable="false"><path d="M1.50002 4L6.00002 8L10.5 4" stroke-width="1.5"></path></svg>';
const item=(i,cur)=>{
  const a=`<a class="wp-block-navigation-item__content" href="${esc(i.href)}"><span class="wp-block-navigation-item__label">${i.label}</span></a>`;
  if(!i.children) return `<li class="wp-block-navigation-item wp-block-navigation-link${i.mobileOnly?' sg-mobile-only':''}">${a}</li>`;
  return `<li class="wp-block-navigation-item has-child open-on-hover-click wp-block-navigation-submenu">${a}<button aria-label="${i.label} submenu" aria-expanded="false" class="wp-block-navigation__submenu-icon wp-block-navigation-submenu__toggle">${chev}</button><ul class="wp-block-navigation__submenu-container wp-block-navigation-submenu">${i.children.map(c=>item(c)).join('')}</ul></li>`;
};
const navHtml=`<nav class="is-responsive order-1 md:order-0 wp-block-navigation is-layout-flex wp-block-navigation-is-layout-flex" aria-label="Header Navigation"><button aria-haspopup="dialog" aria-label="Open menu" class="wp-block-navigation__responsive-container-open"><svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 7.5h16v1.5H4z"></path><path d="M4 15h16v1.5H4z"></path></svg></button><div class="wp-block-navigation__responsive-container" id="modal-1" tabindex="-1"><div class="wp-block-navigation__responsive-close" tabindex="-1"><div class="wp-block-navigation__responsive-dialog" aria-label="メニュー"><button aria-label="Close menu" class="wp-block-navigation__responsive-container-close"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="m13.06 12 6.47-6.47-1.06-1.06L12 10.94 5.53 4.47 4.47 5.53 10.94 12l-6.47 6.47 1.06 1.06L12 13.06l6.47 6.47 1.06-1.06L13.06 12Z"></path></svg></button><div class="wp-block-navigation__responsive-container-content" id="modal-1-content"><ul class="wp-block-navigation__container is-responsive order-1 md:order-0 wp-block-navigation">${nav.items.map(i=>item(i)).join('')}</ul></div></div></div></div></nav>`;
const header=rd('partials/header.html').replace('{{nav}}',navHtml).replaceAll('{{cta_href}}',nav.cta.href).replaceAll('{{cta_label}}',nav.cta.label);

// --- Responsive images: srcset/sizes from tools/make_variants.py + tools/measure_img_sizes.mjs, lazy-loading, width/height ---
let MAN={},SZ={}; try{MAN=JSON.parse(rd('images/_opt/manifest.json'));SZ=JSON.parse(rd('images/_opt/sizes.json'));}catch{}
const optImgs=(html,eager=1)=>{let n=0;return html.replace(/<img\b[^>]*>/g,tag=>{
  n++; const src=(tag.match(/\ssrc="([^"]+)"/)||[])[1], e=src&&MAN[src]; if(!e) return tag;
  const sl=tag.endsWith('/>'); let t=tag.replace(/\s*\/?>$/,''); const add=[];
  if(e.v.length&&!/\ssrcset=/.test(t)){const [mw,dw]=SZ[src]||[0,0];
    add.push(`srcset="${[...e.v.map(([w,u])=>`${u} ${w}w`),`${src} ${e.w}w`].join(', ')}"`);
    add.push(`sizes="${mw&&dw?`(max-width: 700px) ${mw}px, ${dw}px`:'100vw'}"`);}
  if(!/\swidth=/.test(t)&&!/\sstyle="[^"]*width/.test(t)) add.push(`width="${e.w}" height="${e.h}"`);
  if(!/\sloading=/.test(t)) add.push(n>eager?'loading="lazy" decoding="async"':'decoding="async"');
  return t+' '+add.join(' ')+(sl?' />':'>');});};
const hero=optImgs(rd('partials/hero.html')), footer=rd('partials/footer.html'), notice=sub(rd('partials/enrollment-notice.html'));

const ORG={"@type":["ChildCare","Preschool"],"@id":SITE+"/#organization","name":"すぎのこスクール","alternateName":"Suginoko School","url":SITE+"/","logo":SITE+"/images/2026/07/suginoko-logo-since1997-v2.png","image":SITE+"/images/2026/05/crayon_frame_photo.png","description":"ワシントン州レドモンドにある、日本語で保育をしている保育園・幼稚園。","telephone":"+"+cfg.phoneTel.replace(/^\+/,"").replace(/^1/,"1-").replace(/^1-(\d{3})(\d{3})(\d{4})$/,"1-$1-$2-$3"),"email":cfg.email,"hasMap":"https://www.google.com/maps?q=47.6779929,-122.1267607","foundingDate":"1997","address":{"@type":"PostalAddress","streetAddress":"8460 160th Ave NE","addressLocality":"Redmond","addressRegion":"WA","postalCode":"98052","addressCountry":"US"},"geo":{"@type":"GeoCoordinates","latitude":47.6779929,"longitude":-122.1267607},"areaServed":["Redmond","Bellevue","Kirkland","Seattle Eastside"],"knowsLanguage":["ja","en"],"sameAs":["https://www.facebook.com/suginokoschool/"],"typicalAgeRange":"1-5","slogan":"子供たちの「できた！」を大切に。"};
const jsonld=(name,m,url,ogImg)=>{
  const g=[ORG,{"@type":"WebSite","@id":SITE+"/#website","url":SITE+"/","name":"すぎのこスクール","inLanguage":"ja","publisher":{"@id":SITE+"/#organization"}},
    {"@type":"WebPage","@id":url+"#webpage","url":url,"name":m.title,"description":m.description,"inLanguage":"ja","isPartOf":{"@id":SITE+"/#website"},"about":{"@id":SITE+"/#organization"}}];
  if(name!=='home') g.push({"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"トップページ","item":SITE+"/"},{"@type":"ListItem","position":2,"name":m.srH1||m.ogTitle||m.title,"item":url}]});
  return {"@context":"https://schema.org","@graph":g};
};
fs.rmSync(D,{recursive:true,force:true}); fs.mkdirSync(D,{recursive:true});
fs.cpSync(path.join(S,'public'),D,{recursive:true});
for(const d of ['css','js','images','fonts']) fs.cpSync(path.join(S,d),path.join(D,d),{recursive:true});
const withH1=(h,m)=>(m.srH1&&!/<h1[\s>]/.test(h))?h.replace(/(<main[^>]*>)/,`$1<h1 class="screen-reader-text">${esc(m.srH1)}</h1>`):h;
// Cache-bust token = hash of css/js contents (deterministic builds; changes only when assets change)
import crypto from 'crypto'; import { execSync } from 'child_process';
const ver=(()=>{const h=crypto.createHash('md5');for(const d of ['css','js'])for(const f of fs.readdirSync(path.join(S,d)).sort())h.update(f).update(fs.readFileSync(path.join(S,d,f)));return h.digest('hex').slice(0,8);})();
const sitemap=[];
for(const [name,m] of Object.entries(pages)){
  const isHome=name==='home';
  const url=SITE+m.route;
  const desc=m.description||'';
  const ogImg=m.ogImage?m.ogImage.replace(/^https?:\/\/[^/]+\/wp-content\/uploads\//,SITE+'/images/'):'';
  const head=`<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="${m.noindex?'noindex, follow':'index, follow, max-image-preview:large'}">
<title>${esc(m.title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(m.ogTitle||m.title)}">
<meta property="og:description" content="${esc(m.ogDescription||desc)}">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="すぎのこスクール">
<meta property="og:locale" content="ja_JP">
<meta name="google-site-verification" content="6EwWIaGToundKZXkvMJNnNHno9KuKudc02kIZOt8ftg">
<meta name="theme-color" content="#ffffff">
${ogImg?`<meta property="og:image" content="${ogImg}">`:''}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(m.ogTitle||m.title)}">
<meta name="twitter:description" content="${esc(m.ogDescription||desc)}">
${ogImg?`<meta name="twitter:image" content="${ogImg}">`:''}
<link rel="manifest" href="/manifest.webmanifest">
<script type="application/ld+json">${JSON.stringify(jsonld(name,m,url,ogImg))}</script>
<link rel="icon" type="image/png" sizes="32x32" href="/icons/icon-32.png">
<link rel="icon" type="image/png" sizes="192x192" href="/icons/icon-192.png">
<link rel="apple-touch-icon" href="/icons/icon-180.png">
${isHome?`<link rel="preload" as="image" href="${hero.match(/src="([^"]+)"/)[1]}"${(hero.match(/srcset="([^"]+)"/)||[])[1]?` imagesrcset="${hero.match(/srcset="([^"]+)"/)[1]}" imagesizes="${hero.match(/sizes="([^"]+)"/)[1]}"`:''} fetchpriority="high">`:''}
<link rel="stylesheet" href="/css/wp-a.css?v=${ver}">
<link rel="stylesheet" href="/css/page-${m.cssFrom||name}.css?v=${ver}">
<link rel="stylesheet" href="/css/wp-b.css?v=${ver}">
<link rel="stylesheet" href="/css/site.css?v=${ver}">${(m.extraCss||'').split(',').filter(Boolean).map(c=>`
<link rel="stylesheet" href="/css/${c.trim()}.css?v=${ver}">`).join('')}`;
  const html=`<!DOCTYPE html>
<html lang="ja">
<head>
${head}
</head>
<body class="${m.bodyClass.replace(/\s*(jetpack-\S+|customizer-styles-applied)/g,'')}">
<a class="skip-link screen-reader-text" id="wp-skip-link" href="#wp--skip-link--target">メインコンテンツへ移動</a>
<div class="wp-site-blocks">${header}${isHome?hero:''}</header>
${isHome?notice:''}${optImgs(withH1(sub(rd(`pages/${name}.html`)),m),m.eagerImages??1)}
${footer}
</div>
<script src="/js/site.js?v=${ver}" defer></script>
<script src="/js/analytics.js?v=${ver}" defer></script>
</body>
</html>
`;
  const out=path.join(D,decodeURIComponent(m.route));
  const left=html.match(/\{\{\w+\}\}/g); if(left) throw new Error(`Unresolved placeholder(s) ${[...new Set(left)].join(', ')} in page "${name}" — add the key to site/site.json`);
  fs.mkdirSync(out,{recursive:true}); fs.writeFileSync(path.join(out,'index.html'),html);
  if(m.noindex){fs.copyFileSync(path.join(out,'index.html'),path.join(D,'404.html'));fs.rmSync(out,{recursive:true,force:true});continue;}
  sitemap.push(url);
}
const today=(()=>{try{return execSync('git log -1 --format=%cs',{stdio:['ignore','pipe','ignore']}).toString().trim()||null}catch{return null}})()||new Date().toISOString().slice(0,10);
fs.writeFileSync(path.join(D,'manifest.webmanifest'),JSON.stringify({name:'すぎのこスクール',short_name:'すぎのこ',lang:'ja',start_url:'/',display:'standalone',background_color:'#FFFEF5',theme_color:'#ffffff',icons:[{src:'/icons/icon-192.png',sizes:'192x192',type:'image/png'},{src:'/icons/icon-512.png',sizes:'512x512',type:'image/png'}]}));
fs.writeFileSync(path.join(D,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap.map(u=>`<url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
console.log('built',sitemap.length,'pages ->',D);
