/* ===== 錯題怪獸 =====
   單字題答錯 → erAdd(字) 變成一隻怪獸（3 滴血）。學校「單字區」的入口（erBtn）→ 對戰，一回合最多 5 隻。
   第 1 滴：看英文選中文；第 2 滴：看中文選英文；最後一滴：句子填空。答對 -1 滴，答錯就補滿。每隻每天最多打 2 下，所以最後一擊一定要隔天（隔一天再想一次，才記得久）。
   打敗 +1 枚，每天最多 10 枚。存檔：S.er={d:日期,m:'每隻 4 個字元',k:打敗總數,n:今天領的金幣}。每隻＝單字編號（pkWords3，36 進位 3 碼）＋狀態 1 碼（第幾個意思*9＋(血量-1)*3＋今天打了幾下），這樣存檔代碼才短。
   程式裡用 erM() 讀成 {單字:血量*10+今天打了幾下}（同一個字的第二個意思是「單字#1」），改完用 erPut() 寫回。
   怪獸最多 60 隻，滿了就放走最久沒碰到的（避免存檔代碼太長）。長相由單字決定，不會變（erPic）。 */
const ERHP=3,ERDAY=2,ERMAX=60,ERCOIN=10,ERN=5;
let ERI=null,ERB=null;
const erIdx=()=>{if(!ERI){ERI=new Map();const N=new Map(pkWords3().map((w,i)=>[w,i]));ALL.forEach(v=>{let n=0;while(ERI.has(n?v.en+'#'+n:v.en))n++;v.ek=n?v.en+'#'+n:v.en;v.ec=N.get(v.en).toString(36).padStart(3,'0');v.et=n;ERI.set(v.ek,v)})}return ERI};
function erM(){erIdx();const o={},L=pkWords3(),m=(S.er||{}).m||'';for(let i=0;i+4<=m.length;i+=4){const w=L[parseInt(m.slice(i,i+3),36)],c=parseInt(m[i+3],36),n=c/9|0,k=n?w+'#'+n:w;if(ERI.has(k))o[k]=((c%9/3|0)+1)*10+c%3}return o}
function erPut(M){const I=erIdx();S.er.m=Object.keys(M).map(k=>{const v=I.get(k),x=M[k];return v.ec+(v.et*9+((x/10|0)-1)*3+x%10).toString(36)}).join('')}
function erS(){const s=S.er=S.er||{};s.m=s.m||'';s.k=s.k||0;const d=fDay();if(s.d!==d){s.d=d;s.n=0;const M=erM();for(const k in M)M[k]=Math.floor(M[k]/10)*10;erPut(M)}return s}
function erAdd(v){if(!S||!S.student||!v||!v.en)return;const I=erIdx(),k=v.ek||(ALL.find(x=>x.en===v.en&&x.zh===v.zh)||{}).ek;if(!k||!I.has(k))return;const s=erS(),M=erM(),first=!s.k&&!s.m,h=(M[k]||0)%10;
 delete M[k];M[k]=ERHP*10+h;const L=Object.keys(M);if(L.length>ERMAX)delete M[L[0]];erPut(M);save();if(first)setTimeout(()=>toast('答錯的單字變成怪獸了！到學校的單字區打敗牠'),900)}
const erList=()=>{erS();const M=erM(),I=erIdx();return Object.keys(M).map(k=>({k,v:I.get(k),hp:Math.floor(M[k]/10),h:M[k]%10}))},erOk=x=>x.h<ERDAY;
// ---- 怪獸圖（G84，16 隻，dev/tools/cut_monster.py 切到 monster/）；同一個字永遠是同一隻；m='x'＝被打敗 ----
const erNo=k=>{let h=7;for(const c of k)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return ((h^h>>>13)>>>0)%16};
const erPic=(k,m)=>`<span class="erp${m?' '+m:''}"><img src="monster/${erNo(k)}.webp" alt="" width="280" height="280">${m==='x'?'<i>★</i><i>★</i><i>★</i>':''}</span>`,erT='<h2 class="ert"><img src="monster/0.webp" alt=""> 錯題怪獸</h2>';
const erHp=n=>`<span class="erh" role="img" aria-label="剩下 ${n} 滴血">${Array.from({length:ERHP},(_,i)=>`<i class="${i<n?'':'off'}">♥</i>`).join('')}</span>`;
// ---- 入口、名冊 ----
function erBtn(){const L=erList(),n=L.filter(erOk).length,k=erS().k;return `<button class="lkbtn erbtn" data-er="home">${erPic(L[0]?L[0].k:'monster')}<span>錯題怪獸${n?`<em>${n}</em>`:''}<small>${n?`有 ${n} 隻可以挑戰，答對就能打敗牠`:L.length?'今天都打過了，明天再來最後一擊':k?`目前沒有怪獸，已經打敗 ${k} 隻`:'答錯的單字會變成怪獸，跑到這裡來'}</small></span></button>`}
function erOv(){ERB=null;const s=erS(),L=erList(),n=L.filter(erOk).length;
 openOv(`${erT}<p class="sub">答錯的單字會變成怪獸。每隻有 3 滴血，答對一題少 1 滴，答錯就補滿。每隻一天最多打 2 下，最後一擊要隔天再來。</p>
 <div class="ers"><span>還有 <b class="num">${L.length}</b> 隻</span><span>打敗 <b class="num">${s.k}</b> 隻</span><span>今天金幣 <b class="num">${s.n}</b>／${ERCOIN}</span></div>
 ${L.length?`<div class="row"><button class="pri" data-er="go" ${n?'':'disabled'}><img class="ic" src="icon/battle.webp" alt="">${n?`開始挑戰（${Math.min(n,ERN)} 隻）`:'明天再來'}</button></div><h3 class="fvt">怪獸名冊</h3><div class="erl">${L.map(x=>`<div class="${erOk(x)?'':'rest'}">${erPic(x.k)}<b class="en">${esc(x.v.disp)}</b>${kkSpan(x.v)}<small>${esc(x.v.zh)}</small>${erHp(x.hp)}${erOk(x)?'':'<small class="erz">明天再戰</small>'}<button class="spk" data-say="${esc(x.v.en)}" aria-label="聽 ${esc(x.v.en)} 的發音"><img class="ic" src="icon/sound.webp" alt=""></button></div>`).join('')}</div>`:`<p class="empty">現在沒有怪獸。${s.k?'太厲害了，全部打敗了！':'去練習單字吧，答錯也沒關係，再打敗牠就好。'}</p>`}
 <div class="row"><button data-close>關閉</button></div>`)}
// ---- 對戰 ----
function erGo(){const L=erList().filter(erOk).slice(0,ERN);if(!L.length)return erOv();ERB={L:shuf(L),i:0,win:[],hit:0,coin:0};new Set(L.filter(x=>x.hp===1).map(x=>x.v.o)).forEach(zhLoad);erAsk()}
function erAsk(){const B=ERB,x=B.L[B.i],v=x.v;B.lock=false;let q,lb,s=x.hp===1?ptSent(v):null;
 if(s){B.sn=s;q=`<span class="ersq">${s.q}</span>`;lb='空格要填哪一個字？';B.ans=s.ans;B.ops=s.opts;B.mp=s.mp}
 else{const e=x.hp===ERHP,o=[v],zs=new Set([v.zh]),es=new Set([v.en.toLowerCase()]);B.sn=null;for(const w of shuf(byLv[v.lv])){if(o.length===4)break;if(zs.has(w.zh)||es.has(w.en.toLowerCase())||zhHit(w.zh,v.zh))continue;zs.add(w.zh);es.add(w.en.toLowerCase());o.push(w)}
  q=e?esc(v.disp||v.en):esc(v.zh)+posTag(v);lb=e?'這個字是什麼意思？':'英文是哪一個？';B.ans=e?v.zh:v.en;B.ops=shuf(o).map(w=>e?w.zh:w.en);B.mp=opMap(o)}
 openOv(`${erT}<div class="erb2"><div><p class="sub">第 ${B.i+1}／${B.L.length} 隻</p><div class="erm">${erPic(x.k)}<div id="erhp">${erHp(x.hp)}</div></div><div class="q">${q}</div><p class="sub">${lb}</p></div><div><div class="opts">${B.ops.map((o,i)=>`<button data-era="${i}" class="${x.hp===ERHP?'':'en'}">${esc(o)}</button>`).join('')}</div><div id="err" aria-live="polite"></div><div class="row" id="erb"><button data-er="home">先休息</button></div></div></div>`);$('#box').scrollTop=0}
function erAns(i){const B=ERB;if(!B||B.lock)return;B.lock=true;const s=erS(),M=erM(),x=B.L[B.i],v=x.v,ok=B.ops[i]===B.ans;let msg;
 $('#box').querySelectorAll('[data-era]').forEach((b,j)=>{if(B.ops[j]===B.ans)b.classList.add('ok');else if(j===i)b.classList.add('no');b.disabled=true});opMean('data-era',B.mp);
 delete M[x.k];const hp=ok?x.hp-1:ERHP;
 if(ok){B.hit++;wcAdd(v.en);dnHit();if(hp){M[x.k]=hp*10+x.h+1;msg=`✔ 打中了！還剩 ${hp} 滴血${x.h+1>=ERDAY?'，明天再來':''}`}else{s.k++;B.win.push(x);if(s.n<ERCOIN){s.n++;B.coin++;award(1);msg='<img class="ic" src="icon/party.webp" alt="">打敗了！金幣 +1'}else msg='<img class="ic" src="icon/party.webp" alt="">打敗了！'}}
 else{M[x.k]=ERHP*10+x.h;msg=x.hp<ERHP?'✘ 沒打中，怪獸的血補滿了':'✘ 沒打中，下次再來'}
 erPut(M);save();const m=$('#box .erm');m.classList.add(ok?'hit':'miss');if(ok&&!hp)m.querySelector('.erp').outerHTML=erPic(x.k,'x');$('#erhp').innerHTML=erHp(hp);
 $('#err').innerHTML=`<b style="color:var(--${ok?'good':'bad'})">${msg}</b><p class="erw"><button class="spk" data-say="${esc(v.en)}" aria-label="發音"><img class="ic" src="icon/sound.webp" alt=""></button><b class="en">${esc(v.disp||v.en)}</b> ${kkSpan(v)} ${esc(v.zh)}</p>${B.sn?zhBox(v,B.sn.e):''}`;
 $('#erb').innerHTML=`<button class="pri" data-er="next">${B.i<B.L.length-1?'下一隻':'看結果'}</button>`;$('#erb button').focus({preventScroll:true});$('#erb').scrollIntoView({block:'nearest'})}
function erNext(){const B=ERB;if(!B||!B.lock)return;if(++B.i<B.L.length)return erAsk();ERB=null;const n=erList().filter(erOk).length;renderView();
 openOv(`<h2><img class="ic" src="icon/battle.webp" alt="">這回合結束！</h2><p>打中 <b class="num">${B.hit}</b>／${B.L.length} 下，打敗 <b class="num">${B.win.length}</b> 隻${B.coin?`，得到 <b class="num">${B.coin}</b> 枚金幣`:''}。</p>${B.win.length?`<div class="erl">${B.win.map(x=>`<div>${erPic(x.k,'x')}<b class="en">${esc(x.v.disp)}</b><small>${esc(x.v.zh)}</small></div>`).join('')}</div>`:''}<div class="row"><button data-er="home">看名冊</button>${n?`<button class="pri" data-er="go">再戰一回合</button>`:'<button class="pri" data-close>完成</button>'}</div>`)}
document.addEventListener('click',e=>{let b;if(!S)return;if(b=e.target.closest('[data-era]'))return erAns(+b.dataset.era);if(b=e.target.closest('[data-er]')){const k=b.dataset.er;if(k==='home'){erOv();renderView()}else if(k==='go')erGo();else if(k==='next')erNext()}});
