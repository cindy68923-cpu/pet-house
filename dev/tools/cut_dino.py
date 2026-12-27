"""恐龍寶寶 8 個動作 → dino/{代號}.webp：橫排，每格 400×380。用法 python3 dev/tools/cut_dino.py G127 tri（G139 long、G140 steg）
順序：0 站、1 走（左腳）、2 走（右腳）、3 坐、4 睡、5 跳、6 吃葉子、7 被摸。同一個比例，腳底對齊；跳起來的那格離地"""
import sys;sys.path.insert(0,'dev/tools')
from PIL import Image
from scipy import ndimage as N
import numpy as np
from cut import alpha_of
g,k=sys.argv[1:3];im=Image.open(f'dev/art/{g}.webp').convert('RGB');W,H=im.size;A=alpha_of(im);rgb=np.array(im)
lab,n=N.label(N.binary_dilation(A>40,iterations=3));ob=[(o,i+1) for i,o in enumerate(N.find_objects(lab)) if (lab[o]==i+1).sum()>8000];assert len(ob)==8,len(ob)
ob.sort(key=lambda t:t[0][0].start+t[0][0].stop>H);ob=sorted(ob[:4],key=lambda t:t[0][1].start)+sorted(ob[4:],key=lambda t:t[0][1].start);P=[]
for o,i in ob:
    a=np.where(lab[o]==i,A[o],0);p=Image.fromarray(np.dstack([rgb[o],a]).astype(np.uint8));P.append(p.crop(p.getchannel('A').getbbox()))
s=min(1.02,392/max(p.width for p in P),346/max(p.height for p in P)); # 1.02＝三角龍的倍率，三款用一樣的比例才不會大小不一
O=Image.new('RGBA',(3200,380))
for i,p in enumerate(P):
    q=p.resize((round(p.width*s),round(p.height*s)),Image.LANCZOS);O.alpha_composite(q,(i*400+(400-q.width)//2,376-q.height-(26 if i==5 else 0)));print(i,p.size)
O.save(f'dino/{k}.webp',quality=90,method=6)
