"""G93（魔王塔 5 隻魔王）→ monster/b0–b4.webp。b0 微光（遺忘之霧）、b1 蒼藍（碎語巨像）、b2 緋紅（緋焰詞龍）、b3 冥夜（抄寫者）、b4 終焉（無言者）"""
import os,sys;sys.path.insert(0,os.path.dirname(__file__))
from cut import alpha_of
from PIL import Image
import numpy as np
from scipy import ndimage
im=Image.open('dev/art/G93.webp').convert('RGB');R=np.array(im);H,W=R.shape[:2];A=alpha_of(im)
lab,n=ndimage.label(ndimage.binary_dilation(A>40,iterations=2));sz=ndimage.sum(A>40,lab,range(1,n+1));cm=ndimage.center_of_mass(A>40,lab,range(1,n+1))
G=[[] for _ in range(6)]
for i,(s,(y,x)) in enumerate(zip(sz,cm),1):
  if s>120:G[int(y*2/H)*3+int(x*3/W)].append((i,int(s)))
for k,g in enumerate(G[:5]):
  a=np.where(np.isin(lab,[i for i,_ in g]),A,0)
  # 四肢、霧氣捲起來圍住的純白空隙（面積大的才清；書頁、羽毛、臉的顏色都比 247 暗，霧的臉和身體在中間，不動）
  lo=R.min(2).astype(int);h,m=ndimage.label((lo>247)&(a>0));xs=np.where(a.any(0))[0];x0,x1=xs[0],xs[-1]
  for i in range(1,m+1):
    z=h==i;c=int(z.sum());cy,cx=ndimage.center_of_mass(z)
    if c<60 or (k==0 and x0+(x1-x0)*.16<cx<x0+(x1-x0)*.84):continue
    print('  白洞',k,c,int(cy),int(cx));near=ndimage.binary_dilation(z,iterations=7)&(a>0)&((lo>(236 if k==0 else 178))|z) # 連同毛邊
    lb,_=ndimage.label(near|z);z2=np.isin(lb,np.unique(lb[z]))&near;a=np.where(z2|z,0,a)
    e=ndimage.binary_dilation(z2|z)&(a>0);a=np.where(e,a*.6,a)
  o=Image.fromarray(np.dstack([R,a]).astype(np.uint8));o=o.crop(o.getchannel('A').getbbox())
  s=max(o.size);c=Image.new('RGBA',(s,s));c.paste(o,((s-o.width)//2,s-o.height));c.resize((420,420),Image.LANCZOS).save(f'monster/b{k}.webp',quality=88);print(k,o.size,[x[1] for x in g])
