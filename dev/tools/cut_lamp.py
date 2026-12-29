"""G141（桌燈、小夜燈）、G142（落地燈、壁燈）→ lamp/*.webp，並印出寬高（貼到 index.html 的 PIC）。用法：python dev/tools/cut_lamp.py"""
import os,sys;sys.path.insert(0,os.path.dirname(__file__))
from cut import alpha_of
from PIL import Image
import numpy as np
from scipy import ndimage as N
K={'G141':['cat','dog','tort','mush','moon','camp'],'G142':['ratt','lily','wash','star','cloud','retro']}
os.makedirs('lamp',exist_ok=True);out=[]
for g,ks in K.items():
    im=Image.open(f'dev/art/{g}.webp').convert('RGB');R=np.array(im);H,W=R.shape[:2];A=alpha_of(im)
    # 被外框包住的白底（提把、支架中間的空隙）也清掉；發光的地方是奶油色，不會被清到
    w=(R.min(2)>243)&(R.max(2)-R.min(2)<10)&(A>0);l,n=N.label(w);sz=N.sum(w,l,range(1,n+1));h=np.isin(l,[i+1 for i in range(n) if sz[i]>60])
    d=N.binary_dilation(h,iterations=1);A=np.where(d,0,A);A=np.where(N.binary_dilation(d)&~d,A*.55,A).astype(np.uint8)
    l,n=N.label(N.binary_dilation(A>40,iterations=2));sz=N.sum(A>40,l,range(1,n+1));cm=N.center_of_mass(A>40,l,range(1,n+1));G=[[] for _ in ks]
    for i in range(n):
        if sz[i]>80:G[int(cm[i][0]*2/H)*3+int(cm[i][1]*3/W)].append(i+1)
    for k,q in zip(ks,G):
        a=np.where(np.isin(l,q),A,0).astype(np.uint8);p=Image.fromarray(np.dstack([R,a]));p=p.crop(p.getchannel('A').getbbox());p.thumbnail((360,360),Image.LANCZOS);p.save(f'lamp/{k}.webp',quality=90,method=6);out.append([k,*p.size]);print(k,p.size,len(q))
print(out)
# 燈光的顏色：只換發光的地方（奶油黃），木頭、金屬和外框不變。_0＝關燈，_1～_6＝白、粉紅、天空藍、薄荷綠、紫、夕陽橘；原圖＝暖黃
T={0:(1,.80,.50),1:(.90,.95,1),2:(1,.42,.64),3:(.32,.68,1),4:(.36,.88,.55),5:(.66,.42,1),6:(1,.52,.16)}
Image.open('items/atlas.webp').convert('RGBA').crop((211,0,318,260)).save('lamp/flamp.webp',quality=92);Image.open('relic/lamp1.webp').convert('RGBA').save('lamp/read.webp',quality=92)
ss=lambda x,a,b:np.clip((x-a)/(b-a),0,1)
for k in sum(K.values(),[])+['flamp','read']:
    a=np.array(Image.open(f'lamp/{k}.webp').convert('RGBA')).astype(float)/255;r,g,b=a[...,0],a[...,1],a[...,2];v=a[...,:3].max(2);m=a[...,:3].min(2);s=(v-m)/np.maximum(v,.01);h=60*(g-b)/np.maximum(v-m,.01) # 紅～黃的色相
    lo=24 if k in('cat','dog','flamp') else 33
    if k=='tort':lo=14
    w=ss(v,.74,.90)*np.where(r>=g-.02,np.maximum(ss(h,lo,lo+7),ss(-s,-.12,-.06)),0)*(1 if k=='tort' else ss(-s,-.82,-.66))*(b<=g+.02);Y,X=np.mgrid[0:1:w.shape[0]*1j,0:1:w.shape[1]*1j]
    w=np.where(Y>{'cat':.875,'dog':.83,'read':.80,'tort':.80}.get(k,2),0,w) # 木頭底座、烏龜的腳不換色
    if k=='tort':w=np.where((X<.375)&(Y>.395),0,w) # 烏龜的頭
    w=N.gaussian_filter(w,.6)[...,None]
    for c,t in T.items():
        q=np.clip(s*.55+.16 if c==0 else s*1.25+(.10 if c>1 else .03),0,1)[...,None];n=v[...,None]*(1-q*(1-np.array(t)))*(.86 if c==0 else 1);o=a.copy();o[...,:3]=a[...,:3]*(1-w)+n*w
        Image.fromarray((np.clip(o,0,1)*255).round().astype(np.uint8)).save(f'lamp/{k}_{c}.webp',quality=84,method=6)
