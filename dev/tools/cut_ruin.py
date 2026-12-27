"""遺跡的圖。用法 python3 dev/tools/cut_ruin.py
G135 → relic/bg_hall.webp（大廳）、G136 → relic/bg_lake.webp（地下湖）
G137 → relic/gd0.webp（守護者：戰鬥）、gd1.webp（被打敗）；G138 → relic/door0.webp（門關）、door1.webp（門開）、stone.webp（石碑）"""
import sys;sys.path.insert(0,'dev/tools')
from PIL import Image
from scipy import ndimage as N
import numpy as np
from cut import alpha_of
for g,k in (('G135','bg_hall'),('G136','bg_lake')):Image.open(f'dev/art/{g}.webp').convert('RGB').save(f'relic/{k}.webp',quality=84,method=6)
def parts(g,names,mx):
    im=Image.open(f'dev/art/{g}.webp').convert('RGB');A=alpha_of(im);rgb=np.array(im);lab,n=N.label(N.binary_dilation(A>40,iterations=2));sz=N.sum(A>40,lab,range(1,n+1));cm=N.center_of_mass(A>40,lab,range(1,n+1))
    B=sorted([i for i in range(n) if sz[i]>40000],key=lambda i:cm[i][1]);assert len(B)==len(names),(g,len(B))
    for j,b in enumerate(B):
        ids=[i+1 for i in range(n) if i==b or (100<sz[i]<=40000 and min(range(len(B)),key=lambda q:abs(cm[B[q]][1]-cm[i][1]))==j)] # 暈眩的星星跟著最近的那一隻
        # 被外框包住、不該透明的淺色（石頭的亮處）補回來；真的白底在外面
        a=np.where(np.isin(lab,ids),A,0);f=N.binary_fill_holes(N.binary_closing(np.isin(lab,[b+1])&(A>40),iterations=2));f=N.binary_erosion(f,iterations=3);a[f&(rgb.min(2)<246)]=255
        p=Image.fromarray(np.dstack([rgb,a]).astype(np.uint8));p=p.crop(p.getchannel('A').getbbox());p.thumbnail((mx,mx),Image.LANCZOS);p.save(f'relic/{names[j]}.webp',quality=88);print(names[j],p.size)
parts('G137',['gd0','gd1'],520);parts('G138',['door0','door1','stone'],440)
