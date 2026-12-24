"""G84（4×4 小怪獸）→ monster/0–15.webp（由左到右、由上到下）。每塊圖案分給中心所在的格子，貼近格線也不會切到"""
import os,sys;sys.path.insert(0,os.path.dirname(__file__))
from cut import alpha_of
from PIL import Image
import numpy as np
from scipy import ndimage
im=Image.open('dev/art/G84.webp').convert('RGB');R=np.array(im);H,W=R.shape[:2];A=alpha_of(im)
lab,n=ndimage.label(ndimage.binary_dilation(A>40,iterations=2));sz=ndimage.sum(A>40,lab,range(1,n+1));cm=ndimage.center_of_mass(A>40,lab,range(1,n+1))
G=[[] for _ in range(16)]
for i,(s,(y,x)) in enumerate(zip(sz,cm),1):
  if s>120:G[int(y*4/H)*4+int(x*4/W)].append((i,int(s)))
os.makedirs('monster',exist_ok=True)
for k,g in enumerate(G):
  a=np.where(np.isin(lab,[i for i,_ in g]),A,0);o=Image.fromarray(np.dstack([R,a]).astype(np.uint8));o=o.crop(o.getchannel('A').getbbox())
  s=max(o.size);c=Image.new('RGBA',(s,s));c.paste(o,((s-o.width)//2,s-o.height));c.resize((280,280),Image.LANCZOS).save(f'monster/{k}.webp',quality=88);print(k,o.size,[x[1] for x in g])
