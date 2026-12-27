/* ===== 走路：操控主角（小鎮地圖、礦坑共用） =====
   HW＝目前場景 {el,can(x,y),sp,size:[w,h],step,x,y,pois(),place(),mine}。單位：小鎮 x 0–200、y 0–100；礦坑＝格。
   操作：方向鍵／WASD、右下搖桿、點地面自動走。走路圖＝hero/{m,f}_walk.webp（礦工帽 _walkh），由 dev/tools/walk_sheet.py 產生；HSPR 有列的用圖（男女都有了），heroSVG 後半是備用的程式畫法。主角性別 S.hero＝'m'／'f'，玩家自己選。 */
var HW=null,HJ=null,TP=null,HNEAR=null;const HK={};
const HSPR={m:1,f:1};
function heroSVG(d,hat,g=S.hero){if(HSPR[g])return `<span class="hwim hwim-${d}" style="background-image:url(hero/${g}_walk${hat?'h':''}.webp)"></span>`;
 const fem=g==='f',F='#f6cfa8',H='#5a3b28',O='#5b3a26',G='#4f7f5a',R='#e8735a';
 const cap=hat?`<path d="M14 25Q14 6 30 6Q46 6 46 25Z" fill="#f2b632" stroke="${O}" stroke-width="1.6"/><path d="M10 26Q30 19 50 26Q48 30 30 28Q12 30 10 26Z" fill="#dd9a22" stroke="${O}" stroke-width="1.4"/>${d==='u'?'':`<circle cx="${d==='s'?40:30}" cy="15" r="5" fill="#fff6c9" stroke="${O}" stroke-width="1.5"/>`}`
  :`<path d="M17 21Q18 5 30 6Q42 5 43 21Z" fill="#a8713f" stroke="${O}" stroke-width="1.6"/><path d="M17 17Q30 21 43 17L43 21Q30 25 17 21Z" fill="${R}"/><ellipse cx="30" cy="22.5" rx="22" ry="4.6" fill="#b98049" stroke="${O}" stroke-width="1.6"/>`;
 const leg=(x,c)=>`<g class="lg ${c}"><rect x="${x}" y="64" width="8" height="12" rx="3" fill="#c9a56b" stroke="${O}" stroke-width="1.3"/><rect x="${x-1}" y="73" width="10" height="7" rx="3" fill="#7a4a2b" stroke="${O}" stroke-width="1.3"/></g>`;
 const legs=d==='s'?leg(23,'a')+leg(29,'b'):leg(20,'a')+leg(32,'b');
 const body=`<path d="M19 46Q30 40 41 46L45 67Q30 72 15 67Z" fill="${G}" stroke="${O}" stroke-width="1.6"/>`;
 const scarf=`<path d="M18 45Q30 52 42 45L42 50Q30 57 18 50Z" fill="${R}" stroke="${O}" stroke-width="1.3"/>`;
 const head=d==='u'?`<ellipse cx="30" cy="31" rx="17" ry="15.5" fill="${H}" stroke="${O}" stroke-width="1.6"/>`
  :d==='s'?`<ellipse cx="31" cy="32" rx="16.5" ry="15" fill="${F}" stroke="${O}" stroke-width="1.6"/><path d="M14 33Q13 20 30 19Q35 21 32 27Q26 29 26 36Q23 44 19 42Q14 39 14 33Z" fill="${H}"/><ellipse cx="40" cy="33" rx="1.9" ry="2.8" fill="#3b2a20"/><ellipse cx="37" cy="39" rx="3.2" ry="1.8" fill="#f2a08a" opacity=".7"/><path d="M41 40Q43 41 45 39.500" stroke="${O}" fill="none" stroke-width="1.300"/>`
  :`<ellipse cx="30" cy="32" rx="17" ry="15" fill="${F}" stroke="${O}" stroke-width="1.6"/><path d="M13 33Q12 20 30 20Q48 20 47 33Q45 29 42 27Q36 29 31 26Q24 30 18 27Q15 29 13 33Z" fill="${H}"/><ellipse cx="23.500" cy="34" rx="2" ry="2.900" fill="#3b2a20"/><ellipse cx="36.500" cy="34" rx="2" ry="2.900" fill="#3b2a20"/><ellipse cx="19.500" cy="39" rx="3.200" ry="1.800" fill="#f2a08a" opacity=".7"/><ellipse cx="40.500" cy="39" rx="3.200" ry="1.800" fill="#f2a08a" opacity=".7"/><path d="M27.500 40Q30 42.500 32.500 40" stroke="${O}" fill="none" stroke-width="1.300"/>`;
 const pack=d==='u'?`<rect x="20" y="48" width="20" height="17" rx="5" fill="#b5793f" stroke="${O}" stroke-width="1.500"/><rect x="24" y="55" width="12" height="7" rx="2.500" fill="#d39a5b" stroke="${O}" stroke-width="1.200"/>`:d==='s'?`<rect x="9" y="47" width="11" height="16" rx="4" fill="#b5793f" stroke="${O}" stroke-width="1.500"/>`:'';
 const back=fem&&d==='d'?`<path d="M13 30Q8 50 15 57Q30 60 45 57Q52 50 47 30Z" fill="${H}" stroke="${O}" stroke-width="1.5"/>`:'',tail=!fem?'':d==='u'?`<path d="M13 31Q10 52 17 57Q30 61 43 57Q50 52 47 31Z" fill="${H}" stroke="${O}" stroke-width="1.5"/>`:d==='s'?`<path d="M15 30Q7 48 13 57Q22 59 25 51Q26 42 24 34Z" fill="${H}" stroke="${O}" stroke-width="1.4"/>`:`<path d="M13 32Q11 44 15 50Q19 47 17 36ZM47 32Q49 44 45 50Q41 47 43 36Z" fill="${H}"/>`;
 return `<svg viewBox="0 0 60 82" xmlns="http://www.w3.org/2000/svg"><ellipse cx="30" cy="78.500" rx="16" ry="3.500" fill="#0003"/>${legs}<g class="bd">${back}${d==='s'?pack:''}${body}${d==='u'?scarf+pack:scarf}${head}${tail}${cap}</g></svg>`}
const heroHTML=()=>`<div class="hero" data-d="d">${heroSVG('d',hwHat())}</div>`,hwHat=()=>!!(S.mn&&S.mn.hat);
const hwUI=()=>`<button class="hwgo pri hide" data-hwgo></button><div class="hwpad" aria-hidden="true"><i></i></div>`;
const hwTownUI=()=>`<div class="hwtl"><button data-hwpick aria-label="換主角"><i>${heroSVG('d',hwHat())}</i>主角</button><button data-hwmap><img class="ic" src="icon/paper.webp" alt=""> 地點</button></div>`;
function hwPick(){openOv(`<h2>選擇你的主角</h2><p class="sub">之後在小鎮按「主角」，隨時可以換。</p><div class="hwpk">${[['m','男生'],['f','女生']].map(([k,n])=>`<button data-hwset="${k}" class="${S.hero===k?'on':''}"><img src="hero/${k}_n.webp" alt=""><b>${n}</b></button>`).join('')}</div>`)}
function hwPlaces(){const L=[...document.querySelectorAll('#town .tmi .hot')].filter(b=>!b.classList.contains('soon'));openOv(`<h2><img class="ic" src="icon/paper.webp" alt=""> 要去哪裡？</h2><div class="hwpl">${L.map(b=>`<button data-hwjump="${b.title||b.getAttribute('aria-label').replace(/（.*/,'')}">${b.dataset.vh&&!vhK(b.dataset.vh)?'<img class="ic" src="icon/home.webp" alt="">'+esc(b.title):esc(b.textContent)}</button>`).join('')}</div><div class="row"><button data-close>關閉</button></div>`)}
document.addEventListener('click',e=>{let b;if(e.target.closest('[data-hwpick]'))return hwPick();if(e.target.closest('[data-hwmap]'))return hwPlaces();
 if(b=e.target.closest('[data-hwset]')){S.hero=b.dataset.hwset;save();closeOv();if($('#town').classList.contains('tmap'))renderTown();return}
 if(b=e.target.closest('[data-hwjump]')){const n=b.dataset.hwjump;closeOv();const h=[...document.querySelectorAll('#town .tmi .hot')].find(x=>(x.title||x.getAttribute('aria-label').replace(/（.*/,''))===n);if(h)h.click()}});
// ---- 手機橫放：左側選單收合 ----
(()=>{const b=document.createElement('button');b.id='navt';const set=c=>{document.body.classList.toggle('nc',c);b.textContent=c?'›':'‹';b.setAttribute('aria-label',c?'打開選單':'收起選單')};let c=false;try{c=localStorage.getItem('pethouse-nav')==='1'}catch(e){}set(c);b.addEventListener('click',()=>{c=!c;set(c);try{localStorage.setItem('pethouse-nav',c?'1':'0')}catch(e){}window.dispatchEvent(new Event('resize'))});document.body.appendChild(b)})();
function hwStop(){if(HW)cancelAnimationFrame(HW.raf);HW=null;HJ=null;HNEAR=null}
function hwStart(o){hwStop();HW=Object.assign({mv:0,d:'d',fx:1,path:null,goal:null,last:0},o);const p=$('#town .hwpad');if(p)hwPad(p);hwDraw();hwNear();HW.raf=requestAnimationFrame(hwTick)}
function hwPad(p){const k=p.firstChild,mv=e=>{const r=p.getBoundingClientRect(),R=r.width/2;let x=(e.clientX-r.left-R)/R,y=(e.clientY-r.top-R)/R;const m=Math.hypot(x,y);if(m>1){x/=m;y/=m}HJ={x,y};k.style.transform=`translate(${x*R*.6}px,${y*R*.6}px)`},end=()=>{HJ=null;k.style.transform=''};
 p.addEventListener('pointerdown',e=>{e.preventDefault();try{p.setPointerCapture(e.pointerId)}catch(x){}mv(e)});p.addEventListener('pointermove',e=>{if(HJ)mv(e)});['pointerup','pointercancel','lostpointercapture'].forEach(t=>p.addEventListener(t,end))}
const HKEY={arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1],arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0]};
const hwLive=()=>HW&&HW.el.isConnected&&tab==='town'&&$('#ov').classList.contains('hide')&&!$('#town').classList.contains('hide');
document.addEventListener('keydown',e=>{if(!hwLive()||e.metaKey||e.ctrlKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const k=e.key.toLowerCase();if(HKEY[k]){HK[k]=1;e.preventDefault()}else if((k==='enter'||k===' ')&&HNEAR&&(e.target===document.body||e.target.closest('[data-hwgo]'))){e.preventDefault();hwGo()}});
document.addEventListener('keyup',e=>{delete HK[e.key.toLowerCase()]});window.addEventListener('blur',()=>{for(const k in HK)delete HK[k]});
function hwTick(t){const o=HW;if(!o)return;if(!o.el.isConnected||tab!=='town')return hwStop();o.raf=requestAnimationFrame(hwTick);
 const dt=Math.min(.05,(t-(o.last||t))/1000);o.last=t;let x=0,y=0,mv=0;
 if(!hwLive()){for(const k in HK)delete HK[k];HJ=null}
 else{for(const k in HK)if(HKEY[k]){x+=HKEY[k][0];y+=HKEY[k][1]}if(HJ&&Math.hypot(HJ.x,HJ.y)>.2){x=HJ.x;y=HJ.y}
  if(x||y){o.path=null;o.goal=null;const m=Math.hypot(x,y),s=o.sp*dt*Math.min(1,m);mv=hwMove(x/m,y/m,s)}
  else if(o.path){let s=o.sp*dt;while(s>0&&o.path.length){const [px,py]=o.path[0],dx=px-o.x,dy=py-o.y,m=Math.hypot(dx,dy);if(m<=s){o.x=px;o.y=py;o.path.shift();s-=m}else{o.x+=dx/m*s;o.y+=dy/m*s;s=0}if(m>.01){hwFace(dx,dy);mv=1}}
   if(!o.path.length){o.path=null;const g=o.goal;o.goal=null;if(g){hwNear(g);if(HNEAR&&HNEAR.id===g){o.mv=0;hwDraw();return hwGo()}}}}}
 if(mv||o.mv!==mv||o.dirty){o.mv=mv;o.dirty=0;hwDraw();hwNear()}if(o.tick)o.tick(dt)}
function hwFace(x,y){const o=HW;if(Math.abs(x)>=Math.abs(y)*.8){o.d='s';o.fx=x<0?-1:1}else{o.d=y<0?'u':'d';o.fx=1}}
function hwMove(x,y,s){const o=HW;hwFace(x,y);const go=(a,b)=>{if((a||b)&&o.can(o.x+a,o.y+b)){o.x+=a;o.y+=b;return 1}return 0};if(go(x*s,y*s))return 1;
 if(o.mine){ // 迷宮：貼牆滑動，靠近轉角時自動對準通道
  if(go(x*s,0)||go(0,y*s))return 1;const cx=Math.floor(o.x)+.5,cy=Math.floor(o.y)+.5,al=(d,v)=>Math.sign(d)*Math.min(Math.abs(d),v);
  if(Math.abs(y)>=Math.abs(x)&&o.can(cx,o.y+Math.sign(y)*.5))return go(al(cx-o.x,s),0);if(Math.abs(x)>Math.abs(y)&&o.can(o.x+Math.sign(x)*.5,cy))return go(0,al(cy-o.y,s));return 0}
 for(const a of [.4,-.4,.8,-.8,1.15,-1.15]){const c=Math.cos(a),n=Math.sin(a);if(go((x*c-y*n)*s,(x*n+y*c)*s))return 1}return 0}
function hwDraw(){const o=HW,h=o.el.querySelector('.hero');if(!h)return;if(h.dataset.d!==o.d){h.dataset.d=o.d;h.innerHTML=heroSVG(o.d,hwHat())}h.classList.toggle('mv',!!o.mv);h.classList.toggle('fl',o.fx<0);o.place(h)}
function hwNear(want){const o=HW;let b=null,bd=9e9;for(const p of o.pois()){const d=Math.hypot(p.x-o.x,p.y-o.y);if(d<=p.r&&(p.id===want||d<bd)){bd=p.id===want?-1:d;b=p}}
 const g=$('#town .hwgo');if((b&&b.id)!==(HNEAR&&HNEAR.id)||(b&&b.t!==(HNEAR||{}).t)){if(g){g.classList.toggle('hide',!b);if(b)g.innerHTML=b.t}}HNEAR=b}
function hwGo(){const p=HNEAR;if(p){for(const k in HK)delete HK[k];HJ=null;p.go()}}
// 點地面：找得到路就自動走過去（廣度優先＋拉直）
function hwTo(tx,ty,goal,max=1e9){const o=HW;if(!o)return false;const [W,H]=o.size,s=o.step,X=i=>(i+.5)*s,I=v=>Math.floor(v/s),key=(a,b)=>b*W+a,from=new Int32Array(W*H).fill(-2);
 let a=I(o.x),b=I(o.y);if(!o.can(X(a),X(b))){let f=null;for(let r=1;r<4&&!f;r++)for(let i=-r;i<=r&&!f;i++)for(let j=-r;j<=r&&!f;j++)if(o.can(X(a+i),X(b+j)))f=[a+i,b+j];if(!f)return false;[a,b]=f}
 const q=[key(a,b)];from[q[0]]=-1;let best=q[0],bd=1e9;
 for(let h=0;h<q.length;h++){const k=q[h],i=k%W,j=k/W|0,d=Math.hypot(X(i)-tx,X(j)-ty);if(d<bd-1e-9){bd=d;best=k}
  for(const [u,v] of o.mine?[[1,0],[-1,0],[0,1],[0,-1]]:[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const m=i+u,n=j+v;if(m<0||n<0||m>=W||n>=H)continue;const kk=key(m,n);if(from[kk]===-2&&o.can(X(m),X(n))){from[kk]=k;q.push(kk)}}}
 if(bd>max)return false;let P=[];for(let k=best;k>=0;k=from[k])P.unshift([X(k%W),X(k/W|0)]);
 const see=(p,r)=>{const n=Math.ceil(Math.hypot(r[0]-p[0],r[1]-p[1])/(s*.3));for(let i=1;i<n;i++)if(!o.can(p[0]+(r[0]-p[0])*i/n,p[1]+(r[1]-p[1])*i/n))return false;return true};
 const out=[];let c=[o.x,o.y],i=0;while(i<P.length){let j=Math.min(P.length-1,i+24);while(j>i&&!see(c,P[j]))j--;out.push(P[j]);c=P[j];i=j+1}
 o.path=out;o.goal=goal||null;return true}
document.addEventListener('click',e=>{if(e.target.closest('[data-hwgo]'))return hwGo()});

// ---- 小鎮：石板路（線段＋半寬），座標是地圖百分比 ----
const TROAD=[[15,83,68,83,2.4],[16,81,17,68,3],[17,68,18,56,2.6],[18,56,18.5,42,2],[18.5,42,19.5,30,1.8],[10,76.8,15.5,80,1.6],[19.5,29.8,31,29,1.2],[25,29.5,25,24.3,1.8],
[18,58,45,58.6,1.8],[30.5,47,29.6,58,2],[31.5,45.6,43,45.6,1.6],[43,46,44.8,52,2.6],[44.8,52,44,58.5,2.6],[43.4,46,46,40,1.8],[46,40,47.2,33,1.6],[47.2,33,45.6,28,1.6],[45.6,28,45.6,25.6,1.6],
[45,48,47.5,49.4,1.2],[47.5,49.4,64,49.4,1],[64,49.4,67.4,50.5,1.4],[66.6,46,68.8,54,1.8],[68.8,54,68.4,60,2],[44,60.6,68,61.2,1.1],[68,60,67.6,72,2.2],[67.6,72,68.4,78,2.4],[68.4,78,67,83,2.4],
[46.4,28.6,51,30.6,1],[51,30.6,57,33,1],[57,33,65,34,1.1],[57.2,33,57.4,28,1.2],[57.4,28,60,23.6,1],[60,23.6,66,21.4,1],[66,21.4,71,22.2,1],[71,22.2,74.6,25.6,1],[74.6,25.6,77.6,30,1],[65,34,67.5,34.4,1],[67.5,34.4,70,32,1],[70,32,72.8,34.6,1],
[79,26.4,77.8,30,1.4],[77.8,30,79.6,34,1.4],[79.6,34,77.4,39,1.4],[77.4,39,76.6,43,1.6],[76.6,43,79,47.4,1.6],[79,47.4,83,51.4,1.6],[83,51.4,86.4,57,1.6],[86.4,57,86.6,60,1.4],
[69,75.4,72,74.6,1.4],[72,74.6,93.5,74.6,1],[20.6,83,20.6,89.5,1.8],[46.6,83,46.6,89.5,1.8],
[12.2,26.4,15,25.8,1],[15,25.8,17,28.4,1],[17,28.4,19.5,29.8,1],[59.2,25,58.7,25.9,1],[72,58,68.7,57.6,1.1],
[31,29,33.4,26.6,1],[33.4,26.6,38.8,26.5,1],[38.8,26.5,45.6,26.7,1],
[72.6,35,74.2,39.8,1.7],[74.2,39.8,76.8,42.6,1.6]]; // 最後三行：三間空房子的門口、鎮公所後面（學校到圖書館）、公園小橋過去接吊橋和果園的路
const TBRG=[[79,26.4,81.2,28,1],[81.2,28,84.4,28.2,1],[84.4,28.2,88.4,25.6,1],[88.4,25.6,90.4,21.8,1.2],[90.4,21.8,93.6,17.6,1.4]];
const TRUN=[[76.8,40.6,79,42.6,1]]; // 遺跡的石門（有兩張地圖才有）
const TPOI=[['[data-ruin]',78.8,42.6],['[data-place-go=home]',10,76.8],['[data-place-go=school]',25,24.6],['[data-libr],[data-tsoon="圖書館"]',45.6,25.8],['[data-fplace=hall],[data-tsoon="鎮公所"]',36.5,45.6],['[data-tfarm],[data-tsoon="農場"]',18.4,43],['[data-fplace=market],[data-tsoon="市集"]',25,58],['[data-place-go=water]',37.5,58.6],
['[data-place-go=vet]',52.4,49.4],['[data-place-go=salon]',59.4,49.4],['[data-place-go=free]',67.2,50.4],['[data-place-go=train]',57,61],['[data-place-go=park]',58.6,33.2],['[data-place-go=shop]',22.7,82.4],['[data-wk]',31,82.4],['[data-sh=flower],[data-tsoon="花店"]',38.5,82.4],['[data-sh=bakery],[data-tsoon="麵包店"]',46.2,82.4],['[data-smith]',54,82.4],['[data-sh=rest],[data-tsoon="餐廳"]',61.7,82.4],
['[data-stn],[data-tsoon="車站"]',79,74.6],['[data-sh=inn],[data-tsoon="民宿"]',93.2,74.6],['[data-orch],[data-tsoon="果園"]',84,52.5],['[data-wkbr]',79,26.6],['[data-minego]',93.4,17.8],['[data-river],[data-tsoon="河邊釣魚"]',20.6,89],['[data-vh="0"]',12.2,26.4],['[data-vh="1"]',59.2,25],['[data-vh="2"]',72,58]];
let TCAN=null;
function hwRoad(x,y){for(const L of TCAN.L){const ax=L[0]*2,ay=L[1],dx=L[2]*2-ax,dy=L[3]-ay,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)));if(Math.hypot(ax+dx*t-x,ay+dy*t-y)<=L[4])return true}return false}
function hwTown(){const t=$('#town'),w=t.querySelector('.tmw'),m=t.querySelector('.tmi');if(!m)return;TCAN={L:TROAD.concat(S.br?TBRG:[],S.fm&&rnMaps()?TRUN:[])};m.insertAdjacentHTML('beforeend',outPetHTML()+heroHTML()+`<div class="tmroof" style='background-image:${m.style.backgroundImage}'></div>`);t.insertAdjacentHTML('beforeend',hwUI()+hwTownUI());if(!S.hero&&tab==='town')setTimeout(()=>{if(!S.hero&&tab==='town'&&$('#ov').classList.contains('hide'))hwPick()},350);
 if(!TP||!hwRoad(TP[0],TP[1]))TP=[20,76.8];
 const P=TPOI.map(([q,x,y])=>{const b=m.querySelector(q);if(!b)return null;const n=b.title||b.getAttribute('aria-label').replace(/（.*/,''),lk=b.classList.contains('lk'),sn=b.classList.contains('soon');return {id:q,x:x*2,y,r:6,t:sn?`<img class="ic" src="icon/barrier.webp" alt="">${n}`:lk?`<img class="ic" src="icon/lock.webp" alt="">${n}`:n==='吊橋'?'<img class="ic" src="icon/find.webp" alt="">看看吊橋':`<img class="ic" src="icon/door.webp" alt="">去${n}`,go:()=>b.click()}}).filter(Boolean);
 m.querySelectorAll('.fkm,.npcm').forEach((b,i)=>{const n=b.getAttribute('aria-label'),mw=m.clientWidth||1,mh=m.clientHeight||1;P.push({id:'npc'+i,x:(b.offsetLeft+b.offsetWidth/2)/mw*200,y:(b.offsetTop+b.offsetHeight)/mh*100,r:9,t:`<img class="ic" src="icon/chat.webp" alt="">跟${n}說話`,go:()=>b.click()})});
 const cam=()=>{w.scrollLeft=HW.x/200*m.clientWidth-w.clientWidth/2;w.scrollTop=HW.y/100*m.clientHeight-w.clientHeight*.55};
 hwStart({el:m,can:hwRoad,sp:21,size:[200,100],step:1,x:TP[0],y:TP[1],pois:()=>P,place:h=>{h.style.left=HW.x/2+'%';h.style.top=HW.y+'%';m.classList.toggle('bhall',HW.x>58&&HW.x<92&&HW.y<30);TP=[HW.x,HW.y];outFollow(HW.x,HW.y,HW.mv);if(HW.mv)cam()}});
 if(TSX==null)requestAnimationFrame(()=>HW&&HW.el===m&&cam());
 // 點到路就走過去。手機會把點的位置吸到旁邊的按鈕，所以用手指真正碰到的位置（TPD）判斷；建築的點選範圍也會蓋到路，除非點在名稱牌子上，否則先當成走路
 let TPD=null;m.addEventListener('pointerdown',e=>{TPD=[e.clientX,e.clientY,Date.now()]},true);
 m.addEventListener('click',e=>{if(!HW||!e.detail)return;const p=TPD&&Date.now()-TPD[2]<900?TPD:[e.clientX,e.clientY],[cx,cy]=p,el=document.elementFromPoint(cx,cy),b=el&&el.closest('.hot'),r=m.getBoundingClientRect(),x=(cx-r.left)/r.width*200,y=(cy-r.top)/r.height*100;
  if(el!==m){if(!b||!hwRoad(x,y))return;const s=b.querySelector('span').getBoundingClientRect();if(cx>=s.left&&cx<=s.right&&cy>=s.top&&cy<=s.bottom)return}
  e.stopPropagation();e.preventDefault();if(!hwTo(x,y,null,14))toast('那裡沒有路，點石板路試試看')},true)}
