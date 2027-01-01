/* home-13 showrooms: a rectangular 3D room (3 bays ahead, 2 on each side) under an oval roof.
   cctv.js keeps the lists, product view and inquiry; this file draws the room itself. */
(()=>{
let R,T;const flat={},thumbs={};let TR,TS,TC;
const COLORS={Hikvision:["#c8102e","#fff"],Dahua:["#fff","#d6001c"],Axis:["#fff","#1d1d1b"],"Hanwha Vision":["#fff","#f37321"],Avigilon:["#fff","#003a70"],Cisco:["#fff","#049fd9"],Suprema:["#fff","#c4122f"],ZKTeco:["#fff","#3a7d2c"],HID:["#fff","#00497a"]};
const canvasTex=(w,h,paint)=>{const c=document.createElement("canvas");c.width=w;c.height=h;paint(c.getContext("2d"),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
/* the drawn models are many small parts: join them so a full room stays quick */
function joined(build,type){if(flat[type])return flat[type];const src=build(type);src.updateMatrixWorld(true);const by=new Map();
 src.traverse(o=>{if(!o.isMesh)return;const g=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrixWorld);let e=by.get(o.material);if(!e)by.set(o.material,e={p:[],n:[]});e.p.push(g.attributes.position.array);e.n.push(g.attributes.normal.array)});
 const out=new T.Group(),cat=a=>{const r=new Float32Array(a.reduce((s,x)=>s+x.length,0));let i=0;for(const x of a){r.set(x,i);i+=x.length}return r};
 by.forEach((e,m)=>{const g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(cat(e.p),3));g.setAttribute("normal",new T.BufferAttribute(cat(e.n),3));out.add(new T.Mesh(g,m))});
 return flat[type]=out}
/* one product: an uploaded 3D file, an uploaded picture, or the drawn model for its type */
async function object(p,ctx){
 if(p.glb)try{const m=await ctx.glb(p.glb),g=new T.Group();m.parts.forEach(x=>g.add(new T.Mesh(x.g,x.mat)));g.rotation.y=p.ry??-.4;return g}catch(e){}
 if(p.image)try{const t=await new T.TextureLoader().loadAsync(p.image);t.colorSpace=T.SRGBColorSpace;const a=t.image.width/t.image.height;return new T.Group().add(new T.Mesh(new T.PlaneGeometry(a,1),new T.MeshBasicMaterial({map:t,transparent:true,alphaTest:.05,side:T.DoubleSide})))}catch(e){}
 const o=joined(ctx.build,p.t).clone();const g=new T.Group().add(o);o.rotation.y=-.35;return g}
/* put an object in a box of w × h × d, standing on y */
function fit(o,w,h,d){const b=new T.Box3().setFromObject(o),s=b.getSize(new T.Vector3()),k=Math.min(w/s.x,h/s.y,d/Math.max(s.z,.001)),c=b.getCenter(new T.Vector3()),g=new T.Group();
 o.position.sub(c);o.position.y+=s.y/2;g.add(o);g.scale.setScalar(k);g.userData.size=[s.x*k,s.y*k,s.z*k];return g}
function lights(s){s.add(new T.HemisphereLight(0xffffff,0x9c9284,2));const d=new T.DirectionalLight(0xfff6ea,1.1);d.position.set(3,6,6);s.add(d);const e=new T.DirectionalLight(0xdcecff,.5);e.position.set(-6,3,2);s.add(e)}
function thumb(p,ctx){const key=p.glb||p.image||p.t;return thumbs[key]||(thumbs[key]=object(p,ctx).then(o=>{
 if(!TR){TR=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});TR.setSize(96,96,false);TS=new T.Scene();lights(TS);TC=new T.OrthographicCamera(-.55,.55,.55,-.55,.1,20);TC.position.set(0,0,5)}
 const g=fit(o,1,1,1);g.position.y=-g.userData.size[1]/2;TS.add(g);TR.render(TS,TC);TS.remove(g);return TR.domElement.toDataURL()}))}
window.ESHOP3D=ctx=>{
 T=THREE;const {room,sv,stg,sections,title,ring,calm}=ctx;
 if(!R){R=new T.WebGLRenderer({antialias:true,powerPreference:"high-performance"})}
 const scene=new T.Scene();scene.background=new T.Color(0xe9e5de);lights(scene);
 const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.7,metalness:0,...o}),glow=c=>new T.MeshBasicMaterial({color:c});
 const add=(geo,mat,x,y,z,parent=scene)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);parent.add(m);return m},box=(w,h,d,m,x,y,z,parent)=>add(new T.BoxGeometry(w,h,d),m,x,y,z,parent),plane=(w,h,m,x,y,z,parent)=>add(new T.PlaneGeometry(w,h),m,x,y,z,parent);
 /* floor: polished marble with the oval inlay of the hall */
 const marble=canvasTex(1024,896,(x,w,h)=>{x.fillStyle="#d8d3cb";x.fillRect(0,0,w,h);let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;
  for(let i=0;i<260;i++){x.strokeStyle=`rgba(${r()<.5?"255,255,255":"120,108,96"},${.05+r()*.12})`;x.lineWidth=1+r()*3;x.beginPath();let px=r()*w,py=r()*h;x.moveTo(px,py);for(let j=0;j<5;j++){px+=r()*80-30;py+=r()*60-30;x.lineTo(px,py)}x.stroke()}
  x.strokeStyle="#8d8175";x.lineWidth=34;x.beginPath();x.ellipse(w/2,h*.44,w*.34,h*.3,0,0,7);x.stroke();x.strokeStyle="#f3eee6";x.lineWidth=7;x.beginPath();x.ellipse(w/2,h*.44,w*.29,h*.25,0,0,7);x.stroke();
  x.strokeStyle="#0002";x.lineWidth=2;for(let i=0;i<=w;i+=128){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke()}for(let i=0;i<=h;i+=128){x.beginPath();x.moveTo(0,i);x.lineTo(w,i);x.stroke()}});
 plane(16,14,M(0xffffff,{map:marble,roughness:.22}),0,0,0).rotation.x=-Math.PI/2;
 /* oval roof */
 const roof=canvasTex(1024,896,(x,w,h)=>{x.fillStyle="#f2efe9";x.fillRect(0,0,w,h);const oval=(a,b,c,l,glowing)=>{x.save();x.strokeStyle=c;x.lineWidth=l;if(glowing){x.shadowColor=glowing;x.shadowBlur=34}x.beginPath();x.ellipse(w/2,h*.42,w*a,h*b,0,0,7);x.stroke();x.restore()};
  x.fillStyle="#cfe3f3";x.beginPath();x.ellipse(w/2,h*.42,w*.27,h*.24,0,0,7);x.fill();x.strokeStyle="#fff";x.lineWidth=9;for(let i=0;i<12;i++){const a=i*Math.PI/6;x.beginPath();x.moveTo(w/2,h*.42);x.lineTo(w/2+Math.cos(a)*w*.27,h*.42+Math.sin(a)*h*.24);x.stroke()}
  oval(.44,.39,"#dcd6cc",36);oval(.42,.37,"#fff",12,"#ffe9c4");oval(.34,.3,"#d5d0c8",22);oval(.29,.26,"#bfe6ff",12,"#53b7ff");oval(.16,.14,"#e7e3dc",54);oval(.16,.14,"#fff",9,"#ffffff");
  for(let i=0;i<30;i++){const a=i*Math.PI/15;x.fillStyle="#fff";x.shadowColor="#fff0c8";x.shadowBlur=16;x.beginPath();x.arc(w/2+Math.cos(a)*w*.47,h*.42+Math.sin(a)*h*.45,8,0,7);x.fill()}});
 plane(16,14,new T.MeshBasicMaterial({map:roof}),0,5.2,0).rotation.x=Math.PI/2;
 const oval=(r,tube,mat,y)=>{const m=add(new T.TorusGeometry(r,tube,10,120),mat,0,y,-1.2);m.rotation.x=Math.PI/2;m.scale.x=1.32;return m};
 oval(4.6,.11,M(0xf7f4ee),5.14);oval(4.45,.035,glow(0xfff0cf),5.08);oval(2.95,.09,M(0xf7f4ee),5.1);oval(2.85,.03,glow(0x8fd4ff),5.02);
 const bandTex=canvasTex(2048,128,(x,w,h)=>{x.fillStyle="#0b2350";x.fillRect(0,0,w,h);x.fillStyle="#f4f9ff";x.shadowColor="#6fc4ff";x.shadowBlur=14;x.textAlign="center";x.textBaseline="middle";const t=ring[0]+"   •";let f=66;x.font=`700 ${f}px "Arial Narrow",Arial,sans-serif`;while(x.measureText(t).width>w/2-30&&f>20)x.font=`700 ${--f}px "Arial Narrow",Arial,sans-serif`;x.fillText(t,w*.25,h/2);x.fillText(t,w*.75,h/2)});
 bandTex.wrapS=T.RepeatWrapping;bandTex.repeat.x=1;
 const band=add(new T.CylinderGeometry(1.7,1.7,.46,96,1,true),new T.MeshBasicMaterial({map:bandTex}),0,4.62,-3.4);band.scale.x=1.45;
 add(new T.CylinderGeometry(1.7,1.7,.46,96,1,true),new T.MeshBasicMaterial({color:0x16356e,side:T.BackSide}),0,4.62,-3.4).scale.x=1.45;
 for(const y of[4.37,4.87]){const m=add(new T.TorusGeometry(1.71,.025,8,96),glow(0xbfe6ff),0,y,-3.4);m.rotation.x=Math.PI/2;m.scale.x=1.45}
 /* walls, light coves and the glass entrance behind you */
 const wall=M(0xeae5dc),wood=M(0xb99a76,{roughness:.55}),white=M(0xf6f5f2,{roughness:.45});
 plane(16,5.2,wall,0,2.6,-7);plane(14,5.2,wall,-8,2.6,0).rotation.y=Math.PI/2;plane(14,5.2,wall,8,2.6,0).rotation.y=-Math.PI/2;plane(16,5.2,M(0xbcd4e4,{roughness:.1,metalness:.3}),0,2.6,7).rotation.y=Math.PI;
 for(let x=-6;x<=6;x+=2)box(.09,5.2,.09,M(0x3d434d),x,2.6,6.95);
 for(const y of[4.72,.04]){box(16,.05,.05,glow(0xffedc9),0,y,-6.95);box(.05,.05,14,glow(0xffedc9),-7.95,y,0);box(.05,.05,14,glow(0xffedc9),7.95,y,0)}
 for(const [x,z] of[[-7.85,-6.85],[7.85,-6.85],[-7.85,-1.45],[7.85,-1.45],[-2.57,-6.85],[2.57,-6.85],[-7.85,3.9],[7.85,3.9]]){add(new T.CylinderGeometry(.16,.16,5.2,20),white,x,2.6,z);add(new T.CylinderGeometry(.165,.165,3.6,20,1,true,0,.5),glow(0xfff3da),x,2.4,z).rotation.y=Math.atan2(-x,3-z)-.25}
 /* ---------- the seven bays ---------- */
 const PLACE=[[-7.82,1.2,1],[-7.82,-4.1,1],[-5.15,-6.82,0],[0,-6.82,0],[5.15,-6.82,0],[7.82,-4.1,-1],[7.82,1.2,-1]];
 const bays=sections.map((s,i)=>{const [x,z,side]=PLACE[i%7],g=new T.Group();g.position.set(x,0,z);g.rotation.y=side*Math.PI/2;scene.add(g);
  const [bg,fg]=COLORS[s.name]||["#fff","#0b2350"];
  box(4.75,4.25,.06,white,0,2.125,-.05,g);for(const e of[-2.4,2.4])box(.09,4.3,.62,wood,e,2.15,.25,g);box(4.9,.09,.62,wood,0,4.3,.25,g);
  plane(4.55,.68,new T.MeshBasicMaterial({map:canvasTex(1024,153,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle=fg;c.textAlign="center";c.textBaseline="middle";let f=92;c.font=`800 ${f}px "Inter Tight",Arial,sans-serif`;while(c.measureText(s.name.toUpperCase()).width>w-60)c.font=`800 ${--f}px "Inter Tight",Arial,sans-serif`;c.fillText(s.name.toUpperCase(),w/2,h/2+4)})}),0,3.84,.05,g);
  box(4.7,.05,.05,glow(0xfff0cf),0,3.45,.3,g);box(4.7,.76,.56,white,0,.38,.24,g);for(let k=-1.55;k<2;k+=1.55)box(.015,.62,.01,M(0xbdb8ae),k,.38,.53,g);box(4.7,.04,.6,wood,0,.79,.25,g);
  const list=s.items,big=list.map((p,j)=>p.big?j:-1).filter(j=>j>=0),feat=list.map((p,j)=>!p.big&&p.glb?j:-1).filter(j=>j>=0),rest=list.map((p,j)=>j).filter(j=>!big.includes(j)&&!feat.includes(j)),spots=[];
  const shelf=y=>{box(4.62,.035,.52,white,0,y,.25,g);box(4.62,.018,.018,glow(0xfff0cf),0,y-.02,.5,g)};
  let top=3.35;
  if(feat.length){const y=2.38,w=Math.min(2,4.4/feat.length);feat.forEach((j,n)=>spots[j]=[(n-(feat.length-1)/2)*w,y+.07,.34,w*.86,.86,.6]);shelf(y);top=y-.05}
  const n=rest.length;if(n){const rows=Math.min(feat.length?3:4,n<=3?1:n<=8?2:n<=15?3:4),cols=Math.ceil(n/rows),h=Math.min(rows==1?1.7:1.15,(top-.82)/rows),w=4.4/cols;
   rest.forEach((j,k)=>{const r=Math.floor(k/cols),inRow=Math.min(cols,n-r*cols),y=.82+(rows-1-r)*h;spots[j]=[((k%cols)-(inRow-1)/2)*w,y+(rows==1?.25:.02),.3,w*.84,h*(rows==1?.9:.8),rows==1?1.2:.5]});
   for(let r=1;r<rows;r++)shelf(.82+r*h-.02)}
  big.forEach((j,n)=>spots[j]=[(n-(big.length-1)/2)*3,.02,1.95,3.4,2,2.6]);
  return {g,i,spots,items:list,objs:[],side}});
 const ready=Promise.all(bays.flatMap(b=>b.items.map((p,j)=>object(p,ctx).then(o=>{const [x,y,z,w,h,d]=b.spots[j],f=fit(o,w,h,d);f.position.set(x,y,z);f.userData.base=f.scale.x;f.userData.y=y;b.g.add(f);b.objs[j]=f}))));
 /* ---------- camera: look around, or face one bay ---------- */
 const cam=new T.PerspectiveCamera(60,1,.1,60),cur={x:0,y:1.9,z:4.4,yaw:0,pitch:.04,ox:0,oy:0};
 let yaw=0,pitch=0,dragged=0,W=0,H=0,last=performance.now(),hi=null,free=false;
 const cv=R.domElement;cv.className="e3-cv";stg.classList.add("e3-stg");
 const narrow=()=>innerWidth<=700,portrait=()=>innerHeight>innerWidth;
 function goal(){const sec=ctx.getSec();
  if(sec<0)return{x:0,y:1.9,z:4.4,yaw,pitch:.045+pitch,ox:0,oy:0};
  const b=bays[sec],n=new T.Vector3(0,0,1).applyQuaternion(b.g.quaternion),tan=Math.tan(cam.fov*Math.PI/360),aw=narrow()?.98:.66,ah=narrow()?.5:.78,
   d=Math.min(12.5,Math.max(4.5/(2*tan*ah),5/(2*tan*cam.aspect*aw))),p=b.g.position;
  return{x:p.x+n.x*d,y:2.15,z:p.z+n.z*d,yaw:b.side*Math.PI/2,pitch:0,ox:narrow()?0:.165,oy:narrow()?.17:-.02}}
 function place(c){cam.position.set(c.x,c.y,c.z);cam.rotation.set(c.pitch,c.yaw,0,"YXZ");cam.setViewOffset(W,H,c.ox*W,c.oy*H,W,H)}
 function size(){const w=innerWidth,h=innerHeight;R.setPixelRatio(Math.min(devicePixelRatio||1,narrow()?1.5:2));R.setSize(w,h,false);W=w;H=h;cam.aspect=w/h;cam.fov=portrait()?76:60;cam.updateProjectionMatrix()}
 const v=new T.Vector3();
 function rect(b,pts){let x1=1e9,y1=1e9,x2=-1e9,y2=-1e9;for(const q of pts){v.set(...q);b.g.localToWorld(v);v.applyMatrix4(cam.matrixWorldInverse);if(v.z>-.2)return null;v.applyMatrix4(cam.projectionMatrix);const x=(v.x+1)/2*W,y=(1-v.y)/2*H;x1=Math.min(x1,x);y1=Math.min(y1,y);x2=Math.max(x2,x);y2=Math.max(y2,y)}return[x1,y1,x2-x1,y2-y1]}
 const put=(el,r)=>{if(!r||r[0]>W||r[0]+r[2]<0){el.style.display="none";return}el.style.display="block";el.style.left=r[0]+"px";el.style.top=r[1]+"px";el.style.width=r[2]+"px";el.style.height=r[3]+"px"};
 function draw(now){bandTex.offset.x=.25+(calm?0:(now/26000)%1);R.render(scene,cam)}
 function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;
  if(ctx.paused()||!sv.clientWidth)return;
  if(cv.parentElement!==sv)sv.prepend(cv);
  if(innerWidth!==W||innerHeight!==H||cv.width<2||R.userData!==scene){size();R.userData=scene}
  const g=goal(),k=calm?1:1-Math.exp(-dt*4.2);for(const n in cur)cur[n]+=(g[n]-cur[n])*k;place(cur);
  const sec=ctx.getSec();
  bays.forEach(b=>b.objs.forEach((o,j)=>{if(!o)return;const on=hi&&hi[0]==b.i&&hi[1]==j,s=o.scale.x+((on?1.28:1)*o.userData.base-o.scale.x)*.18;o.scale.setScalar(s);o.rotation.y=on&&!calm?Math.sin(now/520)*.6:o.rotation.y*.85;o.position.z+=((on?.12:0)+b.spots[j][2]-o.position.z)*.18}));
  draw(now);cam.updateMatrixWorld();
  stg.querySelectorAll(".cc-sec").forEach(e=>{if(sec>=0){e.style.display="none";return}const b=bays[+e.dataset.s];put(e,rect(b,[[-2.4,0,.4],[2.4,0,.4],[-2.4,4.2,.4],[2.4,4.2,.4]]))});
  stg.querySelectorAll(".cc-dot").forEach(e=>{const b=bays[+e.dataset.s],j=+e.dataset.j,[x,y,z,w,h]=b.spots[j],o=b.objs[j],s=o?o.userData.size:[w,h];put(e,sec==b.i?rect(b,[[x-s[0]/2,y,z],[x+s[0]/2,y,z],[x-s[0]/2,y+s[1],z],[x+s[0]/2,y+s[1],z]]):null)})}
 requestAnimationFrame(frame);
 /* mouse: move left or right to turn; drag on touch screens */
 const clamp=a=>Math.max(-1.3,Math.min(1.3,a));
 room.addEventListener("pointermove",e=>{if(ctx.getSec()>=0||ctx.paused())return;if(e.pointerType=="mouse"){const m=e.clientX/innerWidth-.5;yaw=-Math.sign(m)*Math.min(1,Math.max(0,Math.abs(m)-.07)/.38)*1.2;pitch=-(e.clientY/innerHeight-.5)*.22}});
 let down=null;sv.parentElement.addEventListener("pointerdown",e=>{if(e.pointerType!="mouse"){down=[e.clientX,e.clientY];dragged=0}});
 addEventListener("pointermove",e=>{if(!down||ctx.getSec()>=0)return;const dx=e.clientX-down[0],dy=e.clientY-down[1];dragged+=Math.abs(dx)+Math.abs(dy);yaw=clamp(yaw+dx*.0065);down=[e.clientX,e.clientY]});
 addEventListener("pointerup",()=>down=null);addEventListener("pointercancel",()=>down=null);
 room.addEventListener("click",e=>{if(dragged>14&&e.target.closest(".cc-sec")){e.stopPropagation();e.preventDefault()}dragged=0},true);
 addEventListener("keydown",e=>{if(!sv.clientWidth)return;if(e.key=="ArrowLeft")yaw=clamp(yaw+.4);if(e.key=="ArrowRight")yaw=clamp(yaw-.4)});
 room.querySelectorAll(".e3-turn").forEach(b=>b.onclick=()=>yaw=clamp(yaw+ +b.dataset.d*.75));
 const entry=()=>{yaw=pitch=0;Object.assign(cur,{x:0,y:1.9,z:4.4,yaw:0,pitch:.045,ox:0,oy:0})};
 return {ready,thumb:p=>thumb(p,ctx),mark:(s,j,on)=>hi=on?[s,j]:null,
  /* exactly the view you get on walking in, as a picture */
  snapshot(w,h){entry();if(w){R.setPixelRatio(1);R.setSize(w,h,false);W=w;H=h;cam.aspect=w/h;cam.fov=60;cam.updateProjectionMatrix()}else size();R.userData=w?null:scene;place(cur);draw(0);return R.domElement.toDataURL("image/jpeg",.92)},
  /* used to build the home-page windows: this room seen from the hall, plus how far away every point is */
  hall(w,h,vx){const th=.54,a=w/h;scene.scale.x=.5;
   /* warmer floor, and a few display stands out in the room so the depth reads through the glass */
   const tint=[],stands=new T.Group(),paint=(m,c)=>{tint.push([m,m.color.getHex()]);m.color.set(c)};
   scene.traverse(o=>{if(!o.isMesh||o.geometry.type!="PlaneGeometry"||o.geometry.parameters.width!=16)return;if(o.position.y==0)paint(o.material,0xc29a72);else if(o.position.y>5)paint(o.material,0xd9d2c6);else paint(o.material,0xcdbfae)});
   const mat=(c,r=.5)=>new T.MeshStandardMaterial({color:c,roughness:r}),white=mat(0xf4f1ea),wood=mat(0x8a6642),dark=mat(0x1d2c4d,.35);
   const put=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);stands.add(o)};
   const picks=bays.flatMap(b=>b.objs.filter(Boolean).slice(0,1));
   [[-3.9,-1.9],[3.9,-1.9],[0,-3.9]].forEach(([x,z],n)=>{put(new T.BoxGeometry(2.3,.95,1.1),n==2?dark:white,x,.48,z);put(new T.BoxGeometry(2.5,.08,1.25),wood,x,1,z);
    [-.6,.6].forEach((dx,m)=>{const src=picks[(n*2+m+1)%picks.length];if(!src)return;const c=fit(src.children[0].clone(),1.05,1.05,.9);c.position.set(x+dx,1.05,z);stands.add(c)})});
   scene.add(stands);R.setPixelRatio(1);R.setSize(w,h,false);cam.aspect=a;cam.fov=2*Math.atan(th/a)*180/Math.PI;cam.position.set(vx,2.45,4.6);cam.rotation.set(0,0,0);cam.setViewOffset(w,h,-vx/11.6/(2*th)*w,0,w,h);cam.updateProjectionMatrix();
   bandTex.offset.x=.25;R.render(scene,cam);const color=R.domElement.toDataURL("image/png"),bg=scene.background;
   scene.background=new T.Color(0);scene.overrideMaterial=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:"varying float d;void main(){vec4 m=modelViewMatrix*vec4(position,1.);d=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float d;void main(){gl_FragColor=vec4(vec3(clamp(1.-5./d,0.,1.)),1.);}"});
   R.render(scene,cam);const depth=R.domElement.toDataURL("image/png");scene.overrideMaterial=null;scene.background=bg;scene.scale.x=1;scene.remove(stands);tint.forEach(([m,c])=>m.color.setHex(c));R.userData=null;return{color,depth}},
  /* turn back to the door before leaving */
  face(){yaw=pitch=0;return new Promise(ok=>{const t0=performance.now();(function w(){if(Math.abs(cur.yaw)<.02||performance.now()-t0>1400)ok();else requestAnimationFrame(w)})()})},
  enter:entry}};
})();
