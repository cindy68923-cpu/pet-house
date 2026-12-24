"""封面右邊的柴犬 → 必魯（米克斯）的坐姿背影。
用法：先跑 nobook.py（還原成柴犬、修掉書），再跑 python bilu_cover.py cover/bg_wide.webp cover/bg_tall.webp（只能跑一次，不要對已經換好的圖再跑）。
做法：在柴犬的範圍（兩張圖用同一個 1000x1242 的座標 F）補出背景 → 用狗狗自己的毛補好臀部 → 疊上 dev/art/mix/mix_back 的頭和脖子、mix_lie 的尾巴（用改色前的原圖）。"""
import sys
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy import ndimage
from scipy.spatial import cKDTree
G=ndimage.gaussian_filter
np.seterr(all='ignore')
rng=np.random.default_rng(7)
def poly(shape,pts,soft=0):
  m=Image.new('L',(shape[1]*2,shape[0]*2));ImageDraw.Draw(m).polygon([(x*2,y*2) for x,y in pts],fill=255)
  m=np.array(m.resize((shape[1],shape[0]),3)).astype(float)/255;return G(m,soft) if soft else m
def feats(a,r):
  p=np.pad(a,((r,r),(r,r),(0,0)),mode='reflect');H,W,_=a.shape
  return np.concatenate([p[r+dy:r+dy+H,r+dx:r+dx+W] for dy in range(-r,r+1) for dx in range(-r,r+1)],-1)
def fill(a,hole,src,pos=(0,0),levels=4,r=2):
  """多層次的補圖：每一點去 src 找最像的小塊。pos＝位置的權重(橫,直)"""
  P=[(a,hole.astype(float),src.astype(float))]
  for _ in range(levels-1):
    A,h,s=P[-1];z=lambda x:G(x,(.8,.8)+(0,)*(x.ndim-2))[::2,::2];w=z(1-h)[...,None]
    P.append((np.where(w>.02,z(A*(1-h[...,None]))/np.maximum(w,.02),0),(z(h)>.4).astype(float),(z(s)>.97).astype(float)))
  cur=None
  for l in range(levels-1,-1,-1):
    A,h,s=P[l];h=h>.5;s=(s>.5)&~h;H,W=h.shape
    if cur is None:
      i=ndimage.distance_transform_edt(h|~s,return_distances=False,return_indices=True);cur=np.where(h[...,None],A[i[0],i[1]],A)
    else:
      up=np.dstack([ndimage.zoom(cur[...,c],(H/cur.shape[0],W/cur.shape[1]),order=1) for c in range(3)]);cur=np.where(h[...,None],up,A);oy=np.kron(OF[0],np.ones((2,2),int))[:H,:W]*2;ox=np.kron(OF[1],np.ones((2,2),int))[:H,:W]*2;hy,hx=np.where(h);cur[hy,hx]=A[np.clip(hy+oy[hy,hx],0,H-1),np.clip(hx+ox[hy,hx],0,W-1)]
      if l==0: # 和旁邊的來源平均一次，去掉雜點
        ac=np.zeros((len(hy),3));n=0
        for dy in(-1,0,1):
          for dx in(-1,0,1):
            y=np.clip(hy+dy,0,H-1);x=np.clip(hx+dx,0,W-1);g=2-abs(dx)*.7-abs(dy)*.7;ac+=g*A[np.clip(hy+oy[y,x],0,H-1),np.clip(hx+ox[y,x],0,W-1)];n+=g
        cur[hy,hx]=ac/n;return cur
    yy,xx=np.mgrid[:H,:W];k=2**l;pf=np.dstack([xx*k*pos[0],yy*k*pos[1]])
    se=ndimage.binary_erosion(s,iterations=r) if ndimage.binary_erosion(s,iterations=r).sum()>50 else s
    sy,sx=np.where(se);hy,hx=np.where(h);D=np.concatenate([feats(A,r),pf*(2*r+1)],-1)[sy,sx]
    mu=D.mean(0);_,_,V=np.linalg.svd((D-mu)[rng.choice(len(D),min(len(D),4000),False)],full_matrices=False);V=V[:18].T;T=cKDTree((D-mu)@V)
    near=ndimage.binary_dilation(h,iterations=r)
    for it in range([2,4,6,8][min(l,3)]):
      ny,nx=np.where(near);q=np.concatenate([feats(cur,r),pf*(2*r+1)],-1)[ny,nx];_,j=T.query((q-mu)@V,eps=.6,workers=4)
      oy=np.zeros((H,W),int);ox=oy.copy();oy[ny,nx]=sy[j]-ny;ox[ny,nx]=sx[j]-nx;OF=(oy,ox)
      ac=np.zeros((len(hy),3));n=0
      for dy in range(-r,r+1,2 if r>1 else 1):
        for dx in range(-r,r+1,2 if r>1 else 1):
          y=np.clip(hy+dy,0,H-1);x=np.clip(hx+dx,0,W-1);ok=near[y,x];Y=np.clip(hy+np.where(ok,oy[y,x],oy[hy,hx]),0,H-1);X=np.clip(hx+np.where(ok,ox[y,x],ox[hy,hx]),0,W-1);ac+=A[Y,X];n+=1
      cur[hy,hx]=ac/n
    OF=(oy,ox)
  return cur
def ragged(m,amp,sc=1):
  """讓邊緣像毛一樣參差"""
  H,W=m.shape;n=G(rng.normal(size=(H,W)),(2.2*sc,.6*sc));n/=n.std();yy,xx=np.mgrid[:H,:W];return np.clip(ndimage.map_coordinates(m,[yy+n*amp,xx+n*amp*.6],order=1,mode='nearest'),0,1)
def spr(f,pts,k,at):
  """精靈圖 f 裡 pts 圍起來的部分，放大 k 倍（F 座標），左上角放在 at"""
  a=Image.open(f).convert('RGBA');m=Image.new('L',a.size,0 if pts else 255)
  if pts:ImageDraw.Draw(m).polygon(pts,fill=255)
  A=np.array(a).astype(float);A[...,3]*=np.array(m.filter(ImageFilter.GaussianBlur(.6)))/255;return A,k,at
def perk(sp,deg):
  """把 mix_back 的兩隻耳朵往上轉 deg 度（照 Cindy 的照片）"""
  A,k,at=sp;im=Image.fromarray(np.clip(A,0,255).round().astype(np.uint8));lay=[];src=im.copy()
  for pts,c,d in(([(205,190),(262,186),(272,200),(266,221),(252,229),(205,225)],(268,212),-deg),([(395,190),(338,186),(329,200),(332,226),(345,236),(395,225)],(332,212),deg)):
    m=Image.new('L',im.size);ImageDraw.Draw(m).polygon(pts,fill=255);m=m.filter(ImageFilter.GaussianBlur(1.2));e=im.copy();e=e if d<0 else src.transpose(0).transform(im.size,0,(1,0,im.width-600,0,1,0));m=m if d<0 else m0.transpose(0).transform(m0.size,0,(1,0,im.width-600,0,1,0));m0=m;e.putalpha(Image.fromarray((np.array(e)[...,3]*(np.array(m)/255.)).astype(np.uint8)));lay.append(e.rotate(d,3,center=c))
    hm=Image.new('L',im.size);ImageDraw.Draw(hm).polygon([(205,180),(262,180),(266,205),(266,240),(205,240)] if d<0 else [(395,180),(338,180),(334,205),(334,240),(395,240)],fill=255);hm=hm.filter(ImageFilter.GaussianBlur(1.5));x=np.array(im);x[...,3]=(x[...,3]*(1-np.array(hm)/255.)).astype(np.uint8);im=Image.fromarray(x)
  o=Image.new('RGBA',im.size)
  for e in lay+[im]:o=Image.alpha_composite(o,e)
  return np.array(o).astype(float),k,at
def put(shape,S,sp):
  """精靈圖 → 補圖座標（S＝每個 F 單位是幾個像素），回傳 rgb、alpha"""
  A,k,(ax,ay)=sp;H,W=shape;yy,xx=np.mgrid[:H,:W];X=((xx-OX)/S-ax)/k;Y=((yy-OY)/S-ay)/(abs(k)*(.74 if k<0 else 1));pm=np.dstack([A[...,:3]*A[...,3:]/255,A[...,3:]/255])
  o=np.dstack([ndimage.map_coordinates(pm[...,c],[Y,X],order=1) for c in range(4)]);al=o[...,3];return o[...,:3]/np.maximum(al,1e-3)[...,None],np.clip(al,0,1)
POS=(.12,.2)
def run(src,out,box,cat,rocks):
  global OX,OY
  im=Image.open(src).convert('RGB');full=np.array(im).astype(float);S=(box[2]-box[0])/1000
  M=70;x0,y0=int(box[0])-M,int(box[1])-M;x1,y1=min(im.width,int(box[2])+M),min(im.height,int(box[3])+M-20)
  a=full[y0:y1,x0:x1].copy();h=a.shape[:2];OX,OY=box[0]-x0,box[1]-y0
  F=lambda pts,soft=0:poly(h,[(x*S+OX,y*S+OY) for x,y in pts],soft)
  # 1 背景：頭、脖子、尾巴
  dog=F(DOG)>.02;catm=F(cat)>.02;head=(F(HEAD)+F(EDGE))>.5;tail=F(TAILH)>.5;hole=dog|catm;need=(head|tail)
  # 狗狗整個範圍都補，來源不含狗和貓；貓旁邊不動
  bg=fill(a,hole,~hole,pos=POS)
  hm=G((need&~catm).astype(float),1.2);b=a*(1-hm[...,None])+bg*hm[...,None]
  # 2 身體的毛
  furs=(F(FURS)>.9);rump=F(RUMP);coll=F(COLL);fh=((rump>0)&(tail|(F(TAILJ)>.5)))|(coll>.5)
  fur=fill(a,fh|(rump>0)&~furs,furs,pos=(.0,.0),levels=3)
  yy,xx=np.mgrid[:h[0],:h[1]];fx,fy=(xx-OX)/S,(yy-OY)/S
  # 臀部的筆觸：直接搬背上和大腿的毛（只搬細節，底色用補出來的平滑顏色）
  lo=np.dstack([G(fur[...,c],20*S) for c in range(3)]);dt=a-np.dstack([G(a[...,c],16*S) for c in range(3)]);det=0;ws=0
  for sx,sy,cy,cw in((-155,20,660,130),(-190,-190,860,90),(-225,0,985,75),(-205,-150,1130,80)):
    w=np.exp(-((fy-cy)/cw)**4)+1e-4;det=det+w[...,None]*np.dstack([ndimage.shift(dt[...,c],(-sy*S,-sx*S),order=1,mode='nearest') for c in range(3)]);ws=ws+w
  fur=np.where((rump>0)[...,None],lo+np.clip(det/ws[...,None],-45,45),fur)
  body=a.copy();fm=np.where(coll>.5,G(fh.astype(float),1.6),G(fh.astype(float),7*S))[...,None];body=body*(1-fm)+fur*fm
  # 臀部右側的明暗
  d=ndimage.distance_transform_edt(rump>.5)/S
  sh=1-.14*np.clip((fy-930)/230,0,1)*np.clip((fx-450)/200,0,1)-.08*np.exp(-((fx-585)/38)**2)*np.clip((fy-800)/200,0,1)
  body=body*(1+(sh-1)*G((rump>.5).astype(float),8*S))[...,None];rim=np.clip(1-d/26,0,1)*np.clip((fx-560)/80,0,1)*np.clip((1080-fy)/120,0,1)*(rump>0);body+=(np.array([255,226,180])-body)*(.42*rim)[...,None]
  TN=lambda c,k=1:np.clip(((c-SM)*k+MM),0,255)
  # 換成必魯的淺褐色（白色的地方不動）
  sat=np.clip((body.max(-1)-body.min(-1)-55)/70,0,1);dm=G(np.clip(F(BODY)+rump,0,1),1);body+=(TINT)*(sat*dm)[...,None]
  # 3 尾巴（在身體後面）→ 身體 → 頭
  shd=G(F([(560,1150),(700,1120),(960,1120),(985,1165),(900,1195),(600,1190)]),14*S)*.45;b*=1-shd[...,None]*np.array([.75,.7,.8])
  c,al=put(h,S,TAIL);al=ragged(al,.5)*np.clip((928-fx-np.clip(1088-fy,0,60)*.6)/12,0,1);wt=np.clip((890-fx+(fy-1100)*.3)/45,0,1)*np.clip((c.mean(-1)-150)/60,0,1);c=c*(1-wt[...,None])+(np.array([214,140,72])*(c.mean(-1)/215)[...,None])*wt[...,None] # 只有尾巴尖是白的
  b=b*(1-al[...,None])+(c*TW)*al[...,None];D=al.copy()
  keep=np.clip(F(BODY),0,1)*(1-hm);rg=ragged(rump,1.1*S*3)
  al=np.clip(np.maximum(keep,rg),0,1);al=np.maximum(al,ragged(F(COLLB),.8)*(fy<640));b=b*(1-al[...,None])+body*al[...,None];D=np.maximum(D,al)
  # 貼地的草
  c,al=put(h,S,HEADS);n=G(rng.normal(size=h),(3*S*3,.7*S*3));n/=n.std();fade=np.clip((FADE-fy+n*26-np.abs(fx-430)*.12)/70,0,1);al=al*fade
  det=c-np.dstack([G(c[...,i],1.4) for i in range(3)]);c=c+det*.25;z1=(al>.9)&(np.abs(fy-520)<60);z2=(np.abs(fy-680)<50)&(np.abs(fx-450)<90);c=np.clip(c*(1+(body[z2].mean(0)/c[z1].mean(0)-1)*1.0)*np.array([1.03,1.07,1.12]),0,255);c=c+.35*(np.dstack([G(c[...,i],1.3) for i in range(3)])-c);lx=np.clip((fx-200)/420,0,1);c*=(1.05-.09*lx)[...,None];b=b*(1-al[...,None])+c*al[...,None];D=np.maximum(D,al)
  # 紅棕色的毛，背部最深；白毛不動
  st=np.clip((b.max(-1)-b.min(-1)-50)/70,0,1)*D;bk=np.exp(-((fx-(455+np.clip(fy-500,0,400)*.2))/150)**2)*np.clip((fy+150)/420,0,1);dk=(.45+.55*bk)*st
  b=b*(1-dk[...,None]*np.array([.2,.36,.46]))
  # 紅色皮項圈
  cy=352+.0016*(fx-422)**2;q=(fy-cy)/19;cm=np.clip((1.08-np.abs(q))*7*S*3,0,1)*np.clip(al*1.15,0,1);n1=G(rng.normal(size=h),1.2);sx=np.clip(1-((fx-430)/135)**2*.45,.4,1)
  sd=np.exp(-((q-1.7)/.6)**2)*al*.35;b=b*(1-sd[...,None])
  col=np.array([158,44,34])*(sx*(1.02-.2*q+.16*np.exp(-((q+.45)/.28)**2)+n1*.12))[...,None];st2=np.exp(-((np.abs(q)-.74)/.1)**2)*.25;col=col*(1-st2[...,None]);b=b*(1-cm[...,None])+np.clip(col,0,255)*cm[...,None]
  b[catm&~need]=a[catm&~need]
  o=full.copy();zone=G((ndimage.binary_dilation(hole|(D>.02),iterations=22)).astype(float),3)[...,None];o[y0:y1,x0:x1]=a*(1-zone)+b*zone;o[y0:y1,x0:x1][catm]=a[catm]
  Image.fromarray(np.clip(o,0,255).round().astype(np.uint8)).save(out,quality=86,method=6)
DOG=[(225,75),(300,75),(365,150),(425,150),(455,75),(520,80),(565,200),(610,440),(610,520),(660,600),(710,705),(800,730),(870,820),(905,930),(890,1060),(820,1150),(720,1200),(420,1185),(225,1140),(120,1110),(120,1050),(185,1030),(170,760),(150,690),(150,480),(85,470),(85,340),(140,330),(140,290),(185,230),(222,190)]
HEAD=[(60,60),(640,60),(640,440),(625,560),(610,560),(560,500),(250,500),(262,600),(226,600),(206,690),(194,770),(165,760),(165,600),(60,520)]
EDGE=[(150,470),(228,470),(240,590),(222,650),(208,700),(196,790),(150,800)]
TAILH=[(610,560),(640,600),(720,690),(800,715),(880,800),(925,930),(910,1070),(830,1170),(720,1215),(560,1190),(560,1100),(500,960),(500,800),(600,720),(650,700)]
TAILJ=[(560,720),(700,690),(760,900),(760,1180),(540,1190),(540,1040),(500,960),(510,800)]
FURS=[(330,620),(560,600),(620,660),(660,715),(590,725),(520,800),(505,900),(545,1000),(560,1090),(420,1080),(330,1030),(300,960),(430,900),(320,840),(330,740)]
RUMP=[(560,560),(618,590),(655,660),(695,760),(725,870),(738,980),(728,1080),(690,1145),(600,1172),(520,1165),(480,900),(480,650)]
BODY=[(236,590),(262,590),(560,560),(640,640),(690,730),(540,780),(500,900),(560,1010),(600,1175),(420,1185),(225,1140),(120,1110),(120,1050),(180,1030),(196,760),(218,680)]
COLL=[(250,500),(580,470),(610,580),(420,560),(320,570),(262,625),(225,640),(215,600)]
COLLB=[(262,500),(590,480),(612,575),(600,650),(260,680),(236,630),(240,585)]
HEADS=perk(spr('dev/art/mix/mix_back.webp',None,3.75,(-712,-595)),30);FADE=600
TINT=np.array([9,15,15.]);TW=np.array([1.0,.965,.9]);SM=MM=0
if __name__=='__main__':
  bx=Image.open('dev/art/mix/mix_lie.webp').getbbox();q=lambda x,y:(bx[0]+(x-1003)/.9552,bx[1]+(y-752)/.9552)
  k=-2.15;t0=q(1352,1000);TAIL=spr('dev/art/mix/mix_lie.webp',[q(*z) for z in [(1335,1040),(1335,1002),(1362,993),(1400,990),(1440,984),(1462,960),(1500,950),(1500,1040)]],k,(935-t0[0]*k,1088-t0[1]*2.15*.74)) # 左右翻
  run(sys.argv[1],'cover/bg_wide.webp' if len(sys.argv)<4 else sys.argv[3]+'wide.webp',(950,460,1280,870),[(0,600),(35,800),(52,930),(40,1010),(0,1130),(-300,1300),(-300,300)],0)
  run(sys.argv[2],'cover/bg_tall.webp' if len(sys.argv)<4 else sys.argv[3]+'tall.webp',(552.3,1071.1,857.9,1450.7),[(0,500),(60,600),(110,740),(140,870),(140,980),(105,1090),(20,1200),(-300,1300),(-300,200)],0)
