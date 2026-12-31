"""把 src/ 注入 index.html。用法：python3 dev/tools/build.py"""
from pathlib import Path
R=Path(__file__).resolve().parents[2];rd=lambda p:(R/p).read_text(encoding='utf8').strip()+'\n'
h=(R/'index.html').read_text(encoding='utf8')
def put(h,a,b,body):
    i=h.index(a);j=h.index(b,i);return h[:i]+a+'\n'+body+h[j:]
h=put(h,'/*FARM_START*/','/*FARM_END*/',rd('src/farm.js')+rd('src/market.js')+rd('src/folk.js')+rd('src/wood.js')+rd('src/walk.js')+rd('src/mine.js')+rd('src/orchard.js')+rd('src/fish.js')+rd('src/shops.js')+rd('src/places.js')+rd('src/dino.js')+rd('src/relic.js')+rd('src/ruin.js')+rd('src/helper.js')+rd('src/book.js')+rd('src/lookup.js')+rd('src/monster.js')+rd('src/review.js')+rd('src/tower.js')+rd('src/neigh.js')+rd('src/detdata.js')+rd('src/detect.js')+rd('src/talent.js')+rd('src/post.js')+rd('src/today.js')+rd('src/event.js')+rd('src/outing.js')+rd('src/love.js')+rd('src/mo.js')+rd('src/coupledata.js')+rd('src/couple.js')+rd('src/festdata.js')+rd('src/fest.js')+rd('src/lyra.js')+rd('src/fgame.js')+rd('src/music.js')+rd('src/weather.js')+rd('src/code.js')+rd('src/code4.js')+rd('src/cover.js')+rd('src/iosfix.js')+rd('src/night.js')+rd('src/gramdata.js')+rd('src/gram.js'))
h=put(h,'/*FARMCSS*/','</style>',rd('src/farm.css'))
(R/'index.html').write_text(h,encoding='utf8')
