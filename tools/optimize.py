#!/usr/bin/env python3
"""Cap big JPEGs (long edge 2000, q82, EXIF-rotated) and make 560x560 center-crops for the home marquee (as live Photon did)."""
import os,re
from PIL import Image, ImageOps
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); IM=f'{ROOT}/site/images'
home=open(f'{ROOT}/site/pages/home.html',encoding='utf8').read()
track=home[home.find('id="suginoko-track"'):]
track=track[:track.find('</div>')]
srcs=re.findall(r'src="/images/(\d{4}/\d{2}/[^"]+)"',track)
os.makedirs(f'{IM}/marquee',exist_ok=True)
for s in srcs:
    with Image.open(f'{IM}/{s}') as im:
        im=ImageOps.exif_transpose(im).convert('RGB'); im=ImageOps.fit(im,(560,560),Image.LANCZOS)
        im.save(f'{IM}/marquee/{os.path.basename(s)}','JPEG',quality=82,optimize=True,progressive=True)
    home=home.replace(f'/images/{s}',f'/images/marquee/{os.path.basename(s)}')
open(f'{ROOT}/site/pages/home.html','w',encoding='utf8').write(home)
n=0
for r,_,fs in os.walk(IM):
    if r.endswith('marquee'): continue
    for f in fs:
        if not f.lower().endswith(('.jpg','.jpeg')): continue
        p=os.path.join(r,f)
        with Image.open(p) as im:
            if max(im.size)<=2000 and os.path.getsize(p)<900_000: continue
            im=ImageOps.exif_transpose(im).convert('RGB'); im.thumbnail((2000,2000),Image.LANCZOS)
            im.save(p,'JPEG',quality=82,optimize=True,progressive=True); n+=1
print(len(srcs),'marquee crops;',n,'jpegs recompressed')
