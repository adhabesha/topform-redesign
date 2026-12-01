/* Topform mobile menu helper: overlay, scroll lock, Escape to close, drawer call-to-action.
   Works with the existing #hd / #nv / #bg markup. Safe to load before the nav is built. */
(()=>{
  const d=document,b=d.body,hd=d.getElementById("hd"),nv=d.getElementById("nv"),bg=d.getElementById("bg");
  if(!hd||!nv||!bg)return;
  const mq=matchMedia("(max-width:1060px)");
  const ov=d.createElement("div");ov.className="nv-ov";ov.setAttribute("aria-hidden","true");hd.prepend(ov);

  const sync=()=>{
    const open=nv.classList.contains("open")&&mq.matches;
    b.classList.toggle("nv-open",open);
    if(mq.matches)nv.setAttribute("aria-hidden",String(!open));else nv.removeAttribute("aria-hidden");
  };
  const close=()=>{nv.classList.remove("open");bg.setAttribute("aria-expanded","false")};

  new MutationObserver(sync).observe(nv,{attributes:true,attributeFilter:["class"]});
  ov.addEventListener("click",close);
  addEventListener("keydown",e=>{if(e.key==="Escape"&&nv.classList.contains("open")){close();bg.focus()}});
  mq.addEventListener("change",()=>{if(!mq.matches)close();sync()});
  sync();

  // call-to-action at the bottom of the drawer (reuses the floating button's label and link)
  const addCta=()=>{
    if(nv.querySelector(".nv-cta")||!nv.children.length)return;
    const fa=d.getElementById("fa"),t=d.getElementById("fat");
    if(!fa||!t||!t.textContent)return;
    const a=d.createElement("a");a.className="nv-cta";a.href=fa.getAttribute("href")||"#contact";a.textContent=t.textContent;
    nv.appendChild(a);
  };
  new MutationObserver(addCta).observe(nv,{childList:true});addCta();
})();
