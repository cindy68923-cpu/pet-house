"""G96（毛孩的衣服和配件 7 件）→ wear/{cap,bow,bandana,tag,sweater,tee,raincoat}.webp"""
import os,sys;sys.path.insert(0,os.path.dirname(__file__))
from cut import alpha_of
from PIL import Image
import numpy as np
from scipy import ndimage
N=['cap','bow','bandana','tag','sweater','tee','raincoat']
im=Image.open('dev/art/G96.webp').convert('RGB');R=np.array(im);H,W=R.shape[:2];A=alpha_of(im)
lab,n=ndimage.label(ndimage.binary_dilation(A>40,iterations=2));sz=ndimage.sum(A>40,lab,range(1,n+1));cm=ndimage.center_of_mass(A>40,lab,range(1,n+1))
G=[[] for _ in range(8)]
for i,(s,(y,x)) in enumerate(zip(sz,cm),1):
  if s>120:G[int(y*2/H)*4+int(x*4/W)].append(i)
os.makedirs('wear',exist_ok=True)
for k,nm in enumerate(N):
  a=np.where(np.isin(lab,G[k]),A,0)
  if nm in('bandana','tag'): # 圈圈中間透出去的白色清掉
    h,m=ndimage.label((R.min(2)>246)&(a>0))
    for i in range(1,m+1):
      z=h==i
      if z.sum()>300:
        g=ndimage.binary_dilation(z,iterations=3)&(R.min(2)>205);a=np.where(g|z,0,a);e=ndimage.binary_dilation(g|z)&(a>0);a=np.where(e,a*.6,a);print(nm,int(z.sum()))
  o=Image.fromarray(np.dstack([R,a]).astype(np.uint8));o=o.crop(o.getchannel('A').getbbox());o.thumbnail((300,300),Image.LANCZOS);o.save(f'wear/{nm}.webp',quality=88);print(nm,o.size)
# 穿在毛孩身上用的正面版（*_f）：後面那一圈、帽子、打結的部分在脖子後方，要去掉
def front(nm,f):
  o=Image.open(f'wear/{nm}.webp').convert('RGBA');a=np.array(o);h,w=a.shape[:2];y,x=np.mgrid[0:h,0:w];a[f(x/w,y/h),3]=0;o=Image.fromarray(a);o.crop(o.getchannel('A').getbbox()).save(f'wear/{nm}_f.webp',quality=88)
arc=lambda y0,y1:lambda x,y:y<y0+(y1-y0)*(1-((x-.5)*2)**2) # 兩邊 y0、中間 y1 的弧線
front('bandana',arc(.24,.375));front('tag',lambda x,y:arc(.18,.345)(x,y));front('sweater',lambda x,y:(abs(x-.5)<.2)&(y<.02+.075*(1-((x-.5)/.2)**2)));front('tee',lambda x,y:(abs(x-.5)<.22)&(y<.02+.095*(1-((x-.5)/.22)**2)));front('raincoat',lambda x,y:y<.44)
