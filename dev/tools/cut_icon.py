"""G86（4×4 選單小圖示）→ icon/*.webp（128×128，由左到右、由上到下）"""
import os,sys;sys.path.insert(0,os.path.dirname(__file__))
from cut import alpha_of
from PIL import Image
import numpy as np
from scipy import ndimage
N='home sprout town bag card books pencil chat find cal paper people mail gift wish spark'.split()
im=Image.open('dev/art/G86.webp').convert('RGB');R=np.array(im);H,W=R.shape[:2];A=alpha_of(im)
lab,n=ndimage.label(ndimage.binary_dilation(A>40,iterations=2));sz=ndimage.sum(A>40,lab,range(1,n+1));cm=ndimage.center_of_mass(A>40,lab,range(1,n+1))
G=[[] for _ in N]
for i,(s,(y,x)) in enumerate(zip(sz,cm),1):
  if s>25:G[int(y*4/H)*4+int(x*4/W)].append(i)
os.makedirs('icon',exist_ok=True)
for k,g in zip(N,G):
  a=np.where(np.isin(lab,g),A,0);o=Image.fromarray(np.dstack([R,a]).astype(np.uint8));o=o.crop(o.getchannel('A').getbbox())
  s=max(o.size);c=Image.new('RGBA',(s,s));c.paste(o,((s-o.width)//2,(s-o.height)//2));c.resize((128,128),Image.LANCZOS).save(f'icon/{k}.webp',quality=90);print(k,o.size,len(g))
