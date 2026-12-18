#!/usr/bin/env python3
"""Re-fetch original uploads from the live site and store high-quality web copies in site/images.
JPEG/PNG: untouched if long edge <= 2560, else resized to 2560 (JPEG q90, progressive). Marquee: 840x840 center crops q90."""
import os,re,subprocess,time,urllib.parse,io
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); IM=f'{ROOT}/site/images'
names=[l.strip() for l in open(f'{ROOT}/tools/images.txt') if l.strip()]+['2026/09/suginoko-site-icon.jpg']
MAX=2560
def get(n):
    u='https://suginokoschool.com/wp-content/uploads/'+urllib.parse.quote(n)
    for a in range(8):
        r=subprocess.run(['curl','-sL','-A','Mozilla/5.0','-w','\n%{http_code}',u],capture_output=True)
        body,code=r.stdout.rsplit(b'\n',1)
        if code==b'200' and len(body)>1000: return body
        time.sleep(3*(a+1))
    raise RuntimeError('fail '+n)
def proc(n):
    data=get(n); p=f'{IM}/{n}'; os.makedirs(os.path.dirname(p),exist_ok=True)
    im=Image.open(io.BytesIO(data)); fmt=im.format; im.load()
    if max(im.size)<=MAX and not (fmt=='JPEG' and im.getexif().get(274,1)!=1): open(p,'wb').write(data); return n,'orig'
    ex=ImageOps.exif_transpose(im); ex.thumbnail((MAX,MAX),Image.LANCZOS)
    if fmt=='JPEG': ex.convert('RGB').save(p,'JPEG',quality=90,optimize=True,progressive=True)
    else: ex.save(p,'PNG',optimize=True)
    return n,'resized'
with ThreadPoolExecutor(3) as ex:
    res=list(ex.map(proc,names))
print(len(res),'fetched;',sum(1 for _,s in res if s=='resized'),'resized')
# marquee crops (home.html references /images/marquee/<file>)
home=open(f'{ROOT}/site/pages/home.html',encoding='utf8').read()
for f in set(re.findall(r'/images/marquee/([^"]+)',home)):
    src=next(n for n in names if os.path.basename(n)==f)
    with Image.open(f'{IM}/{src}') as im:
        im=ImageOps.exif_transpose(im).convert('RGB'); im=ImageOps.fit(im,(840,840),Image.LANCZOS)
        im.save(f'{IM}/marquee/{f}','JPEG',quality=90,optimize=True,progressive=True)
print('marquee ok')
