#!/usr/bin/env python3
"""One-off: turn the crawled WordPress HTML (scratch/site_mirror) into editable site/ sources.
Re-runnable; overwrites site/pages/*.html, site/partials/*, site/pages.json, tools/images.txt, site/css/wp.css."""
import re, json, html, os, sys
from urllib.parse import unquote
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MIR=f'{ROOT}/scratch/site_mirror'; OUT=f'{ROOT}/site'
PAGES={'home':'/','about':'/園について/','class':'/園での生活/','events':'/年間行事/','meals':'/給食/','news':'/news/'}
ORIG=r'https?://(?:suginokoschool\.com|mikiko1113-koiau\.wordpress\.com)'
PAGEIDS={'4':'/','10':'/news/','59':'/園での生活/','179':'/年間行事/','1088':'/給食/','1454':'/園について/'}
images={}
def img_local(m):
    y,mo,name=m.group(1),m.group(2),m.group(3)
    name=unquote(name)
    images[f'{y}/{mo}/{name}']=1
    return f'/images/{y}/{mo}/{name}'
def fix_urls(s):
    # uploads (strip query), absolute or root-relative
    s=re.sub(r'(?:'+ORIG+r')?/wp-content/uploads/(\d{4})/(\d{2})/([^"\'\s?&)<>]+)(?:\?[^"\'\s)<>]*)?',img_local,s)
    s=s.replace('&amp;','&') if False else s
    # internal page links
    def link(m):
        u=m.group(1)
        mm=re.search(r'page_id=(\d+)',u)
        if mm and mm.group(1) in PAGEIDS: return 'href="'+PAGEIDS[mm.group(1)]+'"'
        path=re.sub(r'^'+ORIG,'',u)
        path=unquote(path) if path.startswith('/') else path
        return 'href="'+(path or '/')+'"'
    s=re.sub(r'href="((?:'+ORIG+r')[^"]*|/[^"/][^"]*|/%[^"]*)"',link,s)
    return s
def strip_attrs(s):
    s=re.sub(r'\sdata-wp-[a-z-]+(?:--[a-z-]+)?=(?:"[^"]*"|\'[^\']*\')','',s)
    s=re.sub(r'\ssrcset="[^"]*"|\ssizes="[^"]*"','',s)
    s=re.sub(r'\sdata-(?:attachment-id|permalink|orig-file|orig-size|comments-opened|image-title|image-description|image-caption|large-file|medium-file|mce-[a-z-]+|recalc-dims|jp-[a-z-]+|id)="[^"]*"','',s)
    s=re.sub(r'\sdata-wp-[a-z-]+(?=[\s>])','',s)
    return s
meta={}
for n,route in PAGES.items():
    h=open(f'{MIR}/{n}.html',encoding='utf8').read()
    bi=h.find('<body'); head=h[:bi]; body=h[bi:]
    g=lambda p: (re.search(p,head,re.S) or [None,''])[1]
    meta[n]=dict(route=route,
        title=html.unescape(g(r'<title>(.*?)</title>')),
        description=html.unescape(g(r'<meta name="description" content="(.*?)"\s*/>')),
        ogTitle=html.unescape(g(r'<meta property="og:title" content="(.*?)"')),
        ogDescription=html.unescape(g(r'<meta property="og:description" content="(.*?)"')),
        ogImage=g(r'<meta property="og:image" content="(.*?)"'),
        bodyClass=g(r'<body class="(.*?)"') if False else re.search(r'<body class="([^"]*)"',body).group(1),
        robots=g(r"<meta name='robots' content='(.*?)'"))
    body=re.sub(r'<script.*?</script>|<style.*?</style>','',body,flags=re.S)
    mi=body.find('<main'); me=body.find('</main>')+7
    main=body[mi:me]
    main=strip_attrs(fix_urls(main))
    main=re.sub(r'\n{3,}','\n\n',main)
    open(f'{OUT}/pages/{n}.html','w',encoding='utf8').write(main.strip()+'\n')
    if n=='home':
        hs=body.find('<header class="wp-block-template-part">')
        header=body[hs:mi]
        header=strip_attrs(fix_urls(header))
        # split nav out, and hero
        ni=header.find('<nav'); ne=header.find('</nav>')+6
        hero_i=header.find('<div class="wp-block-cover')
        hero=header[hero_i:header.rfind('</header>')]
        top=header[:ni]+'{{nav}}'+header[ne:hero_i]
        # top ends with '</header>' of outer part; hero lives inside outer header wrapper -> close handled in build
        open(f'{OUT}/partials/header.html','w',encoding='utf8').write(top.strip()+'\n')
        open(f'{OUT}/partials/hero.html','w',encoding='utf8').write(hero.strip()+'\n')
        open(f'{OUT}/partials/nav.orig.html','w',encoding='utf8').write(header[ni:ne]+'\n')
    fs=body.find('<footer class="wp-block-template-part"'); fe=body.find('</footer>',fs)+9
    if n=='home': open(f'{OUT}/partials/footer.html','w',encoding='utf8').write(strip_attrs(fix_urls(body[fs:fe])).strip()+'\n')
json.dump(meta,open(f'{OUT}/pages.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
# meta/og image & icon refs too
for n in meta: fix_urls(meta[n]['ogImage'])
open(f'{ROOT}/tools/images.txt','w').write('\n'.join(sorted(images))+'\n')
print(len(images),'images referenced')
