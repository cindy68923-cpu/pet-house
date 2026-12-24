"""G81、G82（4×4 物件圖）→ fest/<代號>.webp。用法：python3 dev/tools/cut_fest.py G81
每格各自去背；HOLE 裡的物件把封閉的白色洞清成透明；GLOW 裡的物件把外圍的光暈改成半透明"""
import sys,os;sys.path.insert(0,os.path.dirname(__file__))
from cut import alpha_of
from PIL import Image
import numpy as np
from scipy import ndimage
SET={'G81':['fl0','fl1','fl2','fl3','fl4','petal','bee','cup','fly','frog','w0','w1','w2','hook','cat','lamp'],
 'G82':['pump','crow','hen','soup','bread','pie','cheese','corn','grapes','fish','sky0','sky1','sky2','star','bird','pot']}
HOLE={'cup':250,'lamp':40,'pot':50,'crow':40,'hen':40,'grapes':25,'fly':25};GLOW={'fly'}
g=sys.argv[1];im=Image.open(f'dev/art/{g}.webp').convert('RGB');a=np.array(im).astype(int);mn=a.min(2)
ink=mn<225
def cuts(v): # 找出格子之間的空白中線
  n=len(v);c=[0]
  for k in(1,2,3):
    lo,hi=int(n*(k/4-.07)),int(n*(k/4+.07));z=v[lo:hi];r=np.where(z==z.min())[0];c.append(lo+int(np.median(r)))
  return c+[n]
Y=cuts(ink.sum(1));os.makedirs('fest',exist_ok=True)
for r in range(4):
  X=cuts(ink[Y[r]:Y[r+1]].sum(0))
  for q in range(4):
    k=SET[g][r*4+q];p=im.crop((X[q],Y[r],X[q+1],Y[r+1]));R=np.array(p).astype(int);A=alpha_of(p).astype(float)/255;m=R.min(2);sat=R.max(2)-m
    lab,n=ndimage.label(ndimage.binary_dilation(A>.15,iterations=3));sz=ndimage.sum(A>.15,lab,range(1,n+1))
    if n:A[~np.isin(lab,[i+1 for i,s in enumerate(sz) if s>max(sz)*.004])]=0
    info=''
    if k in HOLE:
      w=(m>=238)&(sat<14)&(A>0);l2,n2=ndimage.label(w)
      for i in range(1,n2+1):
        z=l2==i
        yy=ndimage.center_of_mass(z)[0];q0=np.where(A.sum(1)>0)[0]
        if k in('crow','hen') and (yy-q0[0])/(q0[-1]-q0[0])<.78:continue # 只清兩腳之間
        if z.sum()>=HOLE[k]:A[ndimage.binary_dilation(z,iterations=2)&(m>205)&(sat<50)]=0;info+=f' 洞{int(z.sum())}'
    if k in GLOW:
      dark=ndimage.binary_fill_holes(ndimage.binary_closing(m<150 if k=='fly' else m<110,iterations=2)&(R[...,2]<150));solid=(R.max(2)<200)|((R[...,0]>R[...,1]+8)&(sat>25)) if k=='fly' else dark
      core=ndimage.binary_opening(ndimage.binary_fill_holes(solid),iterations=1)|ndimage.binary_fill_holes(ndimage.binary_closing(sat>125,iterations=2));al=np.clip((255-m)/255*1.15,0,1);d=ndimage.distance_transform_edt(~core);glow=(~core)&(al>.02)&(d>1)&(sat>18)
      B=np.where(glow,np.minimum(al,A+1),A);RR=R.astype(float);z=np.maximum(al,.05)[...,None];un=np.clip((RR-255*(1-z))/z,0,255);R=np.where(glow[...,None],un,RR).astype(int);A=B
    o=Image.fromarray(np.dstack([R,(A*255)]).astype(np.uint8));o=o.crop(o.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox())
    if k=='hook':o=o.crop((0,int(o.height*.62),int(o.width*.45),o.height));o=o.crop(o.getchannel('A').getbbox())
    s=max(o.size);c=Image.new('RGBA',(s,s));c.paste(o,((s-o.width)//2,(s-o.height)//2));c.thumbnail((200,200),Image.LANCZOS);c.save(f'fest/{k}.webp',quality=88);print(k,o.size,info)
