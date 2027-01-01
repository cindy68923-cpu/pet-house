/* ===== 寵物小幫手 =====
   成年而且快樂 60 以上的貓狗、親密度 60 以上的成年陸龜，每隻每天幫忙 1 次、每種工作每天 1 次。效果只是加分，不取代答題。
   存檔 S.hp={d:日期,j:{工作:寵物id}} */
// 工作：[需要,名稱,效果,答題圖,完成圖,只有週末,題目[情況,[正確口令,錯,錯],中文]…]
const HPJ={
guard:['dog','顧田','趕走小偷和小鳥，撿回 6 枚金幣','raccoon','bird1',0,[
 ["A raccoon is running away with a bag of coins!",["Stop that raccoon!","Go back to sleep!","Give it more food!"],"「浣熊帶著一袋金幣逃跑了！」→「攔住那隻浣熊！」"],
 ["Some birds are eating the seeds in the field.",["Chase the birds away!","Open the window!","Wait for the bus!"],"「有小鳥在吃田裡的種子。」→「把鳥趕走！」"],
 ["It's quiet now, but the thief may come back.",["Stay here and watch the field.","Take off your scarf.","Bring me a cup of tea."],"「現在很安靜，但小偷可能會回來。」→「待在這裡看著田。」"],
 ["The raccoon has dropped the bag and run away.",["Good dog! Bring it to me.","Bad dog! Go home.","Hurry up! Eat the bag."],"「浣熊丟下袋子逃走了。」→「好狗狗！把它拿來給我。」"]]],
basket:['dog','叼籃子','今天的市集可以多擺 1 種作物','scarf','scarf',1,[
 ["The basket is full of vegetables. We're going to the market.",["Carry this basket for me, please.","Hide this basket in the river.","Sleep in this basket."],"「籃子裝滿蔬菜，我們要去市集了。」→「請幫我叼這個籃子。」"],
 ["The road is wet, and there are eggs in the basket.",["Walk slowly and be careful.","Run as fast as you can!","Throw it to me!"],"「路很滑，籃子裡還有蛋。」→「慢慢走，小心一點。」"],
 ["We have arrived at our stall.",["Put it down here.","Pick it up again.","Take it back home."],"「我們到攤位了。」→「放在這裡。」"],
 ["A customer is walking toward us and smiling.",["Sit nicely and say hello.","Bark at the customer!","Hide behind the tree."],"「有位客人笑著走過來。」→「乖乖坐好，打個招呼。」"]]],
sniff:['dog','嗅寶','在田裡嗅出寶物，偶爾挖到稀有種子','box0','box1',0,[
 ["There may be something under the ground.",["Smell the ground and find it.","Look at the sky.","Close your eyes and sing."],"「地底下可能有東西。」→「聞聞地面，把它找出來。」"],
 ["You've found the right place! What is under there?",["Dig here!","Jump over it!","Go inside!"],"「你找對地方了！底下是什麼呢？」→「挖這裡！」"],
 ["It's an old wooden box. It looks easy to break.",["Be gentle with it.","Hit it harder.","Bury it again."],"「是一個舊木箱，看起來很容易壞。」→「對它溫柔一點。」"],
 ["We can't find anything here.",["Let's try another place.","Let's stay here all night.","Let's paint this place."],"「這裡什麼都找不到。」→「我們換個地方試試看。」"]]],
mouse:['cat','抓老鼠','守住倉庫，救回 2 包當季種子','mouse0','mouse1',0,[
 ["I can hear a small noise in the storage room.",["Go and check the storage room.","Turn on the music.","Don't listen to me."],"「倉庫裡有小小的聲音。」→「去倉庫看看。」"],
 ["A mouse is eating our seeds right now!",["Catch that mouse!","Make some cookies!","Follow the train!"],"「老鼠正在吃我們的種子！」→「抓住那隻老鼠！」"],
 ["The mouse is hiding behind the box.",["Look behind the box.","Look out of the window.","Look under the bridge."],"「老鼠躲在箱子後面。」→「看看箱子後面。」"],
 ["The mouse ran out of the door. We're safe!",["Well done! You can rest now.","Oh no! Let it in again.","Be quiet! Keep running."],"「老鼠跑出門了，我們安全了！」→「做得好！你可以休息了。」"]]],
lucky:['cat','當招財貓','今天的市集多 2 位客人','tag','tag',1,[
 ["People are walking past our stall, but nobody stops.",["Wave your paw at them.","Turn your back to them.","Eat all the vegetables."],"「大家經過攤位，卻沒有人停下來。」→「對他們揮揮手。」"],
 ["A little boy wants to take a photo of you.",["Stay still and look at him.","Run up the tree!","Scratch his hand."],"「有個小男孩想幫你拍照。」→「不要動，看著他。」"],
 ["You're sitting on the price tags.",["Move over a little, please.","Sit there all day, please.","Write your name, please."],"「你坐在價格牌上了。」→「請過去一點點。」"],
 ["The market opens in five minutes.",["Come and sit on the table.","Go and take a long bath.","Leave the town tomorrow."],"「市集再五分鐘就開了。」→「來桌上坐好。」"]]],
weed:['tort','吃雜草','吃掉雜草，最多 3 格作物直接澆好水','weed0','weed2',0,[
 ["There are too many weeds around the crops.",["Eat the weeds, but not the crops.","Eat the crops, but not the weeds.","Plant more weeds, please."],"「作物旁邊的雜草太多了。」→「吃掉雜草，不要吃作物。」"],
 ["You've finished this row. There is one more on the left.",["Turn left and keep going.","Turn right and go home.","Stop and go to bed."],"「這排吃完了，左邊還有一排。」→「左轉，繼續前進。」"],
 ["That plant is a young pumpkin!",["Don't touch that one.","Finish it quickly.","Step on it, please."],"「那株是小南瓜苗！」→「別碰那一株。」"],
 ["The sun is getting very strong.",["Take a break in the shade.","Walk faster in the sun.","Put on a heavy coat."],"「太陽越來越大了。」→「到樹蔭下休息一下。」"]]],
mascot:['tort','當吉祥物','今天的市集每賣出一次多 1 枚金幣','tag','scarf',1,[
 ["Everyone loves your beautiful shell!",["Stand here so they can see you.","Hide in the dark room.","Clean the whole street."],"「大家都喜歡你漂亮的殼！」→「站在這裡，讓他們看得到你。」"],
 ["A small child wants to touch your shell.",["Let the child touch it gently.","Push the child away.","Shout at the child."],"「有個小朋友想摸你的殼。」→「讓小朋友輕輕摸。」"],
 ["The music has started, and people are dancing.",["Move your head to the music.","Cry as loudly as you can.","Fall asleep on the drum."],"「音樂開始了，大家在跳舞。」→「跟著音樂動動頭。」"],
 ["You look a little tired and thirsty.",["Come here and drink some water.","Keep working until midnight.","Climb that high wall."],"「你看起來有點累，也渴了。」→「過來喝點水。」"]]]};
const hpS=()=>{const h=S.hp=S.hp||{d:0,j:{}};if(h.d!==fDay()){h.d=fDay();h.j={}}return h},hpDid=k=>!!S&&!!S.hp&&S.hp.d===fDay()&&S.hp.j[k]!=null;
const hpImg=(k,c='fqpic')=>`<img class="${c}" src="help/${k}.webp" alt="">`,hpPet=(p,c='hpp')=>!SP[p.type].sh&&SP[p.type].spr?`<img class="${c}" src="spr/${SP[p.type].spr}_sit.webp" alt="">`:`<svg class="${c}" viewBox="0 0 400 367" aria-hidden="true">${sprSVG(p,'sit',0,0,400,367)}</svg>`;
const hpBusy=p=>Object.values(hpS().j).includes(p.id),hpWhy=p=>stageOf(p)<2?'還沒長大，成年才能幫忙':isTort(p)?((p.bond||0)<60?`親密度 ${Math.floor(p.bond||0)}／60`:''):p.f<60?`快樂 ${Math.floor(p.f)}／60，先陪牠玩吧`:'';
function hpOv(){hpS();openOv(`<h2><img class="ic" src="icon/paw.webp" alt="">寵物小幫手</h2><p class="sub">成年又快樂的毛孩可以來農場幫忙，每隻每天 1 次。看懂情況，下達正確的英文口令，牠就會出動！</p>${S.pets.map(p=>{const w=hpWhy(p),b=hpBusy(p),n=needOf(p),J=Object.keys(HPJ).filter(k=>HPJ[k][0]===n);return `<div class="hprow ${w?'off':''}">${hpPet(p)}<div><b>${esc(p.name)}</b>${w?`<small>${w}</small>`:b?`<small><img class="ic" src="icon/check.webp" alt="">今天幫忙過了：${HPJ[Object.keys(S.hp.j).find(k=>S.hp.j[k]===p.id)][1]}</small>`:`<div class="hpjb">${J.map(k=>{const H=HPJ[k],no=hpDid(k)?'今天做過了':H[5]&&!fWkend()?'週末才有市集':H[5]&&!S.fm.lic?'要先有攤位執照':k==='basket'&&S.fm.mk&&S.fm.mk.d===fDay()?'已經擺攤了':H[5]&&S.fm.mk&&S.fm.mk.d===fDay()&&S.fm.mk.closed?'已經收攤了':'';return `<button data-hpgo="${k}" data-p="${p.id}" ${no?'disabled':''}><b>${H[1]}</b><small>${no||H[2]}</small></button>`}).join('')}</div>`}</div></div>`}).join('')}<div class="row"><button class="pri" data-close>關閉</button></div>`)}
function hpGo(k,id){const p=S.pets.find(x=>x.id===id),H=HPJ[k];if(!p||!H||hpWhy(p)||hpBusy(p)||hpDid(k))return hpOv();
 rqStart({n:2,title:`<img class="ic" src="icon/paw.webp" alt="">${esc(p.name)}：${H[1]}`,paper:`<div class="hpsc">${hpPet(p)}${hpImg(H[3])}</div>`,qs:H[6].map(q=>[q[0]+' What should you say?',q[1],q[2]]),back:hpOv,done:ok=>{if(ok<2)return openOv(`<h2>${esc(p.name)}歪著頭看你……</h2><div class="hpsc">${hpPet(p)}</div><p>口令不太對，牠聽不懂。再試一次吧！</p><div class="row"><button data-hp>返回</button><button class="pri" data-hpgo="${k}" data-p="${id}">再試一次</button></div>`);
  if(hpBusy(p)||hpDid(k))return hpOv();hpS().j[k]=p.id;S.cnt=S.cnt||{};S.cnt.help=(S.cnt.help||0)+1;const F=S.fm,cs=CROPS.map((_,i)=>i).filter(i=>CROPS[i][3]===fSeason()&&cropOn(i)),c=cs[Math.random()*cs.length|0],seed=(t,n)=>{const s=fK(c,t);F.seeds[s]=(F.seeds[s]||0)+n;return `得到 ${fName(s)}種子 ×${n}！`};let msg='',pic=H[4];
  if(k==='guard'){award(6);msg='小偷丟下袋子逃走了，撿回 <b class="num">6</b> 枚金幣！';pic=Math.random()<.5?'bird1':'raccoon'}
  else if(k==='mouse')msg='老鼠逃走了！救回來的種子：'+seed('1',2);
  else if(k==='sniff'){const r=Math.random();if(r<.2){msg='✨ 挖到稀有種子！'+seed('3',1);pic='seedbag'}else if(r<.6)msg='寶箱裡有'+seed('2',1);else{award(8);msg='寶箱裡有 <b class="num">8</b> 枚金幣！'}}
  else if(k==='weed'){const L=F.plots.concat(F.gh||[]).filter(q=>q.s===2&&!q.hurt&&q.g<CROPS[q.c][4]&&q.lw<fDay()).slice(0,3);L.forEach(fWater);if(L.length)msg=`雜草吃光光！<b>${L.length}</b> 格作物今天不用澆水了。`;else{award(5);msg='作物都很好，牠在雜草裡找到 <b class="num">5</b> 枚金幣！'}}
  else{msg=H[2]+'！';if(k==='lucky'&&F.mk&&F.mk.d===fDay()&&!F.mk.closed)F.mk.max+=2}
  save();renderTop();fRefresh();openOv(`<h2><img class="ic" src="icon/party.webp" alt="">${esc(p.name)}做得好！</h2><div class="hpsc">${hpPet(p)}${hpImg(pic)}</div><p>${msg}</p><div class="row"><button data-hp>其他毛孩</button><button class="pri" data-close>太棒了</button></div>`)}})}
// 農場畫面：值班中的毛孩（穿著自己的穿搭；脖子上沒有東西就戴值班領巾。位置和房間裡的穿搭共用 wrAll）
const hpWear=p=>{const d=p.dr||{};return wrAll({...p,dr:d.neck||p.col?d:{...d,neck:'bandana'}},'sit',SP[p.type].spr.replace(/^c_/,'')+'_sit',1)};
function hpObj(){const h=hpS(),id=Object.values(h.j)[0],p=S.pets.find(x=>x.id===id);return p?`<button class="fobj fhp" data-hp aria-label="小幫手"><i class="hpw">${hpPet(p)}${hpWear(p)}</i><span>值班中</span></button>`:`<button class="fobj fhp tg" data-hp aria-label="小幫手"><img src="help/tag.webp" alt=""><span>小幫手</span></button>`}
document.addEventListener('click',e=>{if(!S||!S.fm)return;const g=s=>e.target.closest(s);let b;if(b=g('[data-hpgo]'))return hpGo(b.dataset.hpgo,+b.dataset.p);if(g('[data-hp]'))return hpOv()});
