"""G70 升級工具 → mine/pk1-3.webp（十字鎬）、mine/can1-3.webp（澆水壺）；只清掉提把和把手中間的背景白，保留反光和星光"""
import sys,os;sys.path.insert(0,os.path.dirname(__file__))
from cut import pieces
from PIL import Image
import numpy as np
from scipy import ndimage
for i,m in enumerate(pieces('dev/art/G70.webp',6)): # x 排序：每欄（銅、銀、金）先澆水壺、再十字鎬
  can=m.width>m.height;a=np.array(m);r=a[...,:3].astype(int)
  if can:
    lab,n=ndimage.label((r.min(2)>=247)&(r.max(2)-r.min(2)<8)&(a[...,3]>0));H,W=lab.shape
    for k in range(1,n+1):
      c=lab==k;y,x=ndimage.center_of_mass(c);x/=W;y/=H
      if c.sum()>900 and ((abs(x-.58)<.03 and y<.2) or (x>.85 and abs(y-.4)<.05)):
        z=ndimage.binary_dilation(c,iterations=4)&((r.min(2)>222)&(r.max(2)-r.min(2)<20));z=ndimage.binary_dilation(ndimage.binary_opening(z,iterations=1)|c);a[z,3]=0;print(i,int(c.sum()))
  o=Image.fromarray(a);o.thumbnail((260,260),Image.LANCZOS);o.save(f'mine/{"can" if can else "pk"}{i//2+1}.webp',quality=88)
