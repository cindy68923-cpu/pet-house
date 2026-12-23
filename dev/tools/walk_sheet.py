"""走路圖：python dev/tools/walk_sheet.py G75a m → hero/m_walk.webp（一般）、hero/m_walkh.webp（礦工帽）
3×3：列＝正面／側面（朝右）／背面，欄＝站好／左腳／右腳。"""
import sys,os
sys.path.insert(0,os.path.dirname(__file__))
import numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage
from cut import alpha_of
g,n=sys.argv[1:3];im=Image.open(f'dev/art/{g}.webp').convert('RGB');A=alpha_of(im);rgb=np.array(im);R=rgb.astype(int)
mn,mx=R.min(2),R.max(2)
# 被身體圍住的背景白（手臂、髮絲之間）：夠白、沒有顏色、不在臉上
lab,k=ndimage.label((mn>=240)&(mx-mn<10)&(A>0));P=im.width/3
top=[np.where((A[int(r*P)+ (8 if r else 0):int((r+1)*P)]>200).any(1))[0][0]+int(r*P)+(8 if r else 0) for r in range(3)]
for i in range(1,k+1):
  c=lab==i;s=c.sum();y,x=ndimage.center_of_mass(c);r=min(2,int(y//P));fy=(y-top[r])/400;fx=(x%P)/P
  if s>=10:
    keep=.3<fy<.53 and (.42<fx<.62 if n=='f' else .3<fx<.7) and r<2;print('白塊',int(s),'列',r,round(fx,2),round(fy,2),'保留' if keep else '清掉')
    if not keep:A[ndimage.binary_dilation(c,iterations=1)&(mn>200)]=0
base=np.dstack([rgb,A])
# 礦工帽：帽子部分改成黃色，正面和側面加頭燈
hat=base.copy();lum=R[...,0]*.3+R[...,1]*.59+R[...,2]*.11;lamps=[]
for r in range(3):
  for c in range(3):
    x0=int(c*P);x1=int((c+1)*P);y0=top[r];y1=y0+185
    q=R[y0:y1,x0:x1];a=A[y0:y1,x0:x1]>0;sat=q[...,0]-q[...,2]
    m=a&(sat>45)&(q[...,0]>105)&(q[...,0]<238)&(q[...,2]<165)
    yy,xx=np.mgrid[0:y1-y0,0:x1-x0];dx=xx-P/2 # 頭髮不要染到
    if n=='f': # 女生的帽子比較小
      if r==0:m&=~((yy>58)&(abs(dx)<48+(yy-58)*.7))
      if r==1:m&=yy<np.minimum(139-.46*(dx+101),139-.6*(dx+101)+(dx>45)*40)
      if r==2:m&=yy<113
    else:
      if r==0:m&=~((yy>76)&(abs(dx)<62+(yy-76)*.6))
      if r==1:m&=yy<158-.42*(dx+118)
      if r==2:m&=yy<132
    L,_=ndimage.label(ndimage.binary_opening(m,iterations=1));sz=np.bincount(L.ravel());sz[0]=0
    hp=np.isin(L,[i for i in range(1,len(sz)) if sz[i]>350 and ndimage.center_of_mass(L==i)[0]<130]);hp=ndimage.binary_dilation(hp,iterations=2)&a&(sat>30)
    l=np.clip(lum[y0:y1,x0:x1]/165,0,1.25)[...,None];hat[y0:y1,x0:x1,:3]=np.where(hp[...,None],np.clip(l*np.array([246,190,58]),0,255),q)
    ys,xs=np.where(hp);lamps.append((x0+xs.min(),x0+xs.max(),y0+ys.min()))
def lamp(im,r,c):
  a,b,t=lamps[r*3+c];k=4;x=(a+b)/2 if r==0 else a+(b-a)*.72;q=.78 if n=='f' else 1;y=t+(47 if r==0 else 48)*q;s=24*q
  o=Image.new('RGBA',(80*k,80*k));d=ImageDraw.Draw(o);m=40*k;w=s if r==0 else s*.62
  d.ellipse((m-w*k,m-s*k,m+w*k,m+s*k),fill='#8a5a2c',outline='#4b2d1a',width=3*k);d.ellipse((m-(w-6)*k,m-(s-6)*k,m+(w-6)*k,m+(s-6)*k),fill='#fff7cf',outline='#4b2d1a',width=2*k);d.ellipse((m-w*.45*k,m-13*k,m-w*.05*k,m-3*k),fill='#ffffff')
  im.alpha_composite(o.resize((80,80),Image.LANCZOS),(int(x-40),int(y-40)))
W,H=280,412
for name,arr in (('walk',base),('walkh',hat)):
  src=Image.fromarray(arr.astype(np.uint8))
  if name=='walkh':
    for r in (0,1):
      for c in range(3):lamp(src,r,c)
  out=Image.new('RGBA',(W*3,H*3))
  for r in range(3):
    for c in range(3):
      cx=int((c+.5)*P);out.paste(src.crop((cx-W//2,top[r]-3,cx+W//2,top[r]-3+H)),(c*W,r*H))
  out=out.resize((504,int(504*H/W+.5)),Image.LANCZOS);f=f'hero/{n}_{name}.webp';out.save(f,quality=82);print(f,out.size,os.path.getsize(f))
