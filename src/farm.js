/* ===== 農場（第一階段） ===== */
// 作物：[id,中文,英文,季節0春1夏2秋3冬,天數,種子價,市價]
const CROPS=[['cabbage','高麗菜','cabbage',0,3,6,12],['strawberry','草莓','strawberry',0,4,8,18],['corn','玉米','corn',1,4,8,18],['watermelon','西瓜','watermelon',1,5,12,28],['sweetpotato','地瓜','sweet potato',2,3,6,12],['pumpkin','南瓜','pumpkin',2,5,12,28],['radish','白蘿蔔','radish',3,3,6,12],['cauliflower','花椰菜','cauliflower',3,4,10,22],
 // 果園的水果（orchard.js；季節填 9 表示不能種在田裡，天數＝小樹長大天數）
 ['cherry','櫻桃','cherry',9,6,60,16],['peach','桃子','peach',9,6,60,20],['apple','蘋果','apple',9,6,60,17],['tangerine','橘子','tangerine',9,6,60,17],
 // 圖書館獎勵的作物（relic.js），解鎖後才買得到；不算進「全知之書」。新作物接在後面，圖是 farm/c編號.webp（橫排 6 格）
 ['sunflower','向日葵','sunflower',1,5,10,24],['dragonpepper','龍焰辣椒','dragon pepper',2,6,20,45]];
const CRL={12:'sun',13:'pepper'},cropOn=c=>!CRL[c]||rlOn(CRL[c]),isFru=c=>CROPS[c][3]===9;
const FBG=['bg','bg_summer','bg_autumn','bg_winter']; // 春夏秋冬的農場背景
const SEAS=[['春','spring'],['夏','summer'],['秋','autumn'],['冬','winter']];
const FM_LV=1,FUP_MAX=5,FM_MACH=100,FGOLD=[.1,.2];
var FQ=null,FWQ=null,FGH=0; // FGH=1：目前在溫室裡
const GHI=100; // 溫室格子編號從 100 開始
const fP=i=>i>=GHI?S.fm.gh[i-GHI]:S.fm.plots[i],fHere=()=>FGH&&S.fm.gh?S.fm.gh:S.fm.plots;
const fDay=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
// 季節：每位玩家自己算。S.fm.d0＝春季第 1 天（開始玩的那天），一季 SLEN 天，和現實的季節無關
const SLEN=21,fOldS=d=>Math.floor((d+3)/14); // fOldS：舊版「全班同一季、14 天」的算法，只用來轉換舊存檔
function fD0(){const F=S&&S.fm;if(!F)return fDay();if(F.d0==null){const d=fDay(),a=fOldS(d);let se=a%4,k=(d+3)%14;
 // 舊存檔：留在原本的季節和天數，田裡的作物才不會因為換算而枯死
 const L=F.plots.filter(p=>p.s===2);L.forEach(p=>{if(p.se==null)p.se=fOldS(p.pd??d)%4});if(L.length&&!L.some(p=>p.se===se)){se=L[0].se;k=13}
 F.d0=d-se*SLEN-k;F.snew=1;if(F.goal)F.goal.s=F.goal.s===a?se:-1;if(S.fs&&S.fs.kg!=null)S.fs.kg=S.fs.kg===a?se:-1}return F.d0}
const fSN=(d=fDay())=>Math.floor((d-fD0())/SLEN); // 第幾個季節（0 起算）
const fSeason=(d=fDay())=>(fSN(d)%4+4)%4;
const fSDay=(d=fDay())=>d-fD0()-fSN(d)*SLEN+1;
const fLeft=(d=fDay())=>SLEN-fSDay(d)+1;
const fSTxt=(d=fDay())=>`${SEAS[fSeason(d)][0]}季第 ${fSDay(d)} 天`;
function fSTell(){const F=S&&S.fm;if(!F)return;fD0();if(!F.snew)return;setTimeout(()=>{if(!S.fm.snew||!$('#ov').classList.contains('hide'))return;delete S.fm.snew;save();openOv(`<h2><img class="ic" src="icon/blossom.webp" alt="">季節變長了！</h2><p>現在一個季節有 <b>${SLEN}</b> 天，而且每個人的季節各自計算，不再跟著現實的日期。</p><p>你現在是<b>${fSTxt()}</b>，還有 ${fLeft()} 天才換季。田裡的作物和你的東西都沒有變。</p><div class="row"><button class="pri" data-close>知道了</button></div>`)},500)}
const fWkend=(d=fDay())=>(d+3)%7>=5;
const fRain0=d=>{if(fSeason(d)>1)return false;let x=(d*2654435761)>>>0;x^=x>>>13;x=Math.imul(x,1274126177)>>>0;return x%100<25},fRain=(d=fDay())=>fWx(d)==='rain'||fWx(d)==='typhoon'; // 天氣在 weather.js
const fShip=c=>Math.round(CROPS[c][6]*.6),fShipK=k=>Math.round(fShip(fKc(k))*TM[fKt(k)]);
const fIco=k=>`<img class="fico" src="farm/i_${k}.webp" alt="">`;
const cropPic=(c,col,cls='fcp')=>c>=12?`<i class="${cls}" style="background:url(farm/c${c}.webp) ${col*20}% 0/600% 100% no-repeat"></i>`:c>=8?`<i class="${cls}" style="background:url(orchard/f${c-8}.webp) center/contain no-repeat"></i>`:`<i class="${cls}" style="background-position:${col*20}% ${c*100/7}%"></i>`;
const TM={1:1,2:1.3,3:1.6,g:2.5};
const fK=(c,t)=>c+'_'+t,fKc=k=>parseInt(k),fKt=k=>{k=String(k);const i=k.indexOf('_');return i<0?(/g$/.test(k)?'g':'1'):k.slice(i+1)};
const tLbl=t=>t==='g'?'<img class="ic" src="icon/star.webp" alt="">金色':'★'+t,tCls=t=>t==='g'?'tg':'t'+t;
const fName=k=>`<span class="ftier ${tCls(fKt(k))}">${tLbl(fKt(k))}</span>${CROPS[fKc(k)][1]}`;
const fSort=o=>Object.keys(o).filter(k=>o[k]>0).sort((a,b)=>fKc(a)-fKc(b)||'123g'.indexOf(fKt(a))-'123g'.indexOf(fKt(b)));
const seedPic=(k,cls='fcpi')=>cropPic(fKc(k),0,cls+(fKt(k)==='g'?' gold':'')),itemPic=(k,cls='fcpi')=>cropPic(fKc(k),fKt(k)==='g'?5:4,cls);
function fMig(F){const fx=o=>{for(const k of Object.keys(o))if(String(k).indexOf('_')<0){const nk=fK(parseInt(k),fKt(k));o[nk]=(o[nk]||0)+o[k];delete o[k]}};fx(F.seeds);fx(F.bag);F.plots.concat(F.gh||[]).forEach(p=>{if(p.s===2&&p.t==null){p.t=p.q?'g':'1';delete p.q}})}
function fmInit(){const c0=CROPS.findIndex(c=>c[3]===fSeason());return {plots:Array.from({length:12},(_,i)=>({s:i<2?1:0})),seeds:{[c0+'_1']:3},bag:{},qa:[0,0],up:{d:0,n:0},since:fDay(),d0:fDay()}}
function fmCheck(){if(!S||!S.student||S.fm||HLV()<FM_LV)return;if(!$('#ov').classList.contains('hide'))return;S.fm=fmInit();save();fmNav();fmLetter()}
function fmNav(){if(!S.fm||NAV.some(n=>n[0]==='farm'))return;NAV.splice(1,0,['farm','sprout','農場']);$('#nav').innerHTML=NAV.map(n=>`<button data-t="${n[0]}"><b><img src="icon/${n[1]}.webp" alt=""></b>${n[2]}</button>`).join('');$('#nav').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.t===(tab==='house'?'room':tab==='quiz'||tab==='shop'?'town':tab)))}
function fmLetter(zh){const nm=esc(S.student||'friend'),nw=!passN();openOv(`<h2><img class="ic" src="icon/mail.webp" alt=""> 鎮公所寄來一封信</h2><div class="fletter">${zh?`<p>親愛的 ${nm}：</p><p>${nw?'歡迎來到我們的小鎮！希望你和毛孩會喜歡這裡的新生活。':'謝謝你住在我們的小鎮！看到你把毛孩照顧得這麼好，大家都很開心。'}</p><p>你家旁邊有一塊老農地，已經好多年沒有人用了。你願意在那裡種種蔬菜嗎？從今天起，這塊農地就是你的了！</p><p>有需要幫忙的話，歡迎到鎮公所找我們。</p><p style="text-align:right">鎮公所 敬上</p>`:`<p>Dear ${nm},</p><p>${nw?'Welcome to our town! We hope you and your pet will enjoy your new life here.':'Thank you for living in our town! Everyone is happy to see you take such good care of your pets.'}</p><p>There is an old farm next to your house. Nobody has used it for many years. Would you like to grow some vegetables there? From today, the farm is yours!</p><p>If you need any help, please come to the Town Hall.</p><p style="text-align:right">Best wishes,<br>The Town Hall</p>`}</div><p class="sub"><img class="ic" src="icon/gift.webp" alt="">隨信附上：${CROPS[fKc(Object.keys(S.fm.seeds)[0])][1]}種子 ×3。選單多了「<img class="ic" src="icon/sprout.webp" alt="">農場」。</p><div class="row"><button data-fletter="${zh?0:1}">${zh?'看英文':'看不懂？看中文'}</button><button class="pri" data-fgo>去農場看看</button></div>`)}
// ---- 題目 ----
function fWords(lv){const L=byLv[lv]||byLv[curLv()];return L}
function fMakeQ(lv){const own=lv===curLv(),w=own?lrnPick():(L0=>L0[Math.random()*L0.length|0])(fWords(lv)),L=own?byLv[w.lv]||fWords(lv):fWords(lv),m=Math.random()<.5?'e2z':'z2e',zs=new Set([w.zh]),es=new Set([w.en]),o=[w];for(const v of shuf(L)){if(o.length===4)break;if(zs.has(v.zh)||es.has(v.en)||zhHit(v.zh,w.zh))continue;zs.add(v.zh);es.add(v.en);o.push(v)}return {w,m,ops:shuf(o)}}
function fqStart(o){FQ=Object.assign({i:0,ok:0,lv:curLv()},o);fqShow()}
function fqShow(){const q=FQ.cur=fMakeQ(FQ.lv);openOv(`<div class="fqh">${FQ.pic||''}<div><h2>${FQ.title}</h2><p class="sub">${FQ.sub?FQ.sub(FQ):''}</p></div></div>
 <div class="q" style="text-align:center;font-size:${q.m==='e2z'?'30px':'26px'};margin:10px 0 4px">${q.m==='e2z'?esc(q.w.disp||q.w.en):esc(q.w.zh)+posTag(q.w)}</div><p class="sub" style="text-align:center">${q.m==='e2z'?'這個字是什麼意思？':'英文是哪一個？'}</p>
 <div class="opts">${q.ops.map((v,i)=>`<button data-fqa="${i}">${q.m==='e2z'?esc(v.zh):esc(v.disp||v.en)}</button>`).join('')}</div><div id="fqr" style="text-align:center;min-height:26px;margin-top:8px"></div><div class="row"><button data-fqstop>${FQ.stopTxt||'先不要了'}</button></div>`)}
function fqAns(i){if(!FQ||FQ.lock)return;FQ.lock=true;const q=FQ.cur,ok=q.ops[i]===q.w;S.fm.qa[ok?0:1]++;if(ok){FQ.ok++;wcAdd(q.w.en)}else erAdd(q.w);
 $('#box').querySelectorAll('[data-fqa]').forEach((b,k)=>{if(q.ops[k]===q.w)b.classList.add('ok');else if(k===i)b.classList.add('bad');b.disabled=true});opMean('data-fqa',opMap(q.ops));
 $('#fqr').innerHTML=ok?`<span style="color:var(--good)">✔ 答對了！${FQ.okTxt||''}</span>`:`<span style="color:var(--bad)">✘ 正確答案：${esc(q.m==='e2z'?q.w.zh:(q.w.disp||q.w.en))}</span>`;
 const more=FQ.each?FQ.each(ok,FQ):true;save();const me=FQ,last=more===false||(FQ.n&&FQ.i+1>=FQ.n);
 FQ.nx=()=>{if(FQ!==me)return;FQ.nx=null;FQ.lock=false;FQ.i++;if(more===false||(FQ.n&&FQ.i>=FQ.n)){const f=FQ;FQ=null;f.end&&f.end(f)}else fqShow()};
 // 答對：1.5 秒後自動繼續；答錯：等學生看完四個選項的意思，自己按「繼續」
 if(ok)return setTimeout(()=>me.nx&&me.nx(),1500);
 const r=$('#fqr').nextElementSibling;if(last)r.innerHTML='';r.insertAdjacentHTML('beforeend','<button class="pri" data-fqnx>繼續</button>');r.scrollIntoView({block:'nearest'})}
document.addEventListener('click',e=>{if(e.target.closest('[data-fqnx]'))return FQ&&FQ.nx&&FQ.nx();const a=e.target.closest('[data-fqa]');if(a)return fqAns(+a.dataset.fqa);
 if(e.target.closest('[data-fqstop]')){const f=FQ;FQ=null;closeOv();if(f&&f.stop)f.stop(f);return}
 const l=e.target.closest('[data-fletter]');if(l)return fmLetter(l.dataset.fletter==='1');
 if(e.target.closest('[data-fgo]')){closeOv();return setTab('farm')}
 const p=e.target.closest('[data-fp]');if(p)return fPlot(+p.dataset.fp);
 const b=e.target.closest('[data-fb]');if(b){const k=b.dataset.fb;if(k==='water')return fWaterAll();if(k==='seed')return fSeedShop();if(k==='ship')return fShipOv();if(k==='up')return fUpOv();if(k==='help')return fHelp();if(k==='gh'||k==='field'){FGH=k==='gh'&&S.fm.gh?1:0;closeOv();return tab==='farm'?fRefresh():(setTab('farm'),k==='gh'&&S.fm.gh&&(FGH=1,fRefresh()))}}
 const by=e.target.closest('[data-fbuy]');if(by)return fBuy(+by.dataset.fbuy,+by.dataset.n);
 const pl=e.target.closest('[data-fplant]');if(pl)return fPlant(+pl.dataset.at,pl.dataset.fplant);
 const sh=e.target.closest('[data-fsell]');if(sh)return fSell(sh.dataset.fsell,sh.dataset.n);
 if(e.target.closest('[data-fbuym]'))return fBuyMach();
 const u=e.target.closest('[data-fup]');if(u)return fUpGo(u.dataset.fup,u.dataset.hard==='1');
});
// ---- 每日更新：下雨自動澆水、枯萎 ----
function fUpdate(){fMig(S.fm);wxApply();const F=S.fm,d=fDay(),rain=fRain(d),se=fSeason(d);let dead=0;F.plots.forEach(p=>{if(p.s!==2)return;const C=CROPS[p.c];if(p.se==null)p.se=fSeason(p.pd??d);if(p.se!==se){p.s=3;p.why='season';delete p.hurt;dead++;return}if(p.g>=C[4])return;if(p.hurt){if(d-p.lw>=3){p.s=3;p.why='dry';delete p.hurt}return}if(rain&&p.lw<d){p.g++;p.lw=d;p.rain=d}if(p.g<C[4]&&d-p.lw>=3){p.s=3;p.why='dry'}});
 (F.gh||[]).forEach(p=>{if(p.s===2&&p.g<CROPS[p.c][4]&&d-p.lw>=3){p.s=3;p.why='dry'}}); // 溫室：不受換季影響，也淋不到雨
 if(dead){save();setTimeout(()=>openOv(`<h2><img class="ic" src="icon/maple.webp" alt="">換季了</h2><p>現在是${SEAS[se][0]}天。上一季沒有收成的 <b>${dead}</b> 格作物都枯萎了。</p><p class="sub">農場主人要有責任心：季末記得算好天數，成熟了就趕快收成！點枯萎的格子可以清掉重種。</p><div class="row"><button class="pri" data-close>知道了</button></div>`),300)}}
// ---- 農場畫面 ----
// h＝格子高度，一定要比 dy（上下間距）小，田地才不會疊在一起
const FG={x0:13,dx:18.7,w:17,y0:37,dy:16.4,h:15.2},FG2={x0:12,dx:15.4,w:14,y0:36,dy:12.6,h:11.6},FGG={x0:27,dx:24,w:22,y0:40,dy:23.5,h:21.8};
// 格子位置：擴大後的田地（20 格）保留原本 12 格的排列，新的格子加在右邊和下面
const fPos=(i,n)=>n<=4?[i%2,i/2|0]:n<=12||i<12?[i%4,i/4|0]:i<15?[4,i-12]:[i-15,3];
function fStage(p){const C=CROPS[p.c],f=p.g/C[4];return f>=1?3:f<.34?1:2}
function fTileIdx(p,d){if(p.s===0)return 0;if(p.s===3)return 3;if(p.s===2&&p.lw===d)return 2;return 1}
function fPlotsHTML(P,g,off,d){const cv=wxCovOn(d);return P.map((p,i)=>{const [c,r]=fPos(i,P.length),x=g.x0+c*g.dx,y=g.y0+r*g.dy;let crop='',tag='';
  if(p.s===2){const st=fStage(p),ripe=st===3;crop=cropPic(p.c,st,'fcp'+(p.t==='g'?' gold':'')+(p.hurt?' hu-'+p.hurt:''));if(p.hurt)tag=`<em class="ftag bad">${P.length>12?(p.hurt==='typhoon'?'<img class="ic" src="icon/storm.webp" alt="">':'<img class="ic" src="icon/cold.webp" alt="">'):p.hurt==='typhoon'?'<img class="ic" src="icon/storm.webp" alt="">倒了':'<img class="ic" src="icon/cold.webp" alt="">凍傷'}</em>`;else if(ripe)tag=`<em class="ftag ok">${p.t&&p.t!=='1'?tLbl(p.t)+(P.length>12?'':' 收成'):P.length>12?'<img class="ic" src="icon/basket.webp" alt="">':'可以收成'}</em>`;else if(p.lw<d)tag='<em class="ftag"><img class="ic" src="icon/drop.webp" alt=""></em>'}
  if(p.s===3)tag='<em class="ftag bad">枯萎</em>';
  return `<button class="fplot" data-fp="${i+off}" style="left:${x}%;top:${y}%;width:${g.w}%;height:${g.h}%;z-index:${10+r}" aria-label="${off?'溫室':''}第 ${i+1} 格"><i class="ftl" style="background-position:${fTileIdx(p,d)*100/3}% 0"></i>${crop}${!off&&p.s===2&&cv?`<i class="fcov ${cv}"></i>`:''}${tag}</button>`}).join('')}
const fThirst=(P,d=fDay())=>P.filter(p=>p.s===2&&!p.hurt&&p.g<CROPS[p.c][4]&&p.lw<d).length,fRipe=P=>P.filter(p=>p.s===2&&p.g>=CROPS[p.c][4]).length;
function renderGh(){const F=S.fm,d=fDay(),t=$('#town'),n=fThirst(F.gh);SCN=null;T=null;t.className='room tscn s-farm s-gh';t.style.backgroundImage='url(farm/bg_gh.webp)';
 t.innerHTML=`<div class="stop"><button data-fb="field">⬅ 農場</button><b><img class="ic" src="icon/green.webp" alt="">溫室</b></div>${fPlotsHTML(F.gh,FGG,GHI,d)}<div class="spanel fpanel"><span>${n?`還有 <b>${n}</b> 格需要澆水（答對 1 題澆 ${fCan()} 格）`:'四季的種子都能種，換季也不會枯死'}</span>${n?'<button class="pri" data-fb="water"><img class="ic" src="icon/can.webp" alt="">澆水</button>':''}<button data-fb="seed"><img class="ic" src="icon/seeds.webp" alt="">買種子</button><button data-fb="help">❓</button></div>`}
function renderFarm(){if(!S.fm)return;fSTell();fUpdate();if(FGH&&S.fm.gh)return renderGh();FGH=0;const F=S.fm,d=fDay(),rain=fRain(d),t=$('#town');SCN=null;T=null;t.className='room tscn s-farm';t.style.backgroundImage=`url(farm/${wxBg(d)}.webp)`;
 const wx=fWx(d),wp=wxPanel(),thirsty=F.plots.filter(p=>p.s===2&&!p.hurt&&p.g<CROPS[p.c][4]&&p.lw<d).length;
 let h=`<div class="stop"><b>${fIco(['spring','summer','autumn','winter'][fSeason()])} ${SEAS[fSeason()][0]}季第 ${fSDay()} 天 ${fIco(wx)} ${WXN[wx]}<small class="fleft${fLeft()<=3?' warn':''}">${fLeft()===1?'今天換季前最後一天':'還有 '+fLeft()+' 天換季'}</small></b>${fWkend()?'<b><img class="ic" src="icon/basket.webp" alt="">週末市集</b>':''}</div>`;
 h+=`<button class="fobj fship${F.gh?' lf':''}" data-fb="ship" aria-label="出貨箱"><img src="farm/t_ship.webp" alt=""><span>出貨箱</span></button>`+(F.mach?`<button class="fobj fup" data-fb="up" aria-label="種子升級機"><img src="farm/m0.webp" alt=""><span>種子升級機</span></button>`:'')+(F.gh?`<button class="fobj fgh" data-fb="gh" aria-label="溫室"><img src="farm/ghouse.webp" alt=""><span>溫室${fRipe(F.gh)?' <img class="ic" src="icon/basket.webp" alt="">':fThirst(F.gh)?' <img class="ic" src="icon/drop.webp" alt="">':''}</span></button>`:'');
 h+=wxTvObj()+hpObj();h+=fPlotsHTML(F.plots,F.plots.length>12?FG2:FG,0,d);
 const risk=F.plots.filter(p=>p.s===2&&p.g<CROPS[p.c][4]&&CROPS[p.c][4]-p.g>fLeft()-(p.lw<d?0:1)).length,ripeN=F.plots.filter(p=>p.s===2&&p.g>=CROPS[p.c][4]).length;
 h+=`<div class="spanel fpanel"><span>${wp?wp[0]:fLeft()<=3&&(ripeN||risk)?`<b class="fwarn">⚠️ 還有 ${fLeft()} 天換季！${ripeN?`${ripeN} 格可以收成，`:''}${risk?`${risk} 格來不及成熟，`:''}換季時沒收成的會枯死</b>`:rain?'今天下雨，作物自動澆好水了！':thirsty?`還有 <b>${thirsty}</b> 格需要澆水（答對 1 題澆 ${fCan()} 格）`:'點田地格子：開墾、播種、澆水、收成'}</span>${wp?wp[1]:''}${thirsty&&!rain?`<button class="pri" data-fb="water"><img class="ic" src="icon/can.webp" alt="">澆水</button>`:''}${fWkend()?'<button class="pri" data-fplace="market"><img class="ic" src="icon/basket.webp" alt="">市集</button>':''}<button data-fb="seed"><img class="ic" src="icon/seeds.webp" alt="">買種子</button><button data-fb="help">❓</button></div>`;
 t.innerHTML=h}
function fRefresh(){if(tab==='farm'){renderFarm();renderView()}}
function fPlot(i){const F=S.fm,p=fP(i),d=fDay();
 if(p.s===0)return fqStart({title:'<img class="ic" src="icon/axe.webp" alt="">開墾這塊地',sub:()=>'答對 1 題就能把草地翻成可以播種的土（答錯可以再答一題）',pic:'<img class="fqpic" src="farm/t_hoe.webp" alt="">',each:ok=>{if(ok){p.s=1}return !ok},stop:()=>fRefresh(),end:f=>{closeOv();if(f.ok)toast('翻好土了！可以播種了');fRefresh()}});
 if(p.s===1)return fSeedPick(i);
 if(p.s===3){p.s=1;delete p.c;delete p.why;save();toast('清掉枯萎的作物了，可以重新播種');return fRefresh()}
 if(p.hurt)return wxFix(p);
 const C=CROPS[p.c];
 if(p.g>=C[4])return fHarvest(i);
 if(p.lw>=d)return toast(`今天已經澆過水了，${C[1]}還要再長 ${C[4]-p.g} 天`);
 let n=1;fqStart({title:`<img class="ic" src="icon/can.webp" alt="">幫${C[1]}澆水`,sub:()=>`答對 1 題就能澆水（再 ${C[4]-p.g} 天成熟）`,pic:fCanPic(),each:ok=>{if(ok)n=fWaterN(p);return !ok},stop:()=>fRefresh(),end:f=>{closeOv();if(f.ok)toast(n>1?`一次澆好 ${n} 格了！`:'澆好水了！');fRefresh()}})}
function fWater(p){const d=fDay();if(p.lw<d){p.g++;p.lw=d}}
const fDry=()=>fHere().filter(p=>p.s===2&&!p.hurt&&p.g<CROPS[p.c][4]&&p.lw<fDay()),fCanPic=()=>`<img class="fqpic" src="${tlPic('can',tlLv('can'))}" alt="">`;
// 一次澆水：先澆 p，再澆附近還沒澆的，格數看澆水壺等級（mine.js 的 fCan）
function fWaterN(p){const L=[p,...fDry().filter(q=>q!==p)].slice(0,fCan());L.forEach(fWater);return L.length}
function fWaterAll(){const L=fDry;if(!L().length)return toast('都澆好了！');
 fqStart({title:'<img class="ic" src="icon/can.webp" alt="">幫作物澆水',sub:()=>`每答對 1 題澆 ${fCan()} 格・還有 ${L().length} 格`,pic:fCanPic(),stopTxt:'先澆到這裡',each:ok=>{if(ok){const p=L()[0];if(p)fWaterN(p)}return L().length>0},end:()=>{closeOv();toast('全部澆好水了！');fRefresh()},stop:()=>fRefresh()})}
function fSeedPick(i){const G=i>=GHI,F=S.fm,ks=fSort(F.seeds),se=fSeason();
 if(!ks.length)return openOv(`<h2><img class="ic" src="icon/seeds.webp" alt="">沒有種子</h2><p>先去買種子吧！現在是${SEAS[se][0]}天，可以種${CROPS.filter((c,i)=>c[3]===se&&cropOn(i)).map(c=>c[1]).join('、')}。</p><div class="row"><button data-close>關閉</button><button class="pri" data-fb="seed">買種子</button></div>`);
 openOv(`<h2><img class="ic" src="icon/seeds.webp" alt="">要種什麼？</h2><p class="sub">${G?'溫室裡四季的種子都能種。':`現在是${SEAS[se][0]}天，只能種${SEAS[se][0]}天的作物。`}種子是幾星，長出來的作物就是幾星。</p><div class="grid">${ks.map(k=>{const c=fKc(k),C=CROPS[c],ok=G||C[3]===se,late=!G&&ok&&C[4]>fLeft();return `<div class="card">${seedPic(k)}<b>${fName(k)}</b><small class="num">x${F.seeds[k]}・${C[4]} 天成熟</small>${late?`<small class="fwarn">⚠️ 這季只剩 ${fLeft()} 天，來不及成熟，換季時會枯死</small>`:''}<button class="pri" data-fplant="${k}" data-at="${i}" ${ok?'':'disabled'}>${ok?'種下去':SEAS[C[3]][0]+'天才能種'}</button></div>`}).join('')}</div><div class="row"><button data-fb="seed">買種子</button><button data-close>關閉</button></div>`)}
function fPlant(i,k){const F=S.fm,p=fP(i);if(!F.seeds[k]||!p||p.s!==1||(i<GHI&&CROPS[fKc(k)][3]!==fSeason()))return;F.seeds[k]--;if(!F.seeds[k])delete F.seeds[k];Object.assign(p,{s:2,c:fKc(k),t:fKt(k),g:0,lw:fDay()-1,pd:fDay(),se:fSeason()});delete p.why;save();closeOv();toast(`種下${CROPS[p.c][1]}了！記得每天澆水`);fRefresh()}
function fHarvest(i){const F=S.fm,p=fP(i),k=fK(p.c,p.t||'1'),C=CROPS[p.c],t=fKt(k);F.bag[k]=(F.bag[k]||0)+1;S.cnt=S.cnt||{};S.cnt.harvest=(S.cnt.harvest||0)+1;p.s=1;delete p.c;delete p.t;save();
 openOv(`<div style="text-align:center"><h2><img class="ic" src="icon/basket.webp" alt="">收成了！</h2>${itemPic(k,'fcpi big')}<p style="font-size:20px"><b>${fName(k)}</b> <span class="en">${C[2]}</span></p><p class="sub">放進背包了。${t==='g'?'<img class="ic" src="icon/star.webp" alt="">金色作物可以賣高價，也能送給居民，但不能放進種子升級機。':`可以拿到出貨箱賣、等週末市集賣更好的價錢，或放進種子升級機做出${t==='3'?'★3 種子（有機會出現 <img class="ic" src="icon/star.webp" alt="">金色種子）':'★'+(+t+1)+' 種子'}。`}</p></div><div class="row"><button class="pri" data-close>太好了</button></div>`);fRefresh()}
// ---- 種子店 ----
function fSeedShop(){const se=fSeason(),F=S.fm;openOv(`<h2><img class="ic" src="icon/seeds.webp" alt="">種子店（阿福伯）</h2><p class="sub">現在是${SEAS[se][0]}天（${SEAS[se][1]}），還有 ${fLeft()} 天換季。你有 <span class="gi">${gemSVG()}</span> <b class="num">${S.gems}</b></p><div class="grid">${CROPS.map((C,c)=>C[3]!==se||!cropOn(c)?'':`<div class="card">${cropPic(c,0,'fcpi')}<b>${C[1]} <span class="en">${C[2]}</span></b><small>${C[4]} 天成熟・市集約 ${C[6]} 枚</small>${C[4]>fLeft()?`<small class="fwarn">⚠️ 這季只剩 ${fLeft()} 天，現在種在田裡會來不及成熟</small>`:''}<small>${(()=>{const own=Object.keys(F.seeds).filter(k=>fKc(k)===c&&F.seeds[k]>0);return own.length?'你有：'+own.map(k=>`${tLbl(fKt(k))} ${F.seeds[k]} 包`).join('、'):'你還沒有這種種子'})()}</small><button class="pri" data-fbuy="${c}" data-n="1" ${S.gems<C[5]?'disabled':''}><span class="price">${gemSVG()}<span class="num">${C[5]}</span></span></button><button data-fbuy="${c}" data-n="5" ${S.gems<C[5]*5?'disabled':''}>買 5 包 <span class="num">${C[5]*5}</span></button></div>`).join('')}</div><p class="sub">其他季節的種子，等季節到了再來買喔。</p>${F.mach?'':`<div class="fmach"><img src="farm/m0.webp" alt=""><div><b><img class="ic" src="icon/gears.webp" alt="">種子升級機</b><small>買了會裝在農場。把收成的作物放進去答 3 題，做出高一星的種子；★3 作物還有機會做出金色種子！</small></div><button class="pri" data-fbuym ${S.gems<FM_MACH?'disabled':''}><span class="price">${gemSVG()}<span class="num">${FM_MACH}</span></span></button></div>`}<div class="row"><button data-close>關閉</button></div>`)}
function fBuy(c,n){const C=CROPS[c],cost=C[5]*n;if(!cropOn(c))return;if(S.gems<cost)return toast('金幣不夠，去學校答題賺金幣吧！');S.gems-=cost;S.fm.seeds[fK(c,1)]=(S.fm.seeds[fK(c,1)]||0)+n;save();renderTop();toast(`買了 ${n} 包${C[1]}種子`);fSeedShop();if(tab==='farm')renderView()}
function fBuyMach(){if(S.fm.mach)return;if(S.gems<FM_MACH)return toast('金幣不夠，去學校答題賺金幣吧！');S.gems-=FM_MACH;S.fm.mach=1;save();renderTop();openOv(`<div style="text-align:center"><img class="fqpic big" src="farm/m2.webp" alt=""><h2><img class="ic" src="icon/gears.webp" alt="">種子升級機裝好了！</h2><p>種子升級機已經裝在農場的水井旁邊。點它，把收成的作物放進去，就能做出高一星的種子（一天 ${FUP_MAX} 次）。</p></div><div class="row"><button class="pri" data-close>太好了</button></div>`);fRefresh()}
// ---- 出貨箱 ----
function fShipOv(){const F=S.fm,ks=fSort(F.bag),fi=fiShip()+xsShip(),bx=$('#box'),keep=bx&&$('#shipb')?bx.scrollTop:0;openOv(`<div class="fqh"><img class="fqpic" src="farm/t_ship.webp" alt=""><div><h2 id="shipb"><img class="ic" src="icon/crate.webp" alt="">出貨箱</h2><p class="sub">作物、水果、魚、礦石、料理都能在這裡賣。作物和水果的價格是市集的 6 成，星等越高越值錢：★2 ×1.3、★3 ×1.6、<img class="ic" src="icon/star.webp" alt="">金色 ×2.5。</p></div></div>${ks.length?`${fi?'<h3 class="fh3"><img class="ic" src="icon/sprout.webp" alt=""> 作物和水果</h3>':''}<div class="grid">${ks.map(k=>`<div class="card">${itemPic(k)}<b>${fName(k)}</b><small class="num">x${F.bag[k]}・每個 ${fShipK(k)} 枚</small><button class="pri" data-fsell="${k}" data-n="1">賣 1 個</button><button data-fsell="${k}" data-n="all">全部賣出</button></div>`).join('')}</div>`:fi?'':'<p class="empty">還沒有東西可以賣，先去收成、釣魚或挖礦吧！</p>'}${fi}<div class="row"><button data-close>關閉</button></div>`);if(keep)$('#box').scrollTop=keep}
function fSell(k,n){const F=S.fm,have=F.bag[k]||0,q=n==='all'?have:Math.min(1,have);if(!q)return;const pr=fShipK(k)*q;F.bag[k]-=q;if(!F.bag[k])delete F.bag[k];award(pr);toast(`賣出 ${q} 個${CROPS[fKc(k)][1]}，得到 ${pr} 枚金幣`);fShipOv();if(tab==='farm'||tab==='bag')renderView()}
// 出貨箱裡的礦石和料理（價格和鐵匠鋪、餐廳一樣，兩邊都能賣）；t：o 礦石、d 料理
const xsDef=()=>({o:{t:'<img class="ic" src="icon/pick.webp" alt="">礦石',s:'也可以賣給鐵匠鋪的可欣，價錢一樣。升級工具會用到礦石，記得留一些。',u:'個',b:(S.mn||{}).ore||{},L:Object.keys(ORE),n:k=>ORE[k][0],p:k=>ORE[k][2],i:k=>mnImg(k,'mnic')},d:{t:'<img class="ic" src="icon/pot.webp" alt="">料理',s:'也可以賣給餐廳的傑克叔，價錢一樣。',u:'份',b:gb(),L:Object.keys(GF).filter(k=>k.startsWith('d_')),n:k=>GF[k][0],p:k=>GF[k][2],i:k=>gfPic(k)},r:{t:'琥珀',s:'打磨過的比較值錢，也可以在背包裡做成房間的擺飾。',u:'個',b:(S.rn||{}).a||{},L:Object.keys(RNA),n:k=>RNA[k][0],p:k=>RNA[k][2],i:k=>rlImg(k,'mnic')}});
function xsShip(){const D=xsDef();return Object.keys(D).map(t=>{const d=D[t],L=d.L.filter(k=>d.b[k]>0);return L.length?`<h3 class="fh3">${d.t}</h3><p class="sub">${d.s}</p><div class="grid">${L.map(k=>`<div class="card">${d.i(k)}<b>${d.n(k)}</b><small class="num">x${d.b[k]}・每${d.u} ${d.p(k)} 枚</small><button class="pri" data-xsell="${t}:${k}" data-n="1">賣 1 ${d.u}</button><button data-xsell="${t}:${k}" data-n="all">全部賣出</button></div>`).join('')}</div>`:''}).join('')}
function xsSell(x,n){const [t,k]=x.split(':'),d=xsDef()[t];if(!d||!d.L.includes(k))return;const h=d.b[k]||0,q=n==='all'?h:Math.min(1,h);if(!q)return;d.b[k]-=q;if(!d.b[k])delete d.b[k];const c=d.p(k)*q;award(c);toast(`賣出 ${q} ${d.u}${d.n(k)}，得到 ${c} 枚金幣`);fShipOv();if(tab==='farm'||tab==='bag')renderView()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-xsell]');if(b&&S&&S.fm)xsSell(b.dataset.xsell,b.dataset.n)});
// ---- 種子升級機 ----
function fUpLeft(){const F=S.fm,d=fDay();if(F.up.d!==d)F.up={d,n:0};return FUP_MAX-F.up.n}
function fUpOv(){if(!S.fm.mach)return openOv(`<div class="fqh"><img class="fqpic" src="farm/m0.webp" alt="" style="filter:grayscale(1);opacity:.6"><div><h2><img class="ic" src="icon/gears.webp" alt="">種子升級機</h2><p>還沒有種子升級機喔！到種子店向阿福伯買一台（<b class="num">${FM_MACH}</b> 枚金幣）。把收成的作物放進去答題，就能做出高一星的種子。</p></div></div><div class="row"><button data-close>關閉</button><button class="pri" data-fb="seed">去種子店</button></div>`);
 const F=S.fm,ks=fSort(F.bag).filter(k=>fKt(k)!=='g'&&!isFru(fKc(k))),left=fUpLeft(),nx=nxLv();
 openOv(`<div class="fqh"><img class="fqpic" src="farm/m0.webp" alt=""><div><h2><img class="ic" src="icon/gears.webp" alt="">種子升級機</h2><p class="sub">放進 1 個收成的作物，3 題全對就做出高一星的種子；選挑戰題（高一級的題目）可以拿到 2 包！今天還能用 <b>${left}</b> 次。</p></div></div>
 <table class="ftb"><tr><th>放進去</th><th>一般題（${LN(curLv())}）</th>${nx?`<th>挑戰題（${LN(nx)}）</th>`:''}</tr><tr><td>★1 作物</td><td>★2 種子 ×1</td>${nx?'<td><b>★2 種子 ×2</b></td>':''}</tr><tr><td>★2 作物</td><td>★3 種子 ×1</td>${nx?'<td><b>★3 種子 ×2</b></td>':''}</tr><tr><td>★3 作物</td><td>${FGOLD[0]*100}% <img class="ic" src="icon/star.webp" alt="">金色種子</td>${nx?`<td><b>${FGOLD[1]*100}% <img class="ic" src="icon/star.webp" alt="">金色種子</b></td>`:''}</tr></table><p class="sub">★3 作物沒抽到金色時，會得到 1 包 ★3 種子，可以再種再試。</p>
 <p class="sub">沒有全對的話，作物會還給你。<img class="ic" src="icon/star.webp" alt="">金色作物不能放進來，要賣掉或送人。</p>
 ${!left?'<p class="empty">今天的次數用完了，明天再來！</p>':ks.length?`<div class="grid">${ks.map(k=>`<div class="card">${itemPic(k)}<b>${fName(k)}</b><small class="num">x${F.bag[k]}</small><button class="pri" data-fup="${k}" data-hard="0">一般題</button>${nx?`<button data-fup="${k}" data-hard="1">挑戰題</button>`:''}</div>`).join('')}</div>`:'<p class="empty">背包裡沒有可以放進去的作物，先去收成吧！</p>'}<div class="row"><button data-close>關閉</button></div>`)}
function fUpGo(k,hard){const F=S.fm,t=fKt(k);if(!F.bag[k]||t==='g'||isFru(fKc(k))||fUpLeft()<=0)return;const nx=nxLv();hard=hard&&!!nx;const lv=hard?nx:curLv(),c=fKc(k);F.bag[k]--;if(!F.bag[k])delete F.bag[k];F.up.n++;save();
 const back=()=>{F.bag[k]=(F.bag[k]||0)+1;save()};
 fqStart({n:3,lv,title:'<img class="ic" src="icon/gears.webp" alt="">種子升級機運轉中…',sub:f=>`第 ${f.i+1}／3 題・${hard?'挑戰題':'一般題'}・放入：${tLbl(t)} ${CROPS[c][1]}`,pic:'<img class="fqpic spin" src="farm/m1.webp" alt="">',stopTxt:'停止（作物還給你）',stop:()=>{back();fRefresh()},
  end:f=>{const ok=f.ok===3;let nt=null;let cnt=1;if(ok){nt=t==='1'?'2':t==='2'?'3':(Math.random()<FGOLD[hard?1:0]?'g':'3');if(hard&&t!=='3')cnt=2;const nk=fK(c,nt);F.seeds[nk]=(F.seeds[nk]||0)+cnt;S.cnt=S.cnt||{};if(nt==='g')S.cnt.gold=(S.cnt.gold||0)+1}else back();save();
   const nk=ok?fK(c,nt):null;
   openOv(`<div style="text-align:center"><img class="fqpic big" src="farm/${ok?'m2':'m0'}.webp" alt=""><h2>${nt==='g'?'✨ 出現金色種子了！':ok?'<img class="ic" src="icon/seeds.webp" alt="">做出種子了！':'這次沒有成功'}</h2>${ok?seedPic(nk,'fcpi big'):''}<p>答對 ${f.ok}／3 題。${ok?`得到 <b>${fName(nk)}種子 ×${cnt}</b>！${cnt===2?'（挑戰題加倍）':''}${t==='3'&&nt==='3'?'這次沒抽到金色，種出 ★3 作物再來試試看！':''}`:`${tLbl(t)} ${CROPS[c][1]}還給你了，3 題全對才會成功喔！`}</p></div><div class="row"><button class="pri" data-close>好</button></div>`);fRefresh()}})}
// ---- 說明、側欄、背包 ----
function fHelp(){openOv(`<h2><img class="ic" src="icon/sprout.webp" alt=""> 農場怎麼玩</h2><ul class="fhelp"><li>點<b>草地</b>：答對 1 題就能開墾。</li><li>點<b>翻好的土</b>：選種子種下去。</li><li>每天<b>澆水</b>：答對 1 題就能澆水，澆過水才會長大；到鐵匠鋪升級澆水壺，一題可以澆更多格。下雨天會自動澆好。</li><li>連續 3 天沒澆水，作物會枯萎。</li><li><b><img class="ic" src="icon/tv.webp" alt="">天氣預報</b>：每天用英文播報明天和後天的天氣，答對問題 +2 枚金幣。</li><li>夏天會有<b>颱風</b>、冬天會有<b>寒流</b>，來的前兩天預報就會說。看完預報、答對 2 題就能保護整片田；沒保護的作物會受傷，要答題救回來。溫室不受影響。</li><li>成熟了就點它<b>收成</b>，拿到出貨箱賣、等週末市集，或送給鎮上的居民。</li><li><b><img class="ic" src="icon/apple.webp" alt="">果園</b>：在小鎮地圖的右上方，可以種果樹。</li><li>開始玩的那天是<b>春季第 1 天</b>，每 ${SLEN} 天換一個季節，每季能種的作物不一樣。</li><li>每一季的第 15 到 18 天，鎮上有<b>節日</b>。</li><li><b>換季時，沒收成的作物（包括已經成熟的）全部會枯死！</b>季末要算好天數，成熟了就趕快收成。</li><li><b>溫室</b>：請木工坊的大山師傅蓋。四季的種子都能種，換季也不會枯死；但是淋不到雨，每天都要自己澆水。</li><li><b>更大的田地</b>：也可以請大山師傅開墾，從 12 格變成 20 格。</li><li><b>種子升級機</b>：在種子店花 ${FM_MACH} 枚金幣買。放進 1 個作物答 3 題，全對就做出高一星的種子（選挑戰題可以做出 2 包）：★1 作物 → ★2 種子 → ★2 作物 → ★3 種子 → ★3 作物 → 有機會做出 <img class="ic" src="icon/star.webp" alt="">金色種子。星等越高賣越貴。<img class="ic" src="icon/star.webp" alt="">金色作物不能放進升級機。</li></ul><div class="row"><button class="pri" data-close>知道了</button></div>`)}
function fmView(){const F=S.fm;if(!F)return '';fMig(F);const sd=fSort(F.seeds),bg=fSort(F.bag);
 return `<h2><img class="ic" src="icon/sprout.webp" alt=""> 我的農場</h2><p class="sub">${fSTxt()}・農場答題 <b class="num">${F.qa[0]}</b> 題答對</p><h3 class="fh3">種子</h3>${sd.length?`<div class="fchips">${sd.map(k=>`<span>${seedPic(k,'fcpi sm')}${fName(k)} ×${F.seeds[k]}</span>`).join('')}</div>`:'<p class="empty">沒有種子</p>'}<h3 class="fh3">收成的作物和水果</h3>${bg.length?`<div class="fchips">${bg.map(k=>`<span>${itemPic(k,'fcpi sm')}${fName(k)} ×${F.bag[k]}</span>`).join('')}</div>`:'<p class="empty">還沒有收成</p>'}<div class="row" style="justify-content:flex-start"><button data-fb="seed"><img class="ic" src="icon/seeds.webp" alt="">買種子</button><button data-fb="ship"><img class="ic" src="icon/crate.webp" alt="">出貨箱</button>${F.mach?'<button data-fb="up"><img class="ic" src="icon/gears.webp" alt="">種子升級機</button>':''}${F.gh?'<button data-fb="gh"><img class="ic" src="icon/green.webp" alt="">溫室</button>':''}<button data-orch><img class="ic" src="icon/apple.webp" alt="">果園</button><button data-fb="help">❓ 怎麼玩</button></div>`}
function fmBagAppend(){if(!S.fm)return;const F=S.fm;fMig(F);const bg=fSort(F.bag),sd=fSort(F.seeds);if(!bg.length&&!sd.length)return;
 $('#view').insertAdjacentHTML('beforeend',`<h2 style="margin-top:16px"><img class="ic" src="icon/sprout.webp" alt=""> 農場</h2><div class="grid">${sd.map(k=>`<div class="card">${seedPic(k)}<b>${fName(k)}種子</b><small class="num">x${F.seeds[k]}</small></div>`).join('')}${bg.map(k=>`<div class="card">${itemPic(k)}<b>${fName(k)}</b><small class="num">x${F.bag[k]}</small><button data-fb="ship">拿去出貨箱</button></div>`).join('')}</div>`)}
