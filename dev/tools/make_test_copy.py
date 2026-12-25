import re
from pathlib import Path
R=Path(__file__).resolve().parents[2]
s=open(R/'index.html',encoding='utf8').read()
s=s.replace("const fWkend=(d=fDay())=>(d+3)%7>=5;","const fWkend=(d=fDay())=>window.WKEND??((d+3)%7>=5);")
s=s.replace('const fDay=()=>{','const fDay=()=>{if(window.FDAY)return window.FDAY;')
sc=max(re.finditer(r'<script>(.*?)</script>',s,re.S),key=lambda m:len(m.group(1)))
e=sc.end(1)-1
while s[e]!='}': e-=1
t=s[:e]+';window._T={DTC,dtS,dtOv,dtCase,DTB:()=>DTB,TAQ,TAA,taOv,taGo,taTS,TAB:()=>TAB,PSL,PSD,psS,psOv,psGo,PSB:()=>PSB,setPSB:v=>PSB=v,tfOv,cmPack,rvS,rvM,rvAdd,rvDue,rvOv,rvPut,RVB:()=>RVB,twS,TWR,twWords,twOv,twGo,TWB:()=>TWB,qMk,LOD,LOAN,LONT,LOWD,LOWQ,cpNote,cpNew,cpDay,cpStar,fkRnd,FKRG,NBE,orCuts,orCutGo,mnStone,wkS,wkShop,TROADALL:()=>TROAD.concat(S.br?TBRG:[]),VHS,vhOpen,vhS,TROAD,startPlay,picHTML,PIC,tdOv,npcStart,mkAsk,mnDo,fqStart,XQ:()=>({FQ,NQ,MNQ,MKF}),erS,erM,erAdd,erOv,erGo,erList,erPic,erIdx,ERB:()=>ERB,fSDay,fSN,fD0,fSeason,fLeft,wxBad,wxNext,poNow,mkGoal,FVG:()=>FVG,FGM,fgEnd,fgOpen,FSV,FSD,FSI,fvNow,fvOv,fvS,EVQ,evNow,evOv,evShow,EVF:()=>EVF,speak,AUDP,audKey,OUT:()=>OUT,outOn,lkFind,lkOv,lkMap,unitWords,nxLv,SLV,LN,zhHit,ptSent,fMakeQ,pkWords,pkWords3,mkCode2,ALL,findWord,startQuiz,Qq:()=>Q,PT:()=>PT,ptStart,LKX:()=>LKX,bondOf,bondUp,needBond,goPlace,startWalk,endWalk,WS:()=>W,wm:()=>WM,MUS,muScn,musicScene,SND,shScene,smScene,LOVD,LOBF,LOV6,loBg,loS,loF,loRdy,loMail,fkOv,fkList,fkAdd,npcSt,npcOv,mkCode,rdCode,pkSave,upSave,cmPack,cmUnpack,unitWords,ITM,ROOMDEF,HPJ,hpOv,hpS,BTTL,dxOv,wcAdd,wcSt,BKN,byLv,PEN,DIA,SP,mkMax,mkSlots,ttlCheck,PCD,LBR,MUQ,MUK,trMake,trQs,trScene,lbScene,muScene,muList,GF,GFV,RCP,SHQ,POT,shScene,poNow,ckList,ckHave,mnEat,CPL,RQ:()=>RQ,FISH,JUNK,fiScene,fiS,fiGet,fiRoll,FI:()=>FI,ORJ,orScene,orEnter,fkOv,ORQ:()=>ORQ,TLJ,tlLv,tlList,smScene,fCan,mnHP,fWx,wxBad,wxNews,wxNext,fUpdate_:fUpdate,FQ:()=>FQ,S:()=>S,renderAll,setTab,fmCheck,renderFarm,fDay,fRain,fSeason,HLV,mkScene,closeOv,FTALK,FOLK,N2,fkSt,WKJ,WKX,wkCheck,fUpdate,CROPS,mkMax,save,HW:()=>HW,MN:()=>MN,MNQ:()=>MNQ,hwTo,hwGo,HNEAR:()=>HNEAR,TPOI,mnScene,mnGen,MNL,renderTown,mnS};'+s[e:]
open(R/'_t.html','w',encoding='utf8').write(t)
