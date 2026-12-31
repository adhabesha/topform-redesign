/* Topform eShop: depth-parallax shop on the first scene of home-2 */
window.eShop=(S,go,calm)=>{
const W=1344,H=756;
/* label, service index, shop box x1 y1 x2 y2, name-sign centre (image pixels) */
const SH=[["CCTV & Surveillance",0,0,195,162,600,76,268],["Door Access & Time Attendance",1,178,258,322,540,251,305],["Telecom & PABX Systems",2,336,280,463,502,401,327],["IT Networking & AMC",6,478,300,596,492,536,336],["Topform",-1,610,312,735,488,672,335],["Web & Mobile App Development",3,750,300,868,492,809,335],["Computer & Server Hardware",7,884,285,1010,500,944,326],["Mobile & Device Repair",5,1030,265,1170,530,1095,303],["Smart Office & AV Solutions",8,1195,215,1344,590,1266,264]];
const pc=(v,t)=>(v/t*100).toFixed(2)+"%",box=(x,y,w,h)=>`left:${pc(x,W)};top:${pc(y,H)};width:${pc(w,W)};height:${pc(h,H)}`;
const el=document.createElement("div");el.className="shop";
el.innerHTML=`<div class="sv"><div class="stg"><img src="/img/eshop.jpg" alt="Topform eShop showroom"><canvas></canvas>${SH.map(([n,i,x1,y1,x2,y2,sx,sy])=>`<button class="hot" data-i="${i}" style="${box(x1,y1,x2-x1,y2-y1)}" aria-label="${n}"></button><button class="sign" data-i="${i}" data-o="${pc(sx,W)} ${pc(sy,H)}" style="${box(x1+4,sy-30,x2-x1-8,62)}" aria-label="${n}"></button>`).join("")}</div></div>
<div class="sbar"><h1>Topform <em>eShop</em></h1><p>Point at a shop name to walk closer. Click to enter.</p></div>`;
document.querySelector(".rs0").append(el);
const fx=document.createElement("div");fx.className="warp";document.body.append(fx);
const sv=el.querySelector(".sv"),stg=el.querySelector(".stg");
let near=null,busy=false;
el.querySelectorAll(".sign").forEach(b=>{b.onpointerenter=e=>{if(e.pointerType=="mouse"){near=b;stg.style.transformOrigin=b.dataset.o;stg.classList.add("near")}};b.onpointerleave=()=>{near=null;stg.classList.remove("near")}});
/* the chosen shop steps forward, large, next to a look inside; then you walk in */
const ROOM={0:"cctv",1:"door",2:"telecom",6:"network",3:"web",7:"hardware",5:"repair",8:"smart","-1":"cctv"};
document.head.insertAdjacentHTML("beforeend",`<style>.lift{position:fixed;inset:0;z-index:60;display:grid;place-items:center;background:#030a1f99;backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);cursor:pointer}
.lift>div{display:flex;gap:12px;box-sizing:border-box;width:88vw;height:78svh;padding:12px;border-radius:24px;background:#ffffff2b;border:1.5px solid #ffffffc0;box-shadow:0 0 60px #17ade8aa,0 30px 80px #000c;transition:transform .6s cubic-bezier(.22,.8,.2,1),opacity .4s}
.lift canvas{flex:none;height:100%;border-radius:14px;max-width:48%;object-fit:cover}.lift figure{position:relative;flex:1;min-width:0;margin:0;border-radius:14px;overflow:hidden}.lift figure img{width:100%;height:100%;object-fit:cover}
.lift figcaption{position:absolute;left:12px;right:12px;bottom:12px;padding:12px 16px;border-radius:14px;color:#fff;text-align:center;font-weight:700;font-size:clamp(16px,2.2vw,28px);background:#061026a8;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
@media(max-width:700px){.lift>div{flex-direction:column;width:92vw}.lift canvas{height:62%;max-width:100%;width:100%}}</style>`);
const big=new Image();
const enter=(i,done)=>{fx.className="warp dark";setTimeout(()=>{go(i<0?1:i+1);done();fx.className="warp flash";stg.classList.remove("near")},calm?30:380);setTimeout(()=>{fx.className="warp";busy=false},calm?100:1000)};
el.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{if(busy)return;busy=true;const i=+b.dataset.i,[name,,x1,y1,x2,y2]=SH.find(h=>h[1]===i);
 const from=el.querySelector(`.hot[data-i="${i}"]`).getBoundingClientRect(),o=document.createElement("div");o.className="lift";
 o.innerHTML=`<div><canvas width="${(x2-x1)*2}" height="${(y2-y1)*2}" role="img" aria-label="${name} shop"></canvas><figure><img src="/img/${ROOM[i]}-room.jpg" alt="Inside ${name}"><figcaption>${i<0?"Topform":name}</figcaption></figure></div>`;
 document.body.append(o);const paint=()=>o.querySelector("canvas").getContext("2d").drawImage(big,x1*2,y1*2,(x2-x1)*2,(y2-y1)*2,0,0,(x2-x1)*2,(y2-y1)*2);
 if(big.complete&&big.naturalWidth)paint();else{big.onload=paint;big.src="/img/eshop-2x.jpg"}
 const card=o.firstElementChild;if(!calm){const c=card.getBoundingClientRect();card.style.transition="none";card.style.transform=`translate(${from.x+from.width/2-c.x-c.width/2}px,${from.y+from.height/2-c.y-c.height/2}px) scale(${from.width/c.width},${from.height/c.height})`;card.style.opacity=".3";card.getBoundingClientRect();card.style.transition="";card.style.transform="";card.style.opacity=""}
 let went=false;const walk=()=>{if(went)return;went=true;clearTimeout(t);enter(i,()=>o.remove())};const t=setTimeout(walk,calm?900:1800);o.onclick=walk});
/* small mouse-driven camera */
let tx=0,ty=0,x=0,y=0;
addEventListener("pointermove",e=>{if(e.pointerType=="mouse"){tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5}});
/* WebGL depth parallax: far back wall, near floor, ceiling and side shops */
const cv=el.querySelector("canvas"),g=cv.getContext("webgl");let draw=()=>{};
const im=new Image();im.onload=()=>{if(!g||calm)return;cv.width=W;cv.height=H;
 const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o},p=g.createProgram();
 g.attachShader(p,sh(g.VERTEX_SHADER,"attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}"));
 g.attachShader(p,sh(g.FRAGMENT_SHADER,`precision mediump float;varying vec2 u;uniform sampler2D t;uniform vec2 m;
float depth(vec2 p){float floorD=smoothstep(.64,1.,p.y),ceil=smoothstep(.38,0.,p.y),side=smoothstep(.2,.5,abs(p.x-.5));
float logo=1.-smoothstep(.04,.11,length((p-vec2(.5,.29))*vec2(1.,.6)));return max(max(floorD,ceil*.8),max(side*.6,logo*.7));}
void main(){vec2 q=(u-.5)*.965+.5;q+=m*(depth(q)-.3)*.026;gl_FragColor=texture2D(t,q);}`));
 g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))return;g.useProgram(p);
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
 const a=g.getAttribLocation(p,"a");g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
 g.bindTexture(g.TEXTURE_2D,g.createTexture());for(const k of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);
 g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);
 const u=g.getUniformLocation(p,"m");draw=()=>{g.uniform2f(u,x,y);g.drawArrays(g.TRIANGLES,0,3)};cv.style.opacity=1};
im.src="/img/eshop.jpg";
/* phones: start in the middle, swipe sideways to look around */
requestAnimationFrame(()=>sv.scrollLeft=(sv.scrollWidth-sv.clientWidth)/2);
(function loop(){if(!calm&&el.getBoundingClientRect().bottom>0){x+=(tx-x)*.06;y+=(ty-y)*.06;draw();
 const ox=Math.max(0,stg.offsetWidth-innerWidth)/2,oy=Math.max(0,stg.offsetHeight-innerHeight)/2,fine=matchMedia("(pointer:fine)").matches;
 if(fine)sv.style.transform=`perspective(1400px) translate3d(${-x*(ox*2+16)}px,${-y*(oy*2+10)}px,0) rotateY(${x*2.4}deg) rotateX(${-y*1.8}deg) scale(1.035)`}
 requestAnimationFrame(loop)})();
};
