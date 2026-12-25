/* ===== 節日攤位的小遊戲 =====
   那一攤的英文題 3 題全對才能玩（fvBooth）。九種玩法、十二個攤位，順序和 festdata.js 的 FSV 一樣。
   第一次玩依星星數給 1–3 枚（每次節日、每攤一次），之後可以一直玩。存檔：S.fv.p=[這次節日領過的攤位]、S.fv.g={'季_攤':最多幾顆星}。
   圖示：FGP 有的代號用 fest/ 的圖（G81、G82，用 dev/tools/cut_fest.py 切），其他用表情符號。 */
const FGP=Object.fromEntries('fl0 fl1 fl2 fl3 fl4 petal bee cup fly frog w0 w1 w2 hook cat lamp pump crow hen bread pie cheese corn grapes fish sky0 sky1 sky2 star bird pot'.split(' ').map(k=>[k,`fest/${k}.webp`])),FGE={fl0:'🌸',fl1:'🌻',fl2:'🌼',fl3:'🌷',fl4:'🌺',petal:'🌸',bee:'🐝',cup:'🍵',fly:'✨',frog:'🐸',w0:'🔴',w1:'🔵',w2:'🟡',hook:'🪝',cat:'🐈',pump:'🎃',crow:'🐦',hen:'🐔',soup:'🍲',bread:'🍞',pie:'🥧',cheese:'🧀',corn:'🌽',grapes:'🍇',fish:'🐟',sky0:'🏮',star:'⭐',bird:'🕊️',pot:'🍲'};
const fgI=k=>FGP[k]?`<img src="${FGP[k]}" alt="">`:FGE[k];
// [玩法,名稱,怎麼玩,設定,[2 顆星,3 顆星]]
const FGM=[
[['seq','記住花的順序','花會一朵一朵亮起來。記住順序，再照順序點一遍。',{it:['fl0','fl1','fl2','fl3','fl4']},[3,5]],['arrow','跟著跳舞','看到哪個方向，就按哪個方向。按得越快，跳得越多步！',{t:20},[12,20]],['catch','接住花瓣','左右移動茶杯，接住花瓣，躲開蜜蜂。',{p:'cup',g:'petal',b:'bee',t:25},[10,18]]],
[['tap','找螢火蟲','點一下發光的螢火蟲，不要點到青蛙。',{g:'fly',b:'frog',t:25,dk:1},[10,18]],['hook','釣水球','點一下水面，鉤子就會從那裡放下去。紙鉤只能用 8 次。',{n:8},[3,6]],['torch','找貓咪','拿著燈照一照，找到貓就點牠。',{t:30},[4,8]]],
[['stack','疊南瓜','南瓜會左右移動。點一下放下來，疊得越高越好。一共 10 顆。',{n:10},[4,7]],['pairs','長桌配對','翻開兩張牌，找出一樣的食物。英文和圖片配成一對。',{},[0,0]],['tap','趕走小鳥','點一下黑夜裡的小鳥把牠們趕走，不要點到母雞。',{g:'crow',b:'hen',t:25},[10,18]]],
[['catch','放天燈','左右移動天燈，收集星星，躲開飛過的鳥。',{p:'sky0',g:'star',b:'bird',t:25,up:1},[10,18]],['time','控制火候','指針走到綠色的地方就點一下。一共 10 次，會越來越快。',{n:10},[5,8]],['seq','記住天燈的順序','天燈會一盞一盞亮起來。記住順序，再照順序點一遍。',{it:['sky0','sky1','sky2','sky1','sky2'],cl:1},[3,5]]]];
FGM[2][2][2]='小鳥來偷吃稻子了！點一下把牠們趕走，不要點到母雞。';
let FVG=null;
const fgKey=(s,i)=>s+'_'+i,fgStar=n=>'<img class="ic" src="icon/star.webp" alt="">'.repeat(n)+'<span class="off">'+'<img class="ic" src="icon/star.webp" alt="">'.repeat(3-n)+'</span>';
const fgBtn=(s,i)=>{const b=((S.fv||{}).g||{})[fgKey(s,i)];return `<button class="pri" data-fgplay="${i}"><img class="ic" src="icon/joy.webp" alt="">玩小遊戲${b?' '+'<img class="ic" src="icon/star.webp" alt="">'.repeat(b):''}</button>`};
function fgOpen(i){const n=fvNow(),s=fvS();if(!n)return fvOver();if(!s.b.includes(i)||FVG)return;closeOv();const M=FGM[n.s][i],el=document.createElement('div');el.id='fvg';
 el.innerHTML=`<div class="fgh"><b>${M[1]}</b><span class="fgs"></span><span class="fgt"></span><button data-fgx aria-label="離開">✕</button></div><div class="fgw${fvNt(n.s)}" style="background-image:url(${FSV[n.s][2]}.webp)"><div class="fgc"><h2><img class="ic" src="icon/joy.webp" alt="">${M[1]}</h2><p>${M[2]}</p><button class="pri" data-fgs>開始</button></div></div>`;document.body.appendChild(el);const u=JSON.stringify(M[3]);Object.keys(FGP).forEach(k=>{if(u.includes(`"${k}"`)||(M[0]==='hook'&&/^(w\d|hook)$/.test(k))||(M[0]==='torch'&&/^(cat|lamp)$/.test(k))||(M[0]==='stack'&&k==='pump')||(M[0]==='time'&&k==='pot')||(M[0]==='pairs'&&/^(bread|pie|cheese|corn|grapes|fish)$/.test(k)))(new Image()).src=FGP[k]}); // 先載入圖
 FVG={el,st:el.lastElementChild,M,i,c:n.c,s:n.s,run:0,sc:0,id:0};if(typeof musicScene==='function')musicScene()}
function fgStart(){const G=FVG;if(!G)return;G.id++;Object.assign(G,{run:1,sc:0,left:G.M[3].t||0,ob:[],tick:null,key:null,tap:null,move:null,last:0,star:null});G.st.innerHTML='<div class="fga"></div>';G.a=G.st.firstElementChild;G.W=G.a.clientWidth;G.H=G.a.clientHeight;FGR[G.M[0]](G,G.M[3]);fgHud();const id=G.id;
 const f=t=>{if(FVG!==G||G.id!==id||!G.run)return;const d=Math.min(.05,(t-(G.last||t))/1e3);G.last=t;if(G.M[3].t){G.left-=d;if(G.left<=0)return fgEnd();fgHud()}if(G.tick)G.tick(d);requestAnimationFrame(f)};requestAnimationFrame(f)}
function fgHud(txt){const G=FVG;if(!G)return;const a=`${txt||G.lab||'分數 '+G.sc}`,b=G.M[3].t?`⏱ ${Math.ceil(G.left)}`:'',x=G.el.querySelector('.fgs'),y=G.el.querySelector('.fgt');if(x.textContent!==a)x.textContent=a;if(y.textContent!==b)y.textContent=b}
const fgLater=(f,ms)=>{const G=FVG,id=G.id;setTimeout(()=>{if(FVG===G&&G.id===id&&G.run)f()},ms)};
function fgPop(x,y,t,bad){const G=FVG,e=document.createElement('i');e.className='fgp'+(bad?' bad':'');e.textContent=t;e.style.left=x+'px';e.style.top=y+'px';G.a.appendChild(e);setTimeout(()=>e.remove(),700)}
function fgAdd(k,x,y,sz,c=''){const G=FVG,e=document.createElement('b');e.className='fgo '+c;e.innerHTML=fgI(k);e.style.fontSize=sz+'px';e.style.width=e.style.height=sz*1.2+'px';G.a.appendChild(e);const o={e,k,x,y,sz};fgAt(o);return o}
const fgAt=o=>{o.e.style.transform=`translate(${o.x-o.sz*.6}px,${o.y-o.sz*.6}px)`};
function fgEnd(star){const G=FVG;if(!G||!G.run)return;G.run=0;const T=G.M[4],n=star||(G.sc>=T[1]?3:G.sc>=T[0]?2:1),s=fvS(),k=fgKey(G.s,G.i);let c=0;s.g=s.g||{};s.g[k]=Math.max(s.g[k]||0,n);if(s.c===G.c){s.p=s.p||[];if(!s.p.includes(G.i)){s.p.push(G.i);c=n;award(n)}}save();
 const d=document.createElement('div');d.className='fgc';d.innerHTML=`<h2>${n>2?'太厲害了！':n>1?'玩得真好！':'再練習一下！'}</h2><p class="fgst">${fgStar(n)}</p><p>${G.end||'得到 '+G.sc+' 分'}</p>${c?`<p>得到 <b class="num">${c}</b> 枚金幣！</p>`:''}<div class="row"><button data-fgx>回到節日</button><button class="pri" data-fgs>再玩一次</button></div>`;G.st.appendChild(d)}
function fgClose(){if(!FVG)return;const e=FVG.el;FVG=null;e.remove();fvOv()}
const fgR=(a,b)=>a+Math.random()*(b-a);
const FGR={
// 接東西
catch(G,o){const z=Math.max(34,Math.min(54,G.W*.1)),me=fgAdd(o.p,G.W/2,G.H-z*.9,z*1.35,o.up?'me sky':'me');let x=G.W/2,dir=0,next=.2,ag=0;G.move=(a)=>{x=a;dir=0};G.tap=G.move;G.key=(k,dn)=>{const v=k==='ArrowLeft'?-1:k==='ArrowRight'?1:0;if(v)dir=dn?v:dir===v?0:dir};
 G.tick=d=>{if(dir)x+=dir*G.W*.9*d;x=Math.max(z*.6,Math.min(G.W-z*.6,x));me.x+=(x-me.x)*Math.min(1,d*16);fgAt(me);ag+=d;if((next-=d)<=0){next=.58;const bad=Math.random()<.27;G.ob.push(Object.assign(fgAdd(bad?o.b:o.g,fgR(z,G.W-z),-z,z),{bad,v:G.H*fgR(.34,.5)*(1+ag/50),w:fgR(0,6),sw:fgR(8,26)}))}
  G.ob=G.ob.filter(q=>{q.y+=q.v*d;q.w+=d*2.4;q.x+=Math.cos(q.w)*q.sw*d;fgAt(q);if(Math.abs(q.y-me.y)<z*.75&&Math.abs(q.x-me.x)<z*.95){q.e.remove();G.sc=Math.max(0,G.sc+(q.bad?-1:1));fgPop(q.x,q.y-z*.7,q.bad?'−1':'+1',q.bad);return false}if(q.y>G.H+z){q.e.remove();return false}return true})}},
// 點出現的東西
tap(G,o){if(o.dk)G.a.classList.add('dk');const z=Math.max(42,Math.min(60,G.W*.12));let next=.1;G.tap=(x,y)=>{let b=null,m=z*.95;G.ob.forEach(q=>{const d=Math.hypot(q.x-x,q.y-y);if(d<m){m=d;b=q}});if(!b)return;G.ob=G.ob.filter(q=>q!==b);b.e.remove();G.sc=Math.max(0,G.sc+(b.bad?-1:1));fgPop(b.x,b.y,b.bad?'−1':'+1',b.bad)};
 G.tick=d=>{if((next-=d)<=0){next=.6;let x,y,i=0;do{x=fgR(z,G.W-z);y=fgR(z,G.H-z)}while(++i<20&&G.ob.some(q=>Math.hypot(q.x-x,q.y-y)<z*1.5));const bad=Math.random()<.25;G.ob.push(Object.assign(fgAdd(bad?o.b:o.g,x,y,z,o.dk&&!bad?'glow':''),{bad,l:1.7,w:fgR(0,6)}))}
  G.ob=G.ob.filter(q=>{q.l-=d;q.w+=d*3;q.y+=Math.sin(q.w)*14*d;fgAt(q);if(q.l<=0){q.e.remove();return false}return true})}},
// 跟著方向按
arrow(G){const A=[['ArrowLeft','←','左'],['ArrowUp','↑','上'],['ArrowDown','↓','下'],['ArrowRight','→','右']];let c=-1,lock=0;G.a.innerHTML=`<div class="fgar"></div><div class="fgab">${A.map((a,i)=>`<button data-fgk="${i}" aria-label="${a[2]}">${a[1]}</button>`).join('')}</div>`;const b=G.a.firstElementChild,nx=()=>{let n;do n=Math.floor(Math.random()*4);while(n===c);c=n;b.textContent=A[c][1];b.className='fgar';void b.offsetWidth;b.classList.add('in');G.ans=c};
 G.pick=i=>{if(lock)return;if(i===c){G.sc++;nx()}else{lock=1;b.classList.add('no');fgLater(()=>{lock=0;b.classList.remove('no')},450)}};G.key=(k,dn)=>{const i=A.findIndex(a=>a[0]===k);if(dn&&i>=0)G.pick(i)};nx()},
// 記住順序
seq(G,o){const q=[];let k=0,on=0,miss=0,N=o.it.length;G.lab='第 1 回';G.a.innerHTML=`<p class="fgm"></p><div class="fgsq">${o.it.map((x,i)=>`<button data-fgk="${i}" class="c${i}${o.cl?' cl':''}">${fgI(x)}</button>`).join('')}</div>`;const m=G.a.firstElementChild,B=[...G.a.querySelectorAll('button')],lit=(i,ms)=>{B[i].classList.add('lit');fgLater(()=>B[i].classList.remove('lit'),ms)};
 const show=()=>{on=0;k=0;m.textContent='看仔細……';const g=Math.max(420,700-q.length*30);q.forEach((x,i)=>fgLater(()=>lit(x,g*.65),600+i*g));fgLater(()=>{on=1;m.textContent='換你了！'},650+q.length*g)};
 const nx=()=>{let x;do x=Math.floor(Math.random()*N);while(x===q[q.length-1]);q.push(x);G.lab=`第 ${G.sc+1} 回`;fgHud();show()};
 G.q=q;G.on=()=>on;G.pick=i=>{if(!on)return;lit(i,200);if(i!==q[k]){on=0;if(++miss>1){m.textContent='順序不對！';return fgLater(()=>{G.end=`記住了 ${G.sc} 回`;fgEnd()},700)}m.textContent='順序不對，再看一次。';return fgLater(show,900)}if(++k<q.length)return;on=0;G.sc++;m.textContent='答對了！';if(G.sc>=6)return fgLater(()=>{G.end='六回全部記住了！';fgEnd()},700);fgLater(nx,800)};q.push(Math.floor(Math.random()*N));nx()},
// 釣水球
hook(G,o){G.a.classList.add('sea');const z=Math.max(38,Math.min(56,G.W*.1));let n=o.n,h=null;const lab=()=>{G.lab=`水球 ${G.sc}・紙鉤 ${n}`;fgHud()};lab();
 for(let i=0;i<6;i++){const r=i%3;G.ob.push(Object.assign(fgAdd('w'+(i%3),fgR(z,G.W-z),G.H*(.5+r*.18),z,'bal'),{v:G.W*fgR(.1,.2)*(i%2?1:-1)}))}
 G.tap=x=>{if(h||n<1)return;n--;const e=fgAdd('hook',Math.max(20,Math.min(G.W-20,x)),0,42),l=document.createElement('i');l.className='fgl';G.a.appendChild(l);h=Object.assign(e,{l,up:0,g:null});lab()};
 G.tick=d=>{G.ob.forEach(q=>{if(h&&h.g===q)return;q.x+=q.v*d;if(q.x<z*.6||q.x>G.W-z*.6){q.v=-q.v;q.x=Math.max(z*.6,Math.min(G.W-z*.6,q.x))}fgAt(q)});if(!h)return;h.y+=(h.up?-1:1)*G.H*1.1*d;fgAt(h);h.l.style.cssText=`left:${h.x}px;height:${Math.max(0,h.y-16)}px`;
  if(!h.up){const q=G.ob.find(q=>Math.hypot(q.x-h.x,q.y-h.y)<z*.62);if(q){h.g=q;h.up=1}else if(h.y>G.H-14)h.up=1}else{if(h.g){h.g.x=h.x;h.g.y=h.y+z*.6;fgAt(h.g)}if(h.y<=0){h.e.remove();h.l.remove();if(h.g){G.sc++;fgPop(h.x,z,'+1');h.g.y=G.H*(.5+Math.floor(Math.random()*3)*.18);h.g.x=Math.random()<.5?z:G.W-z}h=null;lab();if(n<1){G.end=`釣到 ${G.sc} 顆水球`;fgEnd()}}}}},
// 拿燈找貓
torch(G){const z=Math.max(34,Math.min(46,G.W*.09)),D=document.createElement('div');let c;D.className='fgd';D.innerHTML=`<img src="${FGP.lamp}" alt="">`;const L=D.firstElementChild,at=(x,y)=>{L.style.transform=`translate(${x-z*.55}px,${y+z*1.5}px)`;L.style.width=z*1.1+'px';D.style.background=`radial-gradient(circle ${Math.round(z*2)}px at ${x}px ${y}px,#ffe9a808,#ffe9a812 62%,#05061af7 100%)`};
 const put=()=>{G.ob.forEach(q=>q.e.remove());G.ob=[];const P=[],T=['oak','rock','grass','shroom','log'];for(let i=0;i<14;i++){let x,y,j=0;do{x=fgR(z,G.W-z);y=fgR(z,G.H-z)}while(++j<40&&P.some(p=>Math.hypot(p[0]-x,p[1]-y)<z*1.3));P.push([x,y]);if(i)FGP.tmp=`icon/${T[i%5]}.webp`;G.ob.push(fgAdd(i?'tmp':'cat',x,y,z,i?'':'ct'))}c=G.ob[0];G.cat=c;G.a.appendChild(D)};
 G.move=at;G.tap=(x,y)=>{at(x,y);if(Math.hypot(c.x-x,c.y-y)<z*.95){G.sc++;put();fgPop(x,y,'找到了！')}};put();at(G.W/2,G.H/2)},
// 疊南瓜
stack(G,o){const z=Math.max(44,Math.min(64,G.H*.13)),T=document.createElement('div');T.className='fgtw';G.a.appendChild(T);let n=o.n,x=0,w=0,f=null,top=null;const lab=()=>{G.lab=`疊了 ${G.sc} 顆・剩 ${n}`;fgHud()},h=()=>G.H-z*.7-G.sc*z*.72,cam=()=>Math.max(0,G.sc-Math.floor((G.H*.45)/(z*.72)))*z*.72;
 const nx=()=>{if(n<1){G.end=`疊了 ${G.sc} 顆南瓜`;return fgEnd()}f=fgAdd('pump',G.W/2,z*.9,z);f.fall=0};G.pos=()=>f&&!f.fall?[f.x,top?top.x:G.W/2,z]:null;G.tap=()=>{if(!f||f.fall)return;f.fall=1;n--;lab()};G.key=(k,dn)=>{if(dn&&(k===' '||k==='Enter'))G.tap()};
 G.tick=d=>{if(!f)return;if(!f.fall){w+=d*(1.5+G.sc*.13);f.x=G.W/2+Math.sin(w)*Math.min(G.W*.4,260);return fgAt(f)}f.y+=G.H*1.6*d;const y=h()+cam();if(f.fall===1&&f.y>=y){if(!top||Math.abs(f.x-top.x)<z*.62){T.appendChild(f.e);f.y=h();fgAt(f);top=f;G.sc++;f=null;T.style.transform=`translateY(${cam()}px)`;lab();return fgLater(nx,260)}f.fall=2;fgPop(f.x,y-z,'哎呀！',1)}if(f.fall===2)f.x+=(f.x<top.x?-1:1)*G.W*.3*d;fgAt(f);if(f.y>G.H+z){f.e.remove();f=null;nx()}};lab();nx()},
// 英文和圖片配對
pairs(G){const P=['bread','pie','cheese','corn','grapes','fish'],C=shuf(P.flatMap(k=>[[k,fgI(k)],[k,`<span class="en">${k}</span>`]]));let a=-1,lock=0,t=0,got=0;const lab=()=>{G.lab=`配對 ${got}／6・翻了 ${t} 次`;fgHud()};G.cards=C;G.a.innerHTML=`<div class="fgpr">${C.map((c,i)=>`<button data-fgk="${i}"><i>？</i></button>`).join('')}</div>`;const B=[...G.a.querySelectorAll('button')],up=(i,u)=>{B[i].innerHTML=u?C[i][1]:'<i>？</i>';B[i].classList.toggle('up',u)};
 G.pick=i=>{if(lock||B[i].classList.contains('up'))return;up(i,true);if(a<0){a=i;return}t++;const b=a;a=-1;if(C[b][0]===C[i][0]){B[b].classList.add('ok');B[i].classList.add('ok');if(++got>5){G.sc=got;G.end=`翻了 ${t} 次，全部配對成功！`;lab();return fgLater(()=>fgEnd(t<=11?3:t<=17?2:1),700)}}else{lock=1;fgLater(()=>{up(b,false);up(i,false);lock=0},800)}lab()};lab()},
// 停在綠色區域
time(G,o){let n=o.n,x=0,v=1,lock=0,g=.4;const wd=.2;G.a.innerHTML=`<div class="fgti"><div class="gbig">${fgI('pot')}</div><div class="gbar"><u></u><s></s></div><button data-fgk="0" class="pri">現在！</button></div>`;const u=G.a.querySelector('u'),s=G.a.querySelector('s'),lab=()=>{G.lab=`成功 ${G.sc}・剩 ${n} 次`;fgHud()},nx=()=>{g=fgR(.05,.95-wd);u.style.cssText=`left:${g*100}%;width:${wd*100}%`;lock=0};
 G.hit=()=>x>g+.02&&x<g+wd-.02&&!lock;G.pick=()=>{if(lock)return;lock=1;n--;const ok=x>=g&&x<=g+wd;if(ok)G.sc++;s.className=ok?'ok':'no';lab();fgLater(()=>{s.className='';if(n<1){G.end=`火候剛好 ${G.sc} 次`;return fgEnd()}nx()},420)};G.key=(k,dn)=>{if(dn&&(k===' '||k==='Enter'))G.pick()};
 G.tick=d=>{if(lock)return;x+=v*d*(.55+(o.n-n)*.06);if(x>1){x=1;v=-1}else if(x<0){x=0;v=1}s.style.left=x*100+'%'};lab();nx()}};
// ---- 操作 ----
document.addEventListener('click',e=>{const g=s=>e.target.closest(s);let b;if(b=g('[data-fgplay]')){e.stopPropagation();return fgOpen(+b.dataset.fgplay)}if(!FVG)return;if(g('[data-fgx]'))return fgClose();if(g('[data-fgs]'))return fgStart()});
document.addEventListener('pointerdown',e=>{const G=FVG;if(!G||!G.run||!G.a.contains(e.target))return;const b=e.target.closest('[data-fgk]');if(b){if(G.pick)G.pick(+b.dataset.fgk);return}const r=G.a.getBoundingClientRect();if(G.tap)G.tap(e.clientX-r.left,e.clientY-r.top)});
document.addEventListener('pointermove',e=>{const G=FVG;if(!G||!G.run||!G.move||!G.a.contains(e.target))return;const r=G.a.getBoundingClientRect();G.move(e.clientX-r.left,e.clientY-r.top)});
const fgKd=dn=>e=>{const G=FVG;if(!G)return;if(e.key==='Escape'){if(dn){e.stopImmediatePropagation();fgClose()}return}if(!G.run)return;const f=document.activeElement,b=f&&f.closest&&f.closest('#fvg [data-fgk]');if(dn&&b&&(e.key===' '||e.key==='Enter')&&!G.key&&G.pick){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)G.pick(+b.dataset.fgk);return}if(!G.key)return;if(/^Arrow|^ $|^Enter$/.test(e.key)&&!e.target.closest('[data-fgx]')){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)G.key(e.key,dn)}};
addEventListener('keydown',fgKd(true),true);addEventListener('keyup',fgKd(false),true);
addEventListener('resize',()=>{const G=FVG;if(!G||!G.run)return;const W=G.a.clientWidth,H=G.a.clientHeight;if(Math.abs(W-G.W)>40||Math.abs(H-G.H)>120)fgStart()});
