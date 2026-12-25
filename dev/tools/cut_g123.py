"""G123 → town/npc5.webp：夜璃，微笑／大笑／驚訝，每格 420×490（構圖和 town/npc3.webp 一致）
只從上、左、右去背，白色高領不會被挖掉；頭髮之間的白色縫隙另外清掉"""
from PIL import Image
from scipy import ndimage as N
import numpy as np
im=Image.open('dev/art/G123.webp').convert('RGB');a=np.array(im).astype(int);H,W=a.shape[:2]
lo=a.min(2);sat=a.max(2)-lo;ink=N.binary_opening((lo<215)|(sat>40),iterations=1);lab,n=N.label(N.binary_dilation(ink,iterations=3))
ob=sorted([(o,i+1) for i,o in enumerate(N.find_objects(lab)) if (o[0].stop-o[0].start)>H*.5],key=lambda t:t[0][1].start);print(W,H,[(o[1].start,o[1].stop,o[0].start,o[0].stop) for o,_ in ob]);assert len(ob)==3
O=Image.new('RGBA',(1260,490))
for c,(o,_) in enumerate(ob):
  y0,y1,x0,x1=o[0].start,o[0].stop-5,o[1].start,o[1].stop;b=a[y0:y1,x0:x1];l=b.min(2);s=b.max(2)-l;h,w=l.shape
  wh=(l>232)&(s<20);lb,k=N.label(wh);bg=np.isin(lb,list(set(np.unique(np.concatenate([lb[0],lb[:,0],lb[:,-1]])))-{0}));g=0
  for i,q in enumerate(N.find_objects(lb),1): # 頭髮兩側的縫隙（臉、耳環、高領在中間，不動）
    m=lb==i;cy,cx=N.center_of_mass(m)
    if m.sum()>=12 and cy<h*.72 and abs(cx-w/2)>w*.215 and not bg[m].any():bg|=m;g+=1
  al=np.where(bg,0,255).astype(float);e=N.binary_dilation(bg,iterations=2)&~bg;al[e]=np.clip((250-l[e])/70*255,0,255)
  p=Image.fromarray(np.dstack([b,al]).astype(np.uint8),'RGBA');hw=round(h*6/7);x=w//2;q=Image.new('RGBA',(hw,h+6));q.paste(p,(hw//2-x,6));O.paste(q.resize((420,490),Image.LANCZOS),(c*420,0));print(c,(w,h),'縫隙',g)
O.save('town/npc5.webp',quality=88,method=6)
