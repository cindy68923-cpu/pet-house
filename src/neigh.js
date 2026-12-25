/* ===== 老鄰居的身分：小鎮原本的 9 位（委託 NPC）住在哪裡、做什麼、和誰有關係 =====
   NBI[id]=[身分,住在哪裡,平常在哪裡,英文自我介紹,翻譯]。第一次見面時自我介紹會自動打開（S.npc[id].m=1 表示見過）。
   關係：小葵＝花店蘇阿姨的女兒、以前怕狗（阿哲聊天提過的小女孩）；春枝奶奶＝曉晴的奶奶（帽子是她送的）；長椅是大山師傅做的；阿凱常帶客人住民宿。 */
const NBI={
teacher:['小鎮學校的英文老師','學校旁邊的宿舍','學校',"Hello! I'm Ms. Lin. I teach English at the town school, and I live in the small house next to it. I always carry a blue book with me. If you forget a word, don't worry. We can learn it again together.","你好！我是林老師，在小鎮學校教英文，就住在學校旁邊的小房子。我總是帶著一本藍色的書。忘記單字別擔心，我們可以一起再學一次。"],
owner:['用品店老闆','用品店的二樓','用品店',"Hi! I'm Mr. Wu. I run the pet shop and live right above it. My friend Dashan built all the shelves for me. Many of my boxes come from other countries, so I see English words every day.","嗨！我是老吳，開了這家用品店，就住在店的樓上。店裡的架子都是我的朋友大山幫我做的。很多貨是從國外來的，所以我每天都會看到英文。"],
vet:['動物醫院的獸醫','動物醫院後面的小屋','動物醫院',"Hello, I'm Dr. Shen, the animal doctor. My house is behind the hospital, so I can come quickly at night. Once a month, I also check the dogs at Zhe's training ground.","你好，我是沈醫師，是一位獸醫。我家就在醫院後面，所以晚上有事也能很快趕到。我每個月還會去阿哲的訓練場，幫狗狗們做檢查。"],
groomer:['寵物美容師','美容院的二樓','美容院',"Hi there! I'm Man. I used to cut people's hair in the city, but now I wash cats and dogs. They never complain about their new hair! I live above the salon, and I buy lavender from Ms. Su every week.","嗨！我是小蔓。我以前在城市裡幫人剪頭髮，現在幫貓咪和狗狗洗澡。牠們從來不會抱怨新髮型！我住在美容院樓上，每週都會跟蘇阿姨買薰衣草。"],
trainer:['寵物訓練師','訓練場旁邊的小屋','訓練場',"Hey! I'm Zhe, the dog trainer. I live next to the training ground, so the dogs wake me up every morning. If you want to teach your dog something new, come and find me.","嘿！我是阿哲，是狗狗的訓練師。我就住在訓練場旁邊，所以每天早上都是被狗狗叫醒的。想教你的狗狗新東西的話，就來找我吧。"],
kid:['小學生，花店蘇阿姨的女兒','花店的二樓','公園（放學後）',"Hi! I'm Xiaokui. My mom is Ms. Su, and we live above the flower shop. I play in the park after school. I used to be afraid of dogs, but Zhe helped me. Now I visit his dogs every week!","嗨！我是小葵。我媽媽是蘇阿姨，我們住在花店樓上。我放學後會來公園玩。我以前很怕狗，是阿哲幫了我。現在我每個星期都去看他的狗狗！"],
girl:['大學生，春枝奶奶的孫女','公園旁邊的房子，和奶奶、弟弟一起住','公園',"Hi, I'm Qing. I'm a college student, and I live by the park with my grandmother and my little brother. I come here to study, take photos, and write in my diary.","嗨，我是曉晴，是大學生，和奶奶、弟弟一起住在公園旁邊。我會來這裡念書、拍照、寫日記。"],
uncle:['小鎮導遊','車站附近的公寓','公園（帶客人散步）',"Good morning! I'm Kai, the town guide. I live near the train station, so I can meet my visitors when they arrive. Our walk always starts in this park. Many of my visitors stay at the inn.","早安！我是阿凱，是小鎮的導遊。我住在車站附近，客人一到我就能去接他們。我們的散步路線都是從這座公園開始。我的客人很多都住在民宿。"],
granny:['退休的裁縫師，曉晴的奶奶','公園旁邊的房子，和孫子孫女一起住','公園的長椅',"Hello, dear. I'm Chunzhi, Qing's grandmother. I made clothes for this town for forty years. Now I sit on this bench every afternoon. Dashan built it when he was young, and it is still strong!","你好呀。我是春枝，曉晴的奶奶。我替鎮上的人做了四十年的衣服。現在我每天下午都坐在這張長椅上。這是大山年輕的時候做的，到現在還很牢固呢！"]};
const NBE=['teacher','owner','vet','groomer','kid','uncle','granny']; // 居民名單裡另外列出的老鄰居（阿哲、曉晴已經在上面）
const nbShort=id=>NPCS[id].name.replace(/（.*/,'');
const nbHome=id=>`<p class="sub nbh"><img class="ic" src="icon/case.webp" alt="">${NBI[id][0]}<br><img class="ic" src="icon/home.webp" alt="">住在${NBI[id][1]}</p>`;
const nbTalk=id=>`<p class="fken">${esc(NBI[id][3])}</p><details class="nbz"><summary>看中文</summary>${esc(NBI[id][4])}</details>`;
// 委託視窗裡的自我介紹：第一次見面自動打開，之後收起來
function nbIntro(id){const s=npcSt(id),nw=!s.m;if(nw){s.m=1;save()}return `<details class="nbi" ${nw?'open':''}><summary><img class="ic" src="icon/wave.webp" alt="">${nw?'第一次見面！':''}${nbShort(id)}的自我介紹</summary>${nbTalk(id)}</details>`}
function nbList(){return `<h3 class="fh3"><img class="ic" src="icon/town.webp" alt=""> 老鄰居</h3><p class="sub">也可以每天聊天、送禮。到他們平常在的地方，還會請你幫忙（委託）。</p><div class="fkgrid">${NBE.map(fkCard).join('')}</div>`}

// ---- 老鄰居也能聊天、送禮（好感度和委託共用 S.npc[id].f；聊天、送禮的紀錄在 S.fm.fr[id]） ----
NBE.forEach(id=>{FKNP[id]=id;N2NAME[id]=nbShort(id)});
Object.assign(FOLK,{
 teacher:['',[10,7,1],["How thoughtful! Thank you very much.","An apple a day! This is my favorite. Well done!","Golden! I'm going to show this to the whole class."]],
 owner:['',[2,5,3],["Oh, thanks! That's very kind of you.","My favorite! You have a good memory!","Golden? I can't put a price on this one!"]],
 vet:['',[7,6,4],["Thank you. I often forget to eat, so this helps.","Fresh and healthy, and my favorite, too!","It's golden! I've never seen this in any science book."]],
 groomer:['',[1,9,8],["For me? You're so sweet!","So pretty, and it's my favorite!","It shines more than a freshly washed poodle!"]],
 kid:['',[3,1,9],["Yay! Thank you!","Wow, my favorite! Can I share it with my mom?","It's gold! Is it real? This is the best day ever!"]],
 uncle:['',[4,2,11],["Thanks! I'll eat it on my next walk.","My favorite! You know this guide well!","Golden! My visitors will want to take a hundred photos!"]],
 granny:['',[5,6,11],["Thank you, dear. You're so kind to me.","Oh, my favorite! It reminds me of my mother's kitchen.","It's golden, just like the buttons on my best coat."]]});
Object.assign(GFV,{
 teacher:['fl_tulip','br_muffin','d_juice',"A tulip on my desk makes the classroom brighter. During the break, I have a blueberry muffin and a glass of watermelon juice."],
 owner:['fl_sunflower','br_baguette','d_csoup',"I put big yellow flowers by the door. For lunch, I dip a long, thin bread into hot corn soup."],
 vet:['fl_lily','br_toast','d_salad',"White lilies are lovely, but keep them away from cats! I eat plain toast in the morning and a cauliflower salad at night."],
 groomer:['fl_lavender','br_croissant','d_cake',"The salon always smells of lavender. On my day off, I enjoy a croissant and a piece of strawberry cake."],
 kid:['fl_daisy','br_roll','d_fries',"I make rings out of little white daisies! After school, I want a cinnamon roll. No, wait! I want sweet potato fries!"],
 uncle:['fl_rose','br_bagel','d_rolls',"I buy a red rose for my wife every Friday. On my walks, I carry a bagel, and I love cabbage rolls for dinner."],
 granny:['fl_lily','br_toast','d_pie',"I wore white lilies in my hair when I was young. Soft toast is easy to eat, and I never say no to pumpkin pie."]});
Object.assign(FTALK,{
teacher:[
 ["I read one page of an English book before bed. It only takes five minutes, but I have finished ten books this way.","How has Ms. Lin finished ten books?",["By reading a little every night","By reading all weekend","By listening to them in class"],"我睡前會讀一頁英文書。只要五分鐘，但我已經用這個方法讀完十本書了。"],
 ["A student wrote “I love my cat” on the test when he didn't know the answer. I couldn't give him any points, but I did smile.","Why did Ms. Lin smile?",["The student wrote something funny","Everyone passed the test","Her cat came to school"],"有個學生考試時不會寫，就寫了「我愛我的貓」。我不能給他分數，但我真的笑了。"],
 ["Don't be afraid of making mistakes. My first English letter had twelve mistakes in it, and my friend still understood it.","What does Ms. Lin tell us about mistakes?",["We shouldn't be afraid of them","We should hide them","We should never make them"],"不要害怕犯錯。我寫的第一封英文信有十二個錯誤，我的朋友還是看懂了。"],
 ["This blue book was a gift from my own teacher. Whenever I feel tired, I open it and remember why I started teaching.","When does Ms. Lin open the blue book?",["When she feels tired","When she is hungry","When she gives a test"],"這本藍色的書是我以前的老師送我的。每次覺得累，我就會打開它，想起自己為什麼開始教書。"],
 ["The school clock is ten minutes fast. I asked them not to fix it, because now nobody is late for class!","Why doesn't Ms. Lin want the clock to be fixed?",["It helps students arrive on time","It is too expensive to fix","It makes a beautiful sound"],"學校的時鐘快了十分鐘。我請他們不要修，因為現在沒有人上課遲到了！"]],
owner:[
 ["A box from abroad arrived today. I thought it was dog food, but it was full of tiny hats! I must read the labels more carefully.","What was in the box?",["Tiny hats","Dog food","Old books"],"今天收到一箱國外寄來的貨。我以為是狗食，結果全是小帽子！我得更仔細看標籤才行。"],
 ["My son works at the bakery down the street. He gets up at three in the morning. He works harder than I ever did.","What does Mr. Wu think of his son?",["He is hard-working","He is lazy","He sleeps too much"],"我兒子在附近的麵包店工作，每天凌晨三點就起床。他比我以前還要努力。"],
 ["If a customer isn't sure what to buy, I ask about the pet first. A good shop listens before it sells.","What does Mr. Wu do first?",["He asks about the pet","He talks about the price","He shows the newest toy"],"如果客人不確定要買什麼，我會先問毛孩的狀況。好的店會先聽，再賣東西。"],
 ["Dashan built these shelves twenty years ago. I have moved the shop around many times, but the shelves have never broken.","What does Mr. Wu say about the shelves?",["They are very strong","They are brand new","They are too heavy to use"],"這些架子是大山二十年前做的。店裡的擺設我換過很多次，但架子從來沒壞過。"],
 ["I count the money every night before I go upstairs. Last night I counted it three times because a cat kept sitting on it!","Why did Mr. Wu count the money three times?",["A cat got in the way","Some money was missing","He was bad at math"],"我每天晚上上樓前都會算錢。昨晚我算了三次，因為有隻貓一直坐在錢上面！"]],
vet:[
 ["A parrot came in today and said, “I'm fine, thank you.” It wasn't fine. It had a cold!","What was wrong with the parrot?",["It had a cold","It had a broken wing","It couldn't talk"],"今天來了一隻鸚鵡，牠說：「我很好，謝謝。」牠一點都不好，牠感冒了！"],
 ["Never give chocolate to a dog or a cat. It may look like a sweet gift, but it can make them very sick.","Why shouldn't pets eat chocolate?",["It can make them sick","It makes them too excited to sleep","It costs too much"],"千萬不要給狗或貓吃巧克力。看起來像甜甜的禮物，卻可能讓牠們生重病。"],
 ["Pets can't tell me where it hurts, so I watch how they walk, eat, and breathe. Their bodies tell the story.","How does Dr. Shen find out what is wrong?",["By watching the animals carefully","By asking the animals questions","By reading their owners' diaries"],"寵物沒辦法告訴我哪裡痛，所以我會觀察牠們走路、吃東西和呼吸的樣子。牠們的身體會說話。"],
 ["The phone rang at two in the morning. A cat was having her babies! I ran there in my slippers. All five kittens are healthy.","Why did the phone ring at night?",["A cat was having kittens","A dog had run away","Someone called the wrong number"],"凌晨兩點電話響了，有隻貓要生寶寶了！我穿著拖鞋就跑過去，五隻小貓都很健康。"],
 ["Bring your pet for a check-up once a year, even if it looks healthy. It's easier to solve a problem when it is small.","How often should pets have a check-up?",["At least once a year","Only when they are sick","Every ten years"],"就算毛孩看起來很健康，每年也要帶來檢查一次。問題還小的時候比較容易解決。"]],
groomer:[
 ["The first bath is always the hardest. I use warm water and speak softly. By the third visit, most dogs jump in by themselves!","What happens by the third visit?",["Most dogs are happy to take a bath","Most dogs run away","The water gets cold"],"第一次洗澡總是最難的。我會用溫水，輕聲說話。到了第三次，大部分的狗狗會自己跳進去！"],
 ["In the city, I cut thirty people's hair a day, and I didn't know their names. Here, I know every dog's birthday.","What is different about working in this town?",["Man knows every customer well","There are many more customers","The working day is much longer"],"在城市裡，我一天要剪三十個人的頭髮，卻不知道他們的名字。在這裡，我知道每隻狗的生日。"],
 ["Don't cut a cat's hair too short in summer. Its hair keeps the hot sun away from its skin.","Why shouldn't you cut a cat's hair too short in summer?",["The hair protects its skin","The cat will look funny","The hair won't grow back"],"夏天不要把貓的毛剪太短。貓毛可以幫牠的皮膚擋住炎熱的陽光。"],
 ["A big white dog came in this morning. After the bath, he ran outside and rolled in the mud. I had to start all over again!","Why did Man have to wash the dog again?",["The dog got dirty","The soap was bad","The owner changed the time"],"今天早上來了一隻大白狗。洗完澡，牠跑出去在泥巴裡打滾。我只好全部重來！"],
 ["Brush your pet for five minutes every day. It keeps the hair clean, and it is a nice way to say “I love you.”","What does Man suggest doing every day?",["Brushing your pet","Washing your pet","Buying your pet a gift"],"每天幫毛孩梳毛五分鐘。這樣毛會很乾淨，也是說「我愛你」的好方法。"]],
kid:[
 ["I got ninety on my spelling test! I forgot one letter in “beautiful.” It has too many vowels!","What did Xiaokui do in the test?",["She left out a letter","She got every word right","She forgot her pencil"],"我的拼字考試考了九十分！我在 beautiful 裡漏了一個字母。它的母音也太多了吧！"],
 ["I'm planting sunflower seeds behind the shop. Mom says they will be taller than me by summer. I'm going to drink more milk!","Why will Xiaokui drink more milk?",["She wants to grow taller","She doesn't like water","The flowers need it"],"我在店後面種向日葵種子。媽媽說到夏天它們會比我還高。我要多喝牛奶！"],
 ["Bean let me hold his leash today. I was a little scared, but Zhe said, “Take a deep breath.” Then we walked around the whole park!","How did Zhe help Xiaokui?",["He told her to take a deep breath","He carried the dog for her","He told her to go home"],"Bean 今天讓我牽牽繩了。我有點怕，但是阿哲說：「深呼吸。」然後我們走了公園一整圈！"],
 ["When I grow up, I want to be an animal doctor, a flower seller, and an astronaut. Is one life enough for that?","What is Xiaokui thinking about?",["Her future jobs","Her homework","Her next trip"],"我長大以後想當獸醫、賣花的人，還有太空人。一輩子夠用嗎？"],
 ["I hid a letter in the park for my best friend. I drew a map, too, but the wind blew it away. Now I can't find the letter!","What is Xiaokui's problem?",["She lost the map to the letter","She can't write a letter","Her best friend moved away"],"我在公園藏了一封信給我最好的朋友。我也畫了地圖，但是被風吹走了。現在我找不到那封信了！"]],
uncle:[
 ["A good guide needs three things: comfortable shoes, a loud voice, and a lot of snacks. The snacks are the most important!","What does Kai think is the most important?",["The snacks","The shoes","The voice"],"好的導遊需要三樣東西：好走的鞋、大嗓門，還有很多零食。零食最重要！"],
 ["Two visitors got on the wrong train yesterday, so I waited at the station until nine. They brought me a cake to say sorry.","Why did Kai wait at the station?",["His visitors took the wrong train","He was meeting his wife","His own train was late"],"昨天有兩位客人搭錯火車，所以我在車站等到九點。他們帶了蛋糕來跟我道歉。"],
 ["Everyone takes photos of the town hall. But I always tell my visitors to look up at the sky behind it. That's the real view.","What does Kai want visitors to look at?",["The sky","The town hall clock","The other visitors"],"大家都在拍鎮公所，但我總是叫客人抬頭看它後面的天空，那才是真正的風景。"],
 ["I say the same joke on every tour. My visitors laugh because it's new to them. My wife has heard it a thousand times.","Why don't Kai's visitors get tired of the joke?",["They hear it for the first time","It is a different joke each time","His wife tells it better"],"我每次帶團都講同一個笑話。客人會笑，因為他們第一次聽。我太太已經聽過一千次了。"],
 ["If you visit a new place, learn how to say “thank you” first. People open their doors when they hear it.","What should you learn before visiting a new place?",["How to say “thank you”","How to open doors","How to draw a map"],"去一個新的地方，要先學會怎麼說「謝謝」。人們聽到這句話，就會打開家門歡迎你。"]],
granny:[
 ["My hands are slow now, but I can still sew a button in two minutes. Bring me your coat if one falls off.","What can Chunzhi do for you?",["Sew on a button","Wash your coat","Buy you a new coat"],"我的手現在慢了，但縫一顆鈕扣還是只要兩分鐘。你的外套如果掉了釦子，就拿來給我。"],
 ["I made the hat that Qing wears every day. It has a small mistake inside. I left it there so she would know it was made by hand.","Why did Chunzhi leave the mistake in the hat?",["To show it was handmade","She didn't see it","She had no more time"],"曉晴每天戴的帽子是我做的。裡面有一個小錯誤，我故意留著，讓她知道那是手工做的。"],
 ["When I was young, we had no television. In the evening, everybody sat outside and told stories. I knew all my neighbors.","What did people do in the evening?",["They told stories outside","They watched television","They went to bed early"],"我年輕的時候沒有電視。到了晚上，大家坐在外面講故事。每一位鄰居我都認識。"],
 ["My grandson teaches me how to use a phone. Yesterday I sent my first message. I wrote it to him, and he was sitting right next to me!","Who got Chunzhi's first message?",["Her grandson","Her old friend","Her neighbor"],"我孫子教我用手機。昨天我傳了第一則訊息，是傳給他的，而他就坐在我旁邊！"],
 ["Don't throw away an old dress. Cut it up and make it into a bag. Nothing is useless if you look at it in a new way.","What does Chunzhi suggest doing with an old dress?",["Making it into a bag","Throwing it away","Selling it to a shop"],"舊洋裝不要丟掉，剪開來做成袋子吧。只要換個角度看，沒有東西是沒用的。"]]});
