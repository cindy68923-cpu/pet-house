"""小幫手道具 G29、寶物 G30 → help/；圖鑑 G53、徽章 G54/G55 → book/"""
import sys,os;sys.path.insert(0,os.path.dirname(__file__))
from cut import pieces
from PIL import Image
import numpy as np
from scipy import ndimage
os.makedirs('help',exist_ok=True);os.makedirs('book',exist_ok=True)
def rows(src,cs):
  W,H=Image.open(src).size;o=[]
  for i,c in enumerate(cs):o+=pieces(src,c,crop=(0,H*i//len(cs),W,H*(i+1)//len(cs)),minarea=2500)
  return o
def holes(m):
  a=np.array(m);r=a[...,:3].astype(int);w=(r.min(2)>=240)&(r.max(2)-r.min(2)<12)&(a[...,3]>0);lab,n=ndimage.label(w)
  for i in range(1,n+1):
    q=lab==i
    if q.sum()>=25:a[(ndimage.binary_dilation(q,iterations=2)&(r.min(2)>205)&(r.max(2)-r.min(2)<40))|q,3]=0
  return Image.fromarray(a)
def put(m,d,n,s):
  if n in('tag','weed0','weed1','weed2'):m=holes(m)
  m.thumbnail((s,s),Image.LANCZOS);m.save(f'{d}/{n}.webp',quality=88);print(n,m.size,end=' ')
for m,n in zip(rows('dev/art/G29.webp',(4,4,2)),['bird0','bird1','mouse0','mouse1','weed0','weed1','weed2','raccoon','tag','scarf']):put(m,'help',n,220)
for m,n in zip(pieces('dev/art/G30.webp',3),['seedbag','box0','box1']):put(m,'help',n,240)
for m,n,s in zip(pieces('dev/art/G53.webp',2),['closed','open'],(260,900)):put(m,'book',n,s)
i=0
for g in('G54','G55'):
  for m in rows(f'dev/art/{g}.webp',(5,5)):put(m,'book',f'b{i}',170);i+=1
