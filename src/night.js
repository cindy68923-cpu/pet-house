/* ===== 夜晚模式：跟著現實時間（17:30 開始變暗、19:00 全暗，05:00–06:30 天亮） =====
   做法：在畫面上蓋一層「光線圖」（mix-blend-mode:multiply），底色是夜晚的藍，有燈的地方挖亮；不換圖、不存進存檔。
   室外：#town、#park 用 ::before（在人物和按鈕的下面），人物、作物用 --ntb 調暗，文字牌子維持亮的。
   房間：#room::after 蓋在家具和毛孩上面，開著的燈（NLT）會照亮四周；「裝飾模式」不變暗。店裡面維持開燈的樣子。
   新增室外場景：在 NSC 加一筆（class 名稱：[燈的 x%, y%, 半徑（寬度的 %）]）。開關在聲音設定，記在 localStorage pethouse-night。 */
var NTK='pethouse-night',NTV=-1;
var nOff=()=>{try{return localStorage.getItem(NTK)==='0'}catch(e){return false}};
var nHr=()=>{const d=new Date();return window.FHR??d.getHours()+d.getMinutes()/60};
var nLv=()=>{if(nOff())return 0;const h=nHr();return h>=19||h<5?1:h>=17.5?(h-17.5)/1.5:h<6.5?(6.5-h)/1.5:0},nDark=()=>nLv()>=.6;
// 白天 → 夕陽 → 夜晚
var nMix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t)),nCol=(l,c)=>`rgb(${l<.45?nMix([255,255,255],[255,208,166],l/.45):nMix([255,208,166],c,(l-.45)/.55)})`;
var NOUT=[104,116,178],NIN=[122,128,186]; // 室外、房間的夜色
// 地圖上的燈（四季同一個位置）：[x%, y%, 半徑%, 亮度]
var NMAP=[...[[19.3,41.6],[20.4,56.6],[28.9,55.2],[32.2,41.3],[41.3,41.3],[44.2,36.4],[44,55.2],[64.8,59.6],[66.6,74.2],[17.8,74.2],[58,26.1],[76.7,25],[91.6,11.6],[97.5,11.6]].map(p=>[...p,3.6,.95]),
[20.2,18.6,3.4,.8],[29.4,18.6,3.4,.8],[24.8,19.5,2.4,.7],[42,21.6,2.2,.8],[45.8,21.6,4,.85],[50.2,21.6,2.2,.8],[31.4,36.6,2,.8],[36.7,37.5,3,.75],[41.9,36.6,2,.8],[36.5,24.7,1.2,.8],[49.4,45,2.2,.8],[53.2,45,1.8,.8],[57.2,45.6,1.8,.8],[61.2,45.6,1.8,.8],
[22.6,76,3.6,.85],[30.6,76,3.6,.85],[38.6,76,3.6,.85],[46.4,76,3.6,.85],[54.2,76.8,3.2,.95],[61.6,76,3.8,.85],[72.8,69,3.2,.85],[78.3,69,3.8,.85],[84,69,3.2,.85],[90.6,62,2.2,.8],[95.8,62,2.2,.8],[94,71,2.6,.7],[7.8,60.4,2.2,.8],[11.8,60.4,2.2,.8],[9.8,55,1.6,.7],[12.6,32.8,1.4,.7],[12.2,21,2.2,.6],[59.2,21,2.2,.6],[72,53,2.4,.6]];
var NSC={'s-farm:not(.s-gh)':[[19,28,9,.7]],'s-gh':[[50,18,20,.55],[14,22,13,.5],[85,22,13,.5]],'s-fmarket':[[14,26,15,.75],[50,12,22,.5],[76,30,13,.75],[94,26,13,.75],[50,62,26,.45]],'s-orch':[[88,16,8,.7]],'s-river:not(.s-lake):not(.nst)':[],'s-water':[[11.5,14,13,.95],[36,26,12,.55],[74,46,11,.4]],'s-train':[[37,14,8,.5],[50,50,30,.35]],'s-station':[[25,12,22,.95],[80,38,13,.8],[25,40,30,.95],[25,40,24,.9]]};
var NPK=[[78,30,14,.95],[11.5,33,10,.9],[43,45,14,.35]];
var nGrad=(L,l,asp,c='255,240,205')=>L.map(([x,y,r,a,k])=>`radial-gradient(ellipse ${r}% ${+(r*asp).toFixed(2)}% at ${x}% ${y}%,rgba(${k||c},${(a*l).toFixed(2)}) 0%,rgba(${k||c},${(a*l*.62).toFixed(2)}) 38%,rgba(${k||c},0) 100%)`).concat('').join(',');
// 房間裡會發光的東西：[半徑%, 亮度, 顏色, 燈頭在圖的多高（0＝最上面）]
var NLT={flamp:[34,1,0,.2],rl_lamp:[25,1,0,.3],rl_gem:[15,.8,'226,206,255',.4],aquarium:[17,.75,'190,232,255',.5],lp_cat:[25,1,0,.5],lp_dog:[25,1,0,.4],lp_tort:[24,1,0,.4],lp_mush:[26,1,0,.5],lp_moon:[29,1,0,.4],lp_camp:[25,1,0,.55],lp_ratt:[34,1,0,.2],lp_lily:[30,1,0,.35],lp_wash:[31,1,0,.45],lp_star:[33,1,0,.6],lp_cloud:[29,1,0,.4],lp_retro:[31,1,0,.7]};
// 燈光顏色（擺飾的 p.lc＝第幾種，沒有就是暖黃）：[名稱, 照出來的光, 選單上的色塊]
var LCL=[['暖黃','255,236,190','#ffd968'],['白光','246,250,255','#ffffff'],['粉紅','255,188,212','#ff86ab'],['天空藍','168,216,255','#62b7ff'],['薄荷綠','184,246,204','#6fe09a'],['薰衣草紫','214,186,255','#b184ff'],['夕陽橘','255,196,140','#ff9d52']];
// 房間窗戶的玻璃：[x%, y%, 半寬%, 半高%]，晚上把窗外變暗（畫在家具後面）；5 號房是方形的窗戶
var NWN={1:[[65,41.6,4.6,14],[75.2,41.6,4.6,14]],2:[[45.2,48,4.6,14],[56.9,48,4.6,14]],3:[[50.2,43.7,4.6,14],[61,43.7,4.6,14],[71.9,43.7,4.6,14]],4:[[68,43,5.6,16]]};
var nWin=(i,l)=>{const k=`rgba(66,80,150,${(.85*l).toFixed(2)})`;return i===5?`linear-gradient(${k} 0 0) 54.4% 35.5%/37.5% 38% no-repeat,linear-gradient(${k} 0 0) 26.9% 42.9%/9.8% 30% no-repeat`:(NWN[i]||[]).map(([x,y,a,b])=>`radial-gradient(ellipse ${a}% ${b}% at ${x}% ${y}%,${k} 72%,transparent 100%)`).join(',')||'none'};
var nOn=p=>p.id==='rl_lamp'?!!p.on:LMK(p.id)?p.on!==0:!!NLT[p.id];
// 點燈：開關、選顏色
function lmOv(u){const p=S.placed.find(o=>o.u===u);if(!p)return;const on=nOn(p),d=ITM[p.id];openOv(`<div class="lmo"><div class="lmp">${lmArt(p)}</div><div><h2>${d.name}</h2><button class="${on?'':'pri'}" data-lmon="${u}">${on?'關燈':'開燈'}</button></div></div><p class="sub">選燈光的顏色</p><div class="lmc">${LCL.map((c,i)=>`<button data-lmc="${u}_${i}" class="${on&&(p.lc||0)===i?'on':''}"><i style="background:${c[2]}"></i>${c[0]}</button>`).join('')}</div><div class="row"><button data-close>完成</button></div>`)}
document.addEventListener('click',e=>{const a=e.target.closest('[data-lmon]'),b=e.target.closest('[data-lmc]');if(!a&&!b)return;const [u,c]=(a?a.dataset.lmon:b.dataset.lmc).split('_').map(Number),p=S.placed.find(o=>o.u===u);if(!p)return closeOv();
 if(a)p.on=nOn(p)?0:1;else{p.on=1;if(c)p.lc=c;else delete p.lc}save();renderRoom();a?closeOv():lmOv(u)});
function nRoom(){const l=nLv(),R=$('#room');if(!R||!S||!S.student)return;if(!l){R.style.removeProperty('--ntr');return}const r=R.getBoundingClientRect();if(!r.width)return;const L=[];
 S.placed.forEach(p=>{const d=NLT[p.id],e=d&&nOn(p)&&R.querySelector(`.it[data-u="${p.u}"]`);if(!e)return;const b=e.getBoundingClientRect();L.push([+((b.left+b.width/2-r.left)/r.width*100).toFixed(1),+((b.top+b.height*d[3]-r.top)/r.height*100).toFixed(1),d[0],d[1],d[2]||LCL[p.lc||0][1]])});
 if(S.ri===7)L.push([16,22,22,.95],[79,27,24,.95]); // 後院：門廊的燈籠、大燈
 if(S.ri===8)L.push([85.2,14,26,.95]); // 大草原：高高的大燈
 R.style.setProperty('--ntw',nWin(S.ri,l));R.style.setProperty('--ntr',nGrad(L,l,r.width/r.height)+`linear-gradient(${nCol(l,NIN)} 0 0)`)}
// 整棟房子：有開燈的房間亮起來
function nHouse(){const l=nLv();if(!l)return '';return `<g style="mix-blend-mode:multiply" pointer-events="none"><rect width="1536" height="1024" fill="${nCol(l,NIN)}"/>${HG2.map((g,i)=>{const r=RM(i),q=r&&r.placed.find(p=>LMK(p.id)&&nOn(p));return q?`<rect x="${g[0]}" y="${g[1]}" width="${g[2]}" height="${g[3]}" rx="6" fill="rgb(${LCL[q.lc||0][1]})" opacity="${l}"/>`:''}).join('')}</g>`}
function nTick(f){const l=nLv();if(l===NTV&&!f)return;const was=NTV;NTV=l;let e=$('#ntcss');if(!e){e=document.createElement('style');e.id='ntcss';document.head.appendChild(e)}
 document.documentElement.classList.toggle('nt',l>0);const c=nCol(l,NOUT),bg=(L,a)=>nGrad(L,l,a)+`linear-gradient(${c} 0 0)`;
 e.textContent=l?`html{--ntb:${(1-.42*l).toFixed(2)};--ntc:${c}}html.nt #town.tmap .tmi::before{background:${bg(NMAP,2)}}html.nt #park::before{background:${bg(NPK,1.68)}}`+Object.keys(NSC).map(k=>`html.nt #town.${k}::before{background:${bg(NSC[k],1.68)}}`).join(''):'';
 if(was>=0&&S&&S.student){nRoom();if(tab==='house')renderHouse()}}
nTick();setInterval(nTick,30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)nTick()});addEventListener('resize',()=>nRoom());
document.addEventListener('click',e=>{if(!e.target.closest('[data-nsw]'))return;try{localStorage.setItem(NTK,nOff()?'1':'0')}catch(x){}nTick(1);sndOv()});
