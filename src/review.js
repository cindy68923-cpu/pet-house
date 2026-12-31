/* ===== 到期複習 =====
   單字第一次答對 → rvAdd(字) 排進複習：隔 1、3、7、14 天各再考一次，4 次都答對就「記牢」並離開名單；答錯從第 1 天重新開始，也會變成錯題怪獸。
   每天複習幾個（5／10／20）由學生自己選，不強迫（差異化）。每答對 5 個 +1 枚，每天最多 4 枚。
   存檔：S.rv={d:日期,n:今天複習數,c:今天答對數,g:每天幾個,k:記牢總數,m:'0 和 1 的字串'}。m 開頭 4 位＝K，之後每個字＝和前一個字的編號差（1 的個數×2^K＋K 位）＋5 位狀態（第幾次複習＋還有幾天，RVO）。這樣存檔代碼最短，格式不能改；用 rvM() 讀、rvPut() 寫。
   「還有幾天」以 S.rv.d 為準，換日時 rvS() 會一起往前推。名單最多 150 個，滿了就等有空位再加。 */
const RVI=[1,3,7,14],RVO=[0,2,6,14],RVMAX=150,RVG=[5,10,20];let RVB=null;
function rvM(){erIdx();const M=new Map(),L=pkWords3(),m=(S.rv||{}).m||'';if(!m)return M;let p=4,i=-1;const K=parseInt(m.slice(0,4),2),R=n=>{const v=n?parseInt(m.slice(p,p+n),2):0;p+=n;return v};while(p<m.length){let q=0;while(m[p]==='1'){q++;p++}p++;i+=q*2**K+R(K)+1;const n=R(5),s=n>=14?3:n>=6?2:n>=2?1:0,w=L[i];if(w&&ERI.has(w))M.set(w,[s,n-RVO[s]])}return M}
function rvPut(M){erIdx();const L=[...M].map(([w,[s,o]])=>[parseInt(ERI.get(w).ec,36),RVO[s]+Math.min(o,RVI[s])]).sort((a,b)=>a[0]-b[0]),K=Math.max(1,Math.floor(Math.log2(1e4/(L.length||1)))),B=(v,n)=>v.toString(2).padStart(n,'0');let i=-1;S.rv.m=L.length?B(K,4)+L.map(([x,n])=>{const d=x-i-1;i=x;return '1'.repeat(d>>K)+'0'+B(d%2**K,K)+B(n,5)}).join(''):''}
function rvS(){const d=fDay();let s=S.rv;if(!s){s=S.rv={d,n:0,c:0,g:10,k:0,m:''};erIdx();const M=new Map();shuf(Object.keys(S.wc||{}).filter(w=>S.wc[w]<5&&ERI.has(w))).slice(0,20).forEach(w=>M.set(w,[0,0]));rvPut(M)}
 if(s.d!==d){const g=Math.max(0,d-s.d),M=rvM();M.forEach(v=>{v[1]=Math.max(0,v[1]-g)});s.d=d;s.n=0;s.c=0;rvPut(M)}return s}
function rvAdd(en){if(!S||!S.student)return;rvS();const M=rvM();if(M.has(en)||M.size>=RVMAX||!erIdx().has(en))return;M.set(en,[0,1]);rvPut(M)}
const rvDue=()=>{rvS();return [...rvM()].filter(x=>!x[1][1]).map(x=>x[0])};
// ---- 共用出題：e 看英文選中文、z 看中文選英文、l 聽發音選中文、s 句子填空（沒有例句就改成 z） ----
function qMk(v,t){let s=t==='s'?ptSent(v):null;if(t==='s'&&!s)t='z';if(t==='l'&&!audKey(v.en))t='e';if(s)return {v,t,q:`<span class="ersq">${s.q}</span>`,lb:'空格要填哪一個字？',ans:s.ans,ops:s.opts,mp:s.mp,e:s.e,en:1};
 const o=[v],zs=new Set([v.zh]),es=new Set([v.en.toLowerCase()]);for(const w of shuf(byLv[v.lv])){if(o.length===4)break;if(zs.has(w.zh)||es.has(w.en.toLowerCase())||zhHit(w.zh,v.zh))continue;zs.add(w.zh);es.add(w.en.toLowerCase());o.push(w)}
 const z=t==='z';return {v,t,q:t==='l'?`<button class="qlis" data-say="${esc(v.en)}" aria-label="再聽一次"><img class="ic" src="icon/sound.webp" alt="">再聽一次</button>`:z?esc(v.zh)+posTag(v):esc(v.disp||v.en),lb:t==='l'?'聽到的字是什麼意思？':z?'英文是哪一個？':'這個字是什麼意思？',ans:z?v.en:v.zh,ops:shuf(o).map(w=>z?w.en:w.zh),mp:opMap(o),en:z}}
const qEnd=Q=>`<p class="erw"><button class="spk" data-say="${esc(Q.v.en)}" aria-label="發音"><img class="ic" src="icon/sound.webp" alt=""></button><b class="en">${esc(Q.v.disp||Q.v.en)}</b> ${kkSpan(Q.v)} ${esc(Q.v.zh)}</p>${Q.e?zhBox(Q.v,Q.e):''}`;
const qOps=(Q,at)=>`<div class="opts">${Q.ops.map((o,i)=>`<button ${at}="${i}" class="${Q.en?'en':''}">${esc(o)}</button>`).join('')}</div>`;
const qMark=(Q,i,at)=>{$('#box').querySelectorAll(`[${at}]`).forEach((b,j)=>{if(Q.ops[j]===Q.ans)b.classList.add('ok');else if(j===i)b.classList.add('no');b.disabled=true});opMean(at,Q.mp)};
// ---- 畫面 ----
const rvIco='<img class="ic" src="icon/cal.webp" alt="">';
function rvBtn(){const n=rvDue().length,s=S.rv;return `<button class="lkbtn erbtn" data-rv="home"><span class="qbic"><img src="icon/cal.webp" alt=""></span><span>到期複習${n?`<em>${n}</em>`:''}<small>${n?(s.n>=s.g?'今天的量完成了，想多練也可以':'學過的字，該再看一次了'):s.m?'今天沒有要複習的字':'答對過的字會排進來'}</small></span></button>`}
function rvOv(){RVB=null;const s=rvS(),M=rvM(),due=rvDue().length,n=[0,0,0,0];M.forEach(v=>n[v[0]]++);const left=s.g-s.n,go=Math.min(due,left>0?left:s.g);
 openOv(`<h2>${rvIco} 到期複習</h2><p class="sub">第一次答對後，隔 1、3、7、14 天各再考一次。4 次都答對，這個字就記牢了。答錯就從第 1 天重新開始。</p>
 <div class="ers"><span>今天到期 <b class="num">${due}</b> 個</span><span>今天複習 <b class="num">${s.n}</b>／${s.g}</span><span>已經記牢 <b class="num">${s.k}</b> 個</span></div>
 <h3 class="fvt">每天想複習幾個？</h3><div class="areas a3">${RVG.map(g=>`<button data-rvg="${g}" class="${s.g===g?'on':''}">${g} 個</button>`).join('')}</div>
 <div class="rvst">${RVI.map((d,i)=>`<div><b class="num">${n[i]}</b><small>等第 ${i+1} 次複習<br>（隔 ${d} 天）</small></div>`).join('')}</div>
 ${M.size>=RVMAX?`<p class="sub">名單滿 ${RVMAX} 個了，先複習一些，新的字才會排進來。</p>`:''}
 <div class="row"><button class="pri" data-rv="go" ${go?'':'disabled'}>${go?(left>0?`開始複習（${go} 個）`:`再多練 ${go} 個`):s.m?'今天沒有到期的字':'先去練習新單字吧'}</button><button data-close>關閉</button></div>`)}
function rvGo(){const s=rvS(),l=s.g-s.n,L=shuf(rvDue()).slice(0,l>0?l:s.g);if(!L.length)return rvOv();const M=rvM();RVB={L:L.map(w=>({v:ERI.get(w),s:M.get(w)[0]})),i:0,ok:0,keep:[],coin:0};new Set(RVB.L.filter(x=>x.s===3).map(x=>x.v.o)).forEach(zhLoad);rvAsk()}
function rvAsk(){const B=RVB,x=B.L[B.i];B.lock=false;const Q=B.Q=qMk(x.v,['e','z','l','s'][x.s]);
 openOv(`<h2>${rvIco} 到期複習</h2><div class="erb2"><div><p class="sub">第 ${B.i+1}／${B.L.length} 個・這個字的第 ${x.s+1} 次複習</p><div class="q ${Q.t==='e'?'en':''}">${Q.q}</div><p class="sub">${Q.lb}</p></div><div>${qOps(Q,'data-rva')}<div id="err" aria-live="polite"></div><div class="row" id="erb"><button data-rv="home">先休息</button></div></div></div>`);$('#box').scrollTop=0;if(Q.t==='l')speak(x.v.en)}
function rvAns(i){const B=RVB;if(!B||B.lock)return;B.lock=true;const s=rvS(),M=rvM(),x=B.L[B.i],Q=B.Q,w=x.v.en,ok=Q.ops[i]===Q.ans;let msg;qMark(Q,i,'data-rva');s.n++;
 if(ok){B.ok++;s.c++;wcAdd(w);dnHit();if(x.s===3){M.delete(w);s.k++;B.keep.push(x.v);msg='<img class="ic" src="icon/party.webp" alt="">這個字記牢了！'}else{M.set(w,[x.s+1,RVI[x.s+1]]);msg=`✔ 答對了！${RVI[x.s+1]} 天後再見`}rvPut(M);if(s.c%5===0&&s.c<=20){B.coin++;award(1)}}
 else{M.set(w,[0,1]);rvPut(M);erAdd(x.v);msg='✘ 答錯了，明天再複習一次'}
 save();$('#err').innerHTML=`<b style="color:var(--${ok?'good':'bad'})">${msg}</b>${qEnd(Q)}`;
 $('#erb').innerHTML=`<button class="pri" data-rv="next">${B.i<B.L.length-1?'下一個':'看結果'}</button>`;$('#erb button').focus({preventScroll:true});$('#erb').scrollIntoView({block:'nearest'})}
function rvNext(){const B=RVB;if(!B||!B.lock)return;if(++B.i<B.L.length)return rvAsk();RVB=null;const d=rvDue().length;renderView();
 openOv(`<h2>${rvIco} 複習完成！</h2><p>答對 <b class="num">${B.ok}</b>／${B.L.length} 個${B.coin?`，得到 <b class="num">${B.coin}</b> 枚金幣`:''}。</p>${B.keep.length?`<p>這次記牢的字：</p><div class="erl">${B.keep.map(v=>`<div><b class="en">${esc(v.disp||v.en)}</b><small>${esc(v.zh)}</small></div>`).join('')}</div>`:''}<p class="sub">${d?`還有 ${d} 個到期的字，明天再複習也可以。`:'到期的字都複習完了！'}</p><div class="row"><button data-rv="home">返回</button><button class="pri" data-close>完成</button></div>`)}
document.addEventListener('click',e=>{let b;if(!S)return;if(b=e.target.closest('[data-rva]'))return rvAns(+b.dataset.rva);if(b=e.target.closest('[data-rvg]')){rvS().g=+b.dataset.rvg;save();rvOv();return renderView()}
 if(b=e.target.closest('[data-rv]')){const k=b.dataset.rv;if(k==='home'){rvOv();renderView()}else if(k==='go')rvGo();else if(k==='next')rvNext()}});
