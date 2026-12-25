"""G124 → fest/wed_c.webp：夜璃的禮服，上微笑、下大笑，每格 420×490（裁成半身，頭的大小和 wed_a、wed_b 一致）
只從外圍去背，白色禮服不會被挖掉；頭髮兩側的白色縫隙另外清掉"""
from PIL import Image
from scipy import ndimage as N
import numpy as np
im=Image.open('dev/art/G124.webp').convert('RGB');a=np.array(im).astype(int);H,W=a.shape[:2]
lo=a.min(2);ink=N.binary_dilation((lo<215)|(a.max(2)-lo>40),iterations=3);lab,n=N.label(ink)
ob=sorted([o for o in N.find_objects(lab) if o[0].stop-o[0].start>H*.3],key=lambda o:o[0].start);print(W,H,[(o[0].start,o[0].stop,o[1].start,o[1].stop) for o in ob]);assert len(ob)==2
O=Image.new('RGBA',(420,980));k=W/888;ch=round(556*k);cw=round(ch*6/7);cx=round(443*k)
for r,o in enumerate(ob):
  y0=o[0].start-2;b=a[y0:y0+ch,cx-cw//2:cx-cw//2+cw];l=b.min(2);s=b.max(2)-l;h,w=l.shape
  wh=(l>241)&(s<14);lb,_=N.label(wh);bg=np.isin(lb,list(set(np.unique(np.concatenate([lb[0],lb[:,0],lb[:,-1]])))-{0}));g=0
  for i in range(1,lb.max()+1):
    m=lb==i;c=m.sum()
    if c<10 or bg[m].any():continue
    cy,x=N.center_of_mass(m)
    if cy<h*.70 and (x<w*.22 or (x>w*.72 and cy>h*.32)):bg|=m;g+=1
  al=np.where(bg,0,255).astype(float);e=N.binary_dilation(bg,iterations=2)&~bg;al[e]=np.clip((252-l[e])/60*255,0,255)
  p=Image.fromarray(np.dstack([b,al]).astype(np.uint8));q=Image.new('RGBA',(w,h+6));q.paste(p,(0,6));O.paste(q.resize((420,490),Image.LANCZOS),(0,r*490));print(r,(w,h),'縫隙',g)
O.save('fest/wed_c.webp',quality=88,method=6)
