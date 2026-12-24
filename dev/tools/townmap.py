# 用春天小鎮地圖做牆上的掛圖 items/townmap.webp（取代原本的世界地圖）
from PIL import Image,ImageDraw,ImageFilter,ImageEnhance
import random
random.seed(4);W,H,B=640,344,20
m=Image.open('town/map_spring.webp').convert('RGB').resize((W-2*B,(W-2*B)//2),Image.LANCZOS)
m=ImageEnhance.Color(m).enhance(.85);m=Image.blend(m,Image.new('RGB',m.size,(240,220,180)),.12)
im=Image.new('RGB',(W,H),(243,226,190));im.paste(m,(B,B+(H-2*B-m.height)//2))
d=ImageDraw.Draw(im);y=B+(H-2*B-m.height)//2;d.rectangle((B-2,y-2,W-B+1,y+m.height+1),outline=(134,92,54),width=3)
sh=Image.new('L',(W,H),128)          # 三條摺痕：一邊亮一邊暗
p=sh.load();q=W//4
for x in range(W):
  k,r=divmod(x,q);v=(r/q-.5)*26*(1 if k%2 else -1)
  for yy in range(H):p[x,yy]=int(128+v)
im=Image.merge('RGB',[Image.composite(Image.new('L',(W,H),255),c,sh.point(lambda v:max(0,(v-128))*2)) for c in im.split()])
im=Image.composite(Image.new('RGB',(W,H),(90,60,30)),im,sh.point(lambda v:max(0,(128-v))*3))
a=Image.new('L',(W,H),0);e=[]        # 邊緣微微不整齊
for x in range(2,W-2,14):e.append((x,2+random.random()*4))
for yy in range(4,H-2,14):e.append((W-3-random.random()*4,yy))
for x in range(W-3,2,-14):e.append((x,H-3-random.random()*4))
for yy in range(H-4,2,-14):e.append((2+random.random()*4,yy))
ImageDraw.Draw(a).polygon(e,fill=255);d=ImageDraw.Draw(im);d.line(e+[e[0]],fill=(150,108,66),width=4)
im=im.convert('RGBA');im.putalpha(a.filter(ImageFilter.GaussianBlur(.7)));im.save('items/townmap.webp',quality=88)
