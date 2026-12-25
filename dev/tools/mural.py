"""整面牆一幅畫的壁紙（G119 起，一張圖上下兩款）→ house/{wp5…}_{房間0-5}.webp 和 house/pat_{代號}.webp。
左側牆、後牆、右側牆連成一幅；門牌、門、窗戶留空（跟 wallpaper.py 共用房間的牆角資料）。用法：python3 dev/tools/mural.py [代號…]"""
import os,sys
import numpy as np
from PIL import Image
import wallpaper as W
K=W.K
# 代號：（圖，上0／下1，商店樣本的中心位置 0–1）；新增壁紙加一行就好
M={'wp5':('G119',0,.33),'wp6':('G119',1,.31),'wp7':('G120',0,.32),'wp8':('G120',1,.3),'wp9':('G121',0,.3),'wp10':('G121',1,.28),'wp11':('G122',0,.335),'wp12':('G122',1,.36)}
# 避開窗戶：(代號,房間)：(往左移,往上移，負數＝往下)，單位是原圖的像素；代號 '*'＝全部
SH={('*',2):(52,0),('wp5',5):(-45,26),('wp7',2):(68,0),('wp7',5):(-45,0),('wp8',0):(0,-26),('wp8',1):(0,-26),('wp8',2):(36,-36),('wp8',3):(0,-26),('wp8',4):(0,-26),('wp8',5):(-50,-26),
 ('wp11',2):(82,-34),('wp11',5):(-70,0),('wp12',1):(-40,0),('wp12',2):(52,-38),('wp12',3):(-50,0)}
def strip(g,k): # 中間的白線自動找，邊緣多切 3 像素
  im=Image.open(f'dev/art/{g}.webp').convert('RGB');a=np.array(im);r=np.where((a.min(2)>243).mean(1)>.9)[0];r=r[(r>a.shape[0]*.4)&(r<a.shape[0]*.6)]
  return im.crop((3,3,im.width-3,r.min()-3) if not k else (3,r.max()+4,im.width-3,im.height-3))
def warp(im,dst,x0,x1):
  s=[(x0,0),(x1,0),(x1,im.height),(x0,im.height)];return im.transform((1000*K,595*K),Image.PERSPECTIVE,W.coef([(a*K,b*K) for a,b in dst],s),Image.BICUBIC)
for k in sys.argv[1:] or M:
  g,j,c=M[k];im=full=strip(g,j);h=im.height;x=int(min(max(c*im.width-h/2,0),im.width-h));im.crop((x,0,x+h,h)).resize((160,160),Image.LANCZOS).save(f'house/pat_{k}.webp',quality=88)
  top=np.array(im.crop((0,0,im.width,h//6)).resize((1,1),Image.BOX),float)[0,0]
  for i,(Lo,Ro,T,l,r,t,b,bl,br,f,fl,fr,fb,keep) in enumerate(W.R):
    dx,dy=SH.get((k,i)) or SH.get(('*',i)) or (0,0);im=full
    a=np.array(full) # 空出來的地方用鏡射補滿
    if dy>0:im=Image.fromarray(np.vstack([a[dy:],a[-dy:][::-1]]))
    if dy<0:im=Image.fromarray(np.vstack([a[:-dy][::-1],a[:dy]]))
    room=Image.open(f'house/r{i}.webp').convert('RGB');w=f'dev/art/room/win{i}.png';W.WIN=Image.open(w).resize((1000*K,595*K)) if os.path.exists(w) else None
    P=[([(Lo,T),(l,t),(l,b),(Lo,bl)],0),([(r,t),(Ro,T),(Ro,br),(r,b)],2),([(l,t),(r,t),(r,b),(l,b)],1)];ms=[W.poly(p,keep) for p,_ in P];ceil=W.poly([(Lo,T),(Ro,T),(r,t),(l,t)],keep)
    allw=Image.fromarray(np.maximum.reduce([np.array(m) for m in ms]));sh=W.shade(room,allw,9,.8,1.05)**.6
    D=max(0,(im.width-(r-l)*h/(b-t))/2);xs=[0,D+dx,im.width-D+dx,im.width] # 側牆分到的寬度：後牆不變形
    acc=np.zeros((595*K,1000*K,3));al=np.zeros((595*K,1000*K,1));acc,al=W.put(acc,al,np.ones((595*K,1000*K,3))*(top*.45+np.array([255,250,240])*.55),ceil,W.shade(room,ceil,4,.8,1.1))
    for (p,n),m in zip(P,ms):acc,al=W.put(acc,al,warp(im,p,xs[n],xs[n+1]),m,sh,1 if n==1 else .9)
    W.save(acc,al,f'house/{k}_{i}.webp')
