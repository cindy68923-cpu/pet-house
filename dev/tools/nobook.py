"""把封面圖上的書、紙頁、字母光點修掉，補成天空 → cover/bg_wide.webp、cover/bg_tall.webp（原圖 dev/art/G73、G74 保留）"""
import numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage
from scipy.sparse import csr_matrix
from scipy.sparse.linalg import splu
def fix(src,out,poly,dy):
  im=Image.open(src).convert('RGB');a=np.array(im).astype(float);H,W,_=a.shape
  m=Image.new('L',(W,H));ImageDraw.Draw(m).polygon(poly,fill=255);m=np.array(m)>0
  lo=np.dstack([ndimage.gaussian_filter(np.where(m,0,a[...,c]),2.5)/np.maximum(ndimage.gaussian_filter((~m).astype(float),2.5),1e-3) for c in range(3)])
  ys,xs=np.where(m);idx=-np.ones((H,W),int);idx[ys,xs]=np.arange(len(ys));n=len(ys);R,C,V=[np.arange(n)],[np.arange(n)],[np.full(n,4.)];b=np.zeros((n,3))
  for oy,ox in((0,1),(0,-1),(1,0),(-1,0)):
    j=idx[ys+oy,xs+ox];k=j>=0;R.append(np.where(k)[0]);C.append(j[k]);V.append(np.full(k.sum(),-1.));b[~k]+=lo[ys[~k]+oy,xs[~k]+ox]
  A=csr_matrix((np.concatenate(V),(np.concatenate(R),np.concatenate(C))),shape=(n,n)).tocsc()
  f=splu(A).solve(b);o=a.copy();hp=a-np.dstack([ndimage.gaussian_filter(a[...,c],4) for c in range(3)])
  o[ys,xs]=f+hp[ys-dy,xs]
  w=np.clip(ndimage.gaussian_filter(m.astype(float),2)*2-1,0,1)[...,None];o=np.where(m[...,None],a*(1-w)+o*w,a)
  Image.fromarray(np.clip(o,0,255).astype(np.uint8)).save(out,quality=84,method=6)
fix('dev/art/G74.webp','cover/bg_tall.webp',[(250,650),(695,650),(695,802),(612,818),(560,834),(480,843),(400,840),(330,826),(250,812)],195)
fix('dev/art/G73.webp','cover/bg_wide.webp',[(615,270),(957,270),(957,352),(930,371),(868,385),(850,403),(805,415),(755,415),(712,404),(690,379),(615,365)],160)
