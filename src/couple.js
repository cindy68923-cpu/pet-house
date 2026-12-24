/* ===== 在一起之後：每週約會、紀念日、紙條、相伴星、婚禮（內容在 coupledata.js） =====
   存在 S.lov[角色]：ld 在一起的日期、wk 上次約會的週次、dt 去過的地點編號、an 過了幾個紀念日、nt 上次讀紙條的日期、
   v 相伴星 0–10、vg 相伴星獎勵領到第幾個、wd 婚禮日期。最好的朋友只有每週一起出去玩，沒有相伴星。 */
const CPA=[7,21,84],CPAG=[5,10,20],CPV=[3,6],CPVX=10,CPN=3; // CPN：每幾天留一張紙條
const cpL=id=>loG(id).e==='l',cpDay=id=>{const s=loG(id);return fDay()-(s.ld??s.d??fDay())};
const cpWk=id=>!!loG(id).e&&loG(id).wk!==poWk(),cpAn=id=>cpL(id)&&(loG(id).an||0)<3&&cpDay(id)>=CPA[loG(id).an||0];
const cpDry=()=>S.fm.plots.concat(S.fm.gh||[]).filter(p=>p.s===2&&!p.hurt&&p.g<CROPS[p.c][4]&&p.lw<fDay());
function cpNote(id){const s=loG(id),n=cpDay(id);if(!cpL(id)||n<1||n%CPN||s.nt===fDay())return -1;let i=(n/CPN-1)%4;const L=LONT[id];while(L[i][0]==='w'&&!cpDry().length)i=(i+1)%4;return i}
const cpWed=id=>cpL(id)&&!loG(id).wd&&(loG(id).v||0)>=CPVX;
const cpNew=id=>cpWk(id)||cpAn(id)||cpNote(id)>=0||cpWed(id);
// 加相伴星；到 3、6 顆送小禮物，回傳要顯示的文字
function cpStar(id,n){if(!cpL(id))return '';const s=loS(id);if((s.v||0)>=CPVX)return '';s.v=Math.min(CPVX,(s.v||0)+n);let h=`<p>⭐ 相伴星 +${fkTxt(n)}（${fkTxt(s.v)}／${CPVX}）</p>`;
 CPV.forEach((x,i)=>{if(s.v>=x&&(s.vg||0)<=i){s.vg=i+1;award(10);h+=fkRow(id,fkRnd(),`相伴星滿 ${x} 顆，另外送你 10 枚金幣`)}});if(s.v>=CPVX)h+='<p><b>💍 相伴星集滿了，可以舉行婚禮了！</b></p>';save();return h}
function cpBox(id){const s=loG(id);if(!s.e||!S.fm)return '';const l=cpL(id),v=s.v||0,nt=cpNote(id),a=s.an||0,n=cpDay(id);let h=`<div class="cpb"><b>${l?(s.wd!=null?'💍 你們是一家人了':'💞 你們是彼此特別的人'):'🤝 你們是最好的朋友'}</b>`;
 if(l){h+=s.wd!=null?`<p>💍 結婚第 <b class="num">${fDay()-s.wd+1}</b> 天・在一起第 <b class="num">${n+1}</b> 天</p>`:`<p>在一起第 <b class="num">${n+1}</b> 天</p><div class="cps" role="img" aria-label="相伴星 ${fkTxt(v)}／${CPVX}">${Array.from({length:CPVX},(_,i)=>`<i class="${v>=i+1?'on':v>i?'half':''}">★${i===2||i===5?'<img src="icon/gift.webp" alt="">':i===9?'<b>💍</b>':''}</i>`).join('')}</div><small>相伴星 ${fkTxt(v)}／${CPVX}：約會 +1、紀念日 +1、一起過節日 +1、讀懂紙條 +¼。3、6 顆有禮物，10 顆可以舉行婚禮。</small>`}
 h+='<div class="cpr">';if(cpWed(id))h+=`<button class="pri" data-cpwed="${id}">💍 舉行婚禮</button>`;if(nt>=0)h+=`<button class="pri" data-cpnote="${id}"><img class="ic" src="icon/mail.webp" alt="">一張紙條</button>`;if(cpAn(id))h+=`<button class="pri" data-cpan="${id}">🎂 第 ${CPA[a]} 天紀念日</button>`;
 h+=cpWk(id)?`<button class="pri" data-cpdates="${id}">${l?'💞 這星期的約會':'🤝 一起出去玩'}</button>`:`<button disabled>${l?'這星期約會過了':'這星期出去玩過了'}</button>`;
 if((s.dt||[]).length||a||s.wd!=null)h+=`<button data-cpmem="${id}"><img class="ic" src="icon/books.webp" alt="">回憶</button>`;
 h+='</div>';if(l&&a<3&&!cpAn(id))h+=`<small>再 ${CPA[a]-n} 天是在一起第 ${CPA[a]} 天的紀念日。</small>`;return h+'</div>'}
const cpTr=(id,E)=>{const p=E.z.split('／');return loZ(E.l&&!cpL(id)?p.slice(0,-1).join('／'):E.z)};
const cpDone=(id,t,h)=>openOv(`<div class="npcov"><div class="npcp">${npc2Pic(id,'h')}</div><div><h2>${t}</h2>${h}</div></div><div class="row"><button class="pri" data-fk="${id}">好</button></div>`);
// ---- 每週約會（最好的朋友：一起出去玩） ----
function cpDates(id){if(!cpWk(id))return fkOv(id);const d=loG(id).dt||[],l=cpL(id);openOv(`<h2>${l?`💞 和${N2NAME[id]}去約會`:`🤝 和${N2NAME[id]}出去玩`}</h2><p class="sub">每個星期一次。選一個地方，看懂對話、3 題全對就完成。</p><div class="cpg">${LOD[id].map((E,i)=>`<button data-cpgo="${i}" data-to="${id}"><i style="background-image:url(${loBg(E.bg)})"></i><b>${E.t}</b><small>${d.includes(i)?'去過了，可以再去':'還沒去過'}</small></button>`).join('')}</div><div class="row"><button data-fk="${id}">返回</button></div>`)}
function cpGo(id,i){if(!cpWk(id))return fkOv(id);const E=LOD[id][i],l=cpL(id);
 const fin=()=>{if(!cpWk(id))return fkOv(id);const s=loS(id);s.wk=poWk();s.dt=s.dt||[];if(!s.dt.includes(i))s.dt.push(i);award(5);cpDone(id,l?'💞 約會完成！':'🤝 今天真開心！',`<p>得到 <b class="num">5</b> 枚金幣！</p>${cpStar(id,1)}${cpTr(id,E)}`)};
 loPlay(id,E.bg,E.a,()=>rqStart({n:3,title:`${l?'💞':'🤝'} ${E.t}`,paper:loScr(id,E.a),qs:E.q,back:()=>fkOv(id),stopTxt:'先離開',done:ok=>ok<3?loMiss(id,ok,`data-cpgo="${i}" data-to="${id}"`,"Let's take a little break, and then try again."):l?loPlay(id,E.bg,[E.l],fin):fin()}))}
// ---- 紀念日 ----
function cpAnGo(id){if(!cpAn(id))return fkOv(id);const k=loG(id).an||0,E=LOAN[id][k],paper=E.p?loLet(id,E.p):loScr(id,E.a);
 const ask=()=>rqStart({n:3,title:`🎂 ${E.t}`,paper,qs:E.q,back:()=>fkOv(id),stopTxt:'先離開',done:ok=>{if(ok<3)return loMiss(id,ok,`data-cpan="${id}"`,"It's all right. Let's read it one more time.");if((loG(id).an||0)!==k)return fkOv(id);loS(id).an=k+1;award(CPAG[k]);cpDone(id,'🎂 紀念日快樂！',`<p>得到 <b class="num">${CPAG[k]}</b> 枚金幣！</p>${cpStar(id,1)}${loZ(E.z)}`)}});
 if(E.a)loPlay(id,E.bg,E.a,ask);else ask()}
// ---- 紙條：幫忙澆水或小禮物 ----
function cpNoteGo(id){const i=cpNote(id);if(i<0)return fkOv(id);const m=LONT[id][i],p=loLet(id,m[1]);
 rqStart({n:1,title:`✉️ ${N2NAME[id]}留的紙條`,paper:p,qs:[[m[2],m[3]]],back:()=>fkOv(id),stopTxt:'晚點再看',done:ok=>{if(!ok)return openOv(`<h2>再讀一次吧！</h2><p>紙條還在這裡，看看答案在哪一句。</p><div class="row"><button data-fk="${id}">返回</button><button class="pri" data-cpnote="${id}">再讀一次</button></div>`);
  if(cpNote(id)<0)return fkOv(id);loS(id).nt=fDay();let r;if(m[0]==='w'){const L=cpDry();L.forEach(fWater);r=`<p>🚿 ${N2NAME[id]}幫你澆好了 <b class="num">${L.length}</b> 格作物！</p>`}else r=fkRow(id,fkRnd(),'已經收好了');save();cpDone(id,'<img class="ic" src="icon/mail.webp" alt=""> 讀懂了！',r+cpStar(id,.25)+loZ(m[4]))}})}
// 婚禮禮服：[圖, 第幾欄]
const WDS={zhe:['a',0],xiang:['a',1],hai:['a',2],qing:['b',0],kexin:['b',1],annie:['b',2]},wdPic=(id,m='n')=>WDS[id]?`<svg viewBox="${WDS[id][1]*210} ${m==='h'?245:0} 210 245" xmlns="http://www.w3.org/2000/svg"><image href="fest/wed_${WDS[id][0]}.webp" width="630" height="490"/></svg>`:npc2Pic(id,m);
// ---- 婚禮：1 束豪華花束＋5 題全對 ----
function cpWedOv(id){if(!cpWed(id))return fkOv(id);const b=(gb().fl_bouquet||0)>0;openOv(`<div class="npcov"><div class="npcp">${npc2Pic(id,'h')}</div><div><h2>💍 舉行婚禮</h2><p>你和${N2NAME[id]}一起走過了好多日子。鎮上的大家都準備好了！</p><p class="sub">${b?'會用掉 1 束豪華花束。5 題全對，婚禮就完成；沒全對可以再試，花束不會不見。':'要先準備 1 束豪華花束，花店賣 40 枚。'}</p></div></div><div class="row"><button data-fk="${id}">再等一下</button>${b?`<button class="pri" data-cpwedgo="${id}">💐 開始婚禮</button>`:'<button class="pri" data-shop-go="flower">💐 去花店</button>'}</div>`)}
function cpWedGo(id){if(!cpWed(id)||!((gb().fl_bouquet||0)>0))return cpWedOv(id);const E=LOWD[id],bg='fest/bg_wedding',o={fl:'fl_bouquet',wd:1};
 loPlay(id,bg,E.a,()=>rqStart({n:5,keep:1,title:'💍 婚禮的誓言',paper:`<div class="npcov sm"><div class="npcp">${wdPic(id)}</div><img class="lofq" src="shops/fl_bouquet.webp" alt="花束"><p class="sub">選出最適合的回答</p></div>`,qs:LOWQ,back:()=>fkOv(id),stopTxt:'先離開',
  done:ok=>ok<5?loMiss(id,ok,`data-cpwedgo="${id}"`,"Take a deep breath. We have all the time in the world.",5):loPlay(id,bg,E.b,()=>{if(!cpWed(id)||!((gb().fl_bouquet||0)>0))return fkOv(id);gfAdd('fl_bouquet',-1);loS(id).wd=fDay();award(50);openOv(`<h2>💍 新婚快樂！</h2><div class="losc ${S.hero?'wd':''}" style="background-image:url(${loBg(bg)})"><div class="loch">${wdPic(id,'h')}</div>${S.hero?`<img class="lome" src="hero/${S.hero}_wh.webp" alt="">`:''}<img class="lofl" src="shops/fl_bouquet.webp" alt="花束"></div><p>你和${N2NAME[id]}結婚了！全鎮的人都來祝福你們。</p><p>得到 <b class="num">50</b> 枚金幣！</p><p class="sub">之後還是可以每星期約會，也會繼續收到紙條。</p>${loZ(E.z)}<div class="row"><button class="pri" data-fk="${id}">好</button></div>`);ttlCheck()},o)}),o)}
// ---- 回憶：重看 ----
function cpMem(id){const s=loG(id),B=(t,k)=>`<button data-cpre="${k}" data-to="${id}">${t}</button>`;openOv(`<h2><img class="ic" src="icon/books.webp" alt=""> 和${N2NAME[id]}的回憶</h2><div class="loml">${(s.dt||[]).slice().sort().map(i=>B(`${cpL(id)?'💞':'🤝'} ${LOD[id][i].t}`,'d'+i)).join('')}${LOAN[id].slice(0,s.an||0).map((E,i)=>B('🎂 '+E.t,'a'+i)).join('')}${s.wd!=null?B('💍 婚禮','w0'):''}</div><div class="row"><button data-fk="${id}">返回</button></div>`)}
function cpRe(id,k){const i=+k[1],w=k[0]==='w',E=w?LOWD[id]:k[0]==='d'?LOD[id][i]:LOAN[id][i];openOv(`<h2>${w?'💍 婚禮':E.t}</h2>${E.p?loLet(id,E.p):loScr(id,w?E.a.concat(E.b):E.l&&cpL(id)?E.a.concat(E.l):E.a)}${cpTr(id,E)}<div class="row"><button class="pri" data-cpmem="${id}">返回</button></div>`)}
document.addEventListener('click',e=>{if(!S||!S.fm)return;const g=s=>e.target.closest(s);let b;if(b=g('[data-cpdates]'))return cpDates(b.dataset.cpdates);if(b=g('[data-cpgo]'))return cpGo(b.dataset.to,+b.dataset.cpgo);if(b=g('[data-cpan]'))return cpAnGo(b.dataset.cpan);if(b=g('[data-cpnote]'))return cpNoteGo(b.dataset.cpnote);if(b=g('[data-cpwed]'))return cpWedOv(b.dataset.cpwed);if(b=g('[data-cpwedgo]'))return cpWedGo(b.dataset.cpwedgo);if(b=g('[data-cpmem]'))return cpMem(b.dataset.cpmem);if(b=g('[data-cpre]'))return cpRe(b.dataset.to,b.dataset.cpre)});
