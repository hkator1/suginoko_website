#!/usr/bin/env python3
"""One-off: rebuild site/css from live stylesheets, preserving cascade order.
Outputs site/css/wp-a.css (shared, before), page-<name>.css (global-styles + block-supports per page), wp-b.css (shared, after)."""
import re, os, subprocess, hashlib, html
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MIR=f'{ROOT}/scratch/site_mirror'; OUT=f'{ROOT}/site'
SPECIFIC={'global-styles-inline-css','core-block-supports-inline-css'}
cache={}
def fetch(u):
    if u not in cache: cache[u]=subprocess.run(['curl','-sL','-A','Mozilla/5.0',u],capture_output=True).stdout.decode('utf8')
    return cache[u]
def font(m):
    block=m.group(0)
    if 'font-style:italic' in block.replace(' ',''): return ''
    u=re.search(r"url\('?([^')]+)'?\)",block).group(1); name=u.split('/')[-1]; p=f'{OUT}/fonts/{name}'
    if not os.path.exists(p): subprocess.run(['curl','-sL','-o',p,u])
    return block.replace(u,'/fonts/'+name)
def clean(css):
    css=re.sub(r'/\*#\s*sourceMappingURL=[^*]*\*/','',css)
    return re.sub(r'@font-face\{[^}]*fonts\.wp\.com[^}]*\}',font,css).strip()
pages=['home','about','class','events','meals','news']
seqs={}
for n in pages:
    h=open(f'{MIR}/{n}.html',encoding='utf8').read(); head=h[:h.find('<body')]
    toks=[]
    for m in re.finditer(r"<style([^>]*)>(.*?)</style>|<link[^>]*rel=['\"]stylesheet['\"][^>]*>",head,re.S):
        if m.group(0).startswith('<link'):
            u=html.unescape(re.search(r"href=['\"]([^'\"]+)['\"]",m.group(0)).group(1))
            u=('https://s0.wp.com'+u) if u.startswith('/?custom-css') else ('https://suginokoschool.com'+u if u.startswith('/') else u)
            toks.append(('link:'+u[-40:],u))
        else:
            i=re.search(r'id="([^"]+)"',m.group(1)); toks.append((i.group(1) if i else 'inline',m.group(2)))
    seqs[n]=toks
def split(toks):
    idx=[i for i,t in enumerate(toks) if t[0] in SPECIFIC]
    return toks[:idx[0]],toks[idx[0]:idx[-1]+1],toks[idx[-1]+1:]
A=[];B=[];sa=set();sb=set()
for n in pages:
    a,mid,b=split(seqs[n])
    assert all(t[0] in SPECIFIC for t in mid),(n,[t[0] for t in mid])
    for lst,seen,toks in ((A,sa,a),(B,sb,b)):
        for k,v in toks:
            c=clean(fetch(v) if k.startswith('link:') else v); hsh=hashlib.md5(c.encode()).hexdigest()
            if hsh not in seen: seen.add(hsh); lst.append(c)
    open(f'{OUT}/css/page-{n}.css','w',encoding='utf8').write('\n'.join(clean(v) for k,v in mid))
open(f'{OUT}/css/wp-a.css','w',encoding='utf8').write('\n'.join(A))
open(f'{OUT}/css/wp-b.css','w',encoding='utf8').write('\n'.join(B))
for f in sorted(os.listdir(f'{OUT}/css')): print(f,os.path.getsize(f'{OUT}/css/{f}'))
