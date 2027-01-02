"""G147 陸龜淺石盤 → items/dish.webp（橫排 4 格：空食盤、有菜、有水、沒水；每格 400×120）。用法：python dev/tools/cut_dish.py"""
from PIL import Image, ImageDraw, ImageFilter
im = Image.open('dev/art/G147.webp').convert('RGB'); W, H = im.size
out = Image.new('RGBA', (1600, 120))
for k, (x, y) in enumerate([(0, 0), (1, 0), (0, 1), (1, 1)]):
    c = im.crop((x*W//2, y*H//2, (x+1)*W//2, (y+1)*H//2)); w, h = c.size
    # 從外面往內填色去背，盤子裡的淺色不會被清掉
    f = c.copy(); ImageDraw.floodfill(f, (2, 2), (255, 0, 255), thresh=40)
    m = Image.new('L', c.size); m.putdata([0 if p == (255, 0, 255) else 255 for p in f.getdata()])
    m = m.filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.8))
    c.putalpha(m); b = m.point(lambda v: 255 if v > 128 else 0).getbbox(); c = c.crop(b)
    r = 390 / c.width; c = c.resize((390, round(c.height*r)), Image.LANCZOS); print(k, b, c.size)
    out.paste(c, (k*400+5, 118-c.height))
out.save('items/dish.webp', quality=90, method=6)
