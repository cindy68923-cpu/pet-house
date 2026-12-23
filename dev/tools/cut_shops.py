"""商店街：G39/G40/G46/G56/G69 背景 → shops/*.webp；G71 花 fl_*.webp、G72 麵包 br_*.webp、G41 料理 d_*.webp、G42 木板；G43–G45 人物 p_{sf,jack,emma}{n,h,a,f}.webp"""
import sys,os;sys.path.insert(0,os.path.dirname(__file__))
from cut import pieces
from PIL import Image
import numpy as np
from scipy import ndimage
os.makedirs('shops',exist_ok=True)
for k,n in (('G46_flower','flower'),('G46_bakery','bakery'),('G40','rest'),('G39','inn'),('G69','station'),('G56_library','library'),('G56_museum','museum')):
  m=Image.open(f'dev/art/{k}.webp').convert('RGB');m.thumbnail((1200,800),Image.LANCZOS);m.save(f'shops/{n}.webp',quality=80)
def holes(m,f=lambda x,y:True,minpx=60):
  a=np.array(m);r=a[...,:3].astype(int);w=(r.min(2)>=246)&(r.max(2)-r.min(2)<8)&(a[...,3]>0);lab,n=ndimage.label(w)
  for i in range(1,n+1):
    q=lab==i;y,x=ndimage.center_of_mass(q)
    if q.sum()>=minpx and f(x/m.width,y/m.height):
      z=ndimage.binary_dilation(q,iterations=2)&(r.min(2)>210)&(r.max(2)-r.min(2)<35);a[z|q,3]=0
  return Image.fromarray(a)
def rows(src,counts):
  W,H=Image.open(src).size;out=[]
  for i,c in enumerate(counts):out+=pieces(src,c,crop=(0,H*i//len(counts),W,H*(i+1)//len(counts)))
  return out
def put(m,n,s=240):m.thumbnail((s,s),Image.LANCZOS);m.save(f'shops/{n}.webp',quality=88);print(n,m.size)
L=pieces('dev/art/G71.webp',7)
for i,n in enumerate(['rose','lavender','sunflower','daisy','tulip','bouquet','lily']):put(L[i],'fl_'+n)
for m,n in zip(rows('dev/art/G72.webp',(3,3)),['croissant','baguette','muffin','roll','toast','bagel']):put(holes(m,lambda x,y:.4<x<.6 and .3<y<.6) if n=='bagel' else m,'br_'+n)
for m,n in zip(rows('dev/art/G41.webp',(4,4)),['cake','csoup','juice','fries','pie','rsoup','x','rolls']):
  if n!='x':put(holes(m,lambda x,y:x>.75,40) if n in('csoup','rsoup') else m,'d_'+n)
put(pieces('dev/art/G41_cauli.webp',1)[0],'d_salad')
for m,n in zip(pieces('dev/art/G42.webp',3),['board','menu','crate']):put(m,n,300)
for k,n in (('G43','sf'),('G44','jack'),('G45','emma')):
  for m,e in zip(pieces(f'dev/art/{k}.webp',4),'nhaf'):put(holes(m,lambda x,y:y<.62 and (x<.24 or x>.7),25) if n!='jack' and e!='f' else holes(m,lambda x,y:y<.24 and (x<.36 or x>.66),12) if n=='emma' else m,f'p_{n}{e}',300 if e!='f' else 460)
