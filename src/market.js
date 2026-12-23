/* ===== 週末市集、鎮公所 ===== */
const N2=['chen','li','su','xiang','kexin','hai','annie','tom','dashan'],N2NAME={chen:'陳大哥',li:'李爺爺',su:'蘇阿姨',xiang:'阿翔',kexin:'可欣',hai:'阿海',annie:'安妮',tom:'Tom',dashan:'大山師傅'};
const npc2Pic=(id,m='n')=>{const r=N2.indexOf(id),c={n:0,h:1,a:2}[m];return `<svg viewBox="${c*210} ${r*245} 210 245" xmlns="http://www.w3.org/2000/svg"><image href="farm/npc2.webp" width="630" height="2205"/></svg>`};
const npc2Full=id=>`<i class="nfull" style="background-position:${N2.indexOf(id)*12.5}% 0"></i>`;
const MK_LIC=50,MK_FEE=10,MK_GOAL=300;
const mkSlots=()=>S.fm.big?8:6,mkMax=()=>(S.fm.stall===2?10:8)+(S.fm.big?2:0); // big：木工坊做的大攤位
var MKF=null;
const CPL={cabbage:['cabbage','cabbages'],strawberry:['box of strawberries','boxes of strawberries'],corn:['ear of corn','ears of corn'],watermelon:['watermelon','watermelons'],sweetpotato:['sweet potato','sweet potatoes'],pumpkin:['pumpkin','pumpkins'],radish:['radish','radishes'],cauliflower:['cauliflower','cauliflowers'],cherry:['bag of cherries','bags of cherries','cherries'],peach:['peach','peaches','peaches'],apple:['apple','apples','apples'],tangerine:['tangerine','tangerines','tangerines']};
const NUMW=['','one','two','three'];
const mkOpen=(d=fDay())=>fWkend(d)||!!MKF;
const mkSeasonAbs=(d=fDay())=>Math.floor((d+3)/14);
const mkPrice=k=>Math.round(CROPS[fKc(k)][6]*TM[fKt(k)]);
function mkGoal(){const F=S.fm,a=mkSeasonAbs();if(!F.goal||F.goal.s!==a)F.goal={s:a,v:0};return F.goal}
function mkCustPool(){return N2.filter(x=>x!=='chen').map(x=>({id:x,name:N2NAME[x],pic:m=>npc2Pic(x,m),full:1})).concat(['teacher','owner','vet','groomer','trainer','kid','girl','uncle','granny'].map(x=>({id:x,name:NPCS[x].name,pic:m=>PIC['npc_'+x+(m==='h'?'_h':'_n')]})))}
// 收攤：昨天沒賣完的放回背包
function mkSweep(){const F=S.fm,M=F.mk;if(M&&M.d!==fDay()&&M.items){for(const k in M.items)if(M.items[k]>0)F.bag[k]=(F.bag[k]||0)+M.items[k];M.items={};M.closed=1;save()}}
// ---- 小鎮地圖上的入口 ----
function mkTownBtns(){if(!S.fm)return '';return `<div class="mkbtns"><button data-fplace="hall">🏛️ 鎮公所</button><button data-fplace="market">🧺 市集${fWkend()?'<em>開市中</em>':''}</button></div>`}
document.addEventListener('click',e=>{const p=e.target.closest('[data-fplace]');if(p){closeOv();return mkScene(p.dataset.fplace)}
 if(e.target.closest('[data-mkboard]'))return mkBoard();if(e.target.closest('[data-mkchen]'))return mkChen();if(e.target.closest('[data-mklic]'))return mkLicense();
 if(e.target.closest('[data-mksetup]'))return mkSetup();const t=e.target.closest('[data-mkpick]');if(t){t.classList.toggle('on');return mkPickCount()}
 if(e.target.closest('[data-mkopen]'))return mkStart();if(e.target.closest('[data-mknext]'))return mkCustomer();if(e.target.closest('[data-mkq]'))return mkAsk();
 if(e.target.closest('[data-mkend]'))return mkClose();if(e.target.closest('[data-mkback]')){closeOv();return mkScene('market')}});
function mkScene(id){if(!S.fm)return;mkSweep();if(tab!=='town'){tab='town';$('#nav').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.t==='town'));showScene('town');renderView()}
 const t=$('#town');SCN=null;T=null;t.className='room tscn s-'+(id==='hall'?'fhall':'fmarket');t.style.backgroundImage=`url(farm/${id==='hall'?'hall':'market'}.webp)`;
 const top=`<div class="stop"><button data-town-back>⬅ 小鎮地圖</button><b>${id==='hall'?'🏛️ 鎮公所':'🧺 週末市集'}</b></div>`;
 if(id==='hall'){t.innerHTML=top+`<button class="hot" data-mkboard aria-label="公布欄" title="公布欄" style="left:54%;top:22%;width:23%;height:28%"></button><button class="fnpc" data-mkchen style="left:15%;top:24%;width:15%" aria-label="陳大哥">${npc2Pic('chen','n')}<span>陳大哥</span></button><div class="spanel"><span>點公布欄看市集公告；點陳大哥申請攤位執照。</span><button data-mkboard>📋 公布欄</button><button class="pri" data-mkchen>💬 陳大哥</button></div>`;return}
 const F=S.fm,M=F.mk&&F.mk.d===fDay()?F.mk:null,G=mkGoal(),st=F.stall===2;
 let h=top+(st?`<img class="mkstall2" src="farm/canopy.webp" alt="">`:'')+(F.big?`<div class="mksgn"><img src="farm/board.webp" alt=""><b>OPEN<br>${itemPic('0_1','fcpi')}</b></div>`:'');
 if(M&&M.items){const ks=Object.keys(M.items).filter(k=>M.items[k]>0);h+=`<div class="mktable${ks.length>6?' m8':''}">${ks.map(k=>`<span class="mkit">${itemPic(k,'fcpi')}<em>${tLbl(fKt(k))==='★1'?'':tLbl(fKt(k))+' '}×${M.items[k]}</em></span>`).join('')}</div>`;if(M.cur)h+=`<div class="mkcust">${M.cur.full?npc2Full(M.cur.id):`<span class="mkbust">${mkCustPool().find(x=>x.id===M.cur.id).pic('n')}</span>`}</div>`}
 let pan='';
 if(!fWkend()&&!(M&&!M.closed))pan=`<span>市集只在<b>週六、週日</b>開。平日可以先種田、把作物升級，週末再來擺攤！本季業績 <b class="num">${G.v}</b>／${MK_GOAL} 枚</span><button data-mkboard>📋 規則</button>`;
 else if(!F.lic)pan=`<span>要先到<b>鎮公所</b>申請攤位執照（${MK_LIC} 枚金幣），才能擺攤。</span><button class="pri" data-fplace="hall">🏛️ 去鎮公所</button>`;
 else if(!M)pan=`<span>今天還沒擺攤。攤位費 ${MK_FEE} 枚，最多擺 ${mkSlots()} 種作物，會有 ${mkMax()} 位客人上門。</span><button class="pri" data-mksetup>🧺 開始擺攤</button>`;
 else if(M.closed)pan=`<span>今天已經收攤了：賣出 <b>${M.sold}</b> 份，賺了 <b class="num">${M.coins}</b> 枚。本季業績 <b class="num">${G.v}</b>／${MK_GOAL}。明天${fWkend(fDay()+1)?'還可以再來！':'是平日，下個週末見！'}</span>`;
 else pan=`<span>客人 ${M.n}／${M.max}・賣出 ${M.sold} 份・賺了 <b class="num">${M.coins}</b> 枚</span>${M.cur?'<button class="pri" data-mkq>💬 跟客人交易</button>':'<button class="pri" data-mknext>🙋 下一位客人</button>'}<button data-mkend>收攤</button>`;
 t.innerHTML=h+`<div class="spanel">${pan}</div>`}
// ---- 鎮公所 ----
function mkBoard(){const G=mkGoal(),F=S.fm;openOv(`<h2>📋 鎮公所公布欄</h2><div class="fletter"><p><b>Weekend Market</b></p><p>The market is open every Saturday and Sunday. Bring your fresh vegetables and meet the people in our town!</p></div><ul class="fhelp"><li>擺攤要先有<b>攤位執照</b>（${MK_LIC} 枚，申請一次就好）。</li><li>每次擺攤付<b>攤位費 ${MK_FEE} 枚</b>，週六、週日各能擺一次。</li><li>客人會用英文說要買什麼。成交前客人會跟你聊天，<b>答對題目</b>才會買。</li><li>市集價比出貨箱高，星等越高越值錢。</li><li>本季銷售目標：<b class="num">${G.v}</b>／${MK_GOAL} 枚${F.stall===2?'（已升級遮陽棚攤位 ✅）':'。達成就升級成有遮陽棚的攤位，客人變多！'}</li><li>${F.big?'大攤位 ✅：可以擺 8 種作物，多 2 位客人。':'到木工坊請大山師傅做<b>大攤位</b>，就能擺 8 種作物，還會多 2 位客人。'}</li><li>收攤時沒賣完的作物會放回背包。</li></ul><div class="row"><button class="pri" data-close>知道了</button></div>`)}
function mkChen(){const F=S.fm;if(F.lic)return openOv(`<div class="npcov"><div class="npcp">${npc2Pic('chen','h')}</div><div><h2>陳大哥</h2><div class="bubble">Hey there! You already have a stall license. See you at the market on the weekend!<br><small>（你已經有攤位執照了，週末市集見！）</small></div></div></div><div class="row"><button data-close>關閉</button>${fWkend()?'<button class="pri" data-fplace="market">去市集</button>':''}</div>`);
 openOv(`<div class="npcov"><div class="npcp">${npc2Pic('chen','n')}</div><div><h2>陳大哥（市集管理員）</h2><div class="bubble">Hi! Do you want a stall at the weekend market? A stall license costs ${MK_LIC} coins. You only need to buy it once.<br><small>（想在週末市集擺攤嗎？攤位執照 ${MK_LIC} 枚金幣，只要買一次。）</small></div><p class="sub">你有 <span class="gi">${gemSVG()}</span> <b class="num">${S.gems}</b> 枚</p></div></div><div class="row"><button data-close>下次再說</button><button class="pri" data-mklic ${S.gems<MK_LIC?'disabled':''}>申請執照（${MK_LIC} 枚）</button></div>`)}
function mkLicense(){const F=S.fm;if(F.lic||S.gems<MK_LIC)return;S.gems-=MK_LIC;F.lic=1;save();renderTop();openOv(`<div class="npcov"><div class="npcp">${npc2Pic('chen','h')}</div><div><h2>🎉 拿到攤位執照了！</h2><div class="bubble">Congratulations! Here is your stall license. Come to the market on Saturday or Sunday!</div><p>週六、週日到小鎮的「🧺 市集」就能擺攤。</p></div></div><div class="row"><button class="pri" data-close>太好了</button></div>`)}
// ---- 擺攤 ----
function mkSetup(){const F=S.fm,ks=fSort(F.bag);if(!ks.length)return openOv(`<h2>🧺 沒有作物可以賣</h2><p>背包裡還沒有作物，先去農場或果園收成吧！</p><div class="row"><button data-close>關閉</button><button class="pri" data-go="farm">去農場</button></div>`);
 if(S.gems<MK_FEE)return toast('攤位費不夠，去學校答題賺金幣吧！');
 openOv(`<h2>🧺 要擺哪些作物？</h2><p class="sub">最多選 ${mkSlots()} 種，選中的整疊都會擺上攤位。攤位費 ${MK_FEE} 枚。</p><div class="grid">${ks.map(k=>`<button class="card mkpick" data-mkpick="${k}">${itemPic(k)}<b>${fName(k)}</b><small class="num">x${F.bag[k]}・每個 ${mkPrice(k)} 枚</small></button>`).join('')}</div><p class="sub" id="mkcnt">已選 0／${mkSlots()} 種</p><div class="row"><button data-close>取消</button><button class="pri" data-mkopen>付攤位費，開始擺攤</button></div>`)}
function mkPickCount(){const on=[...document.querySelectorAll('[data-mkpick].on')];if(on.length>mkSlots()){on[on.length-1].classList.remove('on');toast(`最多 ${mkSlots()} 種`)}$('#mkcnt').textContent=`已選 ${Math.min(on.length,mkSlots())}／${mkSlots()} 種`}
function mkStart(){const F=S.fm,ks=[...document.querySelectorAll('[data-mkpick].on')].map(b=>b.dataset.mkpick).slice(0,mkSlots());if(!ks.length)return toast('先選要擺的作物');if(S.gems<MK_FEE)return toast('攤位費不夠');
 S.gems-=MK_FEE;const items={};ks.forEach(k=>{items[k]=F.bag[k];delete F.bag[k]});F.mk={d:fDay(),items,n:0,max:mkMax(),sold:0,coins:0,cur:null};save();renderTop();closeOv();toast('擺好攤了！客人要來囉');mkScene('market')}
function mkCustomer(){const M=S.fm.mk,ks=Object.keys(M.items).filter(k=>M.items[k]>0);if(!ks.length||M.n>=M.max)return mkClose();
 const pool=mkCustPool(),c=pool[Math.random()*pool.length|0],k=ks[Math.random()*ks.length|0],q=1+Math.min(M.items[k]-1,Math.random()*3|0),C=CROPS[fKc(k)],w=CPL[C[0]][q>1?1:0],n=NUMW[q]||q;
 const L=[`Hi! I want ${n} ${w}, please.`,`Could I have ${n} ${w}?`,`I'd like ${n} ${w}. They look so fresh!`,`${n[0].toUpperCase()+n.slice(1)} ${w}, please. My family loves them.`,`Good morning! Can I buy ${n} ${w}?`];
 M.cur={id:c.id,full:c.full||0,k,q,line:L[Math.random()*L.length|0]};M.n++;save();mkScene('market');mkAskIntro()}
function mkAskIntro(){const M=S.fm.mk,c=M.cur,p=mkCustPool().find(x=>x.id===c.id);openOv(`<div class="npcov"><div class="npcp">${p.pic('n')}</div><div><h2>${p.name}</h2><div class="bubble en" style="font-size:18px">${esc(c.line)}</div><p class="sub">${itemPic(c.k,'fcpi sm')} ${fName(c.k)} ×${c.q}・可以賺 <b class="num">${mkPrice(c.k)*c.q}</b> 枚</p><p>成交前，${p.name}想先跟你聊一聊。答對就成交！</p></div></div><div class="row"><button data-mkback>等一下</button><button class="pri" data-mkq>好，來聊聊</button></div>`)}
// 題目：對話填空、對話理解、單字
function mkDlgSet(){return curLv()<=2?'jh':'sh'}
function mkMakeQ(){const set=mkDlgSet(),r=Math.random();
 if(r<.4){const items=[];DFL[set].groups.forEach(g=>g[1].forEach(u=>u.items.forEach(it=>items.push(it))));const it=deck('mkf_'+set,items,1)[0];return {type:'fill',it,ans:it.o[0],ops:shuf(it.o),x:it.x}}
 if(r<.7){const qs=[];DLG[set].groups.forEach(g=>g[1].forEach(u=>u.qs.forEach(q=>qs.push([u,q]))));const [u,q]=deck('mkd_'+set,qs,1)[0];return {type:'dlg',u,q:q[0],ans:q[1][0],ops:shuf(q[1]),x:q[2]}}
 const v=fMakeQ(curLv());return {type:'word',v,ans:v.w,ops:v.ops}}
function mkAsk(){const M=S.fm.mk;if(!M||!M.cur)return;const c=M.cur,p=mkCustPool().find(x=>x.id===c.id),Q2=MKF={q:mkMakeQ(),lock:false};const q=Q2.q;let body='';
 if(q.type==='fill')body=fillBox(q.it,false)+`<div class="q" style="font-size:16px">選出最適合填入空格的那句話：</div><div class="opts mkop">${q.ops.map((o,i)=>`<button class="en" data-mka="${i}">${esc(o)}</button>`).join('')}</div>`;
 else if(q.type==='dlg')body=`<p class="sub">${p.name}：「我昨天聽到一段對話……你聽聽看？」</p>${dlgBox(q.u.id,false)}<div class="q en" style="font-size:18px">${esc(q.q)}</div><div class="opts mkop">${q.ops.map((o,i)=>`<button class="en" data-mka="${i}">${esc(o)}</button>`).join('')}</div>`;
 else body=`<p class="sub">${p.name}：「考考你一個英文單字！」</p><div class="q" style="text-align:center;font-size:${q.v.m==='e2z'?'30px':'26px'}">${q.v.m==='e2z'?esc(q.v.w.disp||q.v.w.en):esc(q.v.w.zh)}</div><div class="opts">${q.ops.map((v,i)=>`<button data-mka="${i}">${q.v.m==='e2z'?esc(v.zh):esc(v.disp||v.en)}</button>`).join('')}</div>`;
 openOv(`<div class="fqh"><span class="mkqp">${p.pic('n')}</span><div><h2>💬 跟${p.name}聊天</h2><p class="sub">答對就賣出 ${fName(c.k)} ×${c.q}（${mkPrice(c.k)*c.q} 枚）</p></div></div>${body}<div id="mkr" style="min-height:24px;margin-top:8px"></div><div class="row"><button class="hide" id="mknx" data-mkback>回到攤位</button></div>`)}
document.addEventListener('click',e=>{const a=e.target.closest('[data-mka]');if(!a||!MKF||MKF.lock)return;MKF.lock=true;const F=S.fm,M=F.mk,c=M.cur,q=MKF.q,i=+a.dataset.mka,ok=q.ops[i]===q.ans,p=mkCustPool().find(x=>x.id===c.id);F.qa[ok?0:1]++;
 $('#box').querySelectorAll('[data-mka]').forEach((b,j)=>{if(q.ops[j]===q.ans)b.classList.add('ok');else if(j===i)b.classList.add('bad');b.disabled=true});
 let msg='';if(ok){const got=mkPrice(c.k)*c.q;M.items[c.k]-=c.q;M.sold+=c.q;M.coins+=got;mkGoal().v+=got;award(got);S.cnt=S.cnt||{};S.cnt.mksold=(S.cnt.mksold||0)+c.q;msg=`<span style="color:var(--good)">✔ 答對了！</span> ${p.name}：<span class="en">"Thank you! These look great."</span> 得到 <b class="num">${got}</b> 枚金幣！`;
  const G=mkGoal();if(F.stall!==2&&G.v>=MK_GOAL){F.stall=2;msg+=`<br>🎉 達成本季銷售目標！陳大哥幫你把攤位升級成<b>遮陽棚攤位</b>，以後每次會有 ${mkMax()} 位客人！`}}
 else msg=`<span style="color:var(--bad)">✘ 正確答案：<span class="en">${esc(q.type==='word'?(q.v.m==='e2z'?q.ans.zh:(q.ans.disp||q.ans.en)):q.ans)}</span></span> ${p.name}：<span class="en">"Hmm, maybe next time."</span>`;
 if(q.x)msg+=`<div class="sub" style="margin-top:4px">💡 ${esc(q.x)}</div>`;
 M.cur=null;save();$('#mkr').innerHTML=msg;const nx=$('#mknx');nx.classList.remove('hide');nx.classList.add('pri');nx.textContent=M.n>=M.max||!Object.values(M.items).some(v=>v>0)?'收攤看成績':'回到攤位';MKF=null});
function mkClose(){const F=S.fm,M=F.mk;if(!M)return;for(const k in M.items)if(M.items[k]>0)F.bag[k]=(F.bag[k]||0)+M.items[k];M.items={};M.closed=1;M.cur=null;save();const G=mkGoal();
 openOv(`<div class="npcov"><div class="npcp">${npc2Pic('chen','h')}</div><div><h2>🧺 收攤了！</h2><p>今天來了 ${M.n} 位客人，賣出 <b>${M.sold}</b> 份作物，賺了 <b class="num">${M.coins}</b> 枚金幣。</p><p>本季業績：<b class="num">${G.v}</b>／${MK_GOAL} 枚${F.stall===2?'（遮陽棚攤位 ✅）':''}</p><p class="sub">沒賣完的作物已經放回背包。</p></div></div><div class="row"><button class="pri" data-close>好</button></div>`);mkScene('market')}
function fmTownCards(){if(!S.fm)return;const c=$('#view .towncards');if(!c)return;c.insertAdjacentHTML('afterbegin',`<button data-fplace="market"><i>🧺</i><div><b>週末市集${fWkend()?'（開市中）':''}</b><span>週六、週日擺攤，跟客人聊天把作物賣掉</span></div></button><button data-fplace="hall"><i>🏛️</i><div><b>鎮公所</b><span>看市集公告、申請攤位執照</span></div></button><button data-orch><i>🍎</i><div><b>果園${orRipe()?'（可採收）':''}</b><span>種果樹，四季採不同的水果</span></div></button><button data-river><i>🎣</i><div><b>河邊釣魚</b><span>每個季節有不同的魚，冬天有傳說魚</span></div></button>${Object.keys(SHP).map(k=>`<button data-sh="${k}"><i>${SHP[k][0]}</i><div><b>${SHP[k][1]}</b><span>${SHP[k][2]}</span></div></button>`).join('')}<button data-libr><i>📚</i><div><b>圖書館</b><span>每天一篇英文短文，裡面還有博物館</span></div></button><button data-stn><i>🚉</i><div><b>車站</b><span>讀英文時刻表幫助旅客，收集明信片</span></div></button><button data-fklist><i>👥</i><div><b>鎮上的居民</b><span>每天聊天、送作物，提升好感度</span></div></button>`)}
