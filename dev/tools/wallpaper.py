"""G106（4 款壁紙、2 款地板）→ house/{wp1..wp4,fl1,fl2}_{房間0-5}.webp：依每個房間的牆角貼上去的透明圖層（1000×595，疊在 house/r{i}.webp 上面），
保留原本的光影、門牌、門、窗戶、踢腳板；house/pat_{代號}.webp 是商店裡的樣本圖。頂樓花園和後院沒有牆，不能貼。"""
import os,sys
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
G=Image.open('dev/art/G106.webp').convert('RGB')
def cut(x0,y0,x1,y1):return G.crop((x0,y0,x1,y1))
def mir(im):
  o=Image.new('RGB',(im.width*2,im.height));o.paste(im,(0,0));o.paste(im.transpose(Image.FLIP_LEFT_RIGHT),(im.width,0));return o
def clean(im): # 天空藍：拿掉被邊緣切到一半的雲，左右接起來才自然
  from scipy import ndimage
  a=np.array(im).astype(float);m=ndimage.binary_dilation(a[...,0]>185,iterations=3);lab,n=ndimage.label(m);bad=(set(lab[:,0])|set(lab[:,-1]))-{0};z=np.isin(lab,list(bad))
  base=np.median(a[~m],0);g=ndimage.gaussian_filter(np.random.default_rng(1).normal(0,9,a.shape[:2]),.8)[...,None];a[z]=(base+g)[z];return Image.fromarray(a.clip(0,255).astype(np.uint8))
# 花紋：裁成可以左右（上下）接起來的一塊；最後一個數字＝縮放
P={'wp1':(cut(20,18,465,461),.72),'wp2':(clean(cut(525,16,1013,502)),.74),'wp3':(cut(1040,16,1498,502),.74),'wp4':(cut(20,560,468,952),.72)}
F={'fl1':(mir(cut(524,572,1013,983)),),'fl2':(cut(1099,588,1452,942),)}
SW={'wp1':(18,14,508,503),'wp2':(524,14,1014,503),'wp3':(1029,14,1519,503),'wp4':(18,519,508,1008),'fl1':(524,519,1014,1008),'fl2':(1029,519,1519,1008)}
G3=Image.open('dev/art/G134.webp').convert('RGB');F['fl3']=(Image.fromarray(np.roll(np.array(G3.crop((2,2,1252,1252)).resize((432,432),Image.LANCZOS)),-144,0)),) # 化石地板（博物館獎勵）；只做這款：wallpaper.py fl3
# 房間：外左,外右,上｜後牆 左,右,上,下｜側牆外側下緣 左,右｜地板上緣,地板外側 左,右,地板下緣｜要留著的東西（門牌、門、窗）
R=[(45,960,44, 120,907,86,438, 503,500, 453,538,535,562,[(78,74,291,168,28),(764,172,908,453,0)]),
(41,953,44, 102,879,88,437, 508,508, 453,540,540,562,[(77,74,298,168,28)]),
(44,959,45, 119,910,93,447, 508,500, 468,538,528,563,[(80,80,334,184,28)]),
(38,951,44, 98,879,92,451, 510,512, 467,540,545,563,[(76,79,296,183,28)]),
(43,958,44, 117,910,95,457, 512,502, 474,535,528,562,[(77,80,291,181,28)]),
(36,949,43, 92,874,94,458, 515,522, 473,545,550,562,[(73,79,338,179,28),(216,112,733,384,0)])]
K=2
def coef(dst,src): # 目的地四角→來源四角的透視係數
  A=[];B=[]
  for (x,y),(u,v) in zip(dst,src):A+=[[x,y,1,0,0,0,-u*x,-u*y],[0,0,0,x,y,1,-v*x,-v*y]];B+=[u,v]
  return np.linalg.solve(np.array(A,float),np.array(B,float))
def warp(tile,W,H,dst,src):
  big=Image.new('RGB',(W,H))
  for x in range(0,W,tile.width):
    for y in range(0,H,tile.height):big.paste(tile,(x,y))
  return big.transform((1000*K,595*K),Image.PERSPECTIVE,coef([(a*K,b*K) for a,b in dst],src),Image.BICUBIC)
WIN=None # 窗戶的形狀（room_window.py 產生），壁紙要留空
def poly(ps,keep=()):
  m=Image.new('L',(1000*K,595*K));d=ImageDraw.Draw(m);d.polygon([(a*K,b*K) for a,b in ps],fill=255)
  for x0,y0,x1,y1,r in keep:d.rounded_rectangle((x0*K,y0*K,x1*K,y1*K),r*K,fill=0)
  if WIN and keep:m.paste(0,(0,0),WIN)
  return m.filter(ImageFilter.GaussianBlur(1.2*K))
def shade(room,m,blur,lo,hi): # 原圖的明暗
  L=np.array(room.convert('L').resize((1000*K,595*K)).filter(ImageFilter.GaussianBlur(blur*K)),float);s=np.array(m)>200;return np.clip(L/np.median(L[s]),lo,hi)[...,None]
def put(acc,al,tex,m,sh,mul=1):
  t=np.clip(np.array(tex,float)*sh*mul,0,255);a=np.array(m,float)[...,None]/255;return acc*(1-a)+t*a,np.maximum(al,a)
def save(acc,al,f):
  o=np.dstack([np.where(al>0,acc/np.maximum(al,1e-3),0).clip(0,255),al*255]).astype(np.uint8);Image.fromarray(o).resize((1000,595),Image.LANCZOS).save(f,quality=86)
if __name__=='__main__':
  ONLY=[a for a in sys.argv[1:] if a in P or a in F];RMS=[a for a in sys.argv[1:] if a.isdigit()]
  if ONLY:P={k:v for k,v in P.items() if k in ONLY};F={k:v for k,v in F.items() if k in ONLY}
  if 'fl3' in F:G3.crop((627,418,1254,1045)).resize((160,160),Image.LANCZOS).save('house/pat_fl3.webp',quality=88)
  for k,b in SW.items():
   if k in P or k in F:cut(*b).resize((160,160),Image.LANCZOS).save(f'house/pat_{k}.webp',quality=88)
  for i,(Lo,Ro,T,l,r,t,b,bl,br,f,fl,fr,fb,keep) in enumerate(R):
    if RMS and str(i) not in RMS:continue # 只重做指定的房間：wallpaper.py 1
    room=Image.open(f'house/r{i}.webp').convert('RGB');w=f'dev/art/room/win{i}.png';WIN=Image.open(w).resize((1000*K,595*K)) if os.path.exists(w) else None
    back=poly([(l,t),(r,t),(r,b),(l,b)],keep);left=poly([(Lo,T),(l,t),(l,b),(Lo,bl)],keep);right=poly([(r,t),(Ro,T),(Ro,br),(r,b)],keep);ceil=poly([(Lo,T),(Ro,T),(r,t),(l,t)],keep)
    allw=Image.fromarray(np.maximum(np.maximum(np.array(back),np.array(left)),np.array(right)));sh=shade(room,allw,5,.72,1.05)
    for k,(tile,s) in P.items():
      w,h=(r-l)/s,(b-t)/s;D=150;acc=np.zeros((595*K,1000*K,3));al=np.zeros((595*K,1000*K,1));n=-(-D//tile.width)*tile.width
      base=np.array(tile.resize((1,1),Image.BOX),float)[0,0]
      acc,al=put(acc,al,np.ones((595*K,1000*K,3))*(base*.45+np.array([255,250,240])*.55),ceil,shade(room,ceil,4,.8,1.1))
      acc,al=put(acc,al,warp(tile,int(D)+4,int(h)+4,[(Lo,T),(l,t),(l,b),(Lo,bl)],[(0,0),(D,0),(D,h),(0,h)]),left,sh)
      acc,al=put(acc,al,warp(tile,int(D)+4,int(h)+4,[(r,t),(Ro,T),(Ro,br),(r,b)],[(0,0),(D,0),(D,h),(0,h)]),right,sh)
      acc,al=put(acc,al,warp(tile,int(w)+4,int(h)+4,[(l,t),(r,t),(r,b),(l,b)],[(0,0),(w,0),(w,h),(0,h)]),back,sh);save(acc,al,f'house/{k}_{i}.webp')
    m=poly([(l,f),(r,f),(Ro,fr),(Ro,fb),(Lo,fb),(Lo,fl)]);sh=shade(room,m,9,.7,1.25);xl=l-(l-Lo)*(fb-f)/(fl-f);xr=r+(Ro-r)*(fb-f)/(fr-f)
    for k,(tile,) in F.items():
      w,h=1250,330;acc=np.zeros((595*K,1000*K,3));al=np.zeros((595*K,1000*K,1))
      acc,al=put(acc,al,warp(tile,w+4,h+4,[(l,f),(r,f),(xr,fb),(xl,fb)],[(0,0),(w,0),(w,h),(0,h)]),m,np.minimum(sh,1.06) if k=='fl3' else sh);save(acc,al,f'house/{k}_{i}.webp')
