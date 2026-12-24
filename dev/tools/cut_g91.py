"""G91 → town/npc3.webp：阿哲（上）、曉晴（下）成年造型，微笑／大笑／驚訝，每格 420×490（畫面上以 210×245 使用，構圖和 farm/npc2.webp 一致）"""
import sys;sys.path.insert(0,'dev/tools')
from cut import pieces
from PIL import Image
from scipy import ndimage
import numpy as np
def gaps(p,cx): # 清掉捲髮縫隙的白色；臉（中間）和衣服不動
  a=np.array(p);lo=a[:,:,:3].min(2).astype(int);sat=a[:,:,:3].max(2).astype(int)-lo;lab,n=ndimage.label((lo>238)&(sat<16)&(a[:,:,3]>0));k=0
  for i,o in enumerate(ndimage.find_objects(lab),1):
    m=lab==i;y,x=ndimage.center_of_mass(m)
    if m.sum()<12 or (abs(x-cx)<88 and y>45):continue
    g=ndimage.binary_dilation(m,iterations=2);edge=g&~m&(lo>200);a[m,3]=0;a[edge,3]=(a[edge,3]*.35).astype(np.uint8);k+=1
  return Image.fromarray(a),k
im=Image.open('dev/art/G91.webp');W,H=im.size;O=Image.new('RGBA',(1260,980))
for r,(y0,y1,h,cy) in enumerate(((0,500,420,0),(500,H,450,0))):
  for c,p in enumerate(pieces('dev/art/G91.webp',3,crop=(0,y0,W,y1))):
    w=round(h*6/7);a=p.getchannel('A').crop((0,0,p.width,round(p.height*.45))).getbbox();cx=(a[0]+a[2])//2 # 以頭的中間對齊
    p,k=gaps(p,cx);q=p.crop((cx-w//2,-6,cx-w//2+w,h-6)).resize((420,490),Image.LANCZOS);O.paste(q,(c*420,r*490));print(r,c,p.size,cx,k)
O.save('town/npc3.webp',quality=90)
