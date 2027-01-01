/* تصغير رمز العملة بصرياً. النص نفسه (textContent) لا يتغير. */
var SEL=".stat b,#hSales,.mv,.cart-total b";
var RE=/^([\s\S]*\d)(\s*)(\$|€|ل\.ل|ل\.س)$/;
function wrap(el){
  if(el.childNodes.length!==1 || el.firstChild.nodeType!==3) return;
  var m=RE.exec(el.textContent); if(!m) return;
  var c=document.createElement("span"); c.className="cur"; c.textContent=m[3];
  el.textContent=m[1]+m[2]; el.appendChild(c);
}
export function initCurrencyStyle(){
  var queued=false;
  function run(){ queued=false; document.querySelectorAll(SEL).forEach(wrap); }
  new MutationObserver(function(){ if(!queued){ queued=true; requestAnimationFrame(run); } })
    .observe(document.body,{childList:true,subtree:true,characterData:true});
  run();
}
