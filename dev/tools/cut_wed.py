"""婚禮禮服 G89a（阿哲、阿翔、阿海）、G89b（曉晴、可欣、安妮）→ fest/wed_a.webp、wed_b.webp：每人一欄，上微笑、下大笑，每格 420×490
主角 G90 → hero/m_w.webp、m_wh.webp、f_w.webp、f_wh.webp（微笑、大笑）
用法：python dev/tools/cut_wed.py a（或 b、hero）。只從上、左、右去背，白襯衫和白禮服不會被挖掉"""
import sys
from PIL import Image
from scipy import ndimage
import numpy as np
k=sys.argv[1];im=Image.open('dev/art/G90.webp' if k=='hero' else f'dev/art/G89{k}.webp').convert('RGB');a=np.array(im).astype(int);H,W=a.shape[:2]
lo=a.min(2);white=(lo>236)&(a.max(2)-lo<18);ink=(lo<205).sum(1)>8;lab,_=ndimage.label(ink);rows=[(o[0].start,o[0].stop) for o in ndimage.find_objects(lab) if o[0].stop-o[0].start>200];print(rows)
O=Image.new('RGBA',(1260,980))
for r,(y0,y1) in enumerate(rows):
  y0=max(0,y0-8);y1-=2;w=white[y0:y1];lb,n=ndimage.label(w);bg=np.isin(lb,list(set(np.unique(np.concatenate([lb[0],lb[:,0],lb[:,-1]])))-{0}))
  f0=ndimage.label(~bg)[0];mid=[]
  for o in ndimage.find_objects(f0):
    if o[1].stop-o[1].start>250:xs=np.where((~bg)[:round((y1-y0)*.45),o[1]].sum(0)>3)[0];mid.append(o[1].start+(xs[0]+xs[-1])//2)
  for i,o in enumerate(ndimage.find_objects(lb),1): # 頭髮縫隙的白色；臉（牙齒、眼睛）和衣服不動
    m=lb[o]==i;y=(o[0].start+o[0].stop)/2;x=(o[1].start+o[1].stop)/2
    if m.sum()<12 or bg[o][m].any() or y>(y1-y0)*({'a':.5,'b':.95}.get(k,.45+r*.1)) or (y>85 and min(abs(x-c) for c in mid)<(88 if k=='a' else 76)):continue
    bg[o]|=m;print('gap',r,o[1].start,o[0].start,int(m.sum()))
  fg=~bg;d=ndimage.distance_transform_edt(np.vstack([fg,np.ones((3,W),bool)]))[:y1-y0];al=np.clip(d/1.5,0,1);wh=np.clip((lo[y0:y1]-200)/55,0,1);al=np.where(d<3,al*(1-.6*wh),al)
  p=Image.fromarray(np.dstack([a[y0:y1],al*255]).astype(np.uint8));fl,_=ndimage.label(fg);obs=sorted([o for o in ndimage.find_objects(fl) if (o[1].stop-o[1].start)>250],key=lambda o:o[1].start);print(len(obs))
  if k=='hero':
    for c in range(2):h=(430,390)[r];ww=round(h*6/7);x=mid[c]-ww//2;p.crop((x,4,x+ww,4+h)).resize((420,490),Image.LANCZOS).save(f"hero/{'mf'[r]}_w{'h'*c}.webp",quality=90)
    continue
  for c,o in enumerate(obs):
    f=fg[:round((y1-y0)*.45),o[1]];xs=np.where(f.sum(0)>3)[0];cx=o[1].start+(xs[0]+xs[-1])//2;h=440;ww=round(h*6/7);O.paste(p.crop((cx-ww//2,4,cx-ww//2+ww,4+h)).resize((420,490),Image.LANCZOS),(c*420,r*490))
if k!='hero':O.save(f'fest/wed_{k}.webp',quality=90)
