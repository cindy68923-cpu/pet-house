/* ===== 錯題怪獸 =====
   單字題答錯 → erAdd(字) 變成一隻怪獸（3 滴血）。學校「單字區」的入口（erBtn）→ 對戰，一回合最多 5 隻。
   第 1 滴：看英文選中文；第 2 滴：看中文選英文；最後一滴：句子填空。答對 -1 滴，答錯就補滿。每隻每天最多打 2 下，所以最後一擊一定要隔天（隔一天再想一次，才記得久）。
   打敗 +1 枚，每天最多 10 枚。存檔：S.er={d:日期,m:'每隻 4 個字元',k:打敗總數,n:今天領的金幣}。每隻＝單字編號（pkWords3，36 進位 3 碼）＋狀態 1 碼（第幾個意思*9＋(血量-1)*3＋今天打了幾下），這樣存檔代碼才短。
   程式裡用 erM() 讀成 {單字:血量*10+今天打了幾下}（同一個字的第二個意思是「單字#1」），改完用 erPut() 寫回。
   怪獸最多 60 隻，滿了就放走最久沒碰到的（避免存檔代碼太長）。圖是程式畫的 SVG（erPic），長相由單字決定，不會變。 */
const ERHP=3,ERDAY=2,ERMAX=60,ERCOIN=10,ERN=5;
let ERI=null,ERB=null;
const erIdx=()=>{if(!ERI){ERI=new Map();const N=new Map(pkWords3().map((w,i)=>[w,i]));ALL.forEach(v=>{let n=0;while(ERI.has(n?v.en+'#'+n:v.en))n++;v.ek=n?v.en+'#'+n:v.en;v.ec=N.get(v.en).toString(36).padStart(3,'0');v.et=n;ERI.set(v.ek,v)})}return ERI};
function erM(){erIdx();const o={},L=pkWords3(),m=(S.er||{}).m||'';for(let i=0;i+4<=m.length;i+=4){const w=L[parseInt(m.slice(i,i+3),36)],c=parseInt(m[i+3],36),n=c/9|0,k=n?w+'#'+n:w;if(ERI.has(k))o[k]=((c%9/3|0)+1)*10+c%3}return o}
function erPut(M){const I=erIdx();S.er.m=Object.keys(M).map(k=>{const v=I.get(k),x=M[k];return v.ec+(v.et*9+((x/10|0)-1)*3+x%10).toString(36)}).join('')}
function erS(){const s=S.er=S.er||{};s.m=s.m||'';s.k=s.k||0;const d=fDay();if(s.d!==d){s.d=d;s.n=0;const M=erM();for(const k in M)M[k]=Math.floor(M[k]/10)*10;erPut(M)}return s}
function erAdd(v){if(!S||!S.student||!v||!v.en)return;const I=erIdx(),k=v.ek||(ALL.find(x=>x.en===v.en&&x.zh===v.zh)||{}).ek;if(!k||!I.has(k))return;const s=erS(),M=erM(),first=!s.k&&!s.m,h=(M[k]||0)%10;
 delete M[k];M[k]=ERHP*10+h;const L=Object.keys(M);if(L.length>ERMAX)delete M[L[0]];erPut(M);save();if(first)setTimeout(()=>toast('👾 答錯的單字變成怪獸了！到學校的單字區打敗牠'),900)}
const erList=()=>{erS();const M=erM(),I=erIdx();return Object.keys(M).map(k=>({k,v:I.get(k),hp:Math.floor(M[k]/10),h:M[k]%10}))},erOk=x=>x.h<ERDAY;
// ---- 怪獸圖 ----
const ERC=[['#8f7fc4','#c9bdec'],['#5f9f8d','#b0dccd'],['#d08a5b','#f3cba6'],['#6f8fc7','#bcd0f0'],['#c5718c','#f0bccb'],['#8da150','#d3dfa0'],['#a5785c','#dcbda6'],['#56788f','#aac6d6']];
const ERS=['M60 16C92 16 104 42 102 68C101 88 104 98 95 100C88 101 86 93 79 94C71 95 69 103 60 103C51 103 49 95 41 94C34 93 32 101 25 100C16 98 19 88 18 68C16 42 28 16 60 16Z',
 'M60 24C84 22 108 38 108 66C108 90 88 101 60 101C32 101 12 90 12 66C12 38 36 26 60 24Z',
 'M34 22C44 14 52 24 60 23C68 24 76 14 86 22C100 34 100 82 92 94C84 104 36 104 28 94C20 82 20 34 34 22Z',
 'M60 12C68 32 104 50 102 78C100 96 82 102 60 102C38 102 20 96 18 78C16 50 52 32 60 12Z',
 'M24 40C32 26 44 32 60 24C76 32 88 26 96 40C110 52 98 62 104 76C108 92 88 92 80 100C70 106 66 96 60 101C54 96 50 106 40 100C32 92 12 92 16 76C22 62 10 52 24 40Z'];
const ERT=['<path d="M34 28C28 20 26 10 30 5C36 9 43 16 45 23M86 28C92 20 94 10 90 5C84 9 77 16 75 23" fill="#f6e3bf"/>','<path d="M50 24C46 12 40 8 34 9M70 24C74 12 80 8 86 9" fill="none"/><circle cx="33" cy="9" r="5" fill="#ffd45e"/><circle cx="87" cy="9" r="5" fill="#ffd45e"/>','<path d="M30 36C14 30 10 14 16 8C28 10 40 18 44 28M90 36C106 30 110 14 104 8C92 10 80 18 76 28" fill="C1"/>','<path d="M60 22C54 12 58 5 66 3C64 9 70 12 67 22" fill="C2"/>'];
function erPic(k,m){let h=7;for(const c of k)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;h=(h^h>>>13)>>>0;const [a,b]=ERC[h%8],sh=ERS[(h>>>4)%5],tp=ERT[(h>>>8)%4].replace('C1',a).replace('C2',b),e=(h>>>12)%3,L='#4a3226',eye=(x,y,r)=>m==='x'?`<path d="M${x-r*.7} ${y-r*.7}L${x+r*.7} ${y+r*.7}M${x+r*.7} ${y-r*.7}L${x-r*.7} ${y+r*.7}" fill="none"/>`:`<circle cx="${x}" cy="${y}" r="${r}" fill="#fffdf6"/><circle cx="${x+1}" cy="${y+1}" r="${r*.5}" fill="${L}" stroke="none"/><circle cx="${x+3}" cy="${y-2}" r="${r*.18}" fill="#fff" stroke="none"/>`;
 return `<svg class="erp${m?' '+m:''}" viewBox="0 0 120 110" aria-hidden="true"><g stroke="${L}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${tp}<path d="${sh}" fill="${a}"/><ellipse cx="60" cy="82" rx="23" ry="13" fill="${b}" stroke="none"/>${e===0?eye(60,51,15):e===1?eye(44,52,10)+eye(76,52,10):eye(38,55,8)+eye(60,46,9)+eye(82,55,8)}${m==='x'?'<path d="M50 74Q60 67 70 74" fill="none"/>':'<path d="M44 71Q60 84 76 71" fill="#7a2f33"/><path d="M50 74L53 79L56 76M64 76L67 79L70 74" fill="#fff" stroke-width="1.5"/>'}<circle cx="35" cy="69" r="4" fill="#f2a08f" stroke="none" opacity=".7"/><circle cx="85" cy="69" r="4" fill="#f2a08f" stroke="none" opacity=".7"/></g></svg>`}
const erHp=n=>`<span class="erh" role="img" aria-label="剩下 ${n} 滴血">${Array.from({length:ERHP},(_,i)=>`<i class="${i<n?'':'off'}">♥</i>`).join('')}</span>`;
// ---- 入口、名冊 ----
function erBtn(){const L=erList(),n=L.filter(erOk).length,k=erS().k;return `<button class="lkbtn erbtn" data-er="home">${erPic(L[0]?L[0].k:'monster')}<span>錯題怪獸${n?`<em>${n}</em>`:''}<small>${n?`有 ${n} 隻可以挑戰，答對就能打敗牠`:L.length?'今天都打過了，明天再來最後一擊':k?`目前沒有怪獸，已經打敗 ${k} 隻`:'答錯的單字會變成怪獸，跑到這裡來'}</small></span></button>`}
function erOv(){ERB=null;const s=erS(),L=erList(),n=L.filter(erOk).length;
 openOv(`<h2>👾 錯題怪獸</h2><p class="sub">答錯的單字會變成怪獸。每隻有 3 滴血，答對一題少 1 滴，答錯就補滿。每隻一天最多打 2 下，最後一擊要隔天再來。</p>
 <div class="ers"><span>還有 <b class="num">${L.length}</b> 隻</span><span>打敗 <b class="num">${s.k}</b> 隻</span><span>今天金幣 <b class="num">${s.n}</b>／${ERCOIN}</span></div>
 ${L.length?`<div class="row"><button class="pri" data-er="go" ${n?'':'disabled'}>⚔️ ${n?`開始挑戰（${Math.min(n,ERN)} 隻）`:'明天再來'}</button></div><h3 class="fvt">怪獸名冊</h3><div class="erl">${L.map(x=>`<div class="${erOk(x)?'':'rest'}">${erPic(x.k)}<b class="en">${esc(x.v.disp)}</b>${kkSpan(x.v)}<small>${esc(x.v.zh)}</small>${erHp(x.hp)}${erOk(x)?'':'<small class="erz">明天再戰</small>'}<button class="spk" data-say="${esc(x.v.en)}" aria-label="聽 ${esc(x.v.en)} 的發音">🔊</button></div>`).join('')}</div>`:`<p class="empty">現在沒有怪獸。${s.k?'太厲害了，全部打敗了！':'去練習單字吧，答錯也沒關係，再打敗牠就好。'}</p>`}
 <div class="row"><button data-close>關閉</button></div>`)}
// ---- 對戰 ----
function erGo(){const L=erList().filter(erOk).slice(0,ERN);if(!L.length)return erOv();ERB={L:shuf(L),i:0,win:[],hit:0,coin:0};new Set(L.filter(x=>x.hp===1).map(x=>x.v.o)).forEach(zhLoad);erAsk()}
function erAsk(){const B=ERB,x=B.L[B.i],v=x.v;B.lock=false;let q,lb,s=x.hp===1?ptSent(v):null;
 if(s){B.sn=s;q=`<span class="ersq">${s.q}</span>`;lb='空格要填哪一個字？';B.ans=v.en;B.ops=s.opts}
 else{const e=x.hp===ERHP,o=[v],zs=new Set([v.zh]),es=new Set([v.en.toLowerCase()]);B.sn=null;for(const w of shuf(byLv[v.lv])){if(o.length===4)break;if(zs.has(w.zh)||es.has(w.en.toLowerCase())||zhHit(w.zh,v.zh))continue;zs.add(w.zh);es.add(w.en.toLowerCase());o.push(w)}
  q=esc(e?v.disp||v.en:v.zh);lb=e?'這個字是什麼意思？':'英文是哪一個？';B.ans=e?v.zh:v.en;B.ops=shuf(o).map(w=>e?w.zh:w.en)}
 openOv(`<h2>👾 錯題怪獸</h2><div class="erb2"><div><p class="sub">第 ${B.i+1}／${B.L.length} 隻</p><div class="erm">${erPic(x.k)}<div id="erhp">${erHp(x.hp)}</div></div><div class="q">${q}</div><p class="sub">${lb}</p></div><div><div class="opts">${B.ops.map((o,i)=>`<button data-era="${i}" class="${x.hp===ERHP?'':'en'}">${esc(o)}</button>`).join('')}</div><div id="err" aria-live="polite"></div><div class="row" id="erb"><button data-er="home">先休息</button></div></div></div>`);$('#box').scrollTop=0}
function erAns(i){const B=ERB;if(!B||B.lock)return;B.lock=true;const s=erS(),M=erM(),x=B.L[B.i],v=x.v,ok=B.ops[i]===B.ans;let msg;
 $('#box').querySelectorAll('[data-era]').forEach((b,j)=>{if(B.ops[j]===B.ans)b.classList.add('ok');else if(j===i)b.classList.add('no');b.disabled=true});
 delete M[x.k];const hp=ok?x.hp-1:ERHP;
 if(ok){B.hit++;wcAdd(v.en);if(hp){M[x.k]=hp*10+x.h+1;msg=`✔ 打中了！還剩 ${hp} 滴血${x.h+1>=ERDAY?'，明天再來':''}`}else{s.k++;B.win.push(x);if(s.n<ERCOIN){s.n++;B.coin++;award(1);msg='🎉 打敗了！金幣 +1'}else msg='🎉 打敗了！'}}
 else{M[x.k]=ERHP*10+x.h;msg=x.hp<ERHP?'✘ 沒打中，怪獸的血補滿了':'✘ 沒打中，下次再來'}
 erPut(M);save();const m=$('#box .erm');m.classList.add(ok?'hit':'miss');if(ok&&!hp)m.querySelector('.erp').outerHTML=erPic(x.k,'x');$('#erhp').innerHTML=erHp(hp);
 $('#err').innerHTML=`<b style="color:var(--${ok?'good':'bad'})">${msg}</b><p class="erw"><button class="spk" data-say="${esc(v.en)}" aria-label="發音">🔊</button><b class="en">${esc(v.disp||v.en)}</b> ${kkSpan(v)} ${esc(v.zh)}</p>${B.sn?zhBox(v,B.sn.e):''}`;
 $('#erb').innerHTML=`<button class="pri" data-er="next">${B.i<B.L.length-1?'下一隻':'看結果'}</button>`;$('#erb button').focus({preventScroll:true});$('#erb').scrollIntoView({block:'nearest'})}
function erNext(){const B=ERB;if(!B||!B.lock)return;if(++B.i<B.L.length)return erAsk();ERB=null;const n=erList().filter(erOk).length;renderView();
 openOv(`<h2>⚔️ 這回合結束！</h2><p>打中 <b class="num">${B.hit}</b>／${B.L.length} 下，打敗 <b class="num">${B.win.length}</b> 隻${B.coin?`，得到 <b class="num">${B.coin}</b> 枚金幣`:''}。</p>${B.win.length?`<div class="erl">${B.win.map(x=>`<div>${erPic(x.k,'x')}<b class="en">${esc(x.v.disp)}</b><small>${esc(x.v.zh)}</small></div>`).join('')}</div>`:''}<div class="row"><button data-er="home">看名冊</button>${n?`<button class="pri" data-er="go">再戰一回合</button>`:'<button class="pri" data-close>完成</button>'}</div>`)}
document.addEventListener('click',e=>{let b;if(!S)return;if(b=e.target.closest('[data-era]'))return erAns(+b.dataset.era);if(b=e.target.closest('[data-er]')){const k=b.dataset.er;if(k==='home'){erOv();renderView()}else if(k==='go')erGo();else if(k==='next')erNext()}});
