"""G97、G98、G101、G102、G103、G104、G105（各 4×4 按鈕小圖示）→ icon/*.webp（128×128）。用法：python dev/tools/cut_icon2.py G97"""
import os,sys;sys.path.insert(0,os.path.dirname(__file__))
from cut import alpha_of
from PIL import Image
import numpy as np
from scipy import ndimage
N={'G97':'lock bulb drop basket hammer rod pick can cup medal rings sound pot shield flag tree','G98':'paw heart check open case cake box compass train bowl flowers disc sleep bubble hands crown','G101':'meat smile yarn pad litter tub comb tbrush nails pill cabbage scrub cuttle chair horn poop','G102':'crate cart seeds hall letter hearts logs gears party scroll folder battle gem star target pin','G103':'school green apple tv bucket pruner axe door bridge anvil fish bread barrier scaffold music badge','G104':'grad tools puzzle book bars joy wave storm cold broken tap tort firework satchel key glass','G105':'oak rock grass shroom log daisy clover bfly snail leaves maple blossom'}
HOLE={'lock':300,'can':300,'cup':150,'rings':300,'medal':25,'flag':0,'pot':40,'hands':0,'comb':60,'nails':300,'chair':100,'scrub':40,'yarn':60,'horn':60,'cart':60,'pin':300,'gears':60,'bucket':150,'bridge':60,'barrier':150,'scaffold':60,'music':60,'badge':30,'pruner':60,'tools':150,'puzzle':60,'satchel':100,'key':300,'glass':300,'oak':40,'daisy':60,'clover':60,'blossom':60,'grass':0} # 圍起來的白色空隙：大於這個面積就清掉（0＝不清）
g=sys.argv[1];im=Image.open(f'dev/art/{g}.webp').convert('RGB');R=np.array(im);H,W=R.shape[:2];A=alpha_of(im);lo=R.min(2)
lab,n=ndimage.label(ndimage.binary_dilation(A>40,iterations=2));sz=ndimage.sum(A>40,lab,range(1,n+1));cm=ndimage.center_of_mass(A>40,lab,range(1,n+1))
N=N[g].split();rows=len(N)//4;Z=192 if g=='G105' else 128;G=[[] for _ in N]
for i,(s,(y,x)) in enumerate(zip(sz,cm),1):
  if s>25:G[int(y*rows/H)*4+int(x*4/W)].append(i)
for k,q in zip(N,G):
  a=np.where(np.isin(lab,q),A,0);v=HOLE.get(k,0)
  if v:
    h,m=ndimage.label((lo>246)&(a>0))
    for i in range(1,m+1):
      z=h==i
      if z.sum()>v:
        w=ndimage.binary_dilation(z,iterations=3)&(lo>200);a=np.where(w|z,0,a);e=ndimage.binary_dilation(w|z)&(a>0);a=np.where(e,a*.6,a);print(' 洞',k,int(z.sum()))
  o=Image.fromarray(np.dstack([R,a]).astype(np.uint8));o=o.crop(o.getchannel('A').getbbox())
  s=max(o.size);c=Image.new('RGBA',(s,s));c.paste(o,((s-o.width)//2,(s-o.height)//2));c.resize((Z,Z),Image.LANCZOS).save(f'icon/{k}.webp',quality=90);print(k,o.size,len(q))
