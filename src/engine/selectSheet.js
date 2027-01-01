/* قوائم الاختيار: لوحة سفلية بدل نافذة المتصفح. عنصر select يبقى مصدر القيمة كما هو. */
export function initSelectSheet(){
  var wrap=null, start=null;
  function close(){ if(wrap){ wrap.remove(); wrap=null; } }
  function title(sel){
    var el=sel.previousElementSibling;
    while(el){
      var lb=el.tagName==="LABEL" ? el : el.querySelector("label");
      if(lb) return lb.textContent;
      el=el.previousElementSibling;
    }
    return "";
  }
  function open(sel){
    close();
    if(document.activeElement && document.activeElement.blur) document.activeElement.blur();
    wrap=document.createElement("div"); wrap.className="sheet-wrap";
    var box=document.createElement("div"); box.className="sheet"; box.setAttribute("role","listbox");
    var head=document.createElement("div"); head.className="sheet-head"; head.textContent=title(sel); box.appendChild(head);
    Array.prototype.forEach.call(sel.options,function(o){
      if(o.hidden) return;
      var b=document.createElement("button"); b.type="button"; b.textContent=o.textContent; b.disabled=o.disabled;
      b.className="sheet-opt"+(o.selected?" on":""); b.setAttribute("role","option"); b.setAttribute("aria-selected",o.selected);
      b.onclick=function(){
        close();
        if(sel.value===o.value) return;
        sel.value=o.value;
        sel.dispatchEvent(new Event("input",{bubbles:true}));
        sel.dispatchEvent(new Event("change",{bubbles:true}));
      };
      box.appendChild(b);
    });
    wrap.appendChild(box);
    wrap.onclick=function(e){ if(e.target===wrap) close(); };
    document.body.appendChild(wrap);
    var on=box.querySelector(".on"); if(on) on.scrollIntoView({block:"nearest"});
  }
  function target(e){
    var s=e.target.closest && e.target.closest("select");
    return s && !s.disabled && !s.multiple && !(s.size>1 && s.offsetHeight>60) ? s : null;
  }
  document.addEventListener("mousedown",function(e){ var s=target(e); if(s){ e.preventDefault(); open(s); } },true);
  document.addEventListener("touchstart",function(e){ var t=e.touches[0]; start={x:t.clientX,y:t.clientY}; },{capture:true,passive:true});
  document.addEventListener("touchend",function(e){
    var s=target(e); if(!s||!start) return;
    var t=e.changedTouches[0];
    if(Math.abs(t.clientX-start.x)<10 && Math.abs(t.clientY-start.y)<10){ e.preventDefault(); open(s); }
  },{capture:true,passive:false});
  document.addEventListener("keydown",function(e){ if(e.key==="Escape") close(); });
}
