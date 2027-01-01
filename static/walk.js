/* Topform eShop for home-13: a walk-through of the hall. The picture is laid on a
   simple 3D shell (floor, curved shop wall, ceiling) and a camera walks inside it. */
window.walkShop=(calm)=>{
const W=1704,H=1064,F=860,CX=852,HY=560;
const BASE=[[0,825],[85,780],[330,700],[362,689],[495,664],[660,646],[850,640],[1045,645],[1190,661],[1345,686],[1378,697],[1619,780],[1704,826]];
const TOP=[[0,270],[85,300],[330,385],[500,428],[660,446],[850,452],[1045,446],[1200,425],[1350,381],[1619,302],[1704,272]];
const at=(L,u)=>{if(u<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(u<=L[i][0]){const [a,b]=L[i-1],[c,d]=L[i];return b+(d-b)*(u-a)/(c-a)}return L[L.length-1][1]};
/* key, name, room picture, room builder, glass corners (tl tr br bl), name sign */
const SH=[
["cctv","CCTV & Surveillance","cctv",()=>cctvRoom,[85,424,328,475,327,698,85,782],[256,422]],
["door","Door Access & Time Attendance","door",()=>doorRoom,[362,482,493,497,493,662,362,689],[431,459]],
["tel","Telecom & PABX Systems","telecom",()=>telRoom,[519,500,641,508,640,648,519,661],[581,481]],
["net","IT Networking & AMC","network",()=>netRoom,[660,510,773,513,773,640,660,646],[716,490]],
["top","Topform","cctv",()=>cctvRoom,[792,514,912,514,912,640,792,640],[852,489]],
["web","Web & Mobile App Development","web",()=>webRoom,[931,513,1046,509,1046,642,931,639],[989,489]],
["hw","Computer & Server Hardware","hardware",()=>hwRoom,[1066,508,1187,499,1187,659,1066,648],[1124,480]],
["rep","Mobile & Device Repair","repair",()=>repairRoom,[1211,496,1343,479,1345,682,1211,665],[1275,457]],
["smart","Smart Office & AV Solutions","smart",()=>smartRoom,[1377,474,1619,423,1619,783,1379,697],[1446,418]]].map(([key,name,pic,make,q,sg])=>{
 const u=(q[0]+q[2]+q[4]+q[6])/4,v=(q[1]+q[3]+q[5]+q[7])/4,Z=F/(at(BASE,u)-HY);
 const P=(x,y)=>[(x-CX)/F*(F/(at(BASE,x)-HY)),-(y-HY)/F*(F/(at(BASE,x)-HY)),F/(at(BASE,x)-HY)];
 return {key,name,pic,make,Z,D:[(u-CX)*Z/F,-(v-HY)*Z/F,Z],gw:Math.max(q[2],q[4])-Math.min(q[0],q[6]),gh:Math.max(q[5],q[7])-Math.min(q[1],q[3]),
  quad:[0,2,4,6].map(i=>P(q[i],q[i+1])),sign:[P(sg[0]-78,sg[1]-32),P(sg[0]+78,sg[1]-32),P(sg[0]+78,sg[1]+32),P(sg[0]-78,sg[1]+32)]}});
document.head.insertAdjacentHTML("beforeend",`<style>
#hero,.hs{height:100svh!important;min-height:0}
.shop{touch-action:none;user-select:none;-webkit-user-select:none}
.shop>canvas,.shop>.flat{position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:cover}
.shop .hot,.shop .sign{left:0;top:0;z-index:2}
.hot.from{box-shadow:0 0 0 3px #3fd2ff,0 0 44px #17ade8}
.sbar{pointer-events:none;transition:opacity .4s}.sbar.away{opacity:0}.sbar.away button{pointer-events:none}.sbar button{pointer-events:auto;margin-top:6px;font-size:11px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#075f86;border-bottom:1px solid}
.out{position:absolute;right:18px;bottom:22px;z-index:4;padding:11px 18px;border-radius:30px;background:#061026b8;border:1px solid #ffffff66;color:#fff;font-size:13px;font-weight:600;opacity:0;pointer-events:none;transition:opacity .3s}
.out.on{opacity:1;pointer-events:auto}
@media(max-width:700px){.out{bottom:200px}}
#shops{position:fixed;inset:0;z-index:44;display:none;background:#030a1f}
body.inshop{overflow:hidden}body.inshop #shops{display:block}
.thru{position:fixed;inset:0;z-index:60;overflow:hidden;cursor:wait}
.thru .win{position:absolute;inset:0;overflow:hidden}.thru .in{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.thru .frm{position:absolute;box-sizing:border-box;border:7px solid #30353d;box-shadow:0 0 0 2px #cfd5dc,0 0 50px #0008;perspective:900px}
.thru .frm i{position:absolute;top:0;bottom:0;width:50%;box-sizing:border-box;border:5px solid #3d434d;background:linear-gradient(105deg,#cfe6f530,#ffffff66 45%,#cfe6f518 55%,#ffffff38)}
.thru .frm i:first-child{left:0;transform-origin:0 50%}.thru .frm i:last-child{right:0;transform-origin:100% 50%}
.thru .frm i:after{content:"";position:absolute;top:38%;height:26%;width:6px;border-radius:6px;background:linear-gradient(90deg,#8d939b,#fff,#8d939b)}
.thru .frm i:first-child:after{right:8px}.thru .frm i:last-child:after{left:8px}</style>`);
const el=document.createElement("div");el.className="shop";
el.innerHTML=`<img class="flat" src="/img/eshop13.jpg" alt="Topform eShop showroom"><canvas></canvas>
${SH.map((s,k)=>`<button class="hot" data-k="${s.key}" aria-label="${s.name}"></button><button class="sign" data-k="${s.key}" aria-label="${s.name}"></button>`).join("")}
<div class="sbar"><h1>Topform <em>eShop</em></h1><p></p><button type="button">Company info ↓</button></div><button type="button" class="out">⤺ Full view</button>`;
document.querySelector(".rs0").append(el);
const fine=matchMedia("(pointer:fine)").matches,q=s=>el.querySelector(s),cv=q("canvas"),outb=q(".out"),hots=[...el.querySelectorAll(".hot")],signs=[...el.querySelectorAll(".sign")];
q(".sbar p").textContent=fine?"Move the mouse to look around, scroll to come closer, click a shop to go in.":"Swipe up or pinch to come closer. Tap a shop to go in.";
q(".sbar button").onclick=()=>document.querySelector("#about").scrollIntoView({behavior:"smooth"});
const box=document.createElement("div");box.id="shops";document.body.append(box);
/* ---------- camera ---------- */
let vw=0,vh=0,S=1,pan=0,tgt=4,t=0,tg=0,busy=false,auto=null,mx=0,my=0,lx=0,ly=0,hv=0,hk=null,over=null,last=0,dirty=true;
const cam={x:0,z:0,yaw:0,sx:0,sy:0,px:0,py:0};
const size=()=>{vw=el.clientWidth;vh=el.clientHeight;S=Math.max(vw/W,vh/H);const r=Math.min(devicePixelRatio||1,2);cv.width=vw*r;cv.height=vh*r;pan=Math.max(-(S*W-vw)/2,Math.min((S*W-vw)/2,pan));dirty=true};
const ox=()=>vw/2-S*CX+pan,oy=()=>vh/2-S*H/2;
/* world point to screen, for a given camera */
const proj=(p,c)=>{const dx=p[0]-c.x,dz=p[2]-c.z,co=Math.cos(c.yaw),si=Math.sin(c.yaw),x=dx*co-dz*si,z=dx*si+dz*co,y=p[1]-c.py;return[ox()+c.sx+S*(CX+F*x/z),oy()+c.sy+S*(HY-F*y/z),z]};
/* where the camera stands when it is a fraction w of the way to shop k */
function pose(k,w){const s=SH[k],[X,Y,Z]=s.D,dist=Math.max(.7,S*s.gh*Z/(.78*vh),S*s.gw*Z/(.92*vw)),g=Math.max(0,1-dist/Z)*w,e=w*w*(3-2*w),
 c={x:X*g,z:Z*g,yaw:Math.atan2(X,Z)*.55*e,sx:0,sy:0,px:0,py:0},[a,b]=proj(s.D,c);
 c.sx=(vw/2-a)*e;c.sy=(vh*.52-b)*e;
 /* never look past the ends of the hall */
 const end=u=>{const z=F/(at(BASE,u)-HY);return proj([(u-CX)*z/F,0,z],c)},l=end(6),r=end(W-6);
 if(l[2]>.3&&l[0]>0)c.sx-=l[0]*Math.min(1,w*4);if(r[2]>.3&&r[0]<vw)c.sx+=(vw-r[0])*Math.min(1,w*4);return c}
/* ---------- picture on a 3D shell ---------- */
const g=cv.getContext("webgl2",{antialias:true});let ready=false,uni,count=0;
if(g){const sh=(type,src)=>{const o=g.createShader(type);g.shaderSource(o,src);g.compileShader(o);return o},p=g.createProgram();
 g.attachShader(p,sh(g.VERTEX_SHADER,`#version 300 es
in vec3 a;in vec2 b;out vec2 u;uniform vec2 view,off;uniform vec4 cam;uniform float S,py;
void main(){float dx=a.x-cam.x,dz=a.z-cam.y,x=dx*cam.z-dz*cam.w,z=dx*cam.w+dz*cam.z,y=a.y-py;u=b;
vec2 n=(off+S*vec2(${CX}.,${HY}.))*z+S*${F}.*vec2(x,-y);
gl_Position=vec4(n.x/view.x*2.-z,z-n.y/view.y*2.,z-.1,z);}`));
 g.attachShader(p,sh(g.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D t,z;uniform vec2 eye;
/* z says how far behind the glass each point of a shop window is (0.5 = not behind glass) */
void main(){vec2 m=vec2(-eye.x,eye.y)/vec2(${W}.,${H}.),q=u;
for(int i=0;i<3;i++)q=u+m*(texture(z,q).r-.502)*(step(.006,abs(texture(z,u).r-.502)));
o=textureGrad(t,q,dFdx(u),dFdy(u));}`));
 g.linkProgram(p);
 if(g.getProgramParameter(p,g.LINK_STATUS)){g.useProgram(p);
  const nx=260,ny=190,V=[],I=[];
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=-.5*W+2*W*i/nx,v=-.35*H+1.7*H*j/ny,b=at(BASE,u),tp=at(TOP,u),Zw=F/(b-HY);
   let Z=v>=b?F/(v-HY):v>=tp?Zw:Zw*(HY-tp)/(HY-v);
   /* the hanging logo stays one flat sign instead of stretching across the ceiling */
   const hang=Math.max(0,Math.min(1,(1.55-Math.hypot((u-852)/82,(v-385)/82))/.45));Z+=(8.6-Z)*hang;V.push((u-CX)*Z/F,-(v-HY)*Z/F,Z,u/W,v/H)}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,c=a+nx+1;I.push(a,a+1,c,a+1,c+1,c)}
  count=I.length;g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(V),g.STATIC_DRAW);
  g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint32Array(I),g.STATIC_DRAW);
  [["a",3,0],["b",2,12]].forEach(([n,len,off])=>{const l=g.getAttribLocation(p,n);g.enableVertexAttribArray(l);g.vertexAttribPointer(l,len,g.FLOAT,false,20,off)});
  uni={};["view","off","cam","S","py","eye","t","z"].forEach(n=>uni[n]=g.getUniformLocation(p,n));g.enable(g.DEPTH_TEST);
  g.uniform1i(uni.z,1);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);
  g.texImage2D(g.TEXTURE_2D,0,g.RGB,1,1,0,g.RGB,g.UNSIGNED_BYTE,new Uint8Array([128,128,128]));
  {const im=new Image();im.onload=()=>{g.activeTexture(g.TEXTURE1);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);g.activeTexture(g.TEXTURE0);dirty=true};im.src="/img/eshop13-depth.png"}
  g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.MIRRORED_REPEAT);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.MIRRORED_REPEAT);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);
  const load=(src,then)=>{const im=new Image();im.onload=()=>{g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);g.generateMipmap(g.TEXTURE_2D);ready=true;dirty=true;q(".flat").style.visibility="hidden";then&&then()};im.src=src};
  load("/img/eshop13.jpg",()=>g.getParameter(g.MAX_TEXTURE_SIZE)>=4096&&load("/img/eshop13-2x.jpg"))}}
const eye=[0,0];
function draw(){
 if(ready){g.viewport(0,0,cv.width,cv.height);g.uniform2f(uni.view,vw,vh);g.uniform2f(uni.off,ox()+cam.sx,oy()+cam.sy);g.uniform4f(uni.cam,cam.x,cam.z,Math.cos(cam.yaw),Math.sin(cam.yaw));g.uniform1f(uni.S,S);g.uniform1f(uni.py,cam.py);g.uniform2f(uni.eye,eye[0],eye[1]);g.drawElements(g.TRIANGLES,count,g.UNSIGNED_INT,0)}
 const c=ready?cam:{x:0,z:0,yaw:0,sx:0,sy:0,px:0,py:0};
 SH.forEach((s,k)=>{for(const [b,pts] of [[hots[k],s.quad],[signs[k],s.sign]]){const P=pts.map(p=>proj(p,c));
  if(P.some(p=>p[2]<.3)){b.style.display="none";continue}const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),x=Math.min(...xs),y=Math.min(...ys);
  b.style.display="";b.style.transform=`translate(${x}px,${y}px)`;b.style.width=Math.max(...xs)-x+"px";b.style.height=Math.max(...ys)-y+"px"}})}
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000||.016);last=now;
 if(!busy&&(document.body.classList.contains("inshop")||el.getBoundingClientRect().bottom<0))return;
 if(el.clientWidth!==vw||el.clientHeight!==vh)size();
 const before=t;
 if(auto){const p=Math.min(1,(now-auto.t0)/auto.ms),e=p<.5?2*p*p:1-2*(1-p)*(1-p);t=tg=auto.from+(auto.to-auto.from)*e;if(p>=1){const f=auto.done;auto=null;f&&f()}}
 else{const step=(tg-t)*Math.min(1,dt*5);t+=Math.max(-.65*dt,Math.min(.65*dt,step));if(Math.abs(tg-t)<.0008)t=tg}
 const goal=pose(tgt,t),k=calm||auto?1:Math.min(1,dt*7),ox0=cam.x,oz0=cam.z;
 for(const n of ["x","z","yaw","sx","sy"])cam[n]+=(goal[n]-cam[n])*k;
 /* glide: the mouse looks around, pointing at a name comes a little closer */
 lx+=((calm||busy?0:mx)-lx)*Math.min(1,dt*5);ly+=((calm||busy?0:my)-ly)*Math.min(1,dt*5);
 hv+=((busy||t>.05?0:over!=null?1:0)-hv)*Math.min(1,dt*3.2);
 const base={...cam};cam.x+=lx*.55;cam.py=-ly*.16;
 if(hv>.001&&hk!=null){const s=SH[hk],a=s.sign[0],b=s.sign[2],mid=[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],g=.3*hv,was=proj(mid,cam);cam.x+=s.D[0]*g;cam.z+=s.D[2]*g;const is=proj(mid,cam);cam.sx+=was[0]-is[0];cam.sy+=was[1]-is[1]}
 /* look into the windows: the mouse moves your eye; phones have none, so it drifts slowly by itself */
 eye[0]=lx*.34+(fine||calm||busy?0:Math.sin(now*.0006)*.12*Math.max(0,1-t*3));eye[1]=-ly*.14;
 draw();Object.assign(cam,base,{py:cam.py});
 outb.classList.toggle("on",t>.08&&!busy);q(".sbar").classList.toggle("away",t>.08||busy);dirty=false}
size();addEventListener("resize",size);requestAnimationFrame(frame);
/* ---------- walking by wheel, swipe and pinch ---------- */
let ptr={x:innerWidth/2,y:innerHeight/2},lock=null;
const nearest=x=>{let best=4,d=1e9;SH.forEach((s,k)=>{const p=proj(s.D,cam);if(p[2]>.3&&Math.abs(p[0]-x)<d){d=Math.abs(p[0]-x);best=k}});return best};
function step(amount,x,y){if(busy)return;auto=null;
 if(amount>0&&(t<.04||!lock||Math.hypot(x-lock.x,y-lock.y)>70)){tgt=nearest(x);lock={x,y}}
 tg=Math.max(0,Math.min(1,tg+amount))}
const atTop=()=>scrollY<4&&!document.body.classList.contains("lock")&&!document.body.classList.contains("inshop");
el.addEventListener("wheel",e=>{if(!atTop())return;e.preventDefault();const u=e.deltaMode==1?32:1,d=e.ctrlKey?-e.deltaY*6:e.deltaY;
 step(Math.max(-.22,Math.min(.22,d*u*.0011)),e.clientX,e.clientY)},{passive:false});
const pts=new Map();let moved=0,spread=0;
el.addEventListener("pointerdown",e=>{if(e.target.closest(".sbar button,.out"))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pts.size==1)moved=0;spread=0});
addEventListener("pointermove",e=>{if(e.pointerType=="mouse"){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5}
 const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);if(busy)return;
 if(pts.size>1){const [a,b]=[...pts.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(spread)step((d-spread)*.004,(a.x+b.x)/2,(a.y+b.y)/2);spread=d;moved+=20}
 else if(e.pointerType!="mouse"){if(Math.abs(dy)>Math.abs(dx))step(-dy*.0032,e.clientX,e.clientY);else if(t<.1){pan=Math.max(-(S*W-vw)/2,Math.min((S*W-vw)/2,pan+dx))}}});
const up=e=>{pts.delete(e.pointerId);spread=0};addEventListener("pointerup",up);addEventListener("pointercancel",up);
const walkTo=(to,ms,done)=>{auto={from:t,to,ms:Math.max(1,ms),t0:performance.now(),done};tg=to};
outb.onclick=()=>{if(!busy)walkTo(0,calm?1:600+t*1200)};
/* ---------- through the door ---------- */
const rooms={};
function build(k){const s=SH[k];if(!rooms[s.key]){const d=document.createElement("div");d.className="rs";box.append(d);rooms[s.key]=d;s.make()(d,()=>leave(k),calm)}return rooms[s.key]}
function open(k){const d=build(k);for(const key in rooms)rooms[key].style.display=rooms[key]===d?"block":"none";document.body.classList.add("inshop");d.world&&d.world.enter();return d}
const shut=()=>{document.body.classList.remove("inshop","lock","cc-secopen","cc-pvopen")};
/* the room as you will see it, for the doorway */
async function view(k){const d=build(k);try{await Promise.race([d.ready3d,new Promise(ok=>setTimeout(ok,7000))]);return d.world.snapshot(innerWidth,innerHeight)}catch(e){return `/img/${SH[k].pic}-room.jpg`}}
const clampd=v=>Math.max(0,Math.min(1,v)),ease=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
const tween=(ms,f)=>new Promise(ok=>{const t0=performance.now();(function w(now){const p=clampd((now-t0)/ms);f(p);p<1?requestAnimationFrame(w):ok()})(t0)});
/* one picture drives the doorway, the frame and the room inside, so they never drift apart */
function overlay(k,src){const s=SH[k],P=s.quad.map(p=>proj(p,pose(k,1))),r=el.getBoundingClientRect(),x1=(P[0][0]+P[3][0])/2+r.left,x2=(P[1][0]+P[2][0])/2+r.left,y1=(P[0][1]+P[1][1])/2+r.top,y2=(P[2][1]+P[3][1])/2+r.top,W0=innerWidth,H0=innerHeight,w=x2-x1,h=y2-y1,cx=x1+w/2,cy=y1+h/2;
 const o=document.createElement("div");o.className="thru";o.innerHTML=`<div class="win"><img class="in" alt="" src="${src}"></div><div class="frm"><i></i><i></i></div>`;
 const win=o.firstElementChild,im=win.firstElementChild,fr=o.lastElementChild,leaves=[...fr.children],s0=Math.max(w/W0,h/H0)*1.04,end=Math.max(W0/w,H0/h)*1.12;
 const through=p=>{const e=ease(p),g=Math.pow(end,e),mix=clampd((g-1)/(end-1)),nx=cx+(W0/2-cx)*mix,ny=cy+(H0/2-cy)*mix,bw=w*g,bh=h*g,l=nx-bw/2,t=ny-bh/2,k2=Math.pow(s0,1-e);
  Object.assign(fr.style,{left:l+"px",top:t+"px",width:bw+"px",height:bh+"px"});
  win.style.clipPath=`inset(${Math.max(0,t)}px ${Math.max(0,W0-l-bw)}px ${Math.max(0,H0-t-bh)}px ${Math.max(0,l)}px)`;
  im.style.transform=`translate(${(nx-W0/2)*(1-e)}px,${(ny-H0/2)*(1-e)}px) scale(${k2})`};
 const swing=a=>{leaves[0].style.transform=`rotateY(${104*a}deg)`;leaves[1].style.transform=`rotateY(${-104*a}deg)`};
 through(0);document.body.append(o);return{o,im,fr,through,swing}}
async function enter(k){if(busy)return;busy=true;over=null;
 if(calm){open(k);busy=false;return}
 const picture=view(k);
 if(tgt!==k){tgt=k;lock=null}
 /* 1. glide across the hall to the door */
 await new Promise(done=>walkTo(1,800+(1-t)*1600,done));
 /* 2. the doors swing open on the real room */
 const {o,im,through,swing,fr}=overlay(k,await picture);await im.decode().catch(()=>{});
 im.style.opacity=0;await tween(260,p=>{fr.style.opacity=p});
 await tween(950,p=>{im.style.opacity=clampd(p*2.2);swing(ease(p))});
 /* 3. pass through */
 await tween(1500,p=>{through(p);fr.style.opacity=1-clampd((p-.75)*4)});
 open(k);await new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(ok)));
 await tween(280,p=>o.style.opacity=1-p);o.remove();busy=false}
async function leave(k){if(busy)return;const s=SH[k],d=rooms[s.key];
 if(calm){shut();t=tg=0;return}busy=true;
 if(d.world)await d.world.face();
 const src=d.world?d.world.snapshot():`/img/${s.pic}-room.jpg`;
 scrollTo({top:0,behavior:"instant"});size();tgt=k;lock=null;t=tg=1;Object.assign(cam,pose(k,1));
 const {o,im,fr,through,swing}=overlay(k,src);through(1);swing(1);fr.style.opacity=0;
 await im.decode().catch(()=>{});await tween(240,p=>o.style.opacity=p);shut();draw();
 /* back out through the door */
 await tween(1400,p=>{through(1-p);fr.style.opacity=clampd(p*4)});
 await tween(850,p=>{swing(1-ease(p));im.style.opacity=1-clampd((p-.55)*2.2)});
 await tween(300,p=>o.style.opacity=1-p);o.remove();
 /* and glide back to the full view */
 hots[k].classList.add("from");walkTo(0,2200,()=>{busy=false;setTimeout(()=>hots[k].classList.remove("from"),1200)})}
SH.forEach((s,k)=>{signs[k].onpointerenter=e=>{if(e.pointerType=="mouse"&&!calm){over=hk=k}};signs[k].onpointerleave=()=>over=null});
SH.forEach((s,k)=>[hots[k],signs[k]].forEach(b=>b.onclick=e=>{if(e.detail&&moved>12)return;enter(k)}));
/* the header and menu links leave the shop first */
addEventListener("click",e=>{const a=e.target.closest('a[href^="#"]');if(a&&!a.closest("#shops")){shut();t=tg=0}},true);
};
