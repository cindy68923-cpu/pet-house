# 小鎮偵探的案件插圖：G111（3 欄×3 列，順序＝DTC）→ fest/dt{0-8}.webp，白底正方形
# 第 4 格的大鐘：把原圖的指針轉到案情寫的 9:15
import numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as N
im=Image.open('dev/art/G111.webp').convert('RGB');W,H=im.size;print(W,H);k=W/1312
# 時鐘
cx,cy,r=222*k,616*k,62*k;yy,xx=np.mgrid[0:H,0:W];a=np.array(im).astype(float)
d=np.hypot(xx-cx,yy-cy);dark=(a.sum(2)<430)&(d<72*k);dark=N.binary_dilation(dark,iterations=2)
ang=np.degrees(np.arctan2(xx-cx,cy-yy))%360
hub=dark&(d<10*k);mn=dark&~hub&(ang>5)&(ang<100);hr=dark&~hub&(ang>200)&(ang<290)
print('指針角度',ang[mn].mean(),ang[hr].mean())
face=a.copy();ok=(d<70*k)&~N.binary_dilation(dark,iterations=3);rng=np.random.default_rng(1);pts=np.argwhere(ok);bad=np.argwhere(N.binary_dilation(dark,iterations=3)&~hub)
blur=np.dstack([N.gaussian_filter(np.where(ok,a[...,c],0),9*k)/np.maximum(N.gaussian_filter(ok.astype(float),9*k),1e-3) for c in range(3)])
res=(a-blur)[tuple(pts[rng.integers(len(pts),size=len(bad))].T)];face[tuple(bad.T)]=blur[tuple(bad.T)]+res*.6
base=Image.fromarray(face.clip(0,255).astype(np.uint8))
for m,to in((mn,90),(hr,277.5)):
  al=Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.8));L=im.convert('RGBA');L.putalpha(al)
  L=L.rotate(-(to-ang[m].mean()),Image.BICUBIC,center=(cx,cy));base.paste(L,(0,0),L)
hb=Image.fromarray((hub*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.8));base.paste(im,(0,0),hb)
# 切格
a=np.array(base).astype(int);ink=N.binary_dilation(a.min(2)<238,iterations=6);lab,n=N.label(ink)
sz=N.sum(ink,lab,range(1,n+1));cells=[[] for _ in range(9)]
for i,(sl,s) in enumerate(zip(N.find_objects(lab),sz)):
  if s<900:continue
  y=(sl[0].start+sl[0].stop)/2;x=(sl[1].start+sl[1].stop)/2;cells[min(2,int(y/(H/3)))*3+min(2,int(x/(W/3)))].append(i+1)
for c,ids in enumerate(cells):
  m=np.isin(lab,ids);ys,xs=np.where(m);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
  q=np.where(m[...,None],a,255)[y0:y1,x0:x1].astype(np.uint8);h,w=q.shape[:2];s=int(max(h,w)*1.06);o=Image.new('RGB',(s,s),'white');o.paste(Image.fromarray(q),((s-w)//2,(s-h)//2))
  o.resize((360,360),Image.LANCZOS).save(f'fest/dt{c}.webp',quality=86);print(c,len(ids),(x0,y0,x1,y1))
