/* ===== 封面 =====
   第一次玩：輸入名字 → 領養貓狗並取名字；已有存檔：歡迎回來 → 開始遊戲。
   橫式背景＝cover/bg_wide.webp（G73）。收到 G74（直式）後，在 farm.css 最後加直式的 .cvbg 並隱藏 .cvpets。 */
let CVN='';
function coverOff(){const c=$('#cover');if(c)c.remove()}
function coverShow(old,go){coverOff();const c=document.createElement('div');c.id='cover';
 c.innerHTML=`<div class="cvbg"></div><div class="cvtop"><h1 class="cvt"><span>字語大陸</span><i>：</i><span class="cvt2">開拓者</span></h1><p class="cven" lang="en">Lexia: The Pioneers</p>
 <form class="cvf">${old?`<p class="cvhi">歡迎回來，<b>${esc(S.student)}</b>！</p>`:`<label for="wn">你的名字</label><input id="wn" maxlength="20" autocomplete="off" placeholder="請輸入名字" value="${esc(CVN)}"><div class="fb" id="cvw" role="alert"></div>`}
 <button class="pri" id="cvgo" type="submit">${old?'繼續遊戲':'開始遊戲'}</button>${old?'':'<button type="button" class="cvld" data-ld>📂 讀取存檔</button>'}</form></div>
 <div class="cvpets" aria-hidden="true"><img src="cover/b.webp" alt=""><img src="cover/a.webp?v=2" alt=""></div>
 <div class="cvby">製作人　${AUTHOR.replace(/^by /,'')}</div>`;
 document.body.appendChild(c);
 c.querySelector('form').onsubmit=e=>{e.preventDefault();if(old){coverOff();return go()}
  const n=$('#wn').value.trim();if(!n){$('#cvw').textContent='請先輸入你的名字';$('#wn').focus();return}
  CVN=n;document.activeElement&&document.activeElement.blur();coverOff();adoptOv(true)}}
document.addEventListener('click',e=>{if(e.target.closest('[data-cvback]')){closeOv();welcome()}});
