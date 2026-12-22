/* ===== 木工坊（大山師傅）：材料、施工單、多日施工 =====
   存檔：S.wk={w:木材,s:石材,job:{k:專案,d:開工日,n:天數}}。不需要農場也能用。 */
const WKP={w:3,s:5};
// id:[名稱,木材,石材,工錢,天數,英文施工單,中文,[問題,[正解,錯,錯]]…]；材料＋工錢＝原本的擴建費用
const WKJ={
h1:['兩房小屋',5,3,20,1,"I will build a bedroom next to your living room. Please move small things away from the wall before I start. It will be noisy in the morning, but I will stop working at four so your pets can rest.","我會在客廳旁邊蓋一間臥室。開工前，請把牆邊的小東西移開。早上會有點吵，不過我四點就會收工，讓你的毛孩可以休息。",[
 ["What is Dashan going to build?",["A bedroom","A kitchen","A garage"]],["Where will the new room be?",["Next to the living room","Behind the garden","On the roof"]],["What should you do before the work starts?",["Move small things away from the wall","Paint the wall white","Buy a new bed"]],["When will it be noisy?",["In the morning","Late at night","After dinner"]],["Why will Dashan stop working at four?",["So the pets can rest","Because it gets dark","Because the shop closes"]]]],
h2:['四房公寓',12,8,44,2,"Your house will get a second floor with two new rooms: a playroom and a dining room. First, I must make the walls downstairs stronger. Do not use the stairs until I tell you they are safe. When the paint is dry, you can move in your furniture.","你的房子會多一層二樓，有兩個新房間：遊戲室和餐廳。首先，我必須把樓下的牆加強。在我說安全之前，請不要使用樓梯。等油漆乾了，你就可以把家具搬進去。",[
 ["Which rooms will be built?",["A playroom and a dining room","A bathroom and a kitchen","A garage and a bedroom"]],["What will Dashan do first?",["Make the downstairs walls stronger","Paint the new rooms","Carry the furniture upstairs"]],["When can you use the stairs?",["After Dashan says they are safe","Before the work starts","At any time you like"]],["When can you move in your furniture?",["When the paint is dry","When the walls are wet","When the stairs are gone"]],["Where will the new rooms be?",["On the second floor","Under the ground","Behind the house"]]]],
h3:['整棟透天厝',25,17,90,3,"This is my biggest job of the year! I will add a study and a sunroom on the third floor, and a garden on the roof. The roof work depends on the weather. If the wind is too strong, I will work inside instead. Please wear a helmet if you come to see me.","這是我今年最大的工程！我會在三樓加蓋書房和陽光房，屋頂再做一座花園。屋頂的工作要看天氣，如果風太大，我就改在室內工作。如果你要來看我，請戴安全帽。",[
 ["Where will the garden be?",["On the roof","Next to the river","In the living room"]],["What will Dashan do if the wind is too strong?",["Work inside","Go home early","Stop the whole job"]],["What should visitors wear?",["A helmet","A raincoat","A pair of gloves"]],["Which room will be on the third floor?",["A study","A kitchen","A garage"]],["What does Dashan say about this job?",["It is his biggest job this year","It is too easy for him","It is his first job"]]]],
yard:['後院',6,4,22,2,"I will turn the empty land behind your house into a yard for tortoises. There will be soft grass, a small pond, and a warm lamp. Tortoises cannot swim well, so I will keep the water shallow. I will also build a low fence to keep them safe.","我會把你家後面的空地變成陸龜的後院。裡面會有柔軟的草地、小水池和保溫燈。陸龜不太會游泳，所以我會讓水淺一點。我也會做一道矮圍籬，保護牠們的安全。",[
 ["Which animals is the yard for?",["Tortoises","Rabbits","Birds"]],["Why will the water be shallow?",["Tortoises cannot swim well","Water is very expensive","The pond is for plants"]],["What is the fence for?",["Keeping the tortoises safe","Growing flowers","Drying clothes"]],["Where will the yard be?",["Behind the house","In front of the school","On the roof"]],["Which of these will NOT be in the yard?",["A swing","A small pond","A warm lamp"]]]]};
var WKQ=null;
const wkS=()=>S.wk=S.wk||{w:0,s:0,job:null};
const wkJob=()=>(S.wk||{}).job||null;
const wkLeft=()=>{const j=wkJob();return j?Math.max(0,Math.min(j.n,j.d+j.n-fDay())):0};
const wkHouse=()=>HOUSE[(S.hl||0)+1]?'h'+((S.hl||0)+1):null;
const wkIco=(k,c='wkico')=>`<img class="${c}" src="farm/b_${k}.webp" alt="">`;
const wkCoin=n=>`<span class="price">${gemSVG()}<span class="num">${n}</span></span>`;
const wkMiss=k=>{const J=WKJ[k],W=wkS();return Math.max(0,J[1]-W.w)*WKP.w+Math.max(0,J[2]-W.s)*WKP.s};
const wkOK=k=>k==='yard'?!S.yard&&HLV()>=YARDLV:k===wkHouse();
function wkTownHot(){return `<button class="hot" data-wk aria-label="木工坊" title="木工坊" style="${tBox([27,60,34.7,81])}"><span>${wkJob()?'🔨 ':''}木工坊</span></button>`}
function wkTownCard(){const c=$('#view .towncards');if(c)c.insertAdjacentHTML('afterbegin',`<button data-wk><i>🔨</i><div><b>木工坊${wkJob()?`（施工中，還有 ${wkLeft()} 天）`:''}</b><span>找大山師傅擴建房子、蓋後院</span></div></button>`)}
// ---- 完工檢查：天數到了就交屋 ----
function wkCheck(){const j=wkJob();if(!j||!S.student||fDay()<j.d+j.n||!$('#ov').classList.contains('hide'))return;
 S.wk.job=null;let h='';
 if(j.k==='yard'){if(!S.yard)S.yard=mkYard();h=`<p>有草地、水池、曬太陽的保溫燈、可以睡覺的隧道和小石坡。現在可以去「領養」陸龜了！</p>`}
 else{const lv=+j.k[1],nx=HOUSE[lv];for(let i=S.rooms.length;i<nx[1];i++)S.rooms.push(mkRoom(i));S.hl=Math.max(S.hl||0,lv);h=`<p>你的家變成了<b>${nx[0]}</b>！新房間可以放家具，也可以把毛孩叫過去住。</p>${houseSVG(lv,0)}`}
 save();renderAll();if(tab==='house')renderHouse();if($('#town').classList.contains('tmap'))renderTown();else if($('#town').classList.contains('s-wood')&&tab==='town')wkScene();
 openOv(`<div class="npcov"><div class="npcp">${npc2Pic('dashan','h')}</div><div><h2>🎉 ${WKJ[j.k][0]}完工了！</h2><div class="bubble fken">The work is done! Come and take a look!</div></div></div>${h}<div class="row"><button data-close>等一下再看</button><button class="pri" data-wksee="${j.k}">去看看</button></div>`)}
// ---- 木工坊場景 ----
function wkScene(){if(tab!=='town'){tab='town';$('#nav').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.t==='town'));showScene('town')}
 const t=$('#town'),W=wkS(),j=W.job;SCN=null;T=null;t.className='room tscn s-wood';t.style.backgroundImage='url(farm/wood.webp)';
 t.innerHTML=`<div class="stop"><button data-town-back>⬅ 小鎮地圖</button><b>🔨 木工坊</b><b class="wkst">${wkIco('wood')}${W.w} ${wkIco('stone')}${W.s}</b></div><button class="fnpc wknpc" data-wktalk aria-label="大山師傅">${npc2Full('dashan')}<span>大山師傅</span></button>${j?`<div class="wksign">${wkIco('sign','')}</div>`:''}<div class="spanel"><span>${j?`正在蓋<b>${WKJ[j.k][0]}</b>，還有 <b>${wkLeft()}</b> 天完工`:'選一個施工專案，看懂施工單就能開工'}</span><button class="pri" data-wklist>📋 施工專案</button><button data-wkshop>🪵 買材料</button></div>`;renderView()}
function wkTalk(){const j=wkJob();openOv(`<div class="npcov"><div class="npcp">${npc2Pic('dashan',j?'n':'h')}</div><div><h2>大山師傅</h2><div class="bubble fken">${j?'I am busy with your project now. Good work takes time!':'Welcome to my workshop! Tell me what you want to build.'}</div></div></div><div class="row"><button data-close>關閉</button>${S.fm?'<button data-fk="dashan">💬 聊天、送禮</button>':''}<button class="pri" data-wklist>📋 施工專案</button></div>`)}
function wkNeed(k){const J=WKJ[k],W=wkS();return `<div class="wkneed"><span>${wkIco('wood')}木材 ${J[1]}<small>有 ${W.w}</small></span><span>${wkIco('stone')}石材 ${J[2]}<small>有 ${W.s}</small></span><span><i class="gi">${gemSVG()}</i>工錢 ${J[3]}<small>有 ${S.gems}</small></span><span>📅 ${J[4]} 天</span></div>`}
function wkList(){const h=wkHouse(),j=wkJob(),card=(k,ico,txt,lock)=>`<div class="card wkcard"><b>${ico} ${WKJ[k][0]}</b><small>${txt}</small>${wkNeed(k)}${lock?`<small class="fwarn">${lock}</small>`:`<button class="pri" data-wkorder="${k}">${j&&j.k===k?'施工中':'看施工單'}</button>`}</div>`;
 openOv(`<div class="fqh">${wkIco('board','fqpic')}<div><h2>📋 施工專案</h2><p class="sub">一次只能進行一個專案。${j?`正在蓋「${WKJ[j.k][0]}」，還有 ${wkLeft()} 天完工。`:''}</p></div></div>${h||!S.yard?`<div class="wkcards">${h?card(h,'🏗️ 擴建成',`${HOUSE[(S.hl||0)][1]} 間房 → ${HOUSE[(S.hl||0)+1][1]} 間房`):''}${!S.yard?card('yard','🌿',"陸龜住的地方",HLV()<YARDLV?`小屋 Lv.${YARDLV} 才能蓋（目前 Lv.${HLV()}）`:''):''}</div>`:'<p class="empty">目前的專案都蓋好了！大山師傅正在設計新的專案。</p>'}<div class="row"><button data-wkshop>🪵 買材料</button><button data-close>關閉</button></div>`)}
function wkShop(){const W=wkS();openOv(`<h2>🪵 買材料</h2><p class="sub">你有 <span class="gi">${gemSVG()}</span> <b class="num">${S.gems}</b> 枚</p><div class="grid">${[['w','wood','木材'],['s','stone','石材']].map(([k,i,n])=>`<div class="card">${wkIco(i,'wkbig')}<b>${n} <span class="en">${i}</span></b><small class="num">你有 ${W[k]} 份</small><button class="pri" data-wkbuy="${k}" data-n="1" ${S.gems<WKP[k]?'disabled':''}>${wkCoin(WKP[k])}</button><button data-wkbuy="${k}" data-n="5" ${S.gems<WKP[k]*5?'disabled':''}>買 5 份 ${WKP[k]*5}</button></div>`).join('')}</div><div class="row"><button data-close>關閉</button><button class="pri" data-wklist>📋 施工專案</button></div>`)}
function wkBuy(k,n){const c=WKP[k]*n;if(S.gems<c)return toast('金幣不夠，去學校答題賺金幣吧！');S.gems-=c;wkS()[k]+=n;save();renderTop();wkSync();toast(`買了 ${n} 份${k==='w'?'木材':'石材'}`);wkShop()}
function wkSync(){if(tab==='town'&&$('#town').classList.contains('s-wood'))wkScene()}
const wkPaper=k=>`<div class="fletter wkpaper"><b>WORK ORDER</b><p>${esc(WKJ[k][5])}</p></div>`;
function wkOrder(k){WKQ=null;const J=WKJ[k],j=wkJob(),m=wkMiss(k),lv=k==='yard'?0:+k[1];if(!j&&!wkOK(k))return wkList();
 let b='';if(j)b=`<button class="pri" disabled>${j.k===k?`施工中，還有 ${wkLeft()} 天`:'大山師傅正在忙別的專案'}</button>`;
 else if(m)b=`<button class="pri" data-wkfill="${k}" ${S.gems<m?'disabled':''}>${S.gems<m?`材料還差 ${m} 枚金幣`:`買齊缺的材料（${m} 枚）`}</button>`;
 else b=`<button class="pri" data-wkquiz="${k}" ${S.gems<J[3]?'disabled':''}>${S.gems<J[3]?'工錢不夠':'我看懂了，確認施工單'}</button>`;
 openOv(`<h2>📋 施工單：${J[0]}</h2>${wkPaper(k)}${lv?houseSVG(lv,HOUSE[lv-1][1]):''}${wkNeed(k)}<p class="sub">讀懂英文施工單，答對 3 題就能簽名開工。材料和工錢會在開工時扣除。</p><div class="row"><button data-wklist>返回</button>${b}</div>`)}
function wkFill(k){const J=WKJ[k],W=wkS(),m=wkMiss(k);if(!m||S.gems<m)return;S.gems-=m;W.w=Math.max(W.w,J[1]);W.s=Math.max(W.s,J[2]);save();renderTop();wkSync();wkOrder(k)}
function wkQuiz(k){if(wkJob()||!wkOK(k)||wkMiss(k)||S.gems<WKJ[k][3])return;WKQ={k,qs:shuf(WKJ[k][7].slice()).slice(0,3),i:0,ok:0};wkAsk()}
function wkAsk(){const q=WKQ.qs[WKQ.i];WKQ.ops=shuf(q[1].slice());WKQ.lock=false;openOv(`<h2>📋 確認施工單</h2><p class="sub">第 ${WKQ.i+1}／3 題</p>${wkPaper(WKQ.k)}<div class="q" style="font-size:19px;margin:12px 0 6px">${esc(q[0])}</div><div class="opts mkop">${WKQ.ops.map((o,i)=>`<button data-wka="${i}">${esc(o)}</button>`).join('')}</div><div id="wkr" style="min-height:24px;margin-top:8px"></div><div class="row" id="wkb"><button data-wkorder="${WKQ.k}">先不簽</button></div>`)}
function wkAns(i){if(!WKQ||WKQ.lock)return;WKQ.lock=true;const q=WKQ.qs[WKQ.i],a=q[1][0],ok=WKQ.ops[i]===a;if(ok)WKQ.ok++;
 $('#box').querySelectorAll('[data-wka]').forEach((b,j)=>{if(WKQ.ops[j]===a)b.classList.add('ok');else if(j===i)b.classList.add('bad');b.disabled=true});
 $('#wkr').innerHTML=ok?'<span style="color:var(--good)">✔ 答對了！</span>':`<span style="color:var(--bad)">✘ 正確答案：${esc(a)}</span>`;
 $('#wkb').innerHTML=`<button class="pri" data-wknext>${WKQ.i<2?'下一題':'看結果'}</button>`}
function wkNext(){if(!WKQ||!WKQ.lock)return;WKQ.i++;if(WKQ.i<3)return wkAsk();const {k,ok}=WKQ,J=WKJ[k],W=wkS();WKQ=null;
 if(ok<3)return openOv(`<div class="npcov"><div class="npcp">${npc2Pic('dashan','n')}</div><div><h2>再看一次施工單吧</h2><p class="sub">答對 ${ok}／3 題，3 題全對才能簽名。材料和金幣都還在，可以馬上再試。</p><div class="bubble fken">Take your time. Read it once more!</div></div></div><div class="row"><button data-close>關閉</button><button class="pri" data-wkorder="${k}">再看施工單</button></div>`);
 if(W.job||!wkOK(k)||wkMiss(k)||S.gems<J[3])return wkOrder(k);
 S.gems-=J[3];W.w-=J[1];W.s-=J[2];W.job={k,d:fDay(),n:J[4]};S.cnt=S.cnt||{};S.cnt.wk=(S.cnt.wk||0)+1;save();renderTop();renderRtabs();wkSync();
 openOv(`<div class="npcov"><div class="npcp">${npc2Pic('dashan','h')}</div><div><h2>🔨 開工了！</h2><div class="bubble fken">Leave it to me!</div><p><b>${J[0]}</b>會在 <b>${J[4]}</b> 天後完工，到時候打開遊戲就會通知你。</p><p class="sub">💡 施工單翻譯：${esc(J[6])}</p></div></div><div class="row"><button class="pri" data-close>太好了</button></div>`)}
document.addEventListener('click',e=>{if(!S)return;const g=s=>e.target.closest(s);let b;
 if(g('[data-wk]')){closeOv();return wkScene()}if(g('[data-wktalk]'))return wkTalk();if(g('[data-wklist]'))return wkList();if(g('[data-wkshop]'))return wkShop();
 if(b=g('[data-wkbuy]'))return wkBuy(b.dataset.wkbuy,+b.dataset.n);if(b=g('[data-wkorder]'))return wkOrder(b.dataset.wkorder);if(b=g('[data-wkfill]'))return wkFill(b.dataset.wkfill);
 if(b=g('[data-wkquiz]'))return wkQuiz(b.dataset.wkquiz);if(b=g('[data-wka]'))return wkAns(+b.dataset.wka);if(g('[data-wknext]'))return wkNext();
 if(b=g('[data-wksee]')){closeOv();if(b.dataset.wksee==='yard'){S.ri=7;save();setTab('room')}else setTab('house');renderAll()}});
