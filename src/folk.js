/* ===== 新居民：聊天、送禮、好感度 =====
   存檔：S.fm.fr[id]={f:好感度(0–10),t:上次聊天日,g:上次送禮日,lk:已發現的最愛[作物],r5,r10:獎勵已領} */
// id:[介紹,[最愛的作物],收到禮物的反應{普通,最愛,金色}]
const FOLK={
 chen:['市集管理員',[2,0,10],["Thanks! I'll share this with the market team.","Wow, this is my favorite! You know me so well!","A golden one? I have never seen anything like it!"]],
 li:['老農夫',[6,4,11],["Hmm, not bad. You are learning fast.","Ah, my favorite! It tastes like the old days.","Golden! In fifty years of farming, I never grew one of these."]],
 su:['花店老闆',[1,7,8],["How kind of you! Thank you, dear.","Oh, I love this! You made my day.","It shines like the morning sun. I will treasure it!"]],
 xiang:['麵包店學徒',[5,1,10],["Th-thank you! I'll use it in the kitchen.","My favorite! I can bake something great with this!","Golden?! My hands are shaking. Thank you so much!"]],
 kexin:['鐵匠鋪學徒',[3,4,9],["Nice! I was getting hungry.","Yes! This is exactly what I wanted!","It shines brighter than any metal in our shop!"]],
 hai:['民宿家的孩子、冒險家',[3,2,11],["Cool! This will go in my backpack.","Awesome! This is my favorite snack on a trip!","A real treasure! This beats everything I have found!"]],
 annie:['餐廳家的孩子',[1,5,8],["That's so sweet of you. Thank you!","I love it! Let's make a dessert together someday.","It's golden! It's too beautiful to eat!"]],
 tom:['背包客、郵局的打工夥伴',[4,3,9],["Thanks, mate! Local food is the best.","Brilliant! I could eat this every day!","Golden! My friends back home will never believe this!"]],
 dashan:['木工師傅',[0,6,10],["Ha! Thanks. Good food makes strong arms.","Ha ha! My favorite! I'll work twice as hard today!","Golden! I should build a special box for this!"]]};
// 每則：[居民說的話,問題,[正解,錯,錯],中文翻譯]
const FTALK={
chen:[
 ["Good morning! The market opens at eight, but I get here at six. I have to check every stall before the customers come.","Why does Mr. Chen arrive early?",["To check the stalls","To buy breakfast","To meet his family"],"早安！市集八點開始，但我六點就到了。客人來之前，我得檢查每一個攤位。"],
 ["My voice is loud because I talk to people all day. My wife says she can hear me from our house!","What does his wife say about him?",["She can hear him from home","He should speak louder","He never talks to her"],"我嗓門很大，因為我整天都在跟人說話。我太太說她在家裡就聽得到我的聲音！"],
 ["You know what I love? Hot corn with a little butter. I eat it every summer, and I never get tired of it.","What food does Mr. Chen love?",["Corn","Bread","Fish"],"你知道我最愛什麼嗎？加一點奶油的熱玉米。我每年夏天都吃，從來吃不膩。"],
 ["A new seller asked me for advice yesterday. I told her to smile first and talk about prices later.","What advice did Mr. Chen give?",["Smile before talking about prices","Lower the prices first","Arrive before six o'clock"],"昨天有位新攤主請我給建議。我告訴她先微笑，之後再談價錢。"],
 ["It may rain this weekend, so I'm going to put up some big tents. The market will stay open even if it rains.","What will happen if it rains?",["The market will still be open","The market will close early","The tents will be taken down"],"這個週末可能會下雨，所以我要搭幾頂大帳篷。就算下雨，市集還是會開。"]],
li:[
 ["I have worked on this land since I was ten. My father taught me how to read the sky and guess the weather.","Who taught Mr. Li about the weather?",["His father","His teacher","His neighbor"],"我從十歲就在這塊地上工作。我父親教我怎麼看天空、猜天氣。"],
 ["Young people want everything to be fast. But a plant grows at its own speed. You must learn to wait.","What does Mr. Li want young people to learn?",["To be patient","To work faster","To buy more land"],"年輕人什麼都想要快。但是植物有自己的生長速度，你要學會等待。"],
 ["On cold days, I make soup with white radishes. It is simple, but nothing makes me happier.","What does Mr. Li put in his soup?",["Radishes","Tomatoes","Mushrooms"],"天冷的時候，我會用白蘿蔔煮湯。很簡單，但沒有什麼比這更讓我開心。"],
 ["My knees hurt this morning. That usually means rain is coming. The weather report is not always right, but my knees are!","How does Mr. Li know it will rain?",["His knees hurt","He watches the news","He sees dark clouds"],"今天早上我的膝蓋在痛，通常表示快下雨了。天氣預報不一定準，但我的膝蓋很準！"],
 ["Don't water your plants at noon. The sun is too strong then. Early morning is the best time.","When should people water their plants?",["Early in the morning","In the middle of the day","Right after lunch"],"不要在中午澆水，那時候太陽太大了。清晨才是最好的時間。"]],
su:[
 ["Every flower has a meaning. When someone is sad, I give them a sunflower because it always looks toward the light.","What does Ms. Su give to sad people?",["A sunflower","A red rose","A cup of tea"],"每一種花都有意義。有人難過的時候，我會送一朵向日葵，因為它總是朝著光。"],
 ["I talk to my flowers every morning. My customers laugh at me, but I think the flowers grow better this way.","Why does Ms. Su talk to her flowers?",["She thinks it helps them grow","She has no customers","She is practicing a speech"],"我每天早上都跟我的花說話。客人會笑我，但我覺得這樣花會長得更好。"],
 ["In spring, I always put fresh strawberries on my table. They are as pretty as flowers, and I can eat them, too!","Why does Ms. Su like strawberries?",["They are pretty and good to eat","They are cheaper than flowers","They grow in winter"],"春天時，我總會在桌上擺新鮮的草莓。它們跟花一樣漂亮，而且還可以吃！"],
 ["A boy came in to buy flowers for his grandmother. He only had a few coins, so I gave him some for free.","What did Ms. Su do for the boy?",["She gave him some free flowers","She sent him home","She lent him some money"],"有個男孩來買花送奶奶。他只有幾枚硬幣，所以我免費送了他一些。"],
 ["I used to work in an office in the city. The pay was good, but I was always tired. I'm much happier here.","How does Ms. Su feel about her life now?",["Happier than before","More tired than before","Worried about money"],"我以前在城市的辦公室上班。薪水不錯，但我總是很累。在這裡我快樂多了。"]],
xiang:[
 ["I wake up at three every morning to make bread. It's hard, but the smell of fresh bread makes it worth it.","What makes the hard work worth it for Xiang?",["The smell of fresh bread","The long holidays","The quiet streets"],"我每天早上三點起床做麵包。很辛苦，但新鮮麵包的香味讓一切都值得。"],
 ["Yesterday I used salt instead of sugar. The cake was terrible! My boss laughed and told me to try again.","What mistake did Xiang make?",["He used salt instead of sugar","He forgot to turn on the oven","He dropped the cake"],"昨天我把鹽當成糖用了。蛋糕超難吃！老闆笑了，叫我再試一次。"],
 ["I'm working on a new recipe. It's pumpkin bread! I love pumpkins because they are naturally sweet.","What is Xiang trying to make?",["Pumpkin bread","Lemon cake","Apple pie"],"我正在研究新食譜，是南瓜麵包！我很喜歡南瓜，因為它有天然的甜味。"],
 ["I'm a little shy, so talking to customers is not easy for me. But when they say my bread is good, I feel brave.","When does Xiang feel brave?",["When customers like his bread","When the shop is empty","When he works alone"],"我有點害羞，所以跟客人說話對我來說不容易。但是當他們說我的麵包好吃，我就變勇敢了。"],
 ["One day I want to open my own bakery. It doesn't have to be big. I just want people to leave with a smile.","What is Xiang's dream?",["To have his own bakery","To become a famous singer","To move to a big city"],"有一天我想開自己的麵包店。不用很大，我只希望大家帶著笑容離開。"]],
kexin:[
 ["People are often surprised that I work with hot metal. I don't mind. I just let my work speak for itself.","How does Kexin answer people's surprise?",["She lets her work show her skill","She gets angry with them","She thinks about quitting"],"大家常常很驚訝我在做打鐵的工作。我不在意，我讓作品自己說話。"],
 ["Always wear gloves and goggles in this shop. A small piece of hot metal can hurt your eyes in a second.","Why should people wear goggles in the shop?",["To protect their eyes","To look cool","To read small words"],"在這間店裡一定要戴手套和護目鏡。一小塊熱金屬一秒鐘就能傷到眼睛。"],
 ["This shop feels like an oven in summer. After work, I eat a big piece of cold watermelon. It's the best!","What does Kexin eat after work in summer?",["Watermelon","Ice cream","Hot soup"],"夏天時這間店熱得像烤箱。下班後，我會吃一大塊冰西瓜，超棒的！"],
 ["I broke three hammers before I made my first good one. If you are afraid of failing, you will never learn.","What does Kexin believe?",["Failing is part of learning","Hammers are easy to make","Beginners should give up early"],"我弄壞了三把鎚子，才做出第一把好的。如果害怕失敗，你就永遠學不會。"],
 ["Mr. Li brought me his old hoe today. It is older than I am! I'm going to fix it instead of making a new one.","What will Kexin do with the old hoe?",["Repair it","Throw it away","Sell it at the market"],"李爺爺今天拿他的舊鋤頭來給我。那把鋤頭年紀比我還大！我要把它修好，不做新的。"]],
hai:[
 ["I walked along the river until sunset yesterday. I got lost, but I found a beautiful waterfall!","What did Hai find when he got lost?",["A waterfall","A gold ring","An old house"],"我昨天沿著河一直走到日落。我迷路了，卻發現一座美麗的瀑布！"],
 ["This compass belonged to my grandfather. He was a sailor. I never go anywhere without it.","Who owned the compass before Hai?",["His grandfather","His best friend","A shop owner"],"這個指南針以前是我爺爺的。他是水手。我去哪裡都會帶著它。"],
 ["Before you climb a mountain, tell someone where you are going. It's a simple rule, but it can save your life.","What should you do before climbing a mountain?",["Tell someone your plan","Eat a big meal","Buy a new jacket"],"爬山之前，要告訴別人你要去哪裡。這是很簡單的規則，卻能救你一命。"],
 ["Mom wants me to help at the inn, but I want to explore the world. So we made a deal: I work first and travel later.","What did Hai and his mom agree on?",["He will work before he travels","He will never leave the town","She will travel with him"],"媽媽希望我在民宿幫忙，但我想探索世界。所以我們約好：我先工作，之後再去旅行。"],
 ["The best part of summer is swimming in the river and then sharing a watermelon with friends.","What does Hai like to do after swimming?",["Share a watermelon","Take a long nap","Go shopping"],"夏天最棒的就是在河裡游泳，然後跟朋友一起分著吃西瓜。"]],
annie:[
 ["My mom speaks English to me, and my dad speaks Chinese. Sometimes I mix the two languages in one sentence!","What does Annie sometimes do?",["Mix two languages","Forget her mom's name","Refuse to speak"],"我媽媽跟我說英文，爸爸跟我說中文。有時候我會在一句話裡混用兩種語言！"],
 ["I'm making a strawberry cake for a friend's birthday. The strawberries must be fresh, or it won't taste right.","What is important for the cake?",["Fresh strawberries","A lot of chocolate","A large plate"],"我正在幫朋友做草莓生日蛋糕。草莓一定要新鮮，不然味道就不對了。"],
 ["I like to draw when the restaurant is quiet. This is a picture of you. I hope you don't mind!","When does Annie draw?",["When the restaurant isn't busy","When she is in class","When she is cooking"],"餐廳安靜的時候，我喜歡畫畫。這張畫的是你，希望你不介意！"],
 ["A customer left her umbrella here last night. I ran after her in the rain, and we both got wet. We laughed so hard!","Why did Annie run after the customer?",["To return her umbrella","To ask for money","To say sorry"],"昨晚有位客人把雨傘忘在這裡。我在雨中追上去，結果我們兩個都淋濕了，笑得好開心！"],
 ["People ask me if I want to leave this small town. Maybe someday. But right now, everything I love is here.","How does Annie feel about the town?",["She loves it","She is bored with it","She is afraid of it"],"有人問我想不想離開這個小鎮。也許有一天吧。但是現在，我愛的一切都在這裡。"]],
tom:[
 ["I planned to stay here for three days. That was two months ago! This town is too nice to leave.","How long has Tom been in the town?",["About two months","Only three days","Almost two years"],"我原本打算在這裡待三天，那已經是兩個月前的事了！這個小鎮好到讓人離不開。"],
 ["I tried to order noodles in Chinese, but the owner brought me a pillow. I need to practice more!","What happened to Tom?",["He got the wrong thing","He lost his money","He slept in a restaurant"],"我試著用中文點麵，但老闆拿了一個枕頭給我。我得多練習了！"],
 ["Have you tried a hot sweet potato on a cool autumn night? I eat one almost every day. It warms my hands, too!","What does Tom often eat in autumn?",["Sweet potatoes","Cold noodles","Fried eggs"],"你試過在涼涼的秋夜吃熱地瓜嗎？我幾乎每天吃一個，還可以暖手！"],
 ["My backpack weighs fifteen kilos. I carry a tent, some clothes, and too many books. I just can't stop buying them!","What can't Tom stop buying?",["Books","Shoes","Tents"],"我的背包有十五公斤重。裡面有帳篷、幾件衣服，還有太多的書。我就是忍不住一直買書！"],
 ["I send my mom a postcard from every town I visit. She puts them all on the kitchen wall.","What does Tom's mom do with the postcards?",["She puts them on the wall","She sends them back","She keeps them in a box"],"我每到一個小鎮，都會寄明信片給我媽媽。她把它們全部貼在廚房的牆上。"]],
dashan:[
 ["Measure twice, cut once. If you cut the wood too short, you can't make it longer again!","What should you do before cutting wood?",["Measure it carefully","Paint it first","Put it in water"],"量兩次，切一次。木頭要是切太短，就沒辦法再變長了！"],
 ["See this pencil behind my ear? I looked for it for an hour this morning. It was there the whole time!","Where was the pencil?",["Behind his ear","Under the table","In his pocket"],"看到我耳朵後面這支鉛筆了嗎？我今天早上找了它一個小時，結果它一直都在那裡！"],
 ["I built the first bench in the park thirty years ago. People still sit on it. That makes me proud.","Why is Dashan proud?",["People still use his bench","He won a big prize","He bought the park"],"三十年前，我做了公園裡的第一張長椅。到現在還有人坐在上面，這讓我很驕傲。"],
 ["My lunch is always the same: rice, eggs, and fried cabbage. Without cabbage, I have no energy to work!","What gives Dashan energy to work?",["Cabbage","Coffee","Candy"],"我的午餐永遠一樣：白飯、蛋和炒高麗菜。沒有高麗菜，我就沒力氣工作！"],
 ["The old bridge near the mine is not safe now. Please stay away from it until I can repair it.","What does Dashan ask people to do?",["Keep away from the bridge","Help him cross the bridge","Meet him at the mine"],"礦坑附近的舊橋現在不安全。在我修好之前，請不要靠近那裡。"]]};
const FKG={1:.25,2:.5,3:.75,g:1.5},FKTALK=.25,FKFAV=.25;
const fkSpots=[[29.5,77],[59.5,77],[36.2,77]];
var FKQ=null;
const FKNP={zhe:'trainer',qing:'girl'}; // 這兩位的好感度和小鎮委託共用
const fkSt=id=>{const F=S.fm;F.fr=F.fr||{};const s=F.fr[id]=F.fr[id]||{f:0,t:0,g:0,lk:[]};if(FKNP[id])s.f=Math.min(10,npcSt(FKNP[id]).f||0);return s};
const fkAdd=(id,n)=>{const s=fkSt(id);s.f=Math.min(10,Math.round((s.f+n)*100)/100);if(FKNP[id])npcSt(FKNP[id]).f=s.f};
const fkTxt=n=>({.25:'¼',.5:'½',.75:'¾'})[n%1]?(Math.floor(n)||'')+({.25:'¼',.5:'½',.75:'¾'})[n%1]:String(n);
const fkToday=()=>{const d=fDay();return [0,1,2].map(i=>N2[(d+i*3)%9])};
// 隨機謝禮：好感度到 FKRG 的每一個心數各送 1 次；滿 10 顆心後，每週第一次聊天或送禮再送 1 次
const FKRG=[3,5,7,10];
function fkRnd(){const n=[...new Set(S.pets.map(needOf))],L=[['w','木材',3],['s','石材',2],['br_roll'],['fl_daisy']];if(n.includes('cat'))L.push(['can'],['can'],['treat']);if(n.includes('dog'))L.push(['dcan'],['dcan'],['bone']);if(n.includes('tort'))L.push(['tsweet'],['tfruit']);
 const [k,nm,q]=L[Math.random()*L.length|0];if(nm){wkS()[k]+=q;return [wkIco(k==='w'?'wood':'stone'),`${nm} ×${q}`]}if(GF[k]){gfAdd(k,1);return [gfPic(k),GF[k][0]+' ×1']}giveItem(k);return [picHTML(ITM[k].pic),ITM[k].name+' ×1']}
const fkRow=(id,[p,t],n)=>`<div class="rwgot"><div class="pic">${p}</div><div><b><img class="ic" src="icon/gift.webp" alt=""> ${N2NAME[id]}送你：${t}</b><br><small>${n}</small></div></div>`;
// 5 顆心、10 顆心的謝禮：當季種子；老鄰居另外有專屬獎勵（npcGrant）
function fkReward(id){const s=fkSt(id),F=S.fm,cs=CROPS.map((c,i)=>i).filter(i=>CROPS[i][3]===fSeason()&&cropOn(i)),out=[];
 const give=(t,n)=>{const c=cs.find(i=>FOLK[id][1].includes(i))??cs[Math.random()*cs.length|0],k=fK(c,t);F.seeds[k]=(F.seeds[k]||0)+n;out.push(`<div class="rwgot"><div class="pic">${seedPic(k)}</div><div><b><img class="ic" src="icon/gift.webp" alt=""> ${N2NAME[id]}送你：${fName(k)}種子 ×${n}</b><br><small>已經放進背包了</small></div></div>`)};
 if(s.f>=5&&!s.r5){s.r5=1;give('2',3)}if(s.f>=10&&!s.r10){s.r10=1;give('g',1)}
 FKRG.forEach((h,i)=>{if(s.f>=h&&(s.rg||0)<=i){s.rg=i+1;if(h===10)s.rw=poWk();out.push(fkRow(id,fkRnd(),`滿 ${h} 顆心的謝禮`))}});if(s.f>=10&&s.rw!==poWk()){s.rw=poWk();out.push(fkRow(id,fkRnd(),'這星期的小禮物'))}
 if(FKNP[id])out.push(rwHTML(npcGrant(FKNP[id])));return out.join('')}
function fkTownHTML(){if(!S.fm)return '';const d=fDay();return fkToday().map((id,i)=>{const s=fkSt(id);return `<button class="fkm" data-fk="${id}" style="left:${fkSpots[i][0]}%;top:${fkSpots[i][1]}%" aria-label="${N2NAME[id]}">${npc2Pic(id,s.t===d?'h':'n')}<span>${s.t===d?'':'<img class="ic" src="icon/chat.webp" alt="">'}${N2NAME[id]}</span></button>`}).join('')}
function fkTownBtn(){return S.fm?'<div class="mkbtns fkbtn"><button data-fklist><img class="ic" src="icon/people.webp" alt=""> 居民</button><button data-tfun><img class="ic" src="icon/wish.webp" alt=""> 活動</button>'+(sp=>sp?`<button data-fk="${sp}">${loMark(sp)} ${N2NAME[sp]}${cpNew(sp)||loNew(sp)>0?'❗':''}</button>`:'')((S.lov||{}).sp)+'</div>':''}
function fkRefresh(){if(tab==='town'&&$('#town').classList.contains('tmap')){renderTown();renderView()}}
function fkCard(id){const d=fDay(),s=fkSt(id);return `<button class="fkc" data-fk="${id}"><i>${npc2Pic(id)}</i><b>${N2NAME[id]} ${id==='mo'&&!moMet()||loRdy(id)||loNew(id)>0?'❗':loMark(id)}</b><small>❤️ ${fkTxt(s.f)}／10</small><small>${s.t===d?'<img class="ic" src="icon/check.webp" alt="">':'<img class="ic" src="icon/chat.webp" alt="">'} 聊天 ${s.g===d?'<img class="ic" src="icon/check.webp" alt="">':'<img class="ic" src="icon/gift.webp" alt="">'} 送禮</small></button>`}
function fkList(){const d=fDay();openOv(`<h2><img class="ic" src="icon/people.webp" alt=""> 鎮上的居民</h2><p class="sub">每天可以跟每位居民聊天 1 次、送禮 1 次。<img class="ic" src="icon/heart.webp" alt="">＝有專屬故事的人，❗＝有新的劇情或信件。</p><div class="fkgrid">${N2.concat(N3).filter(lyShow).map(fkCard).join('')}</div>${nbList()}<div class="row"><button data-close>關閉</button></div>`)}
function fkOv(id,mood,line,extra=''){if(id==='mo'&&!moMet())return moHi();if(id==='lyra'&&!lyMet())return lyHi();FKQ=null;const s=fkSt(id),d=fDay(),lk=FOLK[id][1].map(c=>s.lk.includes(c)?CROPS[c][1]:'？？？').join('、');
 openOv(`<div class="npcov"><div class="npcp">${npc2Pic(id,mood||'n')}</div><div><h2>${N2NAME[id]} ${loMark(id)}</h2>${FKNP[id]?nbHome(FKNP[id]):`<p class="sub">${FOLK[id][0]}</p>`}<p class="sub">好感度 ${heartsHTML(s.f)}</p><p class="sub">最愛的作物和水果：${lk}<br>最愛的禮物：${gfLk(id)}</p>${gfHint(id)}<details class="nbz fkgl"><summary><img class="ic" src="icon/gift.webp" alt="">好感度謝禮</summary>5 顆心：★2 當季種子 ×3${s.r5?' <img class="ic" src="icon/check.webp" alt="">':''}<br>10 顆心：<img class="ic" src="icon/star.webp" alt="">金色當季種子 ×1${s.r10?' <img class="ic" src="icon/check.webp" alt="">':''}${NREW[FKNP[id]]?`<br>5 顆心專屬：${ITM[NREW[FKNP[id]]].name}${(S.nrw||{})[FKNP[id]]?' <img class="ic" src="icon/check.webp" alt="">':''}`:''}<br>3、5、7、10 顆心：隨機小禮物（罐頭、木材、石材……）${(s.rg||0)>3?' <img class="ic" src="icon/check.webp" alt=""><br>現在每星期還會送你 1 份':''}</details>${NBE.includes(id)?nbIntro(id):''}${line?`<div class="bubble">${line}</div>`:''}${extra}</div></div>${loBox(id)}
 <div class="row"><button data-fklist><img class="ic" src="icon/people.webp" alt=""> 其他居民</button><button data-fkgift="${id}" ${s.g===d?'disabled':''}>${s.g===d?'今天送過禮了':'<img class="ic" src="icon/gift.webp" alt="">送禮'}</button><button class="pri" data-fktalk="${id}" ${s.t===d?'disabled':''}>${s.t===d?'今天聊過了':'<img class="ic" src="icon/chat.webp" alt="">聊天'}</button><button data-close>關閉</button></div>`)}
function fkTalk(id){const s=fkSt(id);if(s.t===fDay())return;const q=deck('fk_'+id,FTALK[id],1)[0];FKQ={id,q,ops:shuf(q[2].slice()),lock:false};
 openOv(`<div class="npcov"><div class="npcp">${npc2Pic(id)}</div><div><h2>${N2NAME[id]}</h2><div class="bubble fken">${esc(q[0])}</div></div></div><div class="q fken" style="margin:12px 0 6px">${esc(q[1])}</div><div class="opts mkop">${FKQ.ops.map((o,i)=>`<button data-fka="${i}">${esc(o)}</button>`).join('')}</div><div id="fkr" style="min-height:24px;margin-top:8px"></div><div class="row" id="fkb"><button data-fk="${id}">等一下再聊</button></div>`)}
function fkAns(i){if(!FKQ||FKQ.lock)return;FKQ.lock=true;const {id,q,ops}=FKQ,ok=ops[i]===q[2][0];S.fm.qa[ok?0:1]++;
 $('#box').querySelectorAll('[data-fka]').forEach((b,j)=>{if(ops[j]===q[2][0])b.classList.add('ok');else if(j===i)b.classList.add('bad');b.disabled=true});
 let rw='';if(ok){fkSt(id).t=fDay();fkAdd(id,FKTALK);S.cnt=S.cnt||{};S.cnt.fktalk=(S.cnt.fktalk||0)+1;rw=fkReward(id);$('#box .npcp').innerHTML=npc2Pic(id,'h')}save();
 $('#fkr').innerHTML=(ok?`<span style="color:var(--good)">✔ 答對了！好感度 +${fkTxt(FKTALK)} 顆心</span>`:`<span style="color:var(--bad)">✘ 正確答案：${esc(q[2][0])}</span>`)+`<div class="sub" style="margin-top:4px"><img class="ic" src="icon/bulb.webp" alt="">${esc(q[3])}</div>${rw}`;
 $('#fkb').innerHTML=ok?`<button class="pri" data-fk="${id}">好</button>`:`<button data-fk="${id}">先不聊了</button><button class="pri" data-fktalk="${id}">再聊一次</button>`;fkRefresh()}
function fkGift(id){const s=fkSt(id),F=S.fm;if(s.g===fDay())return;fMig(F);const ks=fSort(F.bag);
 openOv(`<div class="fqh"><span class="mkqp">${npc2Pic(id)}</span><div><h2><img class="ic" src="icon/gift.webp" alt=""> 送什麼給${N2NAME[id]}？</h2><p class="sub">星等越高，好感度加越多；送到最愛的東西會再多加。</p></div></div>${ks.length?`<div class="grid">${ks.map(k=>`<div class="card">${itemPic(k)}<b>${fName(k)}</b><small class="num">x${F.bag[k]}・好感度 +${fkTxt(FKG[fKt(k)])}</small><button class="pri" data-fkgive="${k}" data-to="${id}">送 1 個</button></div>`).join('')}</div>`:(gfGiftCards(id)?'':'<p class="empty">背包裡沒有可以送的東西，先去農場收成，或到花店、麵包店買吧！</p>')}${gfGiftCards(id)}<div class="row"><button data-fk="${id}">返回</button>${ks.length?'':'<button class="pri" data-fgo>去農場</button>'}</div>`)}
function fkGive(id,k){const s=fkSt(id),F=S.fm;if(s.g===fDay()||!(F.bag[k]>0))return;const c=fKc(k),t=fKt(k),sun=c===12&&(GFV[id]||[]).includes('fl_sunflower'),fav=sun||FOLK[id][1].includes(c),n=FKG[t]+(fav?FKFAV:0);
 F.bag[k]--;if(!F.bag[k])delete F.bag[k];s.g=fDay();if(fav&&!sun&&!s.lk.includes(c))s.lk.push(c);fkAdd(id,n);S.cnt=S.cnt||{};S.cnt.fkgift=(S.cnt.fkgift||0)+1;const rw=fkReward(id);save();fkRefresh();
 fkOv(id,t==='g'||fav?'h':'n',`<span class="fken">${esc(FOLK[id][2][t==='g'?2:fav?1:0])}</span>`,`<p><b>送出 ${fName(k)}，好感度 +${fkTxt(n)} 顆心！</b>${fav?'<br><img class="ic" src="icon/heart.webp" alt="">這是最愛的作物！':''}</p>${rw}`)}
document.addEventListener('click',e=>{if(!S||!S.fm)return;let b;if(e.target.closest('[data-fklist]'))return fkList();
 if(b=e.target.closest('[data-fka]'))return fkAns(+b.dataset.fka);if(b=e.target.closest('[data-fktalk]'))return fkTalk(b.dataset.fktalk);
 if(b=e.target.closest('[data-fkgift]'))return fkGift(b.dataset.fkgift);if(b=e.target.closest('[data-fkgive]'))return fkGive(b.dataset.to,b.dataset.fkgive);
 if(b=e.target.closest('[data-fk]'))return fkOv(b.dataset.fk)});
