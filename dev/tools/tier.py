s=open('src/farm.js',encoding='utf8').read()
rep=[
("const FM_LV=3,FUP_MAX=3,FM_MACH=100;","const FM_LV=3,FUP_MAX=5,FM_MACH=100,FGOLD=[.1,.2];"),
("const cropPic=(c,col,cls='fcp')=>`<i class=\"${cls}\" style=\"background-position:${col*20}% ${c*100/7}%\"></i>`;",
 "const cropPic=(c,col,cls='fcp')=>`<i class=\"${cls}\" style=\"background-position:${col*20}% ${c*100/7}%\"></i>`;\n"
 "const TM={1:1,2:1.3,3:1.6,g:2.5};\n"
 "const fK=(c,t)=>c+'_'+t,fKc=k=>parseInt(k),fKt=k=>{k=String(k);const i=k.indexOf('_');return i<0?(/g$/.test(k)?'g':'1'):k.slice(i+1)};\n"
 "const tLbl=t=>t==='g'?'🌟金色':'★'+t,tCls=t=>t==='g'?'tg':'t'+t;\n"
 "const fName=k=>`<span class=\"ftier ${tCls(fKt(k))}\">${tLbl(fKt(k))}</span>${CROPS[fKc(k)][1]}`;\n"
 "const fSort=o=>Object.keys(o).filter(k=>o[k]>0).sort((a,b)=>fKc(a)-fKc(b)||'123g'.indexOf(fKt(a))-'123g'.indexOf(fKt(b)));\n"
 "const seedPic=(k,cls='fcpi')=>cropPic(fKc(k),0,cls+(fKt(k)==='g'?' gold':'')),itemPic=(k,cls='fcpi')=>cropPic(fKc(k),fKt(k)==='g'?5:4,cls);\n"
 "function fMig(F){const fx=o=>{for(const k of Object.keys(o))if(String(k).indexOf('_')<0){const nk=fK(parseInt(k),fKt(k));o[nk]=(o[nk]||0)+o[k];delete o[k]}};fx(F.seeds);fx(F.bag);F.plots.forEach(p=>{if(p.s===2&&p.t==null){p.t=p.q?'g':'1';delete p.q}})}"),
("const fShip=c=>Math.round(CROPS[c][6]*.6);","const fShip=c=>Math.round(CROPS[c][6]*.6),fShipK=k=>Math.round(fShip(fKc(k))*TM[fKt(k)]);"),
("seeds:{[c0]:3}","seeds:{[c0+'_1']:3}"),
("${CROPS[Object.keys(S.fm.seeds)[0]][1]}種子 ×3","${CROPS[fKc(Object.keys(S.fm.seeds)[0])][1]}種子 ×3"),
("function fUpdate(){const F=S.fm,","function fUpdate(){fMig(S.fm);const F=S.fm,"),
("aria-label=\"種子升級機\"><img src=\"farm/m0.webp\" alt=\"\"><span>升級機</span>","aria-label=\"種子升級機\"><img src=\"farm/m0.webp\" alt=\"\"><span>種子升級機</span>"),
("crop=cropPic(p.c,st,'fcp'+(p.q&&ripe?' gold':''));if(ripe)tag='<em class=\"ftag ok\">可以收成</em>';","crop=cropPic(p.c,st,'fcp'+(p.t==='g'?' gold':''));if(ripe)tag=`<em class=\"ftag ok\">${p.t&&p.t!=='1'?tLbl(p.t)+' ':''}可以收成</em>`;"),
]
for a,b in rep:
    assert a in s,a[:60];s=s.replace(a,b)
i=s.find('function fSeedPick(i){');j=s.find('// ---- 種子店 ----')
s=s[:i]+open('/home/claude/kk/p1.js',encoding='utf8').read()+s[j:]
rep2=[
("<small class=\"num\">已有 ${F.seeds[c]||0} 包</small>","<small class=\"num\">已有 ★1 ${F.seeds[fK(c,1)]||0} 包</small>"),
("<b>⚙️ 種子升級機</b><small>買了會裝在農場。答題把普通種子升級成金色種子，作物賣兩倍價錢！</small>","<b>⚙️ 種子升級機</b><small>買了會裝在農場。把收成的作物放進去答 3 題，做出高一星的種子；★3 作物還有機會做出金色種子！</small>"),
("S.gems-=cost;S.fm.seeds[c]=(S.fm.seeds[c]||0)+n;","S.gems-=cost;S.fm.seeds[fK(c,1)]=(S.fm.seeds[fK(c,1)]||0)+n;"),
("<h2>⚙️ 升級機裝好了！</h2><p>種子升級機已經裝在農場的水井旁邊。點它就能開始升級種子（一天 ${FUP_MAX} 次）。</p>","<h2>⚙️ 種子升級機裝好了！</h2><p>種子升級機已經裝在農場的水井旁邊。點它，把收成的作物放進去，就能做出高一星的種子（一天 ${FUP_MAX} 次）。</p>"),
]
for a,b in rep2:
    assert a in s,a[:60];s=s.replace(a,b)
i=s.find('function fShipOv(){');j=s.find('// ---- 種子升級機 ----')
s=s[:i]+open('/home/claude/kk/p2.js',encoding='utf8').read()+s[j:]
i=s.find('function fUpOv(){');j=s.find('// ---- 說明、側欄、背包 ----')
s=s[:i]+open('/home/claude/kk/p3.js',encoding='utf8').read()+s[j:]
a="<li><b>種子升級機</b>：在種子店花 ${FM_MACH} 枚金幣買。答題把普通種子變成金色種子，價錢加倍。</li>"
assert a in s
s=s.replace(a,"<li><b>種子升級機</b>：在種子店花 ${FM_MACH} 枚金幣買。放進 1 個作物答 3 題，全對就做出高一星的種子：★1 作物 → ★2 種子 → ★2 作物 → ★3 種子 → ★3 作物 → 有機會做出 🌟金色種子。星等越高賣越貴。🌟金色作物不能放進升級機。</li>")
i=s.find('function fmView(){');s=s[:i]+open('/home/claude/kk/p4.js',encoding='utf8').read()
import re
assert s.count('endsWith')==0, [l[:120] for l in s.split('\n') if 'endsWith' in l]
assert 'p.q' not in s.replace("p.q?'g':'1';delete p.q",'')
open('src/farm.js','w',encoding='utf8').write(s)
add=".ftier{display:inline-block;font-size:.78em;font-weight:700;border-radius:6px;padding:0 4px;margin-right:3px;vertical-align:.1em;background:#eee;color:#6b5a4c}.ftier.t2{background:#dbeafe;color:#1d4e89}.ftier.t3{background:#ede0ff;color:#5b2a9a}.ftier.tg{background:#ffe9a8;color:#8a5a00}.fcpi.gold{filter:drop-shadow(0 0 4px #ffcf3a) saturate(1.3)}\n"
open('src/farm.css','a',encoding='utf8').write(add)
h=open('index.html',encoding='utf8').read()
i=h.find('/*FARM_START*/');j=h.find('/*FARM_END*/')
h=h[:i]+'/*FARM_START*/\n'+s+'\n'+h[j:]
h=h.replace('/*FARMCSS*/\n','/*FARMCSS*/\n'+add,1)
open('index.html','w',encoding='utf8').write(h)
print('ok')
