"""圖書館、博物館獎勵的圖。用法 python3 dev/tools/cut_reward.py
G129、G130 → farm/c12.webp（向日葵）、c13.webp（龍焰辣椒）：橫排 6 格（種子袋、小芽、半大、成熟、作物、金色），每格 200×230，和 farm/crops.webp 一樣
G133 → relic/{lamp0,lamp1,bean,case,gem}.webp、wear/digger.webp（光暈去掉，發光用 CSS 做）"""
import sys;sys.path.insert(0,'dev/tools')
from PIL import Image
from scipy import ndimage as N
import numpy as np
from cut import alpha_of
def objs(src,rows,cols,big):
    im=Image.open(src).convert('RGB');A=alpha_of(im);rgb=np.array(im);H,W=A.shape;lab,n=N.label(N.binary_dilation(A>40,iterations=2));sz=N.sum(A>40,lab,range(1,n+1));cm=N.center_of_mass(A>40,lab,range(1,n+1));
    if rows==1: # 葉子之間被包住的白底
        w,m=N.label(rgb.min(2)>243);q=N.sum(rgb.min(2)>243,w,range(1,m+1));A=np.where(N.binary_dilation(np.isin(w,[i+1 for i in range(m) if q[i]>70]),iterations=2),0,A)
    G=[[] for _ in range(rows*cols)];B=[i for i in range(n) if sz[i]>big];C=sorted(B,key=lambda i:(int(cm[i][0]*rows/H),cm[i][1]));assert len(C)==rows*cols,len(C)
    for i in range(n):
        if sz[i]>60:G[min(range(len(C)),key=lambda j:(cm[C[j]][0]-cm[i][0])**2+(cm[C[j]][1]-cm[i][1])**2)].append(i+1)
    return im,rgb,[np.where(np.isin(lab,g),A,0) for g in G]
def crop(rgb,a):p=Image.fromarray(np.dstack([rgb,a]).astype(np.uint8));return p.crop(p.getchannel('A').getbbox())
for src,k in (('G129',12),('G130',13)):
    im,rgb,A=objs(f'dev/art/{src}.webp',1,6,5000);P=[crop(rgb,a) for a in A];s=min(190/max(p.width for p in P[1:4]),218/max(p.height for p in P[1:4]));O=Image.new('RGBA',(1200,230))
    for i,p in enumerate(P):
        z=s if i in(1,2,3) else min(178/p.width,190/p.height);q=p.resize((round(p.width*z),round(p.height*z)),Image.LANCZOS);O.alpha_composite(q,(i*200+(200-q.width)//2,(224-q.height) if i in(1,2,3) else (230-q.height)//2))
    O.save(f'farm/c{k}.webp',quality=90,method=6);print(k,[p.size for p in P])
im,rgb,A=objs('dev/art/G133.webp',2,3,20000);v=rgb.astype(int);mx=v.max(2);mn=v.min(2)
def halo(a,ok,grow=1): # 從外面往內，把淡淡的光暈清掉，碰到外框就停
    l,n=N.label(ok|(a==0));q=l==l[0,0];return np.where(N.binary_dilation(q,iterations=grow),0,a)
out={'relic/lamp0':A[0],'relic/lamp1':halo(A[1],(mx>232)&(mn>95)),'relic/bean':A[2],'relic/case':halo(A[3],(mn>205)),'relic/gem':halo(A[4],(mn>212)),'wear/digger':A[5]}
for k,a in out.items():
    p=crop(rgb,a);p.thumbnail((300,300),Image.LANCZOS);p.save(k+'.webp',quality=88);print(k,p.size)
