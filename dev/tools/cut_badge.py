"""G83 → fest/badge0-3.webp（春、夏、秋、冬徽章）。依金色外框的範圍用橢圓遮罩去背，並修成正圓"""
from PIL import Image,ImageDraw
import numpy as np
im=Image.open('dev/art/G83.webp').convert('RGB');W,H=im.size
for k in range(4):
  p=im.crop((k%2*W//2,k//2*H//2,(k%2+1)*W//2,(k//2+1)*H//2));m=np.array(p).min(2)<200 # 金框、棕線
  c=np.where(m.sum(0)>12)[0];r=np.where(m.sum(1)>12)[0];x0,x1,y0,y1=c[0],c[-1]+1,r[0],r[-1]+1
  p=p.crop((x0,y0,x1,y1)).resize((720,720),Image.LANCZOS);a=Image.new('L',(1440,1440),0);ImageDraw.Draw(a).ellipse((8,8,1431,1431),fill=255)
  p.putalpha(a.resize((720,720),Image.LANCZOS));p.resize((240,240),Image.LANCZOS).save(f'fest/badge{k}.webp',quality=90);print(k,x1-x0,y1-y0)
