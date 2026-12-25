"""加了窗戶的房間（G115 臥室、G116 遊戲室、G117 餐廳、G118 書房）→ house/r{1-4}.webp，並存窗戶的形狀 dev/art/room/win{i}.png 給 wallpaper.py 留空。
沒有窗戶的原圖在 dev/art/room/。用法：python3 dev/tools/room_window.py G115，然後跑 wallpaper.py"""
import sys
import numpy as np
from PIL import Image
g=sys.argv[1];i={'G115':1,'G116':2,'G117':3,'G118':4}[g]
o=Image.open(f'dev/art/room/r{i}.webp').convert('RGB');n=Image.open(f'dev/art/{g}.webp').convert('RGB').resize(o.size,Image.LANCZOS)
a=np.array(n.convert('L')).astype(float);b=np.array(o.convert('L')).astype(float);best=None
for dy in range(-8,9): # 對齊牆角
  for dx in range(-8,9):
    e=0
    for sl in(np.s_[180:420,60:140],np.s_[180:420,840:930],np.s_[415:490,150:550],np.s_[60:180,60:310]):
      A=b[sl];B=np.roll(a,(dy,dx),(0,1))[sl];e+=((A-A.mean()-B+B.mean())**2).mean()
    if best is None or e<best[0]:best=(e,dy,dx)
_,dy,dx=best;print('位移',dy,dx)
p=np.pad(np.array(n),((8,8),(8,8),(0,0)),mode='edge');n=p[8-dy:8-dy+595,8-dx:8-dx+1000];Image.fromarray(n).save(f'house/r{i}.webp',quality=90)
# 窗戶形狀（在 Cindy 給的 1000×595 原圖上量，會跟著位移）：每個拱（左,右,頂）、拱的下緣、窗台（左,上,右,下）、其他凸出來的石塊
from PIL import ImageDraw
WD={1:([(582,713),(692,823)],156,321,(574,318,831,338)),
  2:([(385,514),(490,619)],188,352,(378,350,624,370),(380,251,410,271),(592,251,622,271)),
  3:([(443,570),(549,676),(654,781)],171,338,(436,336,788,354)),
  4:([(602,763)],158,240,(598,345,770,368),(591,233,632,270),(729,233,772,270),(591,303,632,339),(729,303,772,339),(604,268,760,305),(604,336,760,348),(604,230,760,348))}
A,top,base,sill,*ex=WD[i];mv=lambda q:(q[0]+dx,q[1]+dy,q[2]+dx,q[3]+dy);A=[(p+dx,q+dx) for p,q in A];top+=dy;base+=dy;sill=mv(sill);ex=[mv(q) for q in ex];Q=4;m=Image.new('L',(1000*Q,595*Q));dr=ImageDraw.Draw(m)
for x0,x1 in A:
  r=(x1-x0)/2;dr.ellipse([x0*Q,top*Q,x1*Q,(top+2*r)*Q],fill=255);dr.rectangle([x0*Q,(top+r)*Q,x1*Q,base*Q],fill=255)
for q in [sill,*ex]:dr.rounded_rectangle([v*Q for v in q],3*Q,fill=255)
m=m.resize((1000,595),Image.LANCZOS);m.save(f'dev/art/room/win{i}.png')
if '-v' in sys.argv: # 看留空的形狀對不對：窗戶以外塗成綠色
  v=Image.new('RGB',(1000,595),(120,190,140));v.paste(Image.fromarray(n),(0,0),m);v.crop((sill[0]-40,top-40,sill[2]+40,sill[3]+40)).resize(((sill[2]-sill[0]+80)*4,(sill[3]-top+80)*4),Image.LANCZOS).save(sys.argv[-1])
