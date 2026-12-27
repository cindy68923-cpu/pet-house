/* ===== 帶毛孩出門：沒帶出門，外面的場景就不會出現牠 =====
   OUT＝現在帶出門的毛孩 {p:寵物,w:還沒結算的公園散步,tmp:只帶去看診或美容}。不存檔，重新整理＝在家。
   開始：公園散步、在場景按「帶牠來」。結束：回家（房間、我的家、散步按「回家」）。在小鎮地圖上會跟在主角後面（#tpet）。
   公園路標 WSG（狗狗 3 個、貓咪只有飲水站）：走到或點一下，就帶著牠去訓練場、飲水站、奔跑區；場景左上「回公園」接著散步，散步量和獎勵只算一次。 */
var OUT=null,TFP=null;
const PETPL=['water','train','vet','salon'],WSG=[['train',9,67,8,72,'⬅ <img class="ic" src="icon/disc.webp" alt="">訓練場'],['water',87,55,86,66,'⬆ <img class="ic" src="icon/tap.webp" alt="">飲水站'],['free',58,95,58,95,'⬇ <img class="ic" src="icon/paw.webp" alt="">奔跑區']];
function outOn(){return !!(OUT&&OUT.p===CP())}
// 這隻毛孩現在能不能去：不行的話會說明原因
function outCheck(id){
 if(YNG.includes(id)&&need()==='dog'&&stageOf()<1){openOv(`<h2><img class="ic" src="icon/bowl.webp" alt="">${esc(S.pet)}還太小了</h2><p>奶犬還不需要出門去${PNAME(id)}，在家喝奶、睡覺就好。等${esc(S.pet)}長成幼犬再一起來吧！</p><p class="sub">長成幼犬：成長值 40 以上，而且累積通過 3 個單元過關測驗。</p><div class="row"><button class="pri" data-close>知道了</button></div>`);return false}
 if((id==='free'&&dogOnly('奔跑區'))||(id==='train'&&dogOnly('訓練場'))||(id==='water'&&need()==='tort'&&(toast('陸龜在後院喝水、泡澡就好'),true)))return false;
 if(['free','train','water'].includes(id)&&needBond())return false;
 if(id==='park'&&need()!=='tort'&&needBond())return false;
 if(id==='train'&&!S.own.ball&&!S.own.frisbee){openOv(`<h2>需要玩具</h2><p>訓練場要練習接球或接飛盤，先到用品店買「網球」或「飛盤」。</p><div class="row"><button data-close>關閉</button><button class="pri" data-place-go="shop" data-close>去用品店</button></div>`);return false}
 if(id==='salon'&&need()==='tort'){toast('陸龜不需要美容，在後院泡澡、刷殼就很乾淨了');return false}
 if(id==='vet'&&need()==='tort'&&stageOf()<1){toast(`${S.pet}還是小寶寶，在後院好好長大吧`);return false}
 if((id==='vet'||id==='salon')&&need()==='cat'&&!S.own.carrier){openOv(`<h2>需要外出籠</h2><p>貓咪去${PNAME(id)}會緊張，要裝進外出籠才安全。到用品店的「外出」買外出籠（15 枚金幣）。</p><div class="row"><button data-close>關閉</button><button class="pri" data-place-go="shop" data-close>去用品店</button></div>`);return false}
 return true}
function outAsk(id){if(!outCheck(id))return;openOv(`<h2><img class="ic" src="icon/paw.webp" alt="">帶${esc(S.pet)}一起去嗎？</h2><p>${esc(S.pet)}現在在家裡。要回家帶牠一起去${PNAME(id)}嗎？</p><div class="row"><button data-close>先不要</button><button class="pri" data-outgo="${id}">帶牠一起去</button></div>`)}
const outPanel=id=>`<div class="spanel"><span>${esc(S.pet)}在家裡，沒有跟你一起來</span><button class="pri" data-outbring="${id}"><img class="ic" src="icon/paw.webp" alt="">帶牠來</button></div>`;
// 結算公園散步的獎勵（回家、回小鎮地圖、換分頁時）
function outSettle(){if(!OUT||!OUT.w)return;const w=OUT.w,i=S.pets.indexOf(OUT.p),c=S.cur;OUT.w=null;if(i<0)return;S.cur=i;const m=w.dist>45?walkPay(w,'park'):walkPay(w,'park')&&'';S.cur=c;save();renderTop();if(m)toast(m)}
function outTown(){const w=W;W=null;OUT={p:CP(),w};outSettle();growCheck()}
const wsgOk=()=>need()==='dog'?WSG:need()==='cat'?WSG.filter(s=>s[0]==='water'):[];
function wSigns(){return WM==='park'?wsgOk().map(s=>`<button class="wsg${placeOpen(s[0])?'':' lk'}" data-wsg="${s[0]}" style="left:${s[1]}%;top:${s[2]}%">${placeOpen(s[0])?'':'<img class="ic" src="icon/lock.webp" alt="">'}${s[5]}</button>`).join(''):''}
function wSignTick(){if(WM!=='park'||!W)return;let far=true;for(const s of wsgOk()){const d=Math.hypot(W.hx-s[3],(W.hy-s[4])*.8);if(d<9)far=false;if(d<3.5&&W.arm){W.arm=false;W.go=null;return wExit(s[0])}}if(far)W.arm=true}
function wExit(id){if(!W)return;if(!placeOpen(id))return lockOv(id);if(W.poo&&S.inv.poopbag>0)return toast('先把便便撿起來，再去別的地方吧');if(!outCheck(id))return;
 const w=W;W=null;w.go=null;OUT={p:CP(),w};if(id==='free'){WM='free';return enterPark(w)}
 tab='town';showScene('town');openScene(id)}
// 飲水站、訓練場：帶著毛孩就有公園的按鈕（從公園來的接著散步；從小鎮地圖來的開始新的散步）
const outBack=id=>['water','train'].includes(id)&&outOn()&&!OUT.tmp&&placeOpen('park');
function outPark(){const w=W||(OUT&&OUT.w);if(!w){const k='walk'+S.cur,o=cool[k];cool[k]=0;startWalk(false);cool[k]=o;if(W&&Date.now()-(o||0)<120000)W.np=1;return} // np：剛散步過，再逛不重複給獎勵
 W=null;WM='park';enterPark(w)}
// 小鎮地圖：跟在主角後面
function outPetHTML(){if(!outOn()||OUT.tmp)return '';const p=CP(),ad=stageOf()===2,c=isSpr(p)?24*STM(p)*1.6*(need()==='cat'?(ad?.36:.46):ad?.58:.66):24*STM(p)*.62;TFP=null;return `<div class="pet live${isSpr(p)?' spr':''}" id="tpet" data-pose="sit" style="width:${(c*.3).toFixed(2)}%"><div class="flip">${isSpr(p)?sprHTML(p):petArt(p.type,'happy',p.wear)}</div></div>`}
function outFollow(hx,hy,mv){const e=$('#tpet');if(!e)return;if(!TFP)TFP=[hx-7,hy+.3];const a=hx-TFP[0],b=hy-TFP[1],m=Math.hypot(a,b),D=7;if(m>D){TFP[0]+=a/m*(m-D);TFP[1]+=b/m*(m-D)}
 e.style.left=TFP[0]/2+'%';e.style.top=TFP[1]+'%';e.style.zIndex=TFP[1]>hy?8:6;if(Math.abs(a)>1)e.querySelector('.flip').style.transform=a<0?'scaleX(-1)':'';const ex=hasEx(CP())&&stageOf()===2,ps=mv?(ex?'walk':'run'):(ex?'sitf':'sit');if(e.dataset.pose!==ps)e.dataset.pose=ps}
document.addEventListener('click',e=>{if(!S)return;let b;if(b=e.target.closest('[data-outbring]')){const id=b.dataset.outbring;if(!outCheck(id))return;OUT={p:CP(),w:null,tmp:id==='vet'||id==='salon'};return openScene(id)}
 if(b=e.target.closest('[data-outgo]')){closeOv();return startWalk(false,b.dataset.outgo==='free'?'free':undefined)}
 if(e.target.closest('[data-outpark]'))return outPark();
 if((b=e.target.closest('[data-wsg]'))&&W){const s=WSG.find(x=>x[0]===b.dataset.wsg);if(Math.hypot(W.hx-s[3],(W.hy-s[4])*.8)<3.5)return wExit(s[0]);W.go=[s[3],s[4]];W.arm=true}});
/* 飲水站的動物朋友：帶狗遇到狗、帶貓遇到貓。會走過來打招呼（快樂 +5，2 分鐘內只算一次）、輪流到水池邊喝水。
   WPS＝這次的兩隻；喝水的位置只有一個，自己的毛孩要喝時牠們會讓開（wpAway）。 */
let WPS=null;const WPB=[[68,75],[86,71]];
function wpInit(){const t=$('#town'),p=CP();if(!isSpr(p))return;if(!WPS||WPS.p!==p||Date.now()-WPS.t>180000)WPS={p,t:Date.now(),k:shuf(Object.keys(SP).filter(k=>SP[k].needs===need()&&k!==p.type&&isSpr({type:k})&&!SP[k].off)).slice(0,2)};
 const me=$('#spet'),L=[],alive=o=>o.e.isConnected&&SCN==='water',wait=(o,s,f)=>{const n=o.n;setTimeout(()=>{if(alive(o)&&o.n===n)f()},s*1000)};WPS.l=L;
 WPS.k.forEach((k,i)=>{const q={type:k,name:'',grow:200,minS:2},w=24*STM(q)*1.6*.72*(need()==='cat'?.62:1),e=document.createElement('div');e.className='pet live spr pcat wpal';e.style.cssText=`width:${w}cqw;left:${i?112:WPB[0][0]}%;top:${WPB[i][1]}%`;e.dataset.pose='sit';e.innerHTML=`<div class="flip">${sprHTML(q)}</div>`;t.insertBefore(e,me.nextSibling);
  const o={e,q,w,i,n:0,x:i?112:WPB[0][0],y:WPB[i][1],fl:e.querySelector('.flip'),nm:SP[k].name.replace(/（.*/,'')};L.push(o);
  const rest=()=>{o.e.dataset.pose=Math.random()<.6?'sit':'sitf';wait(o,3+Math.random()*4,next)};
  o.go=(x,y,f)=>{o.n++;if(o.dr){o.dr=0}const d=Math.hypot(x-o.x,(y-o.y)*.67),s=Math.max(.35,d/17);if(!f)f=rest;o.fl.style.transformOrigin='';o.fl.style.transform=x<o.x-.5?'scaleX(-1)':'';e.style.transition=`left ${s}s linear,top ${s}s linear`;e.dataset.pose='walk';void e.offsetWidth;e.style.left=x+'%';e.style.top=y+'%';o.x=x;o.y=y;e.style.zIndex=y>=73?501:499;wait(o,s,f)};
  o.home=()=>o.go(WPB[i][0]+Math.random()*6-3,WPB[i][1]+Math.random()*3-1.5);
  const drink=()=>{if(me.dataset.busy||L.some(z=>z.dr))return rest();const k=drinkAt(q,w);o.go(k.x,k.y,()=>{o.fl.style.transform=`rotate(${k.a}deg)`;o.fl.style.transformOrigin=k.o;e.dataset.pose='drink';wait(o,3.4,()=>o.home())});o.dr=1};
  const hello=()=>{if(me.dataset.busy||L.some(z=>z!==o&&(z.dr||z.hi)))return wait(o,1.5,hello);const mx=parseFloat(me.style.left),my=parseFloat(me.style.top),gap=need()==='cat'?14:20;o.met=1;o.hi=1;
   o.go(mx+gap,my+.5,()=>{o.hi=0;if(me.dataset.busy)return rest();const mf=me.querySelector('.flip'),big=hasEx(CP())&&stageOf()===2;o.fl.style.transform='scaleX(-1)';e.dataset.pose='bow';mf.style.transform='';me.dataset.pose=big?'bow':'happy';
    const h=document.createElement('div');h.className='fx';h.textContent='💕';h.style.left=mx+gap/2+'%';h.style.top=my-26+'%';t.appendChild(h);setTimeout(()=>h.remove(),1300);
    const ck='wm'+S.cur+o.i,nw=Date.now()-(cool[ck]||0)>120000;if(nw){cool[ck]=Date.now();S.f=cl(S.f+5);save();renderTop()}toast(nw?`${S.pet}交到新朋友：${o.nm}，快樂 +5`:`${S.pet}又遇到${o.nm}了！`);
    setTimeout(()=>{if(me.isConnected&&!me.dataset.busy)me.dataset.pose=big?'sitf':'sit'},1900);wait(o,2.2,()=>drink())})};
  const next=()=>!o.met?hello():Math.random()<.5?drink():o.home();
  if(i)wait(o,2.5,()=>o.go(WPB[1][0],WPB[1][1],()=>{e.dataset.pose='sit';wait(o,3.5,hello)}));else wait(o,1.4,hello)})}
function wpAway(){if(WPS&&WPS.l)WPS.l.forEach(o=>{if(o.e.isConnected&&(o.dr||o.x<64)){o.hi=0;o.home()}})}
