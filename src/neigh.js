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
const nbHome=id=>`<p class="sub nbh">💼 ${NBI[id][0]}<br>🏠 住在${NBI[id][1]}</p>`;
const nbTalk=id=>`<p class="fken">${esc(NBI[id][3])}</p><details class="nbz"><summary>看中文</summary>${esc(NBI[id][4])}</details>`;
// 委託視窗裡的自我介紹：第一次見面自動打開，之後收起來
function nbIntro(id){const s=npcSt(id),nw=!s.m;if(nw){s.m=1;save()}return `<details class="nbi" ${nw?'open':''}><summary>👋 ${nw?'第一次見面！':''}${nbShort(id)}的自我介紹</summary>${nbTalk(id)}</details>`}
function nbList(){return `<h3 class="fh3"><img class="ic" src="icon/town.webp" alt=""> 老鄰居</h3><p class="sub">他們會請你幫忙（委託），到他們平常在的地方就能遇到。</p><div class="fkgrid">${NBE.map(id=>`<button class="fkc" data-nbi="${id}"><i>${PIC['npc_'+id+'_n']}</i><b>${nbShort(id)}</b><small>❤️ ${fkTxt(npcSt(id).f||0)}／10</small></button>`).join('')}</div>`}
function nbOv(id){openOv(`<div class="npcov"><div class="npcp">${PIC['npc_'+id+'_h']}</div><div><h2>${nbShort(id)}</h2>${nbHome(id)}<p class="sub">📍 平常在${NBI[id][2]}</p><p class="sub">好感度 ${heartsHTML(npcSt(id).f)}</p></div></div><div class="bubble nbb">${nbTalk(id)}</div><div class="row"><button data-fklist><img class="ic" src="icon/people.webp" alt=""> 其他居民</button><button class="pri" data-close>關閉</button></div>`)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-nbi]');if(b&&S)nbOv(b.dataset.nbi)});
