/* ===== 圖書館、博物館的解鎖獎勵（遠古之卵更新） =====
   存檔：S.rl={g:{代號:拿到的日期},w:上次打開遠古寶箱的星期,n:打開過幾個,f:沒全對的小獎勵給過的星期}
   要加新獎勵：在 RWD 加一筆就好，已經達標的玩家會自動補發。
   RWD：[代號,來源 lb 圖書館篇數／mu 博物館件數,要幾個,中文,英文,圖,說明,怎麼給] */
const rlImg=(k,c='rlp')=>`<img class="${c}" src="relic/${k}.webp" alt="">`,rlInv=id=>()=>{S.inv[id]=(S.inv[id]||0)+1},rlOwn=id=>()=>{S.own[id]=1},rlSeed=c=>()=>{const F=S.fm,k=fK(c,1);F.seeds[k]=(F.seeds[k]||0)+3};
const RWD=[
['sun','lb',3,'向日葵種子','sunflower seeds',()=>cropPic(12,0,'fcpi'),'夏天的新作物。先送你 3 包，之後夏天可以到種子店買。',rlSeed(12)],
['lamp','lb',5,'閱讀小夜燈','reading lamp',()=>rlImg('lamp1'),'從背包放進房間，點一下就能開燈、關燈。',rlInv('rl_lamp')],
['night','lb',6,'夜釣圖鑑','night fishing guide',()=>`<img class="rlp" src="fish/moon.webp" alt="">`,'晚上 6 點到 12 點到河邊釣魚，有機會釣到月光魚。',()=>{}],
['bean','lb',8,'懶骨頭閱讀椅','reading beanbag',()=>rlImg('bean'),'從背包放進房間，貓咪和狗狗會窩上去睡覺。',rlInv('rl_bean')],
['pepper','lb',10,'龍焰辣椒種子','dragon pepper seeds',()=>cropPic(13,0,'fcpi'),'秋天的稀有作物，賣的價錢比其他作物都高。先送你 3 包，之後秋天可以到種子店買。',rlSeed(13)],
['case','lb',12,'魔法書櫃','magic bookcase',()=>rlImg('case'),'從背包放進房間，點一下就能重看讀過的文章。',rlInv('rl_case')],
['map1','lb',14,'古代地圖（上半張）','ancient map, top half',()=>rlImg('map1'),'一張很舊的地圖，下半張不見了。',()=>{}],
['gem','mu',3,'礦石燈','crystal lamp',()=>rlImg('gem'),'會發光的水晶，從背包放進房間。',rlInv('rl_gem')],
['key','mu',5,'古代鑰匙','ancient key',()=>rlImg('key'),'每個星期可以打開 1 個遠古寶箱。',()=>{}],
['hat','mu',7,'考古學家帽','explorer hat',()=>'<img class="rlp" src="wear/digger.webp" alt="">','長大的貓咪和狗狗都能戴，在房間按「穿搭」。',rlOwn('digger')],
['map2','mu',10,'古代地圖（下半張）','ancient map, bottom half',()=>rlImg('map2'),'一張很舊的地圖，上半張不見了。',()=>{}],
['floor','mu',12,'化石地板','fossil floor',()=>picHTML('sw:fl3'),'在背包的壁紙和地板裡，每個房間都能換上。',rlOwn('fl3')],
['egg','mu',15,'遠古之卵','ancient egg',()=>dnEggP(0),'住在頂樓的玻璃屋裡，答題就會慢慢孵化。',null], // 蛋由 dino.js 的 dnGift 送
['rod','mu',18,'遠古釣竿','ancient fishing rod',()=>rlImg('rod'),'遺跡的地下湖專用，有機會釣到腔棘魚。',()=>{}]];
const rlS=()=>S.rl=S.rl||{g:{}},rlN=k=>k==='lb'?((S.lb||{}).r||[]).length:muN(),rlOn=k=>k==='egg'?!!(S.dn&&S.dn.s&&S.dn.s.mu):!!(S&&S.rl&&S.rl.g[k]);
var rlHr=()=>new Date().getHours();const rlNight=()=>rlOn('night')&&rlHr()>=18; // 月光魚：現實時間晚上 6 點到 12 點，四季都有
const rlNeed=r=>r[1]==='lb'?`讀完 ${r[2]} 篇文章`:`捐出 ${r[2]} 件展品`;
const rlNext=k=>{const n=rlN(k),r=RWD.find(x=>x[1]===k&&x[2]>n);return r?`<p class="rlnx"><img class="ic" src="icon/gift.webp" alt="">再${k==='lb'?'讀':'捐'} <b class="num">${r[2]-n}</b> ${k==='lb'?'篇':'件'}，會得到新的獎勵！</p>`:''};
// 達標就送，一次列出全部；程式更新前就達標的也會補發
function rlGift(){if(dnBusy())return;const L=RWD.filter(r=>r[7]&&!rlOn(r[0])&&rlN(r[1])>=r[2]);if(!L.length)return;const g=rlS().g;L.forEach(r=>{g[r[0]]=fDay();r[7]()});save();renderAll();const m=rlOn('map1')&&rlOn('map2')&&L.some(r=>/^map/.test(r[0]));
 openOv(`<h2><img class="ic" src="icon/party.webp" alt="">得到新的獎勵！</h2><p class="sub">${[['lb','圖書館讀完','篇文章'],['mu','博物館捐出','件展品']].filter(x=>L.some(r=>r[1]===x[0])).map(x=>`${x[1]} ${rlN(x[0])} ${x[2]}`).join('、')}，謝謝你！</p><div class="rlgot">${L.map(r=>`<div class="rlrow"><i>${r[5]()}</i><div><b>${r[3]}</b> <span class="en">${r[4]}</span><small>${r[6]}</small></div></div>`).join('')}</div>${m?rlMap():''}<div class="row"><button data-rlov>遠古收藏</button><button class="pri" data-close>太好了</button></div>`)}
setInterval(()=>{if(S&&S.student)rlGift()},1700);
const rlMap=()=>`<div class="rlmap">${rlImg('map')}<p><b>兩張地圖拼起來了！</b>上面畫著一座失落的遠古遺跡。${(S.rn||{}).o?'石門已經打開了，隨時都能去探險。':'入口就在果園旁邊的山壁下，那裡出現了一道石門！'}</p><button class="pri" data-rnmap>去小鎮地圖</button></div>`;
const rlChest=()=>rlOn('key')&&rlS().w!==poWk();
function rlOv(){const m1=rlOn('map1'),m2=rlOn('map2'),n=RWD.filter(r=>rlOn(r[0])).length;
 openOv(`<h2>${rlImg('key','ic')}遠古收藏 ${n}／${RWD.length}</h2>${rlOn('key')?`<div class="rlch">${rlImg('box0')}<div><b>遠古寶箱</b><small>${rlChest()?'這個星期的寶箱還沒打開。答對 3 題，鑰匙就會轉動。':'這個星期已經打開了，下個星期一會出現新的寶箱。'}</small></div>${rlChest()?'<button class="pri" data-rlbox>打開寶箱</button>':''}</div>`:''}${m1&&m2?rlMap():''}${((S.dn||{}).s||{}).mu?rnEggs():''}${[['lb','圖書館','讀過','篇',LBR.length],['mu','博物館','捐出','件',MUK.length]].map(x=>`<h3 class="fh3">${x[1]}・${x[2]} ${rlN(x[0])}／${x[4]} ${x[3]}</h3><div class="grid rlg">${RWD.filter(r=>r[1]===x[0]).map(r=>{const on=rlOn(r[0]);return `<div class="card ${on?'':'muno'}"><div class="pic">${r[5]()}</div><b>${on?r[3]:'？？？'}</b>${on?`<small class="en">${r[4]}</small><small>${r[6]}</small>`:`<small>${rlNeed(r)}</small>`}</div>`}).join('')}</div>`).join('')}<div class="row"><button class="pri" data-close>關閉</button></div>`)}
const rlBtn=()=>S.fm?`<button class="bkbtn rlbt" data-rlov>${rlImg('key','')}<span><b>遠古收藏${rlChest()?' ❗':''}</b><small>圖書館和博物館的獎勵、遠古寶箱</small></span></button>`:'';
// ---- 遠古寶箱：每個星期 1 個，3 題全對才打開；沒打開可以馬上再試 ----
function rlBox(){if(!rlChest())return rlOv();fqStart({n:3,title:'遠古寶箱',sub:f=>`第 ${f.i+1}／3 題・3 題全對就能打開`,pic:rlImg('box0','fqpic'),stopTxt:'先不要開',end:f=>{const s=rlS(),w=poWk();if(f.ok<3){const c=s.f!==w;if(c){s.f=w;award(1)}save();return openOv(`<div style="text-align:center">${rlImg('box0','rlbig')}<h2>答對 ${f.ok}／3 題</h2><p>鑰匙轉了一下，又卡住了。3 題全對才會打開，可以馬上再試一次！</p>${c?'<p class="sub">在箱子旁邊撿到 1 枚金幣。</p>':''}</div><div class="row"><button data-close>先休息</button><button class="pri" data-rlbox>再試一次</button></div>`)}
 s.w=w;s.n=(s.n||0)+1;const c=10+(Math.random()*6|0),L=[rlLoot(),fkRnd()];award(c);save();renderTop();openOv(`<div style="text-align:center">${rlImg('box1','rlbig')}<h2>寶箱打開了！</h2></div><p>得到 <b class="num">${c}</b> 枚金幣，還有：</p>${L.map(x=>`<div class="rwgot"><div class="pic">${x[0]}</div><div><b>${x[1]}</b><br><small>已經放進背包了</small></div></div>`).join('')}<p class="sub">下個星期一會出現新的寶箱。</p><div class="row"><button class="pri" data-close>太好了</button></div>`)}})}
function rlLoot(){const L=[()=>{const cs=CROPS.map((_,i)=>i).filter(i=>CROPS[i][3]===fSeason()&&cropOn(i)),k=fK(cs[Math.random()*cs.length|0],2);S.fm.seeds[k]=(S.fm.seeds[k]||0)+3;return [seedPic(k),`${fName(k)}種子 ×3`]}];
 if(S.mn&&S.mn.pk)[['ag',2],['au',1],['gm',1]].forEach(([k,n])=>L.push(()=>{const o=mnS().ore;o[k]=(o[k]||0)+n;return [mnImg(k,'mnic'),`${ORE[k][0]} ×${n}`]}));
 if(S.fs&&S.fs.rod)L.push(()=>{S.fs.bait=(S.fs.bait||0)+3;return [fiPic('bait'),'香香魚餌 ×3']});return L[Math.random()*L.length|0]()}
// ---- 房間裡的擺飾：小夜燈開關、魔法書櫃 ----
const RLT=/^(rl_lamp|rl_case|flamp)$/;
room.addEventListener('click',e=>{if(deco||PL||!S)return;const t=e.target.closest('.it.rlt'),p=t&&S.placed.find(o=>o.u===+t.dataset.u);if(!p)return;if(p.id==='rl_case')return lbList();p.on=nOn(p)?0:1;save();renderRoom()});
document.addEventListener('click',e=>{if(!S||!S.fm)return;if(e.target.closest('[data-rlov]'))return rlOv();if(e.target.closest('[data-rlbox]'))return rlBox()});
