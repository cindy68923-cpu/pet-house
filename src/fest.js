/* ===== 四季節日＋節日約會 =====
   每季第 15–18 天自動開始（季節依每位玩家自己計算）。內容在 festdata.js。
   三個攤位（英文短文＋3 題，全對 +5 枚）都完成得到這一季的徽章；好感度 4 顆心以上的對象可以用英文邀請，一次節日只能約一位。
   約會劇情 3 題全對：+5 枚、好感度 +½。英文題全對的攤位可以玩小遊戲（fgame.js）。存檔：S.fv={c:第幾次節日,b:[完成的攤位],a:{攤位:領小獎勵日},w:約了誰,x:約會完成,k:[四季徽章],d:{角色:[看過的季節]}} */
// lo＝橫幅顯示圖的下半部
const fvNt=s=>s===3?' lo':'';
const FV0=15,FV1=18,FVH=4;
const fvNow=(d=fDay())=>fSDay(d)>=FV0&&fSDay(d)<=FV1?{c:fSN(d),s:fSeason(d),i:fSDay(d)-FV0}:null;
const fvNext=()=>{const d=fDay();for(let k=d+1;k<=d+SLEN;k++)if(fvNow(k))return k;return d};
function fvS(){const n=fvNow(),s=S.fv=S.fv||{};s.k=s.k||[0,0,0,0];s.d=s.d||{};s.b=s.b||[];s.a=s.a||{};if(n&&s.c!==n.c){s.c=n.c;s.b=[];s.a={};s.p=[];delete s.w;delete s.x}return s}
const fvEnd=()=>fDay()+FV1-fSDay();
function fvBtn(){if(!S.fm)return '';const n=fvNow();if(!n)return '';const s=fvS(),F=FSV[n.s];(new Image()).src=F[2]+'.webp';const dot=s.b.length<3||(s.w&&!s.x);return `<button class="evb fvb" data-fv="home">${F[3]} ${F[0]}${dot?'<em>!</em>':''}</button>`}
function fvToday(){const n=fvNow(),k=n?0:fvNext(),F=FSV[n?n.s:fSeason(k)];return `<div class="evc"><b>${F[3]} ${F[0]}</b><span>${n?`節日進行中，到 ${fSTxt(fvEnd())} 為止`:`${fSTxt(k)} 開始，還有 ${k-fDay()} 天`}</span><button class="${n?'pri':''}" data-fv="home">${n?'去看看':'節日紀念'}</button></div>`}
const fvBg=i=>`<img src="fest/badge${i}.webp" alt="">`; // 徽章圖（G83，dev/tools/cut_badge.py）
const fvKeep=s=>`<h3 class="fvt"><img class="ic" src="icon/badge.webp" alt="">節日徽章</h3><div class="fvk">${FSV.map((F,i)=>`<span class="${s.k[i]?'on':''}"><i>${s.k[i]?fvBg(i):'？'}</i>${s.k[i]?F[6][0]:F[0]}</span>`).join('')}</div>`;
const fvMemo=s=>{const L=LOV6.flatMap(id=>(s.d[id]||[]).map(k=>[id,k]));return L.length?`<h3 class="fvt"><img class="ic" src="icon/heart.webp" alt="">一起參加過的節日</h3><div class="evo">${L.map(([id,k])=>`<button data-fvm="${id}_${k}">${FSV[k][3]} ${N2NAME[id]}</button>`).join('')}</div>`:''};
function fvOv(){if(!S.fm)return;const n=fvNow(),s=fvS();if(!n){const k=fvNext(),F=FSV[fSeason(k)];return openOv(`<div class="fvh${fvNt(fSeason(k))}" style="background-image:url(${F[2]}.webp)"><div><small class="en">${F[1]}</small><h2>${F[3]} ${F[0]}</h2><p>${fSTxt(k)} 開始，還有 ${k-fDay()} 天</p></div></div><p class="sub">每一季的第 ${FV0} 到 ${FV1} 天都有節日。</p>${fvKeep(s)}${fvMemo(s)}<div class="row"><button class="pri" data-close>關閉</button></div>`)}
 const F=FSV[n.s],w=s.w;
 openOv(`<div class="fvh${fvNt(n.s)}" style="background-image:url(${F[2]}.webp)"><div><small class="en">${F[1]}</small><h2>${F[3]} ${F[0]}</h2><p>到 ${fSTxt(fvEnd())} 為止</p></div></div><p class="sub">${F[4]}</p>
 ${F[5].map((b,i)=>{const dn=s.b.includes(i);return `<div class="evc"><b>${fvIc(n.s,i)}${b[0]}</b><span>${dn?`<img class="ic" src="icon/joy.webp" alt="">${FGM[n.s][i][1]}${(s.g||{})[fgKey(n.s,i)]?' '+'<img class="ic" src="icon/star.webp" alt="">'.repeat(s.g[fgKey(n.s,i)]):''}`:'讀短文，3 題全對 +5 枚金幣，還能玩小遊戲'}</span>${dn?`<div class="fgb2"><button class="pri" data-fgplay="${i}">玩遊戲</button><button data-fvb="${i}">看短文</button></div>`:`<button class="pri" data-fvb="${i}">去逛逛</button>`}</div>`}).join('')}
 <p class="sub">${s.b.length>2?`<img class="ic" src="icon/badge.webp" alt="">得到「${F[6][0]}」了！`:`逛完三個攤位，可以得到「${F[6][0]}」。`}</p>
 ${w?`<div class="fvw"><div class="npcp">${npc2Pic(w,s.x?'h':'n')}</div><div><b>${loMark(w)} ${N2NAME[w]}${s.x?'和你一起參加過了':'在等你'}</b><div class="bubble fken">${esc(s.x?"I had a great time with you!":"I'm ready when you are!")}</div><button class="${s.x?'':'pri'}" ${s.x?`data-fvm="${w}_${n.s}"`:'data-fv="date"'}>${s.x?'重看這一天':'<img class="ic" src="icon/heart.webp" alt="">一起去逛'}</button></div></div>`
 :`<div class="evc"><b><img class="ic" src="icon/heart.webp" alt="">約人一起去</b><span>用英文邀請好感度 ${FVH} 顆心以上的人</span><button class="pri" data-fv="who">選人</button></div>`}
 ${fvKeep(s)}${fvMemo(s)}<div class="row"><button data-close>關閉</button></div>`)}
// ---- 攤位 ----
const fvPap=b=>`<div class="fletter fvq">${b[2].split('\n').map(x=>`<p>${esc(x)}</p>`).join('')}</div>`;
const fvTr=b=>`<details class="bkx loz"><summary><img class="ic" src="icon/open.webp" alt="">看中文翻譯</summary>${esc(b[3])}</details>`;
// 攤位圖示（G81、G82 切好的圖），順序和 FSV 一樣
const FVIC=[['fl1','petal','cup'],['fly','w1','lamp'],['pump','pie','crow'],['sky0','soup','star']],fvIc=(s,i)=>`<img class="fvic" src="fest/${FVIC[s][i]}.webp" alt="">`;
function fvBooth(i){const n=fvNow(),s=fvS();if(!n)return fvOver();const F=FSV[n.s],b=F[5][i],T=`${fvIc(n.s,i)}${b[0]}`,bk='<div class="row"><button class="pri" data-fv="home">返回</button></div>';if(s.b.includes(i))return openOv(`<h2>${T}</h2>${fvPap(b)}${fvTr(b)}${bk}`);
 rqStart({n:3,keep:true,title:T,paper:fvPap(b),qs:b[4],back:fvOv,done:ok=>{const t=fvS();if(t.c!==n.c)return fvOver();let c=0,bg=0;
  if(ok<3){if(ok&&t.a[i]!==fDay()){t.a[i]=fDay();c=1;award(1)}else save();return openOv(`<h2>差一點點！</h2><p>答對 ${ok}／3 題，3 題全對才算完成。</p>${c?'<p>先送你 <b class="num">1</b> 枚金幣。</p>':''}<div class="row"><button data-fv="home">返回</button><button class="pri" data-fvb="${i}">再試一次</button></div>`)}
  if(!t.b.includes(i)){t.b.push(i);c=5;if(t.b.length===3&&!t.k[n.s]){t.k[n.s]=1;bg=1}award(5)}save();fvMap();
  openOv(`<h2><img class="ic" src="icon/party.webp" alt="">${b[0]}完成！</h2><p>3 題全對，得到 <b class="num">${c}</b> 枚金幣！</p>${bg?`<div class="fvk one"><span class="on"><i>${fvBg(n.s)}</i>${F[6][0]}<small class="en">${F[6][1]}</small></span></div><p>三個攤位都逛完了，得到新的徽章！</p>`:''}${fvTr(b)}<div class="row"><button data-fv="home">返回</button>${fgBtn(n.s,i)}</div>`)}})}
// ---- 邀請 ----
function fvWho(){const n=fvNow(),s=fvS();if(!n)return fvOver();if(s.w)return fvOv();const any=LOV6.filter(lyShow).some(id=>loF(id)>=FVH);
 openOv(`<h2><img class="ic" src="icon/heart.webp" alt="">想約誰一起去？</h2><p class="sub">${any?'每次節日只能約一位，約好了就不能換人。':`好感度到 ${FVH} 顆心，對方才會答應。先多聊天、送禮，節日還會再來！`}</p><div class="fvl">${LOV6.filter(lyShow).map(id=>{const f=loF(id),ok=f>=FVH;return `<button data-fvi="${id}" ${ok?'':'disabled'}><span class="npcp">${npc2Pic(id)}</span><b>${N2NAME[id]} ${ok?loMark(id):'<img class="ic" src="icon/lock.webp" alt="">'}</b><small>❤ ${fkTxt(f)}／10</small></button>`}).join('')}</div><div class="row"><button data-fv="home">返回</button></div>`)}
function fvAsk(id){const n=fvNow(),s=fvS();if(!n)return fvOver();if(s.w||!loIs(id)||!lyShow(id)||loF(id)<FVH)return fvOv();
 rqStart({n:1,title:`<img class="ic" src="icon/letter.webp" alt="">邀請${N2NAME[id]}`,paper:`<div class="npcov sm fvq"><div class="npcp">${npc2Pic(id)}</div><p class="sub">選出最適合的說法</p></div>`,qs:FSI,back:fvWho,stopTxt:'換個人',done:ok=>{const t=fvS();if(t.c!==n.c)return fvOver();if(!ok)return openOv(`<div class="npcov"><div class="npcp">${npc2Pic(id,'n')}</div><div><h2>${N2NAME[id]}沒聽懂</h2><div class="bubble fken">Sorry, what do you mean?</div><p>換個說法，再邀請一次吧！</p></div></div><div class="row"><button data-fv="who">返回</button><button class="pri" data-fvi="${id}">再試一次</button></div>`);
  t.w=id;save();fvMap();openOv(`<div class="npcov"><div class="npcp">${npc2Pic(id,'h')}</div><div><h2><img class="ic" src="icon/heart.webp" alt="">約好了！</h2><div class="bubble fken">${esc(FSY[id])}</div></div></div><div class="row"><button data-fv="home">等一下再去</button><button class="pri" data-fv="date">現在就出發</button></div>`)}})}
// ---- 一起逛節日 ----
function fvDate(ask){const n=fvNow(),s=fvS();if(!n)return fvOver();const id=s.w;if(!id||s.x)return fvOv();const E=FSD[id][n.s],F=FSV[n.s],T=`${F[3]} 和${N2NAME[id]}的${F[0]}`,sp=(S.lov||{}).sp===id;
 const fin=()=>{const t=fvS();if(t.c!==n.c||t.x)return fvOv();t.x=1;const D=t.d[id]=t.d[id]||[];if(!D.includes(n.s))D.push(n.s);fkAdd(id,.5);award(5);const cs=cpStar(id,1);save();fvMap();openOv(`<div class="npcov"><div class="npcp">${npc2Pic(id,'h')}</div><div><h2><img class="ic" src="icon/heart.webp" alt="">難忘的${F[0]}</h2><p>得到 <b class="num">5</b> 枚金幣，好感度 +½！</p>${cs}${loZ(E.z+(sp?'／'+FSPZ[id]:''))}</div></div><div class="row"><button class="pri" data-fv="home">好</button></div>`)};
 const q=()=>rqStart({n:3,keep:true,title:T,paper:loScr(id,E.a),qs:E.q,back:fvOv,stopTxt:'先離開',done:ok=>ok<3?loMiss(id,ok,'data-fv="ask"',"It's so loud here! Could you say that again?"):loPlay(id,F[2],sp?E.b.concat('n|'+FSP[id]):E.b,fin)});
 if(ask)q();else loPlay(id,F[2],E.a,q)}
function fvMem(id,k){const s=fvS();if(!(s.d[id]||[]).includes(k))return;const E=FSD[id][k],F=FSV[k];openOv(`<h2>${F[3]} 和${N2NAME[id]}的${F[0]}</h2>${loScr(id,E.a.concat(E.b))}${loZ(E.z)}<div class="row"><button class="pri" data-fv="home">返回</button></div>`)}
const fvMap=()=>{if(tab==='town'&&$('#town').classList.contains('tmap'))renderTown()};
function fvOver(){closeOv();fvMap();toast('今天沒有節日活動，下次再來！')}
document.addEventListener('click',e=>{if(!S||!S.fm)return;const g=s=>e.target.closest(s);let b;if(b=g('[data-fvb]'))return fvBooth(+b.dataset.fvb);if(b=g('[data-fvi]'))return fvAsk(b.dataset.fvi);if(b=g('[data-fvm]')){const [i,k]=b.dataset.fvm.split('_');return fvMem(i,+k)}
 if(b=g('[data-fv]'))({home:fvOv,who:fvWho,date:()=>fvDate(),ask:()=>fvDate(1)})[b.dataset.fv]()});
