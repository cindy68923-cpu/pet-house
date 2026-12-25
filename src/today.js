/* ===== 今天的日期：上方列的 📅 按鈕，點開是這一週（採購單、週末市集都看現實的星期幾） ===== */
const TDW='一二三四五六日',tdD=(d=fDay())=>new Date(d*864e5),tdW=(d=fDay())=>(d+3)%7;
const tdShort=()=>`${tdD().getUTCMonth()+1}/${tdD().getUTCDate()} 週${TDW[tdW()]}`;
const tdLong=()=>`${tdD().getUTCMonth()+1} 月 ${tdD().getUTCDate()} 日 星期${TDW[tdW()]}`;
const tdBtn=()=>`<button class="tdb" data-today aria-label="今天是 ${tdLong()}"><img class="ic" src="icon/cal.webp" alt=""> ${S.fm?`${SEAS[fSeason()][0]}季第 ${fSDay()} 天`:tdShort()}</button>`;
const tdLine=()=>`<p class="tdl"><img class="ic" src="icon/cal.webp" alt="">今天是 <b>${tdLong()}</b></p>`;
function tdOv(){const d=fDay(),w=tdW(d),po=k=>{const P=poNow(k);return P.done?'<img class="ic" src="icon/check.webp" alt="">已經送到了':P.late?'過了期限，下週一再來':'<img class="ic" src="icon/card.webp" alt="">還沒送'};
 openOv(`<h2><img class="ic" src="icon/cal.webp" alt=""> ${S.fm?fSTxt():tdLong()}</h2>${S.fm?`<p class="sub">今天是 ${tdLong()}・還有 ${fLeft()} 天換季</p>`:''}${evNow()?`<div class="evc"><b><img class="ic" src="icon/firework.webp" alt="">${evLbl(evNow())}</b><span>跨年活動進行中</span><button class="pri" data-ev="home">去看看</button></div>`:''}${S.fm?fvToday():''}<div class="tdw">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((n,i)=>`<div class="${i===w?'on':''}"><small class="en">${n}</small><b class="num">${tdD(d-w+i).getUTCDate()}</b></div>`).join('')}</div>${S.fm?`<ul class="fhelp"><li>週末市集：${fWkend()?'今天開市！':`還有 ${5-w} 天開市（星期六、日）`}</li><li>餐廳採購單：${po('rest')}</li><li>民宿採購單：${po('inn')}</li></ul><p class="sub">採購單每個星期一換新的。</p>`:''}<div class="row"><button class="pri" data-close>關閉</button></div>`)}
document.addEventListener('click',e=>{if(e.target.closest('[data-today]')&&S)tdOv()});
