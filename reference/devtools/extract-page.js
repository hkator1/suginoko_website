// Run in the page context (browser console or Claude_Browser__javascript_tool).
// Returns a Markdown summary of the current page: meta, headings, anchors, images, links, embeds, styles, text.
(() => {
const strip=u=>{try{const x=new URL(u,location.href);return decodeURI(x.origin+x.pathname)}catch(e){return u}};
const q=s=>document.querySelector(s);
const main=q('main')||document.body;
const L=[];
L.push(`# ${decodeURI(location.pathname)}`,'',`- URL: ${decodeURI(location.href)}`,`- Title: ${document.title}`,`- Canonical: ${decodeURI(q('link[rel=canonical]')?.href||'')}`,`- Meta description: ${(q('meta[name=description]')?.content||'').slice(0,300)}`,`- og:image: ${q('meta[property="og:image"]')?.content||''}`,`- Shortlink: ${q('link[rel=shortlink]')?.href||''}`,`- Body classes: ${document.body.className.split(' ').filter(c=>/page-id|template|postid|single|home/.test(c)).join(' ')}`,`- Page height @${innerWidth}px: ${document.documentElement.scrollHeight}px`,'');
L.push('## Headings (in order)','');[...main.querySelectorAll('h1,h2,h3,h4,h5')].forEach(h=>L.push(`- ${h.tagName}${h.id?' #'+h.id:''}: ${h.innerText.replace(/\s+/g,' ').trim()}`));
const ids=[...main.querySelectorAll('[id]')].map(e=>e.id).filter(i=>!/^(wp-|jp-|mk-|block-|ng-lb)/.test(i));
L.push('','## Anchor IDs in content','',ids.length?ids.map(i=>'- #'+i).join('\n'):'- (none)');
const seen=new Map();
[...document.querySelectorAll('main img')].forEach(i=>{const s=strip(i.currentSrc||i.src||i.dataset.src||'');const k=s;if(!seen.has(k))seen.set(k,{s,alt:i.alt,r:Math.round(i.getBoundingClientRect().width)+'x'+Math.round(i.getBoundingClientRect().height),ctx:i.closest('#suginoko-track')?'marquee':i.closest('.wp-block-gallery')?'gallery':i.closest('.ng-row')?'ng-row (events)':i.closest('.wp-block-cover')?'cover':i.closest('.wp-block-media-text')?'media-text':'image',orig:i.dataset.origFile||'',n:0});seen.get(k).n++});
L.push('','## Images in content (unique, document order)','','| # | context | rendered | uses | alt | src |','|---|---|---|---|---|---|');
[...seen.values()].forEach((v,ix)=>L.push(`| ${ix+1} | ${v.ctx} | ${v.r} | ${v.n} | ${v.alt.replace(/\|/g,'/')} | ${v.s} |`));
const bgs=[...new Set([...main.querySelectorAll('*')].map(e=>getComputedStyle(e).backgroundImage).filter(b=>b&&b.includes('url(')))];
if(bgs.length)L.push('','## CSS background images','',...bgs.map(b=>'- '+b));
L.push('','## Links in content','');[...main.querySelectorAll('a[href]')].filter(a=>!/^#ng-|^#$/.test(a.getAttribute('href'))&&!a.querySelector('img.ng-lb-img')).forEach(a=>{const h=a.getAttribute('href');L.push(`- [${a.innerText.trim().replace(/\s+/g,' ').slice(0,50)||(a.querySelector('img')?'(image)':'')}](${(()=>{try{return decodeURI(h)}catch(e){return h}})()})`)});
const emb=[...main.querySelectorAll('iframe,video,.wp-block-embed,.wp-block-jetpack-map,.wp-block-jetpack-slideshow,.tiled-gallery')];
L.push('','## Embeds / dynamic blocks','',emb.length?emb.map(e=>`- ${e.tagName}.${(e.className||'').toString().split(' ')[0]} src=${e.src||e.querySelector?.('iframe')?.src||e.dataset?.mapProvider||''} height=${Math.round(e.getBoundingClientRect().height)}px`).join('\n'):'- (none)');
L.push('','## Block types used','',[...new Set([...main.querySelectorAll('[class*="wp-block-"]')].map(e=>[...e.classList].find(c=>/^wp-block-[a-z-]+$/.test(c))).filter(Boolean))].join(', '));
const cc=[...new Set([...main.querySelectorAll('[class]')].flatMap(e=>[...e.classList]).filter(c=>/^(ng-|photo-|sugi|is-style-)/.test(c)))];
L.push('','## Custom / style classes','',cc.join(', ')||'(none)');
L.push('','## Visible text (main)','','```text',main.innerText.trim(),'```');
return L.join('\n');
})()
