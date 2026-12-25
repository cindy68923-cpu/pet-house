"""G92 → town/npc4.webp：阿墨（繪本作家），微笑／大笑／驚訝，每格 420×490（構圖和 farm/npc2.webp 一致）"""
import sys;sys.path.insert(0,'dev/tools')
from cut import pieces
from PIL import Image
from scipy import ndimage
import numpy as np
def gaps(p): # 清掉頭髮外圍捲髮縫隙的白色；臉、眼鏡、牙齒不動
  a=np.array(p);H,W=a.shape[:2];lo=a[:,:,:3].min(2).astype(int);sat=a[:,:,:3].max(2).astype(int)-lo;lab,n=ndimage.label((lo>236)&(sat<18)&(a[:,:,3]>0));k=0
  for i in range(1,n+1):
    m=lab==i;y,x=ndimage.center_of_mass(m)
    if m.sum()<10 or y>H*.62 or (W*.3<x<W*.8 and y>H*.22):continue
    g=ndimage.binary_dilation(m,iterations=2);e=g&~m&(lo>205);a[m,3]=0;a[e,3]=(a[e,3]*.35).astype(np.uint8);k+=1
  return Image.fromarray(a),k
O=Image.new('RGBA',(1260,490))
for c,p in enumerate(pieces('dev/art/G92.webp',3)):
  p,k=gaps(p);w=round(p.height*6/7);h=p.height;cx=round(p.width*.485);q=p.crop((cx-w//2,-6,cx-w//2+w,h-6)).resize((420,490),Image.LANCZOS);O.paste(q,(c*420,0));print(c,p.size,k)
O.save('town/npc4.webp',quality=80,method=6)
