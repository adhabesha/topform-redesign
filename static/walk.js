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
.thru .in{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.thru .frm{position:absolute;box-sizing:border-box;border:7px solid #30353d;box-shadow:0 0 0 2px #cfd5dc,0 0 50px #0008;perspective:900px}
.thru .frm i{position:absolute;top:0;bottom:0;width:50%;box-sizing:border-box;border:5px solid #3d434d;background:linear-gradient(105deg,#cfe6f530,#ffffff66 45%,#cfe6f518 55%,#ffffff38)}
.thru .frm i:first-child{left:0;transform-origin:0 50%}.thru .frm i:last-child{right:0;transform-origin:100% 50%}
.thru .frm i:after{content:"";position:absolute;top:38%;height:26%;width:6px;border-radius:6px;background:linear-gradient(90deg,#8d939b,#fff,#8d939b)}
.thru .frm i:first-child:after{right:8px}.thru .frm i:last-child:after{left:8px}</style>`);
const el=document.createElement("div");el.className="shop";
el.innerHTML=`<img class="flat" src="/img/eshop.jpg" alt="Topform eShop showroom"><canvas></canvas>
${SH.map((s,k)=>`<button class="hot" data-k="${s.key}" aria-label="${s.name}"></button><button class="sign" data-k="${s.key}" aria-label="${s.name}"></button>`).join("")}
<div class="sbar"><h1>Topform <em>eShop</em></h1><p></p><button type="button">Company info ↓</button></div><button type="button" class="out">⤺ Full view</button>`;
document.querySelector(".rs0").append(el);
const fine=matchMedia("(pointer:fine)").matches,q=s=>el.querySelector(s),cv=q("canvas"),outb=q(".out"),hots=[...el.querySelectorAll(".hot")],signs=[...el.querySelectorAll(".sign")];
q(".sbar p").textContent=fine?"Scroll to walk towards a shop. Click its name to go in.":"Swipe up or pinch to walk closer. Tap a shop to go in.";
q(".sbar button").onclick=()=>document.querySelector("#about").scrollIntoView({behavior:"smooth"});
const box=document.createElement("div");box.id="shops";document.body.append(box);
/* ---------- camera ---------- */
let vw=0,vh=0,S=1,pan=0,tgt=4,t=0,tg=0,busy=false,auto=null,mx=0,my=0,walked=0,last=0,dirty=true;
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
precision highp float;in vec2 u;out vec4 o;uniform sampler2D t;void main(){o=texture(t,u);}`));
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
  uni={};["view","off","cam","S","py"].forEach(n=>uni[n]=g.getUniformLocation(p,n));g.enable(g.DEPTH_TEST);
  g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.MIRRORED_REPEAT);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.MIRRORED_REPEAT);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);
  const load=(src,then)=>{const im=new Image();im.onload=()=>{g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);g.generateMipmap(g.TEXTURE_2D);ready=true;dirty=true;q(".flat").style.visibility="hidden";then&&then()};im.src=src};
  load("/img/eshop.jpg",()=>g.getParameter(g.MAX_TEXTURE_SIZE)>=4096&&load("/img/eshop-2x.jpg"))}}
function draw(){
 if(ready){g.viewport(0,0,cv.width,cv.height);g.uniform2f(uni.view,vw,vh);g.uniform2f(uni.off,ox()+cam.sx,oy()+cam.sy);g.uniform4f(uni.cam,cam.x,cam.z,Math.cos(cam.yaw),Math.sin(cam.yaw));g.uniform1f(uni.S,S);g.uniform1f(uni.py,cam.py);g.drawElements(g.TRIANGLES,count,g.UNSIGNED_INT,0)}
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
 /* footsteps: the head rises and falls with the distance walked */
 const moved=Math.hypot(cam.x-ox0,cam.z-oz0);walked+=moved;const pace=calm?0:Math.min(1,moved/dt/1.6);
 cam.py=Math.sin(walked*Math.PI*2/.72)*.028*pace+(calm?0:-my*.05);
 const sway=Math.sin(walked*Math.PI/.72)*.02*pace+(calm||busy?0:mx*.16);
 cam.x+=sway;draw();cam.x-=sway;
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
function open(k){const s=SH[k];if(!rooms[s.key]){const d=document.createElement("div");d.className="rs";box.append(d);rooms[s.key]=d;d.style.display="block";s.make()(d,()=>leave(k),calm)}
 for(const key in rooms)rooms[key].style.display=key==s.key?"block":"none";document.body.classList.add("inshop");return rooms[s.key]}
const shut=()=>{document.body.classList.remove("inshop","lock","cc-secopen","cc-pvopen")};
function overlay(k){const s=SH[k],P=s.quad.map(p=>proj(p,pose(k,1))),x1=Math.max(8,(P[0][0]+P[3][0])/2),x2=Math.min(vw-8,(P[1][0]+P[2][0])/2),y1=Math.max(8,(P[0][1]+P[1][1])/2),y2=Math.min(vh-8,(P[2][1]+P[3][1])/2),r=el.getBoundingClientRect();
 const o=document.createElement("div");o.className="thru";o.innerHTML=`<img class="in" alt="" src="/img/${s.pic}-room.jpg"><div class="frm"><i></i><i></i></div>`;
 const im=o.firstElementChild,fr=o.lastElementChild,L=x1+r.left,T=y1+r.top,w=x2-x1,h=y2-y1;
 Object.assign(fr.style,{left:L+"px",top:T+"px",width:w+"px",height:h+"px"});im.style.transformOrigin=`${L+w/2}px ${T+h/2}px`;
 const clip=`inset(${T}px ${innerWidth-L-w}px ${innerHeight-T-h}px ${L}px)`,grow=Math.max(innerWidth/w,innerHeight/h)*1.25,
  far=`translate(${innerWidth/2-L-w/2}px,${innerHeight/2-T-h/2}px) scale(${grow})`;
 document.body.append(o);return {o,im,fr,leaves:[...fr.children],clip,far}}
const run=(e,frames,ms,delay=0,easing="ease-in-out")=>e.animate(frames,{duration:ms,delay,easing,fill:"both"}).finished;
async function enter(k){if(busy)return;busy=true;const s=SH[k];
 if(calm){open(k);busy=false;return}
 new Image().src=`/img/${s.pic}-room.jpg`;
 if(tgt!==k){tgt=k;lock=null}
 /* 1. walk across the hall to the door */
 await new Promise(done=>walkTo(1,900+(1-(t))*1700,done));
 /* 2. the glass doors swing open */
 const {o,im,fr,leaves,clip,far}=overlay(k);await im.decode().catch(()=>{});
 im.style.clipPath=clip;im.style.opacity=0;
 await run(fr,[{opacity:0},{opacity:1}],220);
 run(im,[{opacity:0},{opacity:1}],500,150);
 await Promise.all([run(leaves[0],[{transform:"rotateY(0)"},{transform:"rotateY(104deg)"}],850),run(leaves[1],[{transform:"rotateY(0)"},{transform:"rotateY(-104deg)"}],850)]);
 /* 3. step through */
 run(fr,[{transform:"none",opacity:1},{transform:far,opacity:.9}],1150);
 await run(im,[{clipPath:clip,transform:"scale(1)",opacity:1},{clipPath:"inset(0px 0px 0px 0px)",transform:"scale(1)",opacity:1}],1150);
 open(k);await run(o,[{opacity:1},{opacity:0}],450,120);o.remove();busy=false}
async function leave(k){if(busy)return;const s=SH[k];
 if(calm){shut();t=tg=0;return}busy=true;
 const view=rooms[s.key].querySelector(".cc-sv"),where=view&&view.scrollWidth>view.clientWidth?view.scrollLeft/(view.scrollWidth-view.clientWidth)*100:50;
 scrollTo({top:0,behavior:"instant"});size();tgt=k;lock=null;t=tg=1;Object.assign(cam,pose(k,1));
 const {o,im,fr,leaves,clip,far}=overlay(k);im.style.objectPosition=where+"% 50%";leaves[0].style.transform="rotateY(104deg)";leaves[1].style.transform="rotateY(-104deg)";fr.style.opacity=0;
 await im.decode().catch(()=>{});await run(o,[{opacity:0},{opacity:1}],260);shut();draw();
 /* back out through the door */
 run(fr,[{transform:far,opacity:.9},{transform:"none",opacity:1}],1100);
 await run(im,[{clipPath:"inset(0px 0px 0px 0px)",transform:"scale(1)"},{clipPath:clip,transform:"scale(1)"}],1100);
 run(im,[{opacity:1},{opacity:0}],600,150);
 await Promise.all([run(leaves[0],[{transform:"rotateY(104deg)"},{transform:"rotateY(0)"}],750),run(leaves[1],[{transform:"rotateY(-104deg)"},{transform:"rotateY(0)"}],750)]);
 await run(o,[{opacity:1},{opacity:0}],280);o.remove();
 /* and walk back to the full view */
 hots[k].classList.add("from");walkTo(0,2400,()=>{busy=false;setTimeout(()=>hots[k].classList.remove("from"),1200)})}
SH.forEach((s,k)=>[hots[k],signs[k]].forEach(b=>b.onclick=e=>{if(e.detail&&moved>12)return;enter(k)}));
/* the header and menu links leave the shop first */
addEventListener("click",e=>{const a=e.target.closest('a[href^="#"]');if(a&&!a.closest("#shops")){shut();t=tg=0}},true);
};
