#!/usr/bin/env python3
"""Generate responsive WebP variants for every <img src="/images/..."> used by pages/partials.
Writes site/images/_opt/<path>.w<W>.webp and site/images/_opt/manifest.json (src -> natural size + variants).
Re-run after adding/changing photos:  python3 tools/make_variants.py
Build (build.mjs) then adds srcset/sizes/lazy-loading automatically. Safe to re-run (skips up-to-date files)."""
import re, os, json, glob
from PIL import Image
S='site'; OUT=f'{S}/images/_opt'; WIDTHS=[480,960,1600]; Q=78; MIN_BYTES=60_000
srcs=set()
for f in glob.glob(f'{S}/pages/*.html')+glob.glob(f'{S}/partials/*.html'):
    for m in re.finditer(r'<img\b[^>]*?\bsrc="(/images/[^"]+)"',open(f).read()): srcs.add(m.group(1))
man={}
for src in sorted(srcs):
    if src.startswith('/images/_opt/'): continue
    p=S+src
    if not os.path.exists(p): print('missing',src); continue
    im=Image.open(p); w,h=im.size; size=os.path.getsize(p)
    ent={'w':w,'h':h,'v':[]}
    if size>=MIN_BYTES and not p.lower().endswith(('.gif','.svg')):
        for W in WIDTHS:
            if W>=w: continue
            if W>=w*0.8 and size<400_000: continue  # light original already serves that slot
            rel=src[len('/images/'):]; base=os.path.splitext(rel)[0]
            dst=f'{OUT}/{base}.w{W}.webp'
            if not os.path.exists(dst) or os.path.getmtime(dst)<os.path.getmtime(p):
                os.makedirs(os.path.dirname(dst),exist_ok=True)
                im2=im.convert('RGBA' if im.mode in('RGBA','LA','P') else 'RGB').resize((W,round(h*W/w)),Image.LANCZOS)
                im2.save(dst,'WEBP',quality=Q,method=4)
            ent['v'].append([W,'/images/_opt/'+base+f'.w{W}.webp'])
    man[src]=ent
os.makedirs(OUT,exist_ok=True); json.dump(man,open(f'{OUT}/manifest.json','w'),ensure_ascii=False,indent=0)
tot=sum(os.path.getsize(os.path.join(d,f)) for d,_,fs in os.walk(OUT) for f in fs)
print(len(man),'images;',sum(len(e['v']) for e in man.values()),'variants;',round(tot/1e6,1),'MB')
