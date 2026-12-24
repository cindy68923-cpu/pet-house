/* ===== 帶毛孩出門：沒帶出門，外面的場景就不會出現牠 =====
   OUT＝現在帶出門的毛孩 {p:寵物,w:還沒結算的公園散步,tmp:只帶去看診或美容}。不存檔，重新整理＝在家。
   開始：公園散步、在場景按「帶牠來」。結束：回家（房間、我的家、散步按「回家」）。在小鎮地圖上會跟在主角後面（#tpet）。
   公園路標 WSG（只有狗狗）：走到或點一下，就帶著狗狗去訓練場、飲水站、奔跑區；場景左上「回公園」接著散步，散步量和獎勵只算一次。 */
var OUT=null,TFP=null;
const PETPL=['water','train','vet','salon'],WSG=[['train',9,67,8,72,'⬅ 🥏 訓練場'],['water',87,55,86,66,'⬆ 🚰 飲水站'],['free',58,95,58,95,'⬇ 🐕 奔跑區']];
function outOn(){return !!(OUT&&OUT.p===CP())}
// 這隻毛孩現在能不能去：不行的話會說明原因
function outCheck(id){
 if(YNG.includes(id)&&need()==='dog'&&stageOf()<1){openOv(`<h2>🍼 ${esc(S.pet)}還太小了</h2><p>奶犬還不需要出門去${PNAME(id)}，在家喝奶、睡覺就好。等${esc(S.pet)}長成幼犬再一起來吧！</p><p class="sub">長成幼犬：成長值 40 以上，而且累積通過 3 個單元過關測驗。</p><div class="row"><button class="pri" data-close>知道了</button></div>`);return false}
 if((id==='free'&&dogOnly('奔跑區'))||(id==='train'&&dogOnly('訓練場'))||(id==='water'&&dogOnly('飲水站')))return false;
 if(['free','train','water'].includes(id)&&needBond())return false;
 if(id==='park'&&need()!=='tort'&&needBond())return false;
 if(id==='train'&&!S.own.ball&&!S.own.frisbee){openOv(`<h2>需要玩具</h2><p>訓練場要練習接球或接飛盤，先到用品店買「網球」或「飛盤」。</p><div class="row"><button data-close>關閉</button><button class="pri" data-place-go="shop" data-close>去用品店</button></div>`);return false}
 if(id==='salon'&&need()==='tort'){toast('陸龜不需要美容，在後院泡澡、刷殼就很乾淨了');return false}
 if(id==='vet'&&need()==='tort'&&stageOf()<1){toast(`${S.pet}還是小寶寶，在後院好好長大吧`);return false}
 if((id==='vet'||id==='salon')&&need()==='cat'&&!S.own.carrier){openOv(`<h2>需要外出籠</h2><p>貓咪去${PNAME(id)}會緊張，要裝進外出籠才安全。到用品店的「外出」買外出籠（15 枚金幣）。</p><div class="row"><button data-close>關閉</button><button class="pri" data-place-go="shop" data-close>去用品店</button></div>`);return false}
 return true}
function outAsk(id){if(!outCheck(id))return;openOv(`<h2>🐾 帶${esc(S.pet)}一起去嗎？</h2><p>${esc(S.pet)}現在在家裡。要回家帶牠一起去${PNAME(id)}嗎？</p><div class="row"><button data-close>先不要</button><button class="pri" data-outgo="${id}">帶牠一起去</button></div>`)}
const outPanel=id=>`<div class="spanel"><span>${esc(S.pet)}在家裡，沒有跟你一起來</span><button class="pri" data-outbring="${id}">🐾 帶牠來</button></div>`;
// 結算公園散步的獎勵（回家、回小鎮地圖、換分頁時）
function outSettle(){if(!OUT||!OUT.w)return;const w=OUT.w,i=S.pets.indexOf(OUT.p),c=S.cur;OUT.w=null;if(i<0)return;S.cur=i;const m=w.dist>45?walkPay(w,'park'):walkPay(w,'park')&&'';S.cur=c;save();renderTop();if(m)toast(m)}
function outTown(){const w=W;W=null;OUT={p:CP(),w};outSettle();growCheck()}
function wSigns(){return WM==='park'&&need()==='dog'?WSG.map(s=>`<button class="wsg${placeOpen(s[0])?'':' lk'}" data-wsg="${s[0]}" style="left:${s[1]}%;top:${s[2]}%">${placeOpen(s[0])?'':'🔒 '}${s[5]}</button>`).join(''):''}
function wSignTick(){if(WM!=='park'||need()!=='dog'||!W)return;let far=true;for(const s of WSG){const d=Math.hypot(W.hx-s[3],(W.hy-s[4])*.8);if(d<9)far=false;if(d<3.5&&W.arm){W.arm=false;W.go=null;return wExit(s[0])}}if(far)W.arm=true}
function wExit(id){if(!W)return;if(!placeOpen(id))return lockOv(id);if(W.poo&&S.inv.poopbag>0)return toast('先把便便撿起來，再去別的地方吧');if(!outCheck(id))return;
 const w=W;W=null;w.go=null;OUT={p:CP(),w};if(id==='free'){WM='free';return enterPark(w)}
 tab='town';showScene('town');openScene(id)}
function outPark(){const w=W||(OUT&&OUT.w);if(!w)return;W=null;WM='park';enterPark(w)}
// 小鎮地圖：跟在主角後面
function outPetHTML(){if(!outOn()||OUT.tmp)return '';const p=CP(),ad=stageOf()===2,c=isSpr(p)?24*STM(p)*1.6*(need()==='cat'?(ad?.36:.46):ad?.58:.66):24*STM(p)*.62;TFP=null;return `<div class="pet live${isSpr(p)?' spr':''}" id="tpet" data-pose="sit" style="width:${(c*.3).toFixed(2)}%"><div class="flip">${isSpr(p)?sprHTML(p):petArt(p.type,'happy',p.wear)}</div></div>`}
function outFollow(hx,hy,mv){const e=$('#tpet');if(!e)return;if(!TFP)TFP=[hx-7,hy+.3];const a=hx-TFP[0],b=hy-TFP[1],m=Math.hypot(a,b),D=7;if(m>D){TFP[0]+=a/m*(m-D);TFP[1]+=b/m*(m-D)}
 e.style.left=TFP[0]/2+'%';e.style.top=TFP[1]+'%';e.style.zIndex=TFP[1]>hy?8:6;if(Math.abs(a)>1)e.querySelector('.flip').style.transform=a<0?'scaleX(-1)':'';const ex=hasEx(CP())&&stageOf()===2,ps=mv?(ex?'walk':'run'):(ex?'sitf':'sit');if(e.dataset.pose!==ps)e.dataset.pose=ps}
document.addEventListener('click',e=>{if(!S)return;let b;if(b=e.target.closest('[data-outbring]')){const id=b.dataset.outbring;if(!outCheck(id))return;OUT={p:CP(),w:null,tmp:id==='vet'||id==='salon'};return openScene(id)}
 if(b=e.target.closest('[data-outgo]')){closeOv();return startWalk(false,b.dataset.outgo==='free'?'free':undefined)}
 if(e.target.closest('[data-outpark]'))return outPark();
 if((b=e.target.closest('[data-wsg]'))&&W){const s=WSG.find(x=>x[0]===b.dataset.wsg);if(Math.hypot(W.hx-s[3],(W.hy-s[4])*.8)<3.5)return wExit(s[0]);W.go=[s[3],s[4]];W.arm=true}});
