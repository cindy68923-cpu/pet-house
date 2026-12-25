# 清掉陸龜圖裡沒去乾淨的白底（腳之間、驚訝符號之間）；水花、殼的反光、石頭保留。會直接改 spr/A_t_*.webp 和 spr/t_*.webp
import glob,sys
import numpy as np
from PIL import Image
from scipy import ndimage as N
def cell(a):
  A=a[...,3];ys,xs=np.where(A>40)
  if not len(ys):return 0
  y0,y1=ys.min(),ys.max();R=a[...,:3].astype(float);mn,mx=R.min(2),R.max(2)
  k=a.shape[1]/400;w=(mn>222)&(mx-mn<26)&(A>120);lab,n=N.label(w);tot=0;m=np.zeros(w.shape,bool)
  big=N.binary_opening(A>120,iterations=2);bl,_=N.label(big);bs=np.bincount(bl.ravel());bs[0]=0;body=bl==bs.argmax();by=np.where(body)[0];cut=by.min()+(by.max()-by.min())*.52
  for i,sl in enumerate(N.find_objects(lab)):
    r=lab[sl]==i+1;s=r.sum()
    if s<14*k*k:continue
    sl2=tuple(slice(max(0,q.start-4),q.stop+4) for q in sl);q=lab[sl2]==i+1;ring=N.binary_dilation(q,iterations=4)&~N.binary_dilation(q,iterations=1)&(A[sl2]>120)
    if ring.sum()<4:continue
    c=np.median(R[sl2][ring],0);cy=(sl[0].start+sl[0].stop)/2
    blue=c[2]>c[0]+12;mark=(c[0]>205 and c[2]<150 and cy<cut) or (blue and cy<cut and c[2]-c[0]>60)
    if (cy>=cut and not blue and s>=26*k*k) or mark:m|=lab==i+1;tot+=s
  if tot:
    near=N.binary_dilation(m,iterations=3);al=np.clip((255-mn)/70,0,1);al=np.where(mx-mn>70,1,al);al=np.where(m,0,al)
    Z=near&(A>0);f=al[Z][:,None];c=R[Z];un=np.where(f>.05,(c-255*(1-f))/np.maximum(f,.05),c)
    a[Z,:3]=un.clip(0,255).astype(np.uint8);a[Z,3]=(A[Z]*al[Z]).astype(np.uint8)
  return int(tot)
for f in sorted(glob.glob('spr/A_t_*.webp')+glob.glob('spr/t_*.webp')):
  a=np.array(Image.open(f).convert('RGBA'));t=0
  if '/A_' in f:
    h,w=a.shape[0]//5,400
    for r in range(5):
      for c in range(7):
        s=a[r*h:(r+1)*h,c*w:(c+1)*w].copy();t+=cell(s);a[r*h:(r+1)*h,c*w:(c+1)*w]=s
  else:t=cell(a)
  if t:Image.fromarray(a).save(f,quality=88,method=4)
  if '/A_' in f:print(f,t)
