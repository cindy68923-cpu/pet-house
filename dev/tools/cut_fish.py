"""G58–G61d → fish/{id}.webp（12 種魚）、rod/bob0/bob1/pail/bait/boot/can/weed、bg_{季節}.webp；中間封閉的白色背景清成透明"""
import sys,os;sys.path.insert(0,os.path.dirname(__file__))
from cut import pieces
from PIL import Image
import numpy as np
from scipy import ndimage
os.makedirs('fish',exist_ok=True)
for k,n in (('G61','spring'),('G61b','summer'),('G61c','autumn'),('G61d','winter')):
  m=Image.open(f'dev/art/{k}.webp').convert('RGB');m.thumbnail((1200,800),Image.LANCZOS);m.save(f'fish/bg_{n}.webp',quality=80)
def holes(m,minpx):
  a=np.array(m);r=a[...,:3].astype(int);w=(r.min(2)>=243)&(r.max(2)-r.min(2)<10)&(a[...,3]>0);lab,n=ndimage.label(w)
  for i in range(1,n+1):
    q=lab==i
    if q.sum()>=minpx:
      z=ndimage.binary_dilation(q,iterations=2)&(r.min(2)>205)&(r.max(2)-r.min(2)<40);a[z|q,3]=0
  return Image.fromarray(a)
def rows(src,n,top):  # 依上、下排再由左到右排序（pieces 只排 x）
  im=Image.open(src).convert('RGB');W,H=im.size;out=[]
  for y0,y1 in ((0,H//2),(H//2,H)):out+=pieces(src,top,crop=(0,y0,W,y1))
  return out
for src,ids in (('G58',['carp','trout','tilapia','catfish','bass','shrimp']),('G59',['salmon','eel','crab','pike','mussel','king'])):
  for i,m in zip(ids,rows(f'dev/art/{src}.webp',6,3)):
    if i in('crab','shrimp'):m=holes(m,60)
    m.thumbnail((360,360),Image.LANCZOS);m.save(f'fish/{i}.webp',quality=88);print(i,m.size)
for i,m in zip(['rod','bob0','bob1','pail','bait','boot','can','weed'],rows('dev/art/G60.webp',8,4)):
  if i in('rod','pail','weed'):m=holes(m,60)
  m.thumbnail((300,300),Image.LANCZOS);m.save(f'fish/{i}.webp',quality=88);print(i,m.size)
