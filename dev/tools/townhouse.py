"""G87（3 間空房子）貼到四季小鎮地圖：dev/art/map/（原圖）→ town/map_*.webp。之後改成店面時，改這裡再重跑，並把 index.html 的 map_…?v= 加 1"""
import os,sys;sys.path.insert(0,os.path.dirname(__file__))
from cut import alpha_of
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
from scipy import ndimage
im=Image.open('dev/art/G87.webp').convert('RGB');R=np.array(im);A=alpha_of(im)
lab,n=ndimage.label(A>40);sz=ndimage.sum(A>40,lab,range(1,n+1));H=[]
for i in sorted(np.argsort(sz)[-3:]+1,key=lambda i:ndimage.center_of_mass(lab==i)[1]):
  m=ndimage.binary_dilation(lab==i,iterations=2);o=Image.fromarray(np.dstack([R,np.where(m,A,0)]).astype(np.uint8));H.append(o.crop(o.getchannel('A').getbbox()))
for i,h in enumerate(H):h.resize((300,round(h.height*300/h.width)),Image.LANCZOS).save(f'town/vh{i}.webp',quality=88)  # 告示用
# 房子：[中心 x, 底部 y, 寬, 門口小路的點（最後接到原本的路）]
P=[(195,203,92,[(195,203),(203,210),(222,206),(244,206)]),(946,197,98,[(946,197),(950,204),(958,210)]),(1153,456,108,[(1153,456),(1146,463),(1125,464),(1094,459)])]
TINT={'spring':(1,1,1),'summer':(1,1,.98),'autumn':(1.02,.97,.9),'winter':(.8,.81,.88)}
K=3
# 鎮公所後面的小路（學校→圖書館），中間被塔樓擋住
X=[[(500,230),(520,219),(545,213),(559,212)],[(619,212),(660,214),(700,213),(735,214)]]
for s,t in TINT.items():
  M=Image.open(f'dev/art/map/map_{s}.webp').convert('RGB');src=M.copy()
  road=np.median(np.array(src.crop((1066,386,1080,404))).reshape(-1,3),0)
  for h,(cx,by,w,pts) in [(None,(0,0,0,q)) for q in X]+list(zip(H,P)):
    # 小路：用附近石板路的顏色，加一點紙紋和邊線
    L=Image.new('L',(M.width*K,M.height*K),0);D=Image.new('L',L.size,0);a,b=ImageDraw.Draw(L),ImageDraw.Draw(D)
    q=[(x*K,y*K) for x,y in pts]
    for d,wd in((b,13),(a,10)):
      d.line(q,fill=255,width=wd*K,joint='curve')
      for x,y in q[:-1]:d.ellipse((x-wd*K/2,y-wd*K/2,x+wd*K/2,y+wd*K/2),fill=255)
    L=L.resize(M.size,Image.LANCZOS).filter(ImageFilter.GaussianBlur(.6));D=D.resize(M.size,Image.LANCZOS).filter(ImageFilter.GaussianBlur(.8))
    g=np.random.default_rng(3).normal(0,1,(M.height,M.width));g=ndimage.gaussian_filter(g,1.2)*18
    tex=Image.fromarray(np.clip(road[None,None]+g[...,None],0,255).astype(np.uint8))
    M.paste(Image.fromarray(np.clip(np.full((M.height,M.width,3),road*.68),0,255).astype(np.uint8)),(0,0),D.point(lambda v:int(v*.75)));M.paste(tex,(0,0),L)
    if h is None:continue
    hh=round(h.height*w/h.width);o=h.resize((w,hh),Image.LANCZOS);r,gg,bb,al=o.split()
    o=Image.merge('RGBA',[c.point(lambda v,k=k:min(255,int(v*k))) for c,k in zip((r,gg,bb),t)]+[al])
    sh=Image.new('L',M.size,0);ImageDraw.Draw(sh).ellipse((cx-w*.46,by-7,cx+w*.46,by+5),fill=120);M.paste((50,42,34),(0,0),sh.filter(ImageFilter.GaussianBlur(2.5)))
    M.paste(o,(round(cx-w/2),by-hh),o)
    # 門兩側的盆栽：借寵物醫院門口的
    for box,dx in(((768,374,813,395),-.27),((855,374,894,395),.27)):
      c=src.crop(box);k=w*.27/c.width;c=c.resize((round(c.width*k),round(c.height*k*1.1)),Image.LANCZOS)
      m=Image.new('L',c.size,0);ImageDraw.Draw(m).rounded_rectangle((1,2,c.width-2,c.height-2),5,fill=255);M.paste(c,(round(cx+dx*w-c.width/2),by-c.height+2),m.filter(ImageFilter.GaussianBlur(1.1)))
  M.save(f'town/map_{s}.webp',quality=90,method=6);print(s,os.path.getsize(f'town/map_{s}.webp'))
