import re
s=open('/home/claude/pet-house/index.html',encoding='utf8').read()
s=s.replace("const fWkend=(d=fDay())=>(d+3)%7>=5;","const fWkend=(d=fDay())=>window.WKEND??((d+3)%7>=5);")
sc=max(re.finditer(r'<script>(.*?)</script>',s,re.S),key=lambda m:len(m.group(1)))
e=sc.end(1)-1
while s[e]!='}': e-=1
t=s[:e]+';window._T={S:()=>S,renderAll,setTab,fmCheck,renderFarm,fDay,fRain,fSeason,HLV,mkScene};'+s[e:]
open('/home/claude/pet-house/_t.html','w',encoding='utf8').write(t)
