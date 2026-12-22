import numpy as np
from PIL import Image
from scipy import ndimage
def dehalo(p,th=240,verbose=False):
  a=np.array(p).copy();rgb=a[:,:,:3].astype(int);al=a[:,:,3]
  m=(rgb.min(2)>=th)&(al>0);lab,n=ndimage.label(m);out=[]
  for k in range(1,n+1):
    c=lab==k
    if c.sum()<15:continue
    ring=ndimage.binary_dilation(c,iterations=3)&~c&(al>0)
    if ring.sum()==0:continue
    rb=(rgb[ring][:,0]-rgb[ring][:,2]).mean()
    if verbose:print(int(c.sum()),int(rb),[int(v) for v in ndimage.center_of_mass(c)])
    if rb>75:a[c,3]=0;out.append(int(c.sum()))
  return Image.fromarray(a),out
