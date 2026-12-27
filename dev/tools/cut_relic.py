"""G132 → relic/{代號}.webp（9 樣遠古寶物，最長邊 320）。用法 python3 dev/tools/cut_relic.py
key 古代鑰匙、box0 寶箱（關）、box1 寶箱（開）、map1 地圖上半、map2 地圖下半、map 完整地圖、ambore 琥珀原礦、amber 琥珀、rod 遠古釣竿"""
import sys,os;sys.path.insert(0,'dev/tools')
from PIL import Image
from scipy import ndimage as N
import numpy as np
from cut import alpha_of
os.makedirs('relic',exist_ok=True)
im=Image.open('dev/art/G132.webp').convert('RGB');W,H=im.size;A=alpha_of(im);rgb=np.array(im);v=rgb.astype(int)
lab,n=N.label(N.binary_dilation(A>40,iterations=3));ob=[(o,i+1) for i,o in enumerate(N.find_objects(lab)) if (lab[o]==i+1).sum()>4000];assert len(ob)==9,len(ob)
ob.sort(key=lambda t:t[0][0].start+t[0][0].stop);ob=sum((sorted(ob[i:i+3],key=lambda t:t[0][1].start) for i in(0,3,6)),[])
for k,(o,i) in zip(['key','box0','box1','map1','map2','map','ambore','amber','rod'],ob):
    a=np.where(lab[o]==i,A[o],0);c=v[o]
    if k=='rod': # 釣線和釣竿圍起來的白底
        w=(c.min(2)>=238)&(c.max(2)-c.min(2)<12)&(a>0);l,m=N.label(w)
        for j in range(1,m+1):
            if (l==j).sum()>=60:a[N.binary_dilation(l==j,iterations=1)&(c.min(2)>215)]=0
    if k=='box1': # 寶箱右邊漏出來的淡光，去背後會變成白色碎片，從外面往內清掉
        w=(c.min(2)>150)&(c.max(2)>244);l,m=N.label(w|(a==0));e=set(np.unique(np.concatenate([l[0],l[-1],l[:,0],l[:,-1]])))-{0};q=np.isin(l,list(e));q[:,:int(q.shape[1]*.76)]=False
        a[N.binary_dilation(q,iterations=2)&(c.min(2)>120)&(c.max(2)>225)]=0
    p=Image.fromarray(np.dstack([rgb[o],a]).astype(np.uint8));p=p.crop(p.getchannel('A').getbbox());p.thumbnail((320,320),Image.LANCZOS);p.save(f'relic/{k}.webp',quality=88);print(k,p.size)
