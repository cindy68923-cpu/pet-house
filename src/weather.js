/* ===== 天氣：晴、雨、颱風（夏）、寒流（冬）＋英文電視預報 =====
   每個夏天 1 次颱風、每個冬天 1 次寒流，在第 5–13 天的平日（不撞週末市集和節日；每位玩家的季節不同，天氣也不同），兩天前開始預報。
   沒保護的作物會倒掉／凍傷（p.hurt），答 1 題救 1 格；不會直接死掉。
   存檔：S.fm.wxd 已處理到哪天、S.fm.cov 已保護的日子、S.fm.tv={d,ok} 今天的預報作答。 */
const wxH=(a,b)=>{let x=Math.imul(a+77,2654435761)^Math.imul(b+13,1597334677);x^=x>>>15;x=Math.imul(x,1274126177);return (x^x>>>13)>>>0};
const wxBad=d=>{const s=fSeason(d);if(s!==1&&s!==3)return '';const n=fSDay(d);if(n<5||n>13)return '';const st=d-n+1,L=[5,6,7,8,9,10,11,12,13].filter(x=>(st+x+2)%7<5);return n===L[wxH(st,s)%L.length]?(s===1?'typhoon':'cold'):''};
const fWx=(d=fDay())=>wxBad(d)||(fRain0(d)?'rain':'sun');
const WXN={sun:'晴',rain:'下雨',typhoon:'颱風',cold:'寒流'},WXBG={typhoon:'bg_typhoon',cold:'bg_cold'};
const wxBg=d=>{const w=fWx(d),s=fSeason(d);return WXBG[w]||(w==='rain'?(s===1?'bg_rain2':'bg_rain'):FBG[s])};
const DAYN=[['Monday','星期一'],['Tuesday','星期二'],['Wednesday','星期三'],['Thursday','星期四'],['Friday','星期五'],['Saturday','星期六'],['Sunday','星期日']],wxDay=d=>DAYN[(d+3)%7];
const wxNext=(d=fDay())=>wxBad(d+1)?d+1:wxBad(d+2)?d+2:0;
// ---- 天氣造成的影響（每次進農場時結算） ----
function wxApply(){const F=S.fm,d=fDay();if(F.wxd==null)F.wxd=d;let hit=0,k0=0,safe=0;
 for(let k=Math.max(F.wxd+1,d-SLEN);k<=d;k++){const w=wxBad(k);if(!w)continue;const L=F.plots.filter(p=>p.s===2&&p.pd<k&&(p.se==null||p.se===fSeason(k)));if(!L.length)continue;k0=k;if(F.cov===k)safe=L.length;else L.forEach(p=>{if(!p.hurt){p.hurt=w;hit++}})}
 if(F.wxd!==d){F.wxd=d;save()}
 if(!k0)return;const w=wxBad(k0),ty=w==='typhoon';if(safe&&ty){S.cnt=S.cnt||{};S.cnt.storm=(S.cnt.storm||0)+1}setTimeout(()=>{if($('#ov').classList.contains('hide'))openOv(safe?`<div style="text-align:center"><img class="fqpic big" src="farm/w_net.webp" alt=""><h2><img class="ic" src="icon/shield.webp" alt="">作物都平安！</h2><p>${ty?'颱風來了，還好你先蓋了防護網':'寒流來了，還好你先蓋了保溫布'}，<b>${safe}</b> 格作物都沒有受傷。</p></div><div class="row"><button class="pri" data-close>太好了</button></div>`:`<h2>${fIco(w)} ${ty?'颱風來過了':'寒流來過了'}</h2><p><b>${hit}</b> 格作物${ty?'被風吹倒了':'凍傷了'}。</p><p class="sub">受傷的作物不會長大，也不能收成。答對 1 題可以救 1 格，救好就會繼續長。</p><p class="sub">颱風和寒流來的前兩天，<img class="ic" src="icon/tv.webp" alt="">天氣預報都會先說。看完預報就可以保護作物。</p><div class="row"><button data-close>等一下再救</button><button class="pri" data-wxfix>開始救作物</button></div>`)},350)}
const wxHurt=()=>S.fm.plots.filter(p=>p.s===2&&p.hurt);
function wxFix(p){const all=!p,L=()=>p?(p.hurt?[p]:[]):wxHurt();if(!L().length)return toast('作物都很好！');const ty=L()[0].hurt==='typhoon';
 fqStart({title:ty?'<img class="ic" src="icon/sprout.webp" alt="">把作物扶起來':'<img class="ic" src="icon/sprout.webp" alt="">幫作物保暖',sub:()=>all?`每答對 1 題救 1 格・還有 ${L().length} 格`:'答對 1 題就能救這格作物',pic:`<img class="fqpic" src="farm/i_${ty?'typhoon':'cold'}.webp" alt="">`,stopTxt:'先救到這裡',each:ok=>{if(ok){const q=L()[0];if(q)delete q.hurt}return L().length>0},stop:()=>fRefresh(),end:()=>{closeOv();toast(all?'作物全部救回來了！':'救回來了！');fRefresh()}})}
function wxCover(){const F=S.fm,k=wxNext();if(!k||!F.tv||F.tv.d!==fDay())return;if(F.cov===k)return toast('已經保護好了！');const ty=wxBad(k)==='typhoon';
 fqStart({title:ty?'<img class="ic" src="icon/shield.webp" alt="">蓋上防護網':'<img class="ic" src="icon/shield.webp" alt="">蓋上保溫布',sub:f=>`答對 2 題，整片田都會保護好（${f.ok}／2）`,pic:'<img class="fqpic" src="farm/w_net.webp" alt="">',each:(ok,f)=>{if(f.ok>=2){F.cov=k;return false}return true},stop:()=>fRefresh(),end:()=>{closeOv();toast(ty?'防護網蓋好了，不怕颱風！':'保溫布蓋好了，不怕寒流！');fRefresh()}})}
// ---- 英文預報 ----
// 每種天氣：[明天的說法, 後天的說法]，各 [英文, 中文]；{D} 換成星期幾
const WXT={sun0:[['Tomorrow will be warm and sunny. It will be a great day to work outside.','明天會溫暖又晴朗，很適合在戶外工作。'],['On {D}, the sky will be clear, and a soft wind will blow.','{D}天空會很晴朗，還會吹著微風。']],
 sun1:[['Tomorrow will be hot and sunny. Remember to wear a hat and drink enough water.','明天會又熱又晴朗。記得戴帽子，並喝足夠的水。'],['On {D}, the sun will be strong, and the sky will be clear all day.','{D}太陽會很大，整天都是晴朗的天空。']],
 sun2:[['Tomorrow will be cool and dry, with plenty of sunshine.','明天會涼爽乾燥，陽光充足。'],['{D} will be a nice sunny day, but the evening may be a little cool.','{D}會是舒服的晴天，不過傍晚可能會有點涼。']],
 sun3:[['Tomorrow will be cold but sunny. Wear a warm jacket when you go out.','明天會很冷，但是有陽光。出門記得穿保暖的外套。'],['On {D}, the sky will be clear, and it will feel a little warmer in the afternoon.','{D}天空晴朗，下午會覺得稍微暖和一點。']],
 rain:[['It will rain for most of the day tomorrow, so farmers will not need to water their crops.','明天大半天都會下雨，所以農夫不需要幫作物澆水。'],['On {D}, it will be cloudy and rainy. Please bring an umbrella if you go out.','{D}會是多雲有雨的天氣，出門請帶雨傘。']],
 typhoon:[['A strong typhoon will hit our town tomorrow. Heavy rain and strong winds may knock down the crops. Farmers, please cover your fields with nets today.','明天會有強烈颱風侵襲我們的小鎮。大雨和強風可能會把作物吹倒。農夫們，請在今天用網子蓋好田地。'],['A typhoon is moving toward our town and will arrive on {D}. Farmers should cover their fields with nets before it comes.','有一個颱風正朝我們的小鎮前進，會在{D}抵達。農夫應該在它來之前用網子蓋好田地。']],
 cold:[['A cold wave will reach our town tomorrow. The temperature will drop quickly, and the crops may freeze. Farmers, please cover your fields with cloth today.','明天會有寒流抵達我們的小鎮。氣溫會快速下降，作物可能會凍傷。農夫們，請在今天用布蓋好田地。'],['A cold wave is moving toward our town and will arrive on {D}. Farmers should cover their fields with cloth before it comes.','有一波寒流正朝我們的小鎮前進，會在{D}抵達。農夫應該在它來之前用布蓋好田地。']]};
const WXO={sun:'Clear and sunny.',rain:'Cloudy and rainy.',typhoon:'Very windy, with heavy rain.',cold:'Much colder than before.'};
const wxKey=(d,w)=>w==='sun'?'sun'+fSeason(d):w;
function wxNews(d=fDay()){const a=fWx(d+1),b=fWx(d+2),D=wxDay(d+2),A=WXT[wxKey(d+1,a)][0],B=WXT[wxKey(d+2,b)][1],h=wxH(d,5);
 const en=`Hello, everyone. Here is the weather report from Town TV. ${A[0]} ${B[0].replace('{D}',D[0])}`,zh=`大家好，這裡是小鎮電視台的天氣預報。${A[1]}${B[1].replace('{D}',D[1])}`,Q=[];
 // [題目, 選項（第一個正確）, 解說]
 const day=(q,w,x)=>[q,[WXO[w],...Object.keys(WXO).filter(k=>k!==w&&!(w==='typhoon'&&k==='rain')).slice(0,2).map(k=>WXO[k])],x];
 const net={typhoon:['nets','網子','strong winds and heavy rain may knock down the crops','Strong winds may damage the crops.'],cold:['cloth','布','the crops may freeze','The crops may freeze.']};
 if(net[a]){const n=net[a];Q.push(['Why should farmers cover their fields today?',[n[3],'Birds may eat the seeds.','The sun may be too strong.'],`預報說 ${n[2]}，所以要先蓋好田地。`],[`What should farmers do today?`,[`Cover their fields with ${n[0]}.`,'Give the crops more water.','Plant some new trees.'],`預報說 please cover your fields with ${n[0]} today，請大家今天就用${n[1]}蓋好田地。`])}
 else if(net[b]){const n=net[b],T=b==='typhoon'?'typhoon':'cold wave';Q.push([`When will the ${T} arrive?`,[`On ${D[0]}.`,'Tomorrow.','Next month.'],`預報說 will arrive on ${D[0]}，是${D[1]}，不是明天。`],[`What should farmers do before ${D[0]}?`,[`Cover their fields with ${n[0]}.`,'Sell all their tools.','Water the crops at night.'],`預報說 should cover their fields with ${n[0]} before it comes，要在它來之前用${n[1]}蓋好田地。`])}
 else{Q.push(day('What will the weather be like tomorrow?',a,`預報先說明天（tomorrow）的天氣：${A[1]}`),day(`What will the weather be like on ${D[0]}?`,b,`${D[0]} 是${D[1]}：${B[1].replace('{D}',D[1])}`));
  if(a==='rain')Q.push(["Why won't farmers need to water their crops tomorrow?",['It is going to rain.','The crops do not like water.','They are going on a trip.'],'預報說 It will rain for most of the day tomorrow, so…，因為明天會下雨。']);
  if((a==='rain')!==(b==='rain')){const s=a==='rain';Q.push(['Which day is better for a picnic?',s?[D[0]+'.','Tomorrow.','Neither day.']:['Tomorrow.',D[0]+'.','Neither day.'],`${s?D[1]:'明天'}是晴天，${s?'明天':D[1]}會下雨，所以${s?D[1]:'明天'}比較適合野餐。`])}}
 const q=Q[h%Q.length],r=[0,1,2].map(i=>[wxH(d,i+31),i]).sort((x,y)=>x[0]-y[0]).map(x=>q[1][x[1]]);
 return {en,zh,q:q[0],o:r,a:q[1][0],x:q[2]}}
const wxSeen=()=>S.fm.tv&&S.fm.tv.d===fDay();
function wxTv(res){const F=S.fm,N=wxNews(),k=wxNext(),seen=wxSeen(),bad=k&&wxBad(k);
 openOv(`<div class="fqh"><img class="fqpic wxtv" src="farm/w_tv.webp" alt=""><div><h2><img class="ic" src="icon/tv.webp" alt="">Weather Report</h2><button class="wxsay" data-wxsay><img class="ic" src="icon/sound.webp" alt="">聽播報</button></div></div><div class="fletter wxnews" lang="en">${esc(N.en)}</div>
 ${seen?`${res!=null?`<p style="color:var(--${F.tv.ok?'good':'bad'})"><b>${F.tv.ok?'✔ 答對了！金幣 +2':'✘ 這題答錯了'}</b></p>`:''}<div class="q en" style="font-size:18px;margin-top:8px">${esc(N.q)}</div><p><b class="en" style="color:var(--ink);font-weight:700">${esc(N.a)}</b></p><p class="sub">${esc(N.x)}</p><div class="about"><b>翻譯</b><br>${esc(N.zh)}</div>${bad&&F.cov!==k?`<p><b>${fIco(bad)} 作物還沒有保護！</b>${k===fDay()+1?'明天就來了。':'後天會來。'}</p>`:bad?'<p><b><img class="ic" src="icon/shield.webp" alt="">田地已經保護好了！</b></p>':''}<div class="row"><button data-close>關閉</button>${bad&&F.cov!==k?`<button class="pri" data-wxcov>${bad==='typhoon'?'蓋防護網':'蓋保溫布'}</button>`:''}</div>`
 :`<div class="q en" style="font-size:18px;margin-top:10px">${esc(N.q)}</div><div class="opts mkop">${N.o.map((o,i)=>`<button class="en" data-wxa="${i}">${esc(o)}</button>`).join('')}</div><div class="row"><button data-close>等一下再看</button></div>`}`);$('#box').scrollTop=0}
function wxAns(i){if(wxSeen())return;const N=wxNews(),ok=N.o[i]===N.a;S.fm.tv={d:fDay(),ok:ok?1:0};S.fm.qa[ok?0:1]++;if(ok)award(2);save();renderTop();wxTv(1);fRefresh()}
const wxTvObj=()=>`<button class="fobj fwtv" data-wxtv aria-label="天氣預報"><img src="farm/w_tv.webp" alt=""><span>天氣預報${wxSeen()?'':' <i class="wxdot">!</i>'}</span></button>`;
// 田地下方的提醒：受傷 > 還沒保護（看過預報才會說）
function wxPanel(){const F=S.fm,n=wxHurt().length,k=wxNext();if(n)return [`<b class="fwarn">${n} 格作物受傷了，答對 1 題可以救 1 格</b>`,'<button class="pri" data-wxfix><img class="ic" src="icon/sprout.webp" alt="">救作物</button>'];
 if(k&&wxSeen()&&F.cov!==k)return [`<b class="fwarn">${fIco(wxBad(k))} ${k===fDay()+1?'明天':'後天'}有${WXN[wxBad(k)]}，作物還沒有保護</b>`,'<button class="pri" data-wxcov><img class="ic" src="icon/shield.webp" alt="">保護</button>'];return null}
const wxCovOn=(d=fDay())=>S.fm.cov>=d?wxBad(S.fm.cov):'';
document.addEventListener('click',e=>{const g=q=>e.target.closest(q);let b;if(g('[data-wxtv]'))return wxTv();if(g('[data-wxsay]'))return ttsSpeak(wxNews().en);if(b=g('[data-wxa]'))return wxAns(+b.dataset.wxa);if(g('[data-wxcov]'))return wxCover();if(g('[data-wxfix]'))return wxFix()});
