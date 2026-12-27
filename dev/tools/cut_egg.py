"""G126 → dino/egg.webp：恐龍蛋 6 個階段（完整、1 道、2 道、3 道、發光、空蛋殼），橫排，每格 320×300。
同一個比例，用乾草窩的底邊和左右中心對齊，換階段時蛋不會跳動"""
import sys;sys.path.insert(0,'dev/tools')
from PIL import Image
import numpy as np
from cut import pieces
im=Image.open('dev/art/G126.webp').convert('RGB');W,H=im.size;print(W,H);P=[]
for r in range(2):
    P+=pieces('dev/art/G126.webp',3,crop=(0,r*H//2,W,(r+1)*H//2))
s=min(308/max(p.width for p in P),290/max(p.height for p in P));O=Image.new('RGBA',(1920,300))
for i,p in enumerate(P):
    a=np.array(p);c=a[...,:3].astype(int);m=(c.min(2)>205)&(c.max(2)-c.min(2)<30)&(a[...,3]>0);m[:int(p.height*.86)]=False;a[m,3]=0;p=Image.fromarray(a) # 窩底草縫裡的白色
    q=p.resize((round(p.width*s),round(p.height*s)),Image.LANCZOS)
    O.alpha_composite(q,(i*320+(320-q.width)//2,296-q.height));print(i,p.size,'清掉白點',int(m.sum()))
O.save('dino/egg.webp',quality=90,method=6)
