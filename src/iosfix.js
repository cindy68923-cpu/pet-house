/* ===== iPhone 固定畫面跑位的修正 =====
   iOS 26 的系統錯誤（WebKit 297779、300523）：打過字、鍵盤收起後，position:fixed 的東西會一直往上偏，重新整理也不會好。
   visualViewport.offsetTop 會說出偏了多少，用 CSS 變數 --vo 推回來（farm.css 最後的 html.vo）。沒有偏的裝置完全不受影響。
   之後新增 position:fixed 的元件，要加進 farm.css 的 html.vo 清單。 */
var VOI=/iP(hone|ad|od)/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
function voFix(){const v=window.visualViewport,h=document.documentElement;if(!VOI||!v)return;const a=document.activeElement,ty=a&&(a.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)),o=ty||Math.abs(v.scale-1)>.02?0:Math.round(v.offsetTop);
 if(o>3){h.style.setProperty('--vo',o+'px');h.classList.add('vo')}else if(h.classList.contains('vo')){h.classList.remove('vo');h.style.removeProperty('--vo')}}
if(VOI&&window.visualViewport){['resize','scroll'].forEach(n=>visualViewport.addEventListener(n,voFix));window.addEventListener('scroll',voFix,{passive:true});['focusin','focusout','orientationchange','pageshow','click'].forEach(n=>window.addEventListener(n,()=>{voFix();setTimeout(voFix,350)}));voFix()}
