// Static site builder: site/ -> dist/. No dependencies. Usage: node build.mjs
import fs from 'fs'; import path from 'path';
const S='site', D='dist', SITE='https://suginokoschool.com';
const rd=f=>fs.readFileSync(path.join(S,f),'utf8');
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const cfg=JSON.parse(rd('site.json')); const sub=s=>s.replace(/\{\{(\w+)\}\}/g,(m,k)=>k in cfg?cfg[k]:m);
const pages=JSON.parse(rd('pages.json')), nav=JSON.parse(rd('nav.json'));
const chev='<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" focusable="false"><path d="M1.50002 4L6.00002 8L10.5 4" stroke-width="1.5"></path></svg>';
const item=(i,cur)=>{
  const a=`<a class="wp-block-navigation-item__content" href="${esc(i.href)}"><span class="wp-block-navigation-item__label">${i.label}</span></a>`;
  if(!i.children) return `<li class="wp-block-navigation-item wp-block-navigation-link">${a}</li>`;
  return `<li class="wp-block-navigation-item has-child open-on-hover-click wp-block-navigation-submenu">${a}<button aria-label="${i.label} submenu" aria-expanded="false" class="wp-block-navigation__submenu-icon wp-block-navigation-submenu__toggle">${chev}</button><ul class="wp-block-navigation__submenu-container wp-block-navigation-submenu">${i.children.map(c=>item(c)).join('')}</ul></li>`;
};
const navHtml=`<nav class="is-responsive order-1 md:order-0 wp-block-navigation is-layout-flex wp-block-navigation-is-layout-flex" aria-label="Header Navigation"><button aria-haspopup="dialog" aria-label="Open menu" class="wp-block-navigation__responsive-container-open"><svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 7.5h16v1.5H4z"></path><path d="M4 15h16v1.5H4z"></path></svg></button><div class="wp-block-navigation__responsive-container" id="modal-1" tabindex="-1"><div class="wp-block-navigation__responsive-close" tabindex="-1"><div class="wp-block-navigation__responsive-dialog" aria-label="Menu"><button aria-label="Close menu" class="wp-block-navigation__responsive-container-close"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="m13.06 12 6.47-6.47-1.06-1.06L12 10.94 5.53 4.47 4.47 5.53 10.94 12l-6.47 6.47 1.06 1.06L12 13.06l6.47 6.47 1.06-1.06L13.06 12Z"></path></svg></button><div class="wp-block-navigation__responsive-container-content" id="modal-1-content"><ul class="wp-block-navigation__container is-responsive order-1 md:order-0 wp-block-navigation">${nav.items.map(i=>item(i)).join('')}</ul></div></div></div></div></nav>`;
const header=rd('partials/header.html').replace('{{nav}}',navHtml).replaceAll('{{cta_href}}',nav.cta.href).replaceAll('{{cta_label}}',nav.cta.label);
const hero=rd('partials/hero.html'), footer=rd('partials/footer.html'), notice=sub(rd('partials/enrollment-notice.html'));
fs.rmSync(D,{recursive:true,force:true}); fs.mkdirSync(D,{recursive:true});
fs.cpSync(path.join(S,'public'),D,{recursive:true});
for(const d of ['css','js','images','fonts']) fs.cpSync(path.join(S,d),path.join(D,d),{recursive:true});
const ver=Date.now().toString(36);
const sitemap=[];
for(const [name,m] of Object.entries(pages)){
  const isHome=name==='home';
  const url=SITE+m.route;
  const desc=m.description||'';
  const head=`<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="max-image-preview:large">
<title>${esc(m.title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(m.ogTitle||m.title)}">
<meta property="og:description" content="${esc(m.ogDescription||desc)}">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="すぎのこスクール">
${m.ogImage?`<meta property="og:image" content="${m.ogImage.replace(/^https?:\/\/[^/]+\/wp-content\/uploads\//,SITE+'/images/')}">`:''}
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/images/2026/09/suginoko-site-icon.jpg" sizes="any">
<link rel="apple-touch-icon" href="/images/2026/09/suginoko-site-icon.jpg">
<link rel="stylesheet" href="/css/wp-a.css?v=${ver}">
<link rel="stylesheet" href="/css/page-${m.cssFrom||name}.css?v=${ver}">
<link rel="stylesheet" href="/css/wp-b.css?v=${ver}">
<link rel="stylesheet" href="/css/site.css?v=${ver}">`;
  const html=`<!DOCTYPE html>
<html lang="ja">
<head>
${head}
</head>
<body class="${m.bodyClass.replace(/\s*(jetpack-\S+|customizer-styles-applied)/g,'')}">
<a class="skip-link screen-reader-text" id="wp-skip-link" href="#wp--skip-link--target">Skip to content</a>
<div class="wp-site-blocks">${header}${isHome?hero:''}</header>
${isHome?notice:''}${sub(rd(`pages/${name}.html`))}
${footer}
</div>
<script src="/js/site.js?v=${ver}" defer></script>
</body>
</html>
`;
  const out=path.join(D,decodeURIComponent(m.route));
  fs.mkdirSync(out,{recursive:true}); fs.writeFileSync(path.join(out,'index.html'),html);
  sitemap.push(url);
}
fs.writeFileSync(path.join(D,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap.map(u=>`<url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log('built',sitemap.length,'pages ->',D);
