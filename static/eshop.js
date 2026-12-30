/* Topform eShop: depth-parallax shop on the first scene of home-2 */
window.eShop=(S,go,calm)=>{
const W=1344,H=756;
/* label, service index, shop box x1 y1 x2 y2, name-sign centre (image pixels) */
const SH=[["CCTV & Surveillance",0,0,195,162,600,76,268],["Door Access & Time Attendance",1,178,258,322,540,251,305],["Telecom & PABX Systems",2,336,280,463,502,401,327],["IT Networking & AMC",6,478,300,596,492,536,336],["Topform",-1,610,312,735,488,672,335],["Web & Mobile App Development",3,750,300,868,492,809,335],["Computer & Server Hardware",7,884,285,1010,500,944,326],["Mobile & Device Repair",5,1030,265,1170,530,1095,303],["Smart Office & AV Solutions",8,1195,215,1344,590,1266,264]];
const pc=(v,t)=>(v/t*100).toFixed(2)+"%",box=(x,y,w,h)=>`left:${pc(x,W)};top:${pc(y,H)};width:${pc(w,W)};height:${pc(h,H)}`;
const el=document.createElement("div");el.className="shop";
el.innerHTML=`<div class="sv"><div class="stg"><img src="/img/eshop.jpg" alt="Topform eShop showroom"><canvas></canvas>${SH.map(([n,i,x1,y1,x2,y2,sx,sy])=>`<button class="hot" data-i="${i}" style="${box(x1,y1,x2-x1,y2-y1)}" aria-label="${n}"></button><button class="sign" data-i="${i}" data-o="${pc(sx,W)} ${pc(sy,H)}" style="${box(x1+4,sy-30,x2-x1-8,62)}" aria-label="${n}"></button>`).join("")}</div></div>
<div class="sbar"><h1>Topform <em>eShop</em></h1><p>Point at a shop name to walk closer. Click to enter.</p><div>${S.map((s,i)=>`<button data-i="${i}">${s.title.replace(/</g,"&lt;")}</button>`).join("")}</div></div>`;
document.querySelector(".rs0").append(el);
const fx=document.createElement("div");fx.className="warp";document.body.append(fx);
const sv=el.querySelector(".sv"),stg=el.querySelector(".stg");
let near=null,busy=false;
el.querySelectorAll(".sign").forEach(b=>{b.onpointerenter=e=>{if(e.pointerType=="mouse"){near=b;stg.style.transformOrigin=b.dataset.o;stg.classList.add("near")}};b.onpointerleave=()=>{near=null;stg.classList.remove("near")}});
el.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{if(busy)return;busy=true;const i=+b.dataset.i;
 stg.style.transformOrigin=b.dataset.o||"50% 50%";stg.classList.add("near");fx.className="warp dark";
 setTimeout(()=>{go(i<0?1:i+1);fx.className="warp flash";stg.classList.remove("near")},calm?50:520);
 setTimeout(()=>{fx.className="warp";busy=false},calm?120:1150)});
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
