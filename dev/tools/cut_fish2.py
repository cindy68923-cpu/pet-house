"""G131 → fish/moon.webp（月光魚，含 3 顆星光）、fish/coel.webp（腔棘魚）；上下兩條，寬 360。用法 python3 dev/tools/cut_fish2.py"""
import sys;sys.path.insert(0,'dev/tools')
from PIL import Image
from scipy import ndimage as N
import numpy as np
from cut import alpha_of
im=Image.open('dev/art/G131.webp').convert('RGB');A=alpha_of(im);rgb=np.array(im);mid=im.height*.46
lab,n=N.label(N.binary_dilation(A>40,iterations=2));ob=[(o,i+1,(lab[o]==i+1).sum()) for i,o in enumerate(N.find_objects(lab))];print([int(x[2]) for x in ob if x[2]>100])
for k,top in (('moon',1),('coel',0)):
    K=np.isin(lab,[i for o,i,z in ob if z>600 and (o[0].start<mid)==bool(top)]);p=Image.fromarray(np.dstack([rgb,np.where(K,A,0)]).astype(np.uint8));p=p.crop(p.getchannel('A').getbbox())
    p.thumbnail((360,360),Image.LANCZOS);p.save(f'fish/{k}.webp',quality=88);print(k,p.size)
