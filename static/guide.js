/* Animated hand (touch) or mouse hint that shows how to move around. It never blocks the view:
   it ignores the pointer and goes away at the first touch, click or scroll. */
(()=>{
const HAND='<svg viewBox="0 0 64 64"><path d="M22 34V12a5 5 0 0110 0v16h2v-3a4.5 4.5 0 019 0v4h2v-1a4.500 4.500 0 019 0v3a4 4 0 018 0v11c0 11-7 18-18 18h-4c-7 0-11-3-15-9l-9-13c-3-5 2-9 6-6z"/></svg>';
const MOUSE='<svg viewBox="0 0 64 64"><rect x="17" y="6" width="30" height="52" rx="15"/><path class="wh" d="M32 16v10" /></svg>';
let el=null,timers=[];
const css=`.tfg{position:fixed;left:50%;bottom:var(--tfg-b,110px);translate:-50% 0;z-index:58;pointer-events:none;display:grid;justify-items:center;gap:8px;animation:tfgin .5s both}
.tfg-s{position:relative;width:170px;height:92px}.tfg-s svg{position:absolute;left:50%;top:14px;width:64px;height:64px;margin-left:-26px;fill:#fff;stroke:#0a6fe0;stroke-width:2.4;stroke-linejoin:round;stroke-linecap:round;filter:drop-shadow(0 0 8px #19c3ff) drop-shadow(0 4px 8px #0008)}
.tfg-s i{position:absolute;left:50%;top:18px;width:24px;height:24px;margin-left:-12px;border-radius:50%;border:2px solid #7fe3ff;box-shadow:0 0 10px #19c3ff;opacity:0}
.tfg b{font:600 13px/1.35 system-ui,sans-serif;color:#fff;background:#06132ed9;border:1px solid #49d3ff88;box-shadow:0 0 18px #17ade866;border-radius:99px;padding:8px 16px;white-space:nowrap;max-width:94vw;overflow:hidden;text-overflow:ellipsis}
.tfg[data-g=pinch] svg.a{animation:tfgpa 1.6s ease-in-out infinite}.tfg[data-g=pinch] svg.z{animation:tfgpz 1.6s ease-in-out infinite}
.tfg[data-g=tap] svg{animation:tfgtap 1.3s ease-in-out infinite}.tfg[data-g=tap] i{animation:tfgring 1.3s ease-out infinite}
.tfg[data-g=swipe] svg{animation:tfgsw 2s ease-in-out infinite}
.tfg .wh{animation:tfgwh 1.1s ease-in infinite}
@keyframes tfgin{from{opacity:0}}
@keyframes tfgpa{0%,100%{transform:translate(-10px,0) rotate(-18deg) scale(.85)}60%{transform:translate(-52px,0) rotate(-18deg) scale(.85)}}
@keyframes tfgpz{0%,100%{transform:translate(10px,0) scaleX(-1) rotate(-18deg) scale(.85)}60%{transform:translate(52px,0) scaleX(-1) rotate(-18deg) scale(.85)}}
@keyframes tfgtap{0%,100%{transform:translateY(6px)}40%{transform:translateY(-4px) scale(.9)}}
@keyframes tfgring{0%,35%{transform:scale(.4);opacity:0}45%{opacity:1}100%{transform:scale(2.4);opacity:0}}
@keyframes tfgsw{0%,100%{transform:translateX(-46px) rotate(-14deg)}50%{transform:translateX(46px) rotate(14deg)}}
@keyframes tfgwh{from{transform:translateY(-3px);opacity:1}to{transform:translateY(10px);opacity:0}}
@media(max-width:1099px),(orientation:portrait){.tfg{--tfg-b:190px}}
@media(max-height:560px){.tfg{--tfg-b:96px}.tfg-s{transform:scale(.7);height:64px}}`;
function hide(){timers.forEach(clearTimeout);timers=[];el&&el.remove();el=null}
/* steps: [gesture, words]; shown one after another */
function show(steps,bottom){hide();if(!document.getElementById("tfgcss"))document.head.insertAdjacentHTML("beforeend",`<style id="tfgcss">${css}</style>`);
 const touch=!matchMedia("(pointer:fine)").matches;el=document.createElement("div");el.className="tfg";el.setAttribute("role","status");if(bottom)el.style.bottom=bottom;document.body.append(el);
 steps.forEach(([g,words],n)=>timers.push(setTimeout(()=>{if(!el)return;el.dataset.g=g;const icon=touch?(g=="pinch"?HAND.replace("<svg",'<svg class="a"')+HAND.replace("<svg",'<svg class="z"'):HAND+"<i></i>"):MOUSE;
  el.innerHTML=`<div class="tfg-s">${icon}</div><b>${words}</b>`},n*3400)));
 timers.push(setTimeout(hide,steps.length*3400+600))}
for(const type of["pointerdown","wheel","keydown"])addEventListener(type,()=>{if(el)hide()},{capture:true,passive:true});
window.tfGuide={show,hide,touch:()=>!matchMedia("(pointer:fine)").matches};
})();
