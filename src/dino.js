/* ===== 遠古之卵、玻璃屋、小恐龍 =====
   博物館捐滿 15 件 → 館長寄信送蛋（dnGift；已經達標的學生打開遊戲就會收到），頂樓玻璃屋（6 號房）單獨開放。
   答對 10 題＝1 道裂痕，一天最多 1 道，5 道後到玻璃屋點蛋孵化，學生自己取名。
   存檔 S.dn={s:{來源:日期}, e:{c:裂痕,n:今天累積的題數,d:上次裂開的日期,b:上次看到的總答對數,k:孵出哪一款}, l:[{k,n:名字,b:親近度0–100,d:生日,t:今天日期,p:今天摸幾次,f:今天餵幾次,r:讀過小檔案}], rm:還沒擴建時的玻璃屋}
   要加新恐龍：在 DNK 加一筆＋一張 dino/代號.webp（8 個動作，dev/tools/cut_dino.py）。要加新的蛋：呼叫 dnEgg('來源代號')，每個來源只給一次。 */
const DNK={
tri:['三角龍','Triceratops',"The name Triceratops means \"three-horned face.\" It had two long horns above its eyes and a short one on its nose. It cut tough plants with its strong beak. An adult was about as heavy as an elephant, or even heavier.","三角龍的名字意思是「有三支角的臉」。牠的眼睛上方有兩支長角，鼻子上有一支短角。牠用有力的喙切斷堅韌的植物。成年的三角龍大約和大象一樣重，甚至更重。",
 [["What does the name Triceratops mean?",["Three-horned face","Three big feet","King of the plants"]],["Where was the short horn?",["On its nose","On its tail","Above its eyes"]],["What did it use to cut plants?",["Its beak","Its horns","Its tail"]]]],
long:['長頸龍','Sauropod',"Dinosaurs with very long necks are called sauropods. Some of them were the biggest animals that ever walked on land. A long neck helped them reach many leaves without moving their heavy bodies. Their eggs were small, so the babies had a lot of growing to do!","脖子很長的恐龍叫做蜥腳類。其中有些是陸地上走過最大的動物。長脖子讓牠們不用移動沉重的身體，就能吃到很多葉子。牠們的蛋不大，所以寶寶還要長大很多很多！",
 [["What are dinosaurs with very long necks called?",["Sauropods","Fossils","Meat-eaters"]],["How did a long neck help them?",["They could reach many leaves","They could swim faster","They could hide in caves"]],["Why did the babies have a lot of growing to do?",["Their eggs were small","They slept all day","They had no parents"]]]],
steg:['劍龍','Stegosaurus',"Stegosaurus had two rows of large plates along its back. Scientists think the plates helped it show off or control its body temperature. The sharp spikes on its tail kept it safe from hungry meat-eaters. It walked on four legs and ate low plants.","劍龍的背上有兩排大大的骨板。科學家認為，骨板可以用來展示自己，或是調節體溫。尾巴上的尖刺讓牠不怕飢餓的肉食恐龍。牠用四隻腳走路，吃低矮的植物。",
 [["What did Stegosaurus have along its back?",["Two rows of plates","A pair of wings","Thick white hair"]],["What kept it safe from meat-eaters?",["The spikes on its tail","The color of its skin","Its loud voice"]],["What did it eat?",["Low plants","Small fish","Other dinosaurs"]]]]};
const DNQ=10,DNC=5,DNMU=15,DNPAT=5,DNFD=3; // 幾題 1 道裂痕、幾道孵化、博物館幾件、每天摸摸和餵食各算幾次
const dnNew=()=>S.dn=S.dn||{s:{},l:[]},dnTot=()=>okN()+(S.fm?S.fm.qa[0]:0),dnLeft=()=>Object.keys(DNK).filter(k=>!S.dn.l.some(x=>x.k===k));
const dnSpr=(k,f,cls='')=>`<i class="dns ${cls}" style="background-image:url(dino/${k}.webp?v=1);--f:${f}"></i>`,dnEggP=(f,cls='')=>`<i class="dne ${cls}" style="--f:${f}"></i>`,dnH=x=>Math.min(10,Math.floor((x.b||0)/10));
function dnEgg(src){const D=dnNew();if(D.s[src]||D.e||!dnLeft().length)return false;D.s[src]=fDay();D.e={c:0,n:0,d:0,b:dnTot()};
 const r=S.rooms[6];if(r){if(r.name===ROOMDEF[6][0])r.name='遠古玻璃屋'}else if(!D.rm)D.rm=Object.assign(mkRoom(6),{name:'遠古玻璃屋'});save();return true}
// 農場、礦坑等題目記在 S.fm.qa，學校題目記在 S.rec，用總數的差算；其他地方（委託、怪獸、複習、魔王塔、單元測驗）答對時呼叫 dnHit()
function dnHit(){if(S&&S.dn&&S.dn.e)S.dn.e.b--}
function dnSync(){const e=S&&S.dn&&S.dn.e;if(!e)return;const t=dnTot(),g=Math.max(0,t-e.b);if(t===e.b)return;e.b=t;if(!g||e.c>=DNC||e.d===fDay())return save();
 e.n+=g;if(e.n>=DNQ){e.c++;e.n=0;e.d=fDay();toast(e.c>=DNC?'恐龍蛋在搖晃！快去頂樓玻璃屋看看':`恐龍蛋多了 1 道裂痕（${e.c}／${DNC}）`);dnDraw()}save()}
const dnBusy=()=>!S||!S.student||!S.fm||PL||W||MN||FI||FVG||Q||$('#cover')||!$('#ov').classList.contains('hide')||!['room','house','town'].includes(tab);
function dnGift(){if(dnBusy()||(S.dn&&S.dn.s.mu)||muN()<DNMU||!dnEgg('mu'))return;renderAll();
 openOv(`<h2><img class="ic" src="icon/mail.webp" alt="">博物館館長寄來一封信</h2><div class="dnlt">${dnEggP(0,'big')}<div class="fletter"><p>Dear ${esc(S.student)},</p><p>Thank you for giving ${muN()} treasures to our museum. Last night, we found something amazing behind the fossils. It is an egg, and it is still warm!</p><p>We think it needs a quiet home with a lot of sunlight, so we put it in the glass house on your roof. The egg loves to learn. Every time you answer ten questions correctly, it will move a little.</p><p>Please take good care of it.</p></div></div><details class="dtold"><summary>看中文</summary><div class="fletter"><p>謝謝你捐了 ${muN()} 件寶物給博物館。昨天晚上，我們在化石後面發現了一個驚人的東西：一顆蛋，而且還是溫的！</p><p>我們認為它需要一個安靜、陽光充足的家，所以把它放在你家頂樓的玻璃屋。這顆蛋很喜歡學習，你每答對 10 題，它就會動一下。</p><p>請好好照顧它。</p></div></details><p class="sub">頂樓的「${esc(RM(6).name)}」開放了！不用擴建就能進去。</p><div class="row"><button data-close>等一下再去</button><button class="pri" data-dngo>去玻璃屋</button></div>`)}
function dnGo(){closeOv();S.ri=6;save();setTab('room');renderAll()}
setInterval(()=>{if(S&&S.student){dnSync();dnGift()}},1500);
// ---- 玻璃屋裡的蛋和恐龍 ----
var DNP={}; // 恐龍的位置（不存檔）
const dnOkXY=(x,y)=>!(x>60&&y<80)&&!(S.dn.e&&Math.abs(x-50)<17&&Math.abs(y-80)<9);
const dnSpot=i=>{let a;for(let n=0;n<20;n++){a={x:22+Math.random()*56,y:73+Math.random()*22};if(dnOkXY(a.x,a.y)&&!S.dn.l.some((_,j)=>j!==i&&DNP[j]&&Math.abs(DNP[j].x-a.x)<16&&Math.abs(DNP[j].y-a.y)<10))break}return a};
function dnDraw(){room.querySelectorAll('.dnr').forEach(e=>e.remove());if(!S||!S.dn||S.ri!==6||deco)return;const D=S.dn,add=(h,x,y,cls,at,lb)=>{const b=document.createElement('button');b.className='dnr '+cls;b.style.cssText=`left:${x}%;top:${y}%;z-index:${Math.round(y*4)+1}`;b.setAttribute(at[0],at[1]);b.setAttribute('aria-label',lb);b.innerHTML=h;STF().appendChild(b);return b};
 if(D.e)add(dnEggP(Math.min(4,D.e.c),D.e.c>=DNC?'rock':''),50,80,'eg',['data-dnegg',''],'恐龍蛋');
 D.l.forEach((x,i)=>{const p=DNP[i]=DNP[i]||Object.assign(dnSpot(i),{f:0,fl:Math.random()<.5});p.f=p.f===1?0:p.f;const b=add(`${dnSpr(x.k,p.f,p.fl?'fl':'')}<span>${esc(x.n)}</span>`,p.x,p.y,'di',['data-dndi',i],x.n);p.el=b})}
function dnWalk(){if(!S||!S.dn||S.ri!==6||deco||tab!=='room')return;S.dn.l.forEach((x,i)=>{const p=DNP[i],b=p&&p.el;if(!b||!b.isConnected||Date.now()<(p.w||0))return;const s=b.querySelector('.dns'),r=Math.random(),pose=(f,ms)=>{p.f=f;s.classList.remove('wk');s.style.setProperty('--f',f);p.w=Date.now()+ms};
 if(r<.18)return pose(4,9000+Math.random()*6000);if(r<.4)return pose(3,4000+Math.random()*3000);if(r<.5){pose(5,900);return void setTimeout(()=>{if(b.isConnected&&p.f===5)pose(0,1500)},900)}
 const to=dnSpot(i),ms=Math.max(1200,Math.hypot(to.x-p.x,to.y-p.y)*95);p.fl=to.x<p.x;s.classList.toggle('fl',p.fl);p.f=1;s.classList.add('wk');b.style.transition=`left ${ms}ms linear,top ${ms}ms linear`;p.x=to.x;p.y=to.y;b.style.left=to.x+'%';b.style.top=to.y+'%';b.style.zIndex=Math.round(to.y*4)+1;p.w=Date.now()+ms+800;
 setTimeout(()=>{if(b.isConnected&&p.f===1)pose(0,800)},ms)})}
setInterval(dnWalk,1000);
// ---- 蛋 ----
function dnEggOv(){dnSync();const e=S.dn.e;if(!e)return;const rdy=e.c>=DNC,td=e.d===fDay();
 openOv(`<h2>遠古之卵</h2><div style="text-align:center">${dnEggP(Math.min(4,e.c),'big'+(rdy?' rock':''))}</div><p>裂痕 <b class="num">${e.c}</b>／${DNC}</p>${rdy?'<p>蛋殼裡面有聲音！牠準備好要出來了。</p>':td?'<p>今天已經多了 1 道裂痕，讓它休息一下，明天再繼續。</p>':`<p>再答對 <b class="num">${DNQ-e.n}</b> 題，就會多 1 道裂痕。</p><div class="bar"><i style="width:${e.n/DNQ*100}%;background:var(--good)"></i></div>`}<p class="sub">學校、農場、小鎮，任何題目答對都算，每天最多 1 道裂痕。</p><div class="row"><button ${rdy?'':'class="pri" '}data-close>關閉</button>${rdy?'<button class="pri" data-dnhatch>幫牠破殼！</button>':''}</div>`)}
function dnHatch(){const e=S.dn.e;if(!e||e.c<DNC)return;if(!DNK[e.k]||S.dn.l.some(x=>x.k===e.k)){const L=dnLeft();e.k=L[Math.random()*L.length|0];save()}const K=DNK[e.k];
 openOv(`<h2><img class="ic" src="icon/party.webp" alt="">孵出來了！</h2><div class="dnhat">${dnEggP(5,'big')}${dnSpr(e.k,5,'big')}</div><p style="text-align:center">是一隻<b>${K[0]}寶寶</b>！<span class="en">${K[1]}</span></p><form id="dnf"><label for="dnn">幫牠取個名字</label><input id="dnn" maxlength="10" autocomplete="off" placeholder="名字（最多 10 個字）"><div class="fb" id="dnw" role="alert"></div><div class="row"><button class="pri" type="submit">就叫這個名字</button></div></form>`)}
function dnName(i,v){if(!v){$('#dnw').textContent='請先輸入名字';$('#dnn').focus();return}const D=S.dn;if(i!=null){D.l[i].n=v;save();dnDraw();return dnOv(i)}
 const e=D.e;if(!e||e.c<DNC||!e.k)return;D.l.push({k:e.k,n:v,b:10,d:fDay()});delete D.e;save();renderAll();dnOv(D.l.length-1);toast(`${v}住進${RM(6).name}了！`)}
// ---- 小恐龍 ----
const dnDay=x=>{if(x.t!==fDay()){x.t=fDay();x.p=0;x.f=0}return x},dnCab=()=>S.fm?['1','2','3','g'].map(t=>'0_'+t).find(k=>S.fm.bag[k]>0):0;
function dnUp(x,n){x.b=Math.min(100,(x.b||0)+n);save()}
function dnOv(i,f=0,msg=''){const x=S.dn&&S.dn.l[i];if(!x)return;dnDay(x);const K=DNK[x.k],c=dnCab();
 openOv(`<h2>${esc(x.n)}</h2><div class="dncard"><div class="dnpic">${dnSpr(x.k,f,'big')}</div><div><p><b>${K[0]}寶寶</b> <span class="en">${K[1]}</span></p><p class="dnhs" aria-label="親近度 ${dnH(x)} 顆心">${'<img class="ic" src="icon/heart.webp" alt="">'.repeat(dnH(x))}${'<img class="ic of" src="icon/heart.webp" alt="">'.repeat(10-dnH(x))}</p><p class="sub">一起生活了 ${fDay()-x.d+1} 天。小恐龍不會餓，也不會弄髒，有空再來陪牠就好。</p><p class="dnmsg" aria-live="polite">${msg}</p></div></div>
 <div class="row dnb"><button class="pri" data-dnpat="${i}">摸摸頭</button><button data-dnleaf="${i}">採葉子餵牠（答 1 題）</button>${c?`<button data-dncab="${i}">餵自己種的高麗菜（有 ${['1','2','3','g'].reduce((n,t)=>n+(S.fm.bag['0_'+t]||0),0)} 個）</button>`:''}<button data-dnbio="${i}">${x.r?'小檔案':'讀小檔案（英文）'}</button><button data-dnren="${i}">改名字</button><button data-close>關閉</button></div>`)}
function dnPat(i){const x=dnDay(S.dn.l[i]);if(x.p<DNPAT){x.p++;dnUp(x,1)}dnOv(i,7,`${esc(x.n)}瞇起眼睛，好享受！`)}
function dnEat(i,t){const x=dnDay(S.dn.l[i]);if(x.f<DNFD){x.f++;dnUp(x,3)}dnOv(i,6,`${esc(x.n)}大口吃著${t}！`)}
function dnCabF(i){const k=dnCab();if(!k)return dnOv(i);if(!--S.fm.bag[k])delete S.fm.bag[k];dnEat(i,'你種的高麗菜')}
let DNL=null;
function dnLeaf(i){const v=lrnPick();DNL={i,Q:qMk(v,Math.random()<.5?'e':'z')};const q=DNL.Q;openOv(`<h2>採一片葉子</h2><div class="erb2"><div><div class="q ${q.t==='e'?'en':''}">${q.q}</div><p class="sub">${q.lb}</p></div><div>${qOps(q,'data-dna')}<div id="err" aria-live="polite"></div><div class="row" id="erb"><button data-dndi="${i}">返回</button></div></div></div>`)}
function dnAns(j){const B=DNL;if(!B||B.lock)return;B.lock=true;const ok=B.Q.ops[j]===B.Q.ans;qMark(B.Q,j,'data-dna');if(ok){wcAdd(B.Q.v.en);dnHit()}else erAdd(B.Q.v);save();$('#err').innerHTML=`<b style="color:var(--${ok?'good':'bad'})">${ok?'✔ 採到葉子了！':'✘ 答錯了，再採一次吧'}</b>${qEnd(B.Q)}`;$('#erb').innerHTML=`<button data-dndi="${B.i}">返回</button><button class="pri" ${ok?`data-dneat="${B.i}"`:`data-dnleaf="${B.i}"`}>${ok?'餵給牠吃':'再答一題'}</button>`;$('#erb').scrollIntoView({block:'nearest'})}
const dnPaper=k=>`<div class="dnlt">${dnSpr(k,3,'mid')}<div class="fletter"><b>${DNK[k][1].toUpperCase()}</b><p>${esc(DNK[k][2])}</p></div></div>`;
function dnBio(i){const x=S.dn.l[i],K=DNK[x.k];if(x.r)return openOv(`<h2>${K[0]}的小檔案</h2>${dnPaper(x.k)}<p class="sub"><img class="ic" src="icon/bulb.webp" alt="">${esc(K[3])}</p><div class="row"><button class="pri" data-dndi="${i}">返回</button></div>`);
 rqStart({n:3,title:`${K[0]}的小檔案`,paper:dnPaper(x.k),qs:K[4],back:()=>dnOv(i),done:ok=>{if(ok<3)return openOv(`<h2>答對 ${ok}／3 題</h2><p>三題都答對，就能更了解${esc(x.n)}。</p><div class="row"><button data-dndi="${i}">返回</button><button class="pri" data-dnbio="${i}">再讀一次</button></div>`);x.r=1;dnUp(x,10);dnBio(i);toast(`更了解${x.n}了！親近度增加 1 顆心`)}})}
function dnRen(i){openOv(`<h2>改名字</h2><form id="dnf" data-i="${i}"><label for="dnn">新的名字</label><input id="dnn" maxlength="10" autocomplete="off" value="${esc(S.dn.l[i].n)}"><div class="fb" id="dnw" role="alert"></div><div class="row"><button type="button" data-dndi="${i}">返回</button><button class="pri" type="submit">確定</button></div></form>`)}
document.addEventListener('submit',e=>{if(e.target.id!=='dnf')return;e.preventDefault();const i=e.target.dataset.i;dnName(i==null?null:+i,$('#dnn').value.trim())});
document.addEventListener('click',e=>{if(!S||!S.dn)return;const g=s=>e.target.closest(`[data-${s}]`);let b;if(g('dngo'))return dnGo();if(g('dnegg'))return dnEggOv();if(g('dnhatch'))return dnHatch();if(b=g('dna'))return dnAns(+b.dataset.dna);
 for(const [k,f] of [['dndi',dnOv],['dnpat',dnPat],['dnleaf',dnLeaf],['dncab',dnCabF],['dneat',i=>{if(DNL&&DNL.lock){DNL=null;dnEat(i,'葉子')}}],['dnbio',dnBio],['dnren',dnRen]])if(b=g(k))return f(+b.dataset[k])});
// 我的家總覽裡的小圖
function dnMini(X,Y,W,H){const D=S.dn;if(!D)return'';const im=(src,f,n,cw,ch,x,w)=>`<svg x="${x-w/2}" y="${Y+H-w*ch/cw-4}" width="${w}" height="${w*ch/cw}" viewBox="${f*cw} 0 ${cw} ${ch}"><image href="dino/${src}.webp?v=1" width="${cw*n}" height="${ch}"/></svg>`;
 return (D.e?im('egg',Math.min(4,D.e.c),6,320,300,X+W*.5,84):'')+D.l.map((x,i)=>im(x.k,0,8,400,380,X+W*[.32,.68,.82][i%3],100)).join('')}
