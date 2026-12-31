/* Topform eShop: depth-parallax shop on the first scene of home-2 */
window.eShop=(S,go,calm)=>{
const W=1704,H=1064;
/* label, service index, shop box x1 y1 x2 y2, name-sign centre (image pixels) */
const SH=[["CCTV & Surveillance",0,85,349,342,754,256,422],["Door Access & Time Attendance",1,358,412,502,694,431,459],["Telecom & PABX Systems",2,516,434,643,656,581,481],["IT Networking & AMC",6,658,454,776,646,716,490],["Topform",-1,790,466,915,642,852,489],["Web & Mobile App Development",3,930,454,1048,646,989,489],["Computer & Server Hardware",7,1064,439,1190,654,1124,480],["Mobile & Device Repair",5,1210,419,1350,684,1275,457],["Smart Office & AV Solutions",8,1375,369,1619,744,1446,418]];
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
/* leaving a showroom: step back out through its door and turn up in front of that shop */
document.head.insertAdjacentHTML("beforeend",`<style>.exit{position:fixed;inset:0;z-index:60;overflow:hidden;cursor:wait}
.exit img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .9s cubic-bezier(.4,0,.6,1),opacity .6s ease .25s}
.exit i{position:absolute;top:0;bottom:0;width:30%;box-sizing:border-box;background:linear-gradient(105deg,#cfe6f52e,#ffffff5e 45%,#cfe6f51f 55%,#ffffff33);border:10px solid #3d434d;box-shadow:0 0 40px #0006;transition:transform .7s cubic-bezier(.3,.7,.3,1),opacity .45s ease .8s}
.exit i:after{content:"";position:absolute;top:38%;height:26%;width:8px;border-radius:8px;background:linear-gradient(90deg,#8d939b,#f4f6f8,#8d939b)}
.exit i.l{left:0;transform:translateX(-105%)}.exit i.r{right:0;transform:translateX(105%)}.exit i.l:after{right:18px}.exit i.r:after{left:18px}
.exit.go img{transform:scale(.72);opacity:0}.exit.go i{transform:none;opacity:0}
.hot.from{box-shadow:0 0 0 3px #3fd2ff,0 0 44px #17ade8}</style>`);
window.eShopExit=(i,room,jump)=>{
 if(calm){jump();return}if(busy)return;busy=true;
 const view=room.querySelector(".cc-sv"),at=view&&view.scrollWidth>view.clientWidth?view.scrollLeft/(view.scrollWidth-view.clientWidth)*100:50;
 const o=document.createElement("div");o.className="exit";o.innerHTML=`<img alt="" style="object-position:${at}% 50%" src="/img/${ROOM[i]}-room.jpg"><i class="l"></i><i class="r"></i>`;document.body.append(o);
 const [,,x1,,x2,,,sy]=SH.find(h=>h[1]===i),gx=(x1+x2)/2,gy=sy+105,hot=el.querySelector(`.hot[data-i="${i}"]`);
 const go=()=>{jump();stg.classList.remove("near");stg.style.transition="none";stg.style.transform="";
  requestAnimationFrame(()=>{sv.scrollLeft=gx/W*stg.offsetWidth-sv.clientWidth/2;
   const r=stg.getBoundingClientRect(),px=r.left+gx/W*r.width,py=r.top+gy/H*r.height,k=Math.min(7,Math.max(2.6,innerHeight/(190/H*r.height)));
   stg.style.transformOrigin=`${gx/W*100}% ${gy/H*100}%`;stg.style.transform=`translate(${innerWidth/2-px}px,${innerHeight/2-py}px) scale(${k})`;stg.getBoundingClientRect();
   requestAnimationFrame(()=>{o.classList.add("go");stg.style.transition="transform 1.8s cubic-bezier(.45,.05,.2,1) .25s";stg.style.transform="translate(0px,0px) scale(1)";hot.classList.add("from")})});
  setTimeout(()=>{o.remove();busy=false},1500);
  setTimeout(()=>{stg.style.transition=stg.style.transform=stg.style.transformOrigin="";hot.classList.remove("from")},3200)};
 const im=o.querySelector("img");im.decode().then(go,go)};
/* small mouse-driven camera */
let tx=0,ty=0,x=0,y=0;
addEventListener("pointermove",e=>{if(e.pointerType=="mouse"){tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5}});
/* WebGL depth parallax: far back wall, near floor, ceiling and side shops */
const cv=el.querySelector("canvas"),g=cv.getContext("webgl");let draw=()=>{};
const im=new Image();im.onload=()=>{if(!g||calm)return;cv.width=W;cv.height=H;
 const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o},p=g.createProgram();
 g.attachShader(p,sh(g.VERTEX_SHADER,"attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}"));
 g.attachShader(p,sh(g.FRAGMENT_SHADER,`precision mediump float;varying vec2 u;uniform sampler2D t;uniform vec2 m;
float depth(vec2 p){float floorD=smoothstep(.6,.95,p.y),ceil=smoothstep(.41,.05,p.y),side=smoothstep(.2,.5,abs(p.x-.5));
float logo=1.-smoothstep(.04,.11,length((p-vec2(.5,.35))*vec2(1.,.6)));return max(max(floorD,ceil*.8),max(side*.6,logo*.7));}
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
