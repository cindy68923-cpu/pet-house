"""G66–G68 → orchard/bg_{spring,summer,autumn,winter}.webp、t0（樹苗）、t1（綠樹）、t2–t5（櫻桃、桃子、蘋果、橘子樹）、f0–f3（水果）
樹枝之間、櫻桃梗中間封閉的白色背景清成透明；草地上的小白花、水果反光保留"""
import sys,os;sys.path.insert(0,os.path.dirname(__file__))
from cut import pieces
from PIL import Image
import numpy as np
from scipy import ndimage
os.makedirs('orchard',exist_ok=True)
for k,n in (('G66','spring'),('G66b','summer'),('G66c','autumn'),('G66d','winter')):
  m=Image.open(f'dev/art/{k}.webp').convert('RGB');m.thumbnail((1200,800),Image.LANCZOS);m.save(f'orchard/bg_{n}.webp',quality=82)
def holes(m,ylim,minpx):
  a=np.array(m);r=a[...,:3].astype(int);H,W=a.shape[:2]
  w=(r.min(2)>=240)&(r.max(2)-r.min(2)<12)&(a[...,3]>0);lab,n=ndimage.label(w);c=0
  for i in range(1,n+1):
    q=lab==i;y,x=ndimage.center_of_mass(q)
    if q.sum()>=minpx and y/H<ylim:
      z=ndimage.binary_dilation(q,iterations=2)&(r.min(2)>200)&(r.max(2)-r.min(2)<45);a[z|q,3]=0;c+=1
  return Image.fromarray(a),c
T=pieces('dev/art/G67.webp',6)  # x 排序：桃子、樹苗、蘋果、綠樹、橘子、櫻桃
for i,n in enumerate((3,0,4,1,5,2)):
  m,c=holes(T[i],.78 if n else 0,25);o=Image.new('RGBA',(430,475));o.paste(m,((430-m.width)//2,475-m.height));o.thumbnail((320,354),Image.LANCZOS);o.save(f'orchard/t{n}.webp',quality=86);print('t',n,c)
for i,m in enumerate(pieces('dev/art/G68.webp',4)):
  m,c=holes(m,.6 if i==0 else .24,150);q=max(m.size);o=Image.new('RGBA',(q,q));o.paste(m,((q-m.width)//2,(q-m.height)//2));o.thumbnail((200,200),Image.LANCZOS);o.save(f'orchard/f{i}.webp',quality=88);print('f',i,c)
