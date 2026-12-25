# 明信片：G109（0–3 山丘田野）、G110（4–7 湖邊），2 欄×2 列，白色空隙分開 → town/pc{0-7}.webp
import sys
import numpy as np
from PIL import Image
g=sys.argv[1];st={'G109':0,'G110':4}[g]
im=Image.open(f'dev/art/{g}.webp').convert('RGB');a=np.array(im).astype(int)
ink=a.min(2)<235
def runs(v,least):
  o=[];s=None
  for i,x in enumerate(list(v)+[False]):
    if x and s is None:s=i
    if not x and s is not None:
      if i-s>least:o.append((s,i))
      s=None
  return o
xs=runs(ink.mean(0)>.3,200);ys=runs(ink.mean(1)>.3,150)
assert len(xs)==2 and len(ys)==2,(xs,ys)
for r,(y0,y1) in enumerate(ys):
  for c,(x0,x1) in enumerate(xs):
    p=im.crop((x0+4,y0+4,x1-4,y1-4));w,h=p.size;t=1.54
    if w/h>t:d=int(w-h*t)//2;p=p.crop((d,0,w-d,h))
    else:d=int(h-w/t)//2;p=p.crop((0,d,w,h-d))
    p.resize((720,468),Image.LANCZOS).save(f'town/pc{st+r*2+c}.webp',quality=84);print(st+r*2+c,(x0,y0,x1,y1))
