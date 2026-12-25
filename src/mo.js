/* ===== 新居民：阿墨 Mo（繪本作家，圖是 G92＝town/npc4.webp，dev/tools/cut_g92.py） =====
   住在圖書館右邊的藍屋頂小屋（VHS[1]，第 6 欄標 2）。性別沒有設定：中文不用他／她，英文一律叫 Mo。
   第一次見面先讀自我介紹、2 題全對 +3 枚、好感度 +¼，記在 S.fm.fr.mo.m=1；之後和其他居民一樣聊天、送禮、看日記。 */
N3.push('mo');N2NAME.mo='阿墨';
['n','h','a'].forEach((m,c)=>{PIC['npc_mo_'+m]=`<svg viewBox="${c*210} 0 210 245" xmlns="http://www.w3.org/2000/svg"><image href="town/npc4.webp" width="630" height="245"/></svg>`});
FOLK.mo=['繪本作家，住在圖書館旁邊的藍屋頂小屋',[5,8,10],["Thank you! Let me draw it before I eat it.","My favorite! This is going into my next book!","Golden! I don't have a pencil bright enough for this!"]];
GFV.mo=['fl_daisy','br_croissant','d_rsoup',"I like to draw small white flowers with yellow hearts. A bread like a moon sits on my desk every morning, and radish soup keeps me warm at night."];
FTALK.mo=[
 ["There is always a pencil behind my ear. Last night, I looked for it for an hour, and it was there the whole time!","Where was Mo's pencil?",["Behind Mo's ear","Under the desk","In the library"],"我的耳朵後面總是夾著一枝鉛筆。昨天晚上我找了它一個小時，結果它一直都在那裡！"],
 ["My new book is about a turtle who wants to be a runner. The turtle never wins, but every animal in the forest learns to slow down.","What do the other animals learn?",["To slow down","To run faster","To win a race"],"我的新書在講一隻想當跑者的烏龜。烏龜從來沒有贏過，可是森林裡的每隻動物都學會了放慢腳步。"],
 ["When I can't think of a story, I walk around the pond three times. The ducks have given me more ideas than any teacher.","What does Mo do when there are no ideas?",["Walk around the pond","Call an old teacher","Go to bed early"],"想不出故事的時候，我會繞著池塘走三圈。鴨子給我的靈感比任何老師都多。"],
 ["People think picture books are only for children. But last week, Dashan read one of mine and cried. Please don't tell him I told you.","What happened to Dashan last week?",["A picture book made him cry","He lost a book","He drew a picture"],"大家都以為繪本是給小孩看的。可是上星期，大山看了我的一本書就哭了。請別跟他說是我講的。"],
 ["I never throw away a bad drawing. I turn the paper over and use the other side. Mistakes make good paper!","What does Mo do with bad drawings?",["Use the back of the paper","Throw them away","Sell them at the market"],"我從來不丟掉畫壞的圖。我會把紙翻過來，用另外一面。畫錯的紙也是好紙！"],
 ["Living next to the library is dangerous. I went in to borrow one book this morning, and I came home with nine.","How many books did Mo bring home?",["Nine","One","None"],"住在圖書館隔壁很危險。我今天早上本來只想借一本書，結果帶了九本回家。"]];
DIA.mo=[["I drew on everything when I was small: walls, tables, even my grandfather's shirt. He wore that shirt to work the next day. When people laughed, he said, \"My grandchild made it.\" I have wanted to be an artist ever since.","我小時候什麼都拿來畫：牆壁、桌子，連爺爺的襯衫也畫。隔天，爺爺就穿著那件襯衫去上班。有人笑的時候，他說：「這是我孫子畫的。」從那時候起，我就想當畫家。"],
["Before I came here, I didn't draw for two years. Every page looked empty to me. Then I moved into this house, and someone read my letter at the door and said hello. That night, I drew a small blue roof. It is the first page of my new book, and you are on the second.","來這裡之前，我有兩年沒有畫畫，每一頁在我眼裡都是空的。後來我搬進這間房子，有人讀了我門口的信，還跟我打招呼。那天晚上，我畫了一個小小的藍色屋頂。那是我新書的第一頁，而你在第二頁。"]];
const MOI=["Hello! I'm Mo, and I have just moved in. I write stories and draw pictures for children's books. I chose this house because of the round window. The morning light is perfect for painting. If you see blue paint on my face, please tell me. I never notice it myself!",
"你好！我是阿墨，剛搬進來。我寫故事，也替童書畫插圖。我選這間房子是因為那扇圓形的窗戶，早上的光線最適合畫畫。如果看到我臉上有藍色顏料，請告訴我，我自己從來不會發現！",
 [["What is Mo's job?",["Making children's books","Selling houses","Teaching at the school"],"I write stories and draw pictures for children's books：寫故事、畫童書插圖。"],["Why did Mo choose this house?",["The window gives good light.","It is close to the station.","It has a large kitchen."],"because of the round window，The morning light is perfect for painting：圓窗的晨光適合畫畫。"]]];
const moMet=()=>!!(S.fm&&((S.fm.fr||{}).mo||{}).m);
function moHi(){if(!S.fm)return openOv(`<h2><img class="ic" src="icon/home.webp" alt=""> ${VHS[1][0]}</h2><p>門口堆滿了紙箱，新鄰居還在整理。農場開放之後再來拜訪吧！</p><div class="row"><button class="pri" data-close>關閉</button></div>`);
 rqStart({n:2,keep:true,title:'<img class="ic" src="icon/wave.webp" alt="">新鄰居搬來了！',paper:`<div class="npcov"><div class="npcp">${npc2Pic('mo')}</div><div class="fletter wkpaper"><p>${esc(MOI[0])}</p></div></div>`,qs:MOI[2],back:closeOv,stopTxt:'晚點再來',done:ok=>{
  if(ok<2)return openOv(`<h2>再聽一次吧！</h2><p>答對 ${ok}／2 題，全部答對就能認識新鄰居。</p><div class="row"><button data-close>關閉</button><button class="pri" data-fk="mo">再聽一次</button></div>`);
  const s=fkSt('mo');if(!s.m){s.m=1;fkAdd('mo',FKTALK);award(3)}save();fkRefresh();
  fkOv('mo','h','<span class="fken">Nice to meet you! Come and see my drawings anytime.</span>',`<p><b>認識了新鄰居阿墨！</b>得到 3 枚金幣，好感度 +${fkTxt(FKTALK)} 顆心。</p><p class="sub"><img class="ic" src="icon/bulb.webp" alt="">${esc(MOI[1])}</p>`)}})}
