"""G100（告白花束、婚禮豪華花束）→ shops/fl_vow.webp、shops/fl_bouquet.webp（換圖後 gfPic 等處的 ?v= 要加 1）"""
import os,sys;sys.path.insert(0,os.path.dirname(__file__))
from cut import pieces
from PIL import Image
for nm,o in zip(('fl_vow','fl_bouquet'),pieces('dev/art/G100.webp',2)):
  o.thumbnail((360,360),Image.LANCZOS);o.save(f'shops/{nm}.webp',quality=90);print(nm,o.size)
