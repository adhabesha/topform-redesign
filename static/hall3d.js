/* Topform eShop for home-13: the oval hall as a real 3D space. Every shop front is a flat,
   upright bay on the curve, so its door and lightbox are true rectangles when you face them. */
window.walkShop=(calm)=>{
const T=THREE,R0=13,STEP=15.5*Math.PI/180,FW=2*R0*Math.tan(STEP/2),DW=2.9,DH=3.6,SIGN={w:3.08,h:1.02,y:4.38};
/* interiors: the room seen through the door (the same numbers are used to path trace the pictures) */
const IN={s:DH/4.4,zd:1.2,d:4.2,wd:4.4*DW/DH,o:1.5,ey:2.2};
const SH=[["cctv","CCTV & Surveillance","CCTV &|SURVEILLANCE","cctv",()=>cctvRoom],["door","Door Access & Attendance","DOOR ACCESS &|TIME ATTENDANCE","door",()=>doorRoom],
["tel","Telecom & PABX","TELECOM &|PABX SYSTEMS","telecom",()=>telRoom],["net","IT & Networking","IT NETWORKING|& AMC","network",()=>netRoom],["top","Topform","TOPFORM",null,null],
["web","Web & Mobile App","WEB & MOBILE APP|DEVELOPMENT","web",()=>webRoom],["hw","Computer & Server Hardware","COMPUTER &|SERVER HARDWARE","hardware",()=>hwRoom],
["rep","Mobile & Device Repair","MOBILE &|DEVICE REPAIR","repair",()=>repairRoom],["smart","Smart Office & AV","SMART OFFICE &|AV SOLUTIONS","smart",()=>smartRoom]]
.map(([key,name,sign,pic,make],i)=>{const a=(i-4)*STEP;return{key,name,sign,pic,make,a,p:new T.Vector3(R0*Math.sin(a),0,-R0*Math.cos(a)),n:new T.Vector3(-Math.sin(a),0,Math.cos(a))}});
const el=document.createElement("div");el.className="shop h3";
el.innerHTML=`<img class="flat" src="/img/eshop13.webp" alt="Topform eShop showroom"><canvas></canvas><svg aria-hidden="true"></svg>`;
document.querySelector(".rs0").append(el);
const fine=matchMedia("(pointer:fine)").matches,cv=el.querySelector("canvas"),svg=el.querySelector("svg");
const box=document.createElement("div");box.id="shops";document.body.append(box);
/* ---------- materials ---------- */
let R=null;try{R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:"high-performance"})}catch(e){}
if(R){R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.86}
const scene=new T.Scene();scene.background=new T.Color(0xdfe3e8);
const hemi=new T.HemisphereLight(0xffffff,0x8d857a,2),sun=new T.DirectionalLight(0xfff4e6,.9);sun.position.set(2,8,6);scene.add(hemi,sun);
const tex=(w,h,paint)=>{const c=document.createElement("canvas");c.width=w;c.height=h;paint(c.getContext("2d"),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
/* tileable fractal noise: the basis for the clouds and the veining under the marble's polish */
const fbm=(n,seed,base,oct)=>{const out=new Float32Array(n*n);let s=seed,amp=.5,f=base;const r=()=>(s=s*16807%2147483647)/2147483647;
 for(let o=0;o<oct;o++,f*=2,amp*=.52){const g=Float32Array.from({length:f*f},r);for(let y=0;y<n;y++){const v=y/n*f,y0=v|0,y1=(y0+1)%f,q=v-y0,sy=q*q*(3-2*q);
  for(let x=0;x<n;x++){const u=x/n*f,x0=u|0,x1=(x0+1)%f,p=u-x0,sx=p*p*(3-2*p),a=g[y0*f+x0],b=g[y0*f+x1],c=g[y1*f+x0],d=g[y1*f+x1];out[y*n+x]+=amp*(a+(b-a)*sx+(c-a+(a-b-c+d)*sx)*sy)}}}return out};
const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.6,metalness:0,...o}),G=c=>new T.MeshBasicMaterial({color:c,toneMapped:false});
const add=(geo,mat,x,y,z,parent=scene)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);parent.add(m);return m},L=m=>(m.userData.lm=1,m),
 bx=(w,h,d,m,x,y,z,parent)=>add(new T.BoxGeometry(w,h,d),m,x,y,z,parent),flatY=(m,up)=>(m.rotation.x=up?-Math.PI/2:Math.PI/2,m);
const white=M(0xf3f1ec,{roughness:.42}),stone=M(0xe4e0d9,{roughness:.3}),dark=M(0x343a44,{roughness:.35,metalness:.6}),chrome=M(0xd8dde3,{roughness:.18,metalness:.85}),led=G(0xf6fbff),blue=G(0x7cc4ff),warm=G(0xfff1d6);
const halo=tex(256,128,(x,w,h)=>{x.filter="blur(22px)";x.fillStyle="#fff";x.fillRect(48,34,w-96,h-68)});
const glowPlane=(w,h,color,op,x,y,z,parent)=>{const m=add(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:halo,color,transparent:true,opacity:op,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}),x,y,z,parent);m.userData.extra=1;return m};
/* ---------- floor: polished marble with the oval inlays ---------- */
const FX=44,FZ0=-16,FZ1=36;
const marble=tex(2048,2048,(x,w,h)=>{let s=5;const r=()=>(s=s*16807%2147483647)/2147483647,X=v=>(v+FX/2)/FX*w,Z=v=>(v-FZ0)/(FZ1-FZ0)*h,
 oval=(a,b,fill)=>{x.beginPath();x.ellipse(X(0),Z(-1),a/FX*w,b/(FZ1-FZ0)*h,0,0,7);x.fillStyle=fill;x.fill()},
 veins=(n,col,a)=>{for(let i=0;i<n;i++){x.strokeStyle=`rgba(${col},${a*(.3+r())})`;x.lineWidth=.6+r()*2.4;x.beginPath();let px=r()*w,py=r()*h;x.moveTo(px,py);for(let j=0;j<6;j++){px+=r()*70-28;py+=r()*50-25;x.lineTo(px,py)}x.stroke()}};
 x.fillStyle="#b7aea3";x.fillRect(0,0,w,h);oval(14,13,"#6f665e");oval(12.6,11.7,"#d9d3ca");oval(8.4,7.8,"#776e66");oval(7.2,6.7,"#c9c2b8");oval(3.6,3.3,"#b3aaa0");oval(3.35,3.08,"#cfc9c0");
 veins(1500,"255,255,255",.16);veins(900,"84,74,66",.14);
 {const n=512,c=document.createElement("canvas");c.width=c.height=n;const g=c.getContext("2d"),im=g.createImageData(n,n),v=fbm(n,91,6,6);for(let i=0;i<n*n;i++){const k=128+(v[i]-.5)*230;im.data.set([k,k*.985,k*.965,255],i*4)}g.putImageData(im,0,0);x.globalCompositeOperation="soft-light";x.drawImage(c,0,0,w,h);x.globalCompositeOperation="source-over"}x.strokeStyle="#0000001c";x.lineWidth=1.5;for(let i=0;i<FX;i+=1.6){x.beginPath();x.moveTo(X(i-FX/2),0);x.lineTo(X(i-FX/2),h);x.stroke()}for(let i=FZ0;i<FZ1;i+=1.6){x.beginPath();x.moveTo(0,Z(i));x.lineTo(w,Z(i));x.stroke()}});
const floor=flatY(L(add(new T.PlaneGeometry(FX,FZ1-FZ0),M(0xffffff,{map:marble,roughness:.2}),0,0,(FZ0+FZ1)/2)),true);
/* ---------- ceiling, skylight and the hanging centre ---------- */
const CY=6.15,DZ=-3,DA=9,DB=7.6;
{const s=new T.Shape();s.moveTo(-22,-36);s.lineTo(22,-36);s.lineTo(22,16);s.lineTo(-22,16);const hole=new T.Path();hole.absellipse(0,-DZ,DA,DB,0,Math.PI*2,true);s.holes.push(hole);
 flatY(L(add(new T.ShapeGeometry(s,96),M(0xf4f2ee,{roughness:.8,side:T.DoubleSide}),0,CY,0)),false)}
const ring=(a,b,tube,mat,y,lm)=>{const pts=[...Array(128)].map((_,i)=>{const t=i/128*Math.PI*2;return new T.Vector3(a*Math.cos(t),y,DZ+b*Math.sin(t))}),m=add(new T.TubeGeometry(new T.CatmullRomCurve3(pts,true),192,tube,8,true),mat,0,0,0);if(lm)L(m);return m};
{const w=add(new T.CylinderGeometry(1,1,1.5,128,1,true),M(0xf1efea,{side:T.DoubleSide}),0,CY+.75,DZ);w.scale.set(DA,1,DB);L(w)}
ring(DA+.02,DB+.02,.07,white,CY,true);ring(DA-.06,DB-.06,.035,blue,CY+.12);ring(DA-.06,DB-.06,.03,warm,CY+1.32);ring(DA+1.1,DB+1,.16,white,CY-.06,true);ring(DA+1.1,DB+1,.03,warm,CY-.2);
const sky=tex(512,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,"#3f86d6");g.addColorStop(1,"#8fc2f0");x.fillStyle=g;x.fillRect(0,0,w,h);let s=3;const r=()=>(s=s*16807%2147483647)/2147483647;x.filter="blur(18px)";x.fillStyle="#ffffff38";for(let i=0;i<26;i++){x.beginPath();x.ellipse(r()*w,r()*h,30+r()*60,14+r()*22,0,0,7);x.fill()}});
{const m=add(new T.CircleGeometry(1,96),new T.MeshBasicMaterial({map:sky,toneMapped:false}),0,CY+1.5,DZ);m.rotation.x=Math.PI/2;m.scale.set(DA,DB,1)}
/* two layers of cloud drifting across the skylight at different speeds */
const clouds=[[11,1.47,.000008,.96,1.25,.5],[29,1.44,.000019,.55,.8,.55]].map(([seed,y,speed,op,rep,cover])=>{const map=tex(512,512,(x,w,h)=>{const d=fbm(512,seed,4,7),e=fbm(512,seed+5,8,5),im=x.createImageData(w,h);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=j*w+i,off=((j+(e[k]*70|0))%h)*w+(i+(e[k]*90|0))%w,q=Math.max(0,Math.min(1,(d[off]-cover)/.22)),a=q*q*(3-2*q),
  lit=Math.max(0,Math.min(1,.62+(d[off]-d[((j+18)%h)*w+i])*2.4));im.data.set([206+49*lit,218+37*lit,238+17*lit,255*a],k*4)}x.putImageData(im,0,0)});map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(rep,rep);
 const m=add(new T.CircleGeometry(1,96),new T.MeshBasicMaterial({map,transparent:true,opacity:op,depthWrite:false,toneMapped:false}),0,CY+y,DZ);m.rotation.x=Math.PI/2;m.scale.set(DA,DB,1);m.userData.extra=1;m.userData.nomirror=1;return now=>{if(!calm)map.offset.set((now*speed)%1,(now*speed*.35)%1)}});
/* daylight falling from the skylight, with a little dust turning in it */
const air=(()=>{const beam=tex(128,256,(x,w,h)=>{const im=x.createImageData(w,h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const u=(i+.5)/w*2-1,v=j/h,a=Math.pow(Math.max(0,1-u*u),2.2)*Math.pow(1-v,1.3)*Math.min(1,v*7);im.data.set([255,255,255,255*a],i*4+j*w*4)}x.putImageData(im,0,0)});
 const at=[[-6.2,-6.5,1.9],[-2.6,-8.2,1.2],[4.4,-7.4,2.2],[7.4,-4.6,1.3]];
 for(const [x,z,wd] of at){const m=add(new T.PlaneGeometry(wd,6.4),new T.MeshBasicMaterial({map:beam,color:0xfff0d2,transparent:true,opacity:.17,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false,side:T.DoubleSide}),x,3.4,z);m.rotation.z=-.26;m.userData.extra=1;m.userData.nomirror=1}
 const dot=tex(32,32,(x)=>{const g=x.createRadialGradient(16,16,0,16,16,15);g.addColorStop(0,"#fff");g.addColorStop(1,"#fff0");x.fillStyle=g;x.fillRect(0,0,32,32)});
 let s=17;const r=()=>(s=s*16807%2147483647)/2147483647,N=110,base=new Float32Array(N*3),pos=new Float32Array(N*3);
 for(let i=0;i<N;i++){const [x,z,wd]=at[i%at.length],y=.6+r()*5;base.set([x+(3.4-y)*.27+(r()-.5)*wd,y,z+(r()-.5)*1.4],i*3)}pos.set(base);
 const g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(pos,3));
 const p=new T.Points(g,new T.PointsMaterial({map:dot,color:0xffe9bd,size:.045,transparent:true,opacity:.5,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));p.userData.extra=1;p.userData.nomirror=1;p.frustumCulled=false;scene.add(p);
 return now=>{if(calm)return;const t=now/1000;for(let i=0;i<N;i++){pos[i*3]=base[i*3]+.22*Math.sin(t*.21+i*1.7);pos[i*3+1]=base[i*3+1]+.18*Math.sin(t*.16+i*2.3);pos[i*3+2]=base[i*3+2]+.2*Math.cos(t*.19+i)}g.attributes.position.needsUpdate=true}})();
clouds.push(air);

for(let i=0;i<16;i++){const t=(i+.5)/16*Math.PI*2,x=DA*Math.cos(t),z=DB*Math.sin(t),len=Math.hypot(x,z),m=bx(len,.14,.16,white,x/2,CY+1.4,DZ+z/2);m.rotation.y=-Math.atan2(z,x)}
for(const k of[.55,.78])ring(DA*k,DB*k,.06,white,CY+1.4);
{const d=add(new T.CylinderGeometry(3.6,3.6,.55,96),white,0,CY-.1,DZ);d.scale.x=1.15;L(d)}
for(const [r,m,y,tb] of[[3.62,blue,CY+.18,.05],[3.15,led,CY-.4,.05],[1.9,chrome,CY-.4,.07],[1.72,led,CY-.4,.025]])ring(r*1.15,r,tb,m,y);
for(let i=0;i<10;i++){const t=i/10*Math.PI*2;flatY(add(new T.CircleGeometry(.085,16),warm,Math.cos(t)*2.9,CY-.385,DZ+Math.sin(t)*2.55),false)}
for(let i=0;i<64;i++){const t=i/64*Math.PI*2,k=i%2?1.28:1.5,x=DA*k*Math.cos(t),z=DZ+DB*k*Math.sin(t);if(z>-19&&z<32)flatY(add(new T.CircleGeometry(.1,14),warm,x,CY-.012,z),false)}
for(let x=-9;x<=9;x+=4.5)for(let z=9;z<=30;z+=5)flatY(add(new T.CircleGeometry(.11,14),warm,x,CY-.012,z),false);
for(const [a,b] of[[13.4,12.4],[17.5,16.4],[22,21]]){ring(a,b,.07,white,CY-.04);ring(a-.18,b-.18,.028,warm,CY-.07)}
/* the Topform logo, turning as in topform_logo_spin.py: the emblem spins a full turn, the name sways and a light
   sweeps across both. The artwork is extruded into solid, bevelled metal, lit by the room itself. */
const spin=(()=>{const LZ=0,sweep={value:-9};
 const glint=m=>(m.onBeforeCompile=sh=>{sh.uniforms.sweep=sweep;sh.vertexShader="varying vec3 wp;\n"+sh.vertexShader.replace("#include <project_vertex>","#include <project_vertex>\nwp=(modelMatrix*vec4(transformed,1.)).xyz;");
  sh.fragmentShader="uniform float sweep;varying vec3 wp;\n"+sh.fragmentShader.replace("#include <dithering_fragment>","#include <dithering_fragment>\nfloat d=(wp.x+(5.5-wp.y))*.7071-sweep;gl_FragColor.rgb+=(1.-gl_FragColor.rgb)*clamp(.85*exp(-pow(d/.085,2.))+.35*exp(-pow(d/.29,2.)),0.,1.)*vec3(.85,.97,1.);")},m);
 const make=(data,map,W,depth,bevel,y)=>{const g=new T.Group();g.position.set(0,y,LZ);g.userData.extra=1;g.userData.nomirror=1;g.visible=false;scene.add(g);
  const path=(f,P)=>{P.moveTo(f[0]*W,f[1]*W);for(let i=2;i<f.length;i+=2)P.lineTo(f[i]*W,f[i+1]*W);P.closePath();return P};
  const shapes=data.s.map(s=>{const sh=path(s.o,new T.Shape());sh.holes=s.h.map(h=>path(h,new T.Path()));return sh});
  /* one flat mapping for faces and walls, so every wall has the colour of the letter it belongs to */
  const uv=(x,y)=>new T.Vector2(x/W+.5,y/(W*data.r)+.5),
   UV={generateTopUV:(_,v,a,b,c)=>[a,b,c].map(i=>uv(v[i*3],v[i*3+1])),generateSideWallUV:(_,v,a,b,c,d)=>[a,b,c,d].map(i=>uv(v[i*3],v[i*3+1]))};
  const geo=new T.ExtrudeGeometry(shapes,{depth,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel,bevelOffset:-bevel,bevelSegments:4,curveSegments:2,UVGenerator:UV});
  geo.translate(0,0,-depth/2);
  const face=glint(new T.MeshStandardMaterial({map,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.42,color:0x8c94a4,roughness:.24,metalness:.3,envMapIntensity:1.15,toneMapped:false})),
   side=glint(new T.MeshStandardMaterial({map,color:0x8797bd,emissive:0x0c1f4d,emissiveIntensity:.25,roughness:.2,metalness:.85,envMapIntensity:1.35,toneMapped:false}));
  g.add(new T.Mesh(geo,[face,side]));return g};
 let emb=null,txt=null;
 const pic=u=>new T.TextureLoader().loadAsync(u).then(t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t});
 const ready=Promise.all([fetch("/img/logo-3d.json").then(r=>r.json()),pic("/img/logo-emblem-face.webp"),pic("/img/logo-text-face.webp")]).then(([d,a,b])=>{
  emb=make(d.emblem,a,1.24,.24,.022,4.98);txt=make(d.text,b,2.36,.12,.008,4.1);emb.visible=txt.visible=true;dirty=true}).catch(e=>console.warn("logo",e));
 /* a soft shadow behind gives the letters something to stand off from, and a blue glow around it */
 const sd=add(new T.PlaneGeometry(3,2.4),new T.MeshBasicMaterial({map:halo,color:0x0a1d44,transparent:true,opacity:.34,depthWrite:false,toneMapped:false}),.06,4.6,LZ-.28);sd.userData.extra=1;sd.userData.nomirror=1;
 glowPlane(3.1,2.5,0x3f8dff,.16,0,4.75,LZ-.3).userData.nomirror=1;
 const ease=x=>{x=Math.max(0,Math.min(1,x));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
 const f=now=>{if(!emb)return;const t=calm?0:(now/1000)%8;
  /* it never rests dead flat: a slow sway keeps the depth of the sides in view */
  emb.rotation.set(-.07,Math.PI*2*ease((t-.6)/4)+.36*Math.sin(Math.PI*2*t/8),0);txt.rotation.set(-.1,.22*Math.sin(Math.PI*2*t/8),0);sweep.value=-9;
  for(const [a,b] of[[1.3,3.7],[5.3,7.2]])if(t>=a&&t<=b){const u=(t-a)/(b-a);sweep.value=-1.4+u*u*(3-2*u)*3.2}};
 f.ready=ready;return f})();
/* ---------- the shop fronts ---------- */
const boxFace=(w,h,paint,W=1024)=>tex(W,Math.round(W*h/w),paint);
const lightbox=lines=>boxFace(SIGN.w-.1,SIGN.h-.1,(x,w,h)=>{const g=x.createRadialGradient(w/2,h*.46,h*.1,w/2,h/2,w*.62);g.addColorStop(0,"#2a78e8");g.addColorStop(.5,"#1550b4");g.addColorStop(1,"#082760");x.fillStyle=g;x.fillRect(0,0,w,h);
 x.fillStyle="#ffffff0d";for(let i=0;i<w;i+=6)x.fillRect(i,0,2,h);
 x.strokeStyle="#aee0ff";x.lineWidth=6;x.shadowColor="#6fd0ff";x.shadowBlur=22;x.strokeRect(16,16,w-32,h-32);
 const t=lines.split("|"),fs=t.length>1?84:124;x.textAlign="center";x.textBaseline="middle";x.fillStyle="#fff";
 t.forEach((s,i)=>{let f=fs;x.font=`800 ${f}px "Inter Tight",Arial,sans-serif`;while(x.measureText(s).width>w-90)x.font=`800 ${--f}px "Inter Tight",Arial,sans-serif`;const y=h/2+(i-(t.length-1)/2)*f*1.16+4;x.shadowColor="#bfe8ff";x.shadowBlur=26;x.fillText(s,w/2,y);x.shadowBlur=6;x.fillText(s,w/2,y)});
 const sh=x.createLinearGradient(0,0,w*.5,h);sh.addColorStop(0,"#ffffff2e");sh.addColorStop(.35,"#ffffff00");x.fillStyle=sh;x.fillRect(0,0,w,h)});
const grill=tex(256,64,(x,w,h)=>{x.fillStyle="#3b414b";x.fillRect(0,0,w,h);x.fillStyle="#9aa2ad";for(let y=8;y<h;y+=10)x.fillRect(6,y,w-12,3)});
const glass=new T.MeshStandardMaterial({color:0xbfe0f5,roughness:.05,metalness:.9,transparent:true,opacity:.07,depthWrite:false});
const sheen=tex(256,320,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h*.6);g.addColorStop(0,"#0000");g.addColorStop(.3,"#fff");g.addColorStop(.36,"#0000");g.addColorStop(.55,"#0000");g.addColorStop(.6,"#888");g.addColorStop(.63,"#0000");x.fillStyle=g;x.fillRect(0,0,w,h)});
const sheenM=new T.MeshBasicMaterial({map:sheen,transparent:true,opacity:.16,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false});
const interior=(group,pic)=>{const map=new T.TextureLoader().load(`/img/in-${pic}.webp`),D=8.2*IN.s,H=5.2*IN.s,W=16*.74*IN.s,
 m=new T.ShaderMaterial({side:T.BackSide,uniforms:{map:{value:map},inv:{value:new T.Matrix4()},s:{value:IN.s},zd:{value:IN.zd},d:{value:IN.d},wd:{value:IN.wd},o:{value:IN.o},ey:{value:IN.ey},door:{value:new T.Vector2(DW/2,DH)}},
 vertexShader:"uniform mat4 inv;varying vec3 p,c;void main(){vec4 w=modelMatrix*vec4(position,1.);p=(inv*w).xyz;c=(inv*vec4(cameraPosition,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*w;}",
 fragmentShader:`uniform sampler2D map;uniform float s,zd,d,wd,o,ey;uniform vec2 door;varying vec3 p,c;void main(){
 /* only what can be seen through this shop's own doorway */
 if(c.z>.02){vec3 h=mix(c,p,c.z/max(c.z-p.z,.001));if(abs(h.x)>door.x||h.y<0.||h.y>door.y)discard;}
 vec3 r=p/s;float k=d/(d-r.z);vec2 uv=vec2(.5+r.x*k/(wd*o),(ey+(r.y-ey)*k-(ey-2.2*o))/(4.4*o));
 float out_=max(max(-uv.x,uv.x-1.),max(-uv.y,uv.y-1.));
 gl_FragColor=vec4(texture2D(map,clamp(uv,0.,1.)).rgb*(1.-clamp(out_*1.4,0.,.35)),1.);}`});
 const mesh=bx(W,H,D,m,0,H/2+.012,-D/2-.001,group);mesh.userData.extra=1;mesh.userData.inside=1;group.updateMatrixWorld(true);m.uniforms.inv.value.copy(group.matrixWorld).invert()};
const doors=[];
SH.forEach((s,k)=>{const g=new T.Group();g.position.copy(s.p);g.rotation.y=-s.a;scene.add(g);s.g=g;
 const pw=(FW-DW)/2;
 for(const e of[-1,1]){L(bx(pw,5.5,.24,white,e*(DW/2+pw/2),2.75,-.12,g));bx(.045,5.3,.03,led,e*(FW/2-.05),2.7,.02,g);glowPlane(.5,5.8,0x9fd0ff,.22,e*(FW/2-.05),2.7,.035,g)}
 L(bx(DW,5.5-DH,.24,white,0,DH+(5.5-DH)/2,-.12,g));
 add(new T.PlaneGeometry(2.1,.32),new T.MeshBasicMaterial({map:grill}),0,5.22,.012,g);
 L(bx(FW,.18,.34,white,0,5.57,.02,g));bx(FW,.045,.04,warm,0,5.46,.17,g);L(bx(FW,CY-5.66,.2,stone,0,5.66+(CY-5.66)/2,-.1,g));
 /* the lightbox: a deep frame, a lit face and the light it throws on the wall */
 bx(SIGN.w,SIGN.h,.17,dark,0,SIGN.y,.085,g);
 const face=add(new T.PlaneGeometry(SIGN.w-.1,SIGN.h-.1),new T.MeshBasicMaterial({map:lightbox(s.sign),toneMapped:false}),0,SIGN.y,.172,g);face.material.userData.role="sign";s.face=face;
 for(const y of[-1,1])bx(SIGN.w,.018,.018,blue,0,SIGN.y+y*SIGN.h/2,.172,g);for(const x of[-1,1])bx(.018,SIGN.h,.018,blue,x*SIGN.w/2,SIGN.y,.172,g);
 s.halo=glowPlane(SIGN.w*1.45,SIGN.h*2.4,0x2f86ff,.55,0,SIGN.y,.014,g);
 /* door frame, threshold and two sliding glass leaves */
 for(const e of[-1,1])bx(.07,DH,.14,dark,e*(DW/2-.035),DH/2,.01,g);bx(DW,.09,.14,dark,0,DH-.045,.01,g);bx(DW,.025,.3,chrome,0,.012,0,g);
 const leaves=[-1,1].map(e=>{const pivot=new T.Group();pivot.position.set(e*(DW/2-.07),0,-.03);g.add(pivot);const w=DW/2-.07,c=-e*w/2,m=k==4?M(0x17202c,{roughness:.08,metalness:.9}):glass;
  const pane=add(new T.PlaneGeometry(w,DH-.1),m,c,(DH-.1)/2,0,pivot);add(new T.PlaneGeometry(w,DH-.1),sheenM,c,(DH-.1)/2,.004,pivot).userData.extra=1;if(k!=4)pane.userData.extra=1;
  for(const x of[-1,1])bx(.035,DH-.1,.045,k==4?chrome:dark,c+x*(w/2-.018),(DH-.1)/2,0,pivot);for(const y of[.06,DH-.14])bx(w,.08,.045,k==4?chrome:dark,c,y,0,pivot);
  bx(.04,1.05,.04,chrome,c-e*(w/2-.17),1.35,.075,pivot);return pivot});
 doors[k]=leaves;
 if(s.pic)interior(g,s.pic)});
/* ---------- the walls that close the hall ---------- */
for(const e of[-1,1]){const a=e*4.5*STEP,rr=R0/Math.cos(STEP/2),x=rr*Math.sin(a)+e*.62,z=-rr*Math.cos(a)+.1;
 L(add(new T.CylinderGeometry(.54,.58,CY,40),stone,x,CY/2,z));for(const y of[.55,4.9])add(new T.CylinderGeometry(.595,.595,.05,40,1,true),warm,x,y,z);
 const len=36-z,wall=L(add(new T.PlaneGeometry(len,CY),M(0xebe8e2,{roughness:.7}),x,CY/2,z+len/2));wall.rotation.y=-e*Math.PI/2;
 for(let q=z+2.6;q<34;q+=4.2){bx(.05,5,.07,led,x-e*.04,2.6,q);L(add(new T.CylinderGeometry(.24,.24,CY,24),stone,x,CY/2,q+2.1))}
 bx(.06,.06,len,warm,x-e*.04,5.46,z+len/2)}
L(add(new T.PlaneGeometry(36,CY),M(0xd9dde3,{roughness:.5}),0,CY/2,36)).rotation.y=Math.PI;
/* ---------- baked light (path traced) and the shine on the floor ---------- */
const extraHide=()=>{const h=[];scene.traverse(o=>{if(o.userData.extra&&o.visible){o.visible=false;h.push(o)}});return()=>h.forEach(o=>o.visible=true)};
let dirty=true;
function mirror(){const m=new T.Group();for(const o of scene.children){if(o===floor||o.isLight||(o.isMesh&&o.position.y>5.9)||o.userData.nomirror)continue;if(o.isMesh&&o.geometry.type=="TubeGeometry")continue;const c=o.clone();const drop=[];c.traverse(q=>{if(q.userData.inside)drop.push(q)});drop.forEach(q=>q.removeFromParent());m.add(c)}
 m.scale.y=-1;m.userData.extra=1;scene.add(m);floor.material=floor.material.clone();floor.material.transparent=true;floor.material.opacity=.89}
const load=url=>new T.TextureLoader().loadAsync(url);
Promise.all([fetch("/img/hall-uv.bin").then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}),load("/img/hall-light.webp"),load("/img/room-env.webp")]).then(([buf,light,env])=>{
 light.colorSpace=env.colorSpace=T.SRGBColorSpace;light.channel=1;light.anisotropy=8;env.mapping=T.EquirectangularReflectionMapping;scene.environment=env;
 const n=new Uint32Array(buf,0,1)[0],lens=new Uint32Array(buf,4,n),fixed=[];scene.traverse(o=>{if(o.isMesh&&o.userData.lm)fixed.push(o)});if(fixed.length!==n)return;
 let at=4+4*n;const made=new Map();fixed.forEach((o,i)=>{const uv=new Float32Array(buf,at,lens[i]*2);at+=lens[i]*8;const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry;if(g.attributes.position.count!==lens[i])return;g.setAttribute("uv1",new T.BufferAttribute(uv,2));
  const src=o.material;let m=made.get(src);if(!m){m=new T.MeshBasicMaterial({map:src.map,color:o===floor?src.color.clone().multiplyScalar(.86):src.color,side:src.side,lightMap:light,lightMapIntensity:4*Math.PI});made.set(src,m)}o.userData.src=src;o.geometry=g;o.material=m;if(o===floor)floorLit=m});
 hemi.intensity=.7;sun.intensity=.6}).catch(()=>{}).then(()=>spin.ready).then(()=>{mirror();dirty=true;setTimeout(ready,350)});
/* everything heavy is done before any intro starts moving, so nothing stutters later */
function ready(){if(R){if(el.clientWidth){size();place(pose(4,0));R.compile(scene,cam);spin(performance.now());render()}}window.hallReady=true;dispatchEvent(new Event("hallready"))}
let floorLit=null;
T.DefaultLoadingManager.onLoad=()=>dirty=true;
/* the hall as plain data, for the path tracer */
window.hallDump=()=>{scene.updateMatrixWorld(true);const out=[],mats=[],seen=new Map(),b64=a=>{const u=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);let s="";for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)};
 const url=t=>t.image.toDataURL?t.image.toDataURL():null,back=extraHide();
 scene.traverseVisible(o=>{if(!o.isMesh)return;const g=o.geometry,m=o.userData.src||o.material;if(m.isShaderMaterial||m===glass)return;let k=seen.get(m);if(k===undefined){seen.set(m,k=mats.length);mats.push({basic:!!m.isMeshBasicMaterial,c:[m.color.r,m.color.g,m.color.b],map:m.map?url(m.map):null,flip:true,rep:null,rough:m.roughness??1,metal:m.metalness??0,role:m.userData.role||""})}
  const a=n=>b64(new Float32Array(g.attributes[n].array));
  out.push({m:o.matrixWorld.elements,p:a("position"),n:a("normal"),u:m.map?a("uv"):null,i:g.index?b64(new Uint32Array(g.index.array)):null,mat:k,lm:o.userData.lm||0})});
 back();return{meshes:out,mats}};
/* ---------- camera ---------- */
const cam=new T.PerspectiveCamera(60,1,.1,120);cam.rotation.order="YXZ";
let vw=1,vh=1,tv=.535,th=1,home={z:8,h:.62},t=0,tg=0,tgt=4,auto=null,busy=false,mx=0,my=0,lx=0,ly=0,drag=0,dragNow=0,over=null,lit=new Set(),last=performance.now(),through=0;
function size(){vw=el.clientWidth||innerWidth;vh=el.clientHeight||innerHeight;const a=vw/vh;
 if(a>=1.7){th=.535*a;home={z:9.4,h:.62}}else{const k=Math.max(0,Math.min(1,(a-.46)/1.24));th=.43+.55*k;home={z:Math.max(9.4,12.4/th-6),h:a<1?.55:.61}}
 if(th>1.15)th=1.15;tv=th/a;if(R){R.setPixelRatio(Math.min(devicePixelRatio||1,vw<800?1.6:2));R.setSize(vw,vh,false)}
 cam.aspect=a;cam.fov=2*Math.atan(tv)*180/Math.PI;svg.setAttribute("viewBox",`0 0 ${vw} ${vh}`);dirty=true}
const mix=(a,b,k)=>a+(b-a)*k,smooth=p=>{p=Math.max(0,Math.min(1,p));return p*p*(3-2*p)};
/* how far from a door you stand so that the whole front fits */
const stand=()=>Math.max(5.1/(2*tv*.8),3.5/(2*th*.9),3);
const eyeDoor=2.45;
/* fraction p of the way to shop k: turn to face it first, then walk straight at it */
function pose(k,p){const s=SH[k],e=smooth(p),L=stand(),P0=new T.Vector3(0,2.6,home.z),P1=s.p.clone().addScaledVector(s.n,L),C=s.p.clone().addScaledVector(s.n,L+7);
 P1.y=eyeDoor;C.y=2.5;const a=P0.clone().lerp(C,e),b=C.clone().lerp(P1,e),pos=a.lerp(b,e);
 return{pos,yaw:-s.a*smooth(p/.75),h:mix(home.h,.5,e)}}
function place(c,look=0){cam.position.copy(c.pos);cam.position.x+=lx*.9*look;cam.position.y+=-ly*.3*look;cam.rotation.set(0,c.yaw+(-lx*.07+dragNow)*look,0);
 cam.setViewOffset(vw,vh,0,(.5-c.h)*vh,vw,vh);cam.updateProjectionMatrix();cam.updateMatrixWorld()}
/* ---------- outlines and click areas, drawn from the very corners they surround ---------- */
const NS="http://www.w3.org/2000/svg",polys=SH.map((s,k)=>{const g=document.createElementNS(NS,"g");g.dataset.k=s.key;const a=[0,1].map(()=>{const p=document.createElementNS(NS,"polygon");g.append(p);return p});svg.append(g);return{g,a}});
const v=new T.Vector3();
const corners=(s,w,y0,y1,z)=>{const pts=[[-w/2,y1],[w/2,y1],[w/2,y0],[-w/2,y0]].map(([x,y])=>{v.set(x,y,z);s.g.localToWorld(v);v.applyMatrix4(cam.matrixWorldInverse);if(v.z>-.3)return null;v.applyMatrix4(cam.projectionMatrix);return((v.x+1)/2*vw).toFixed(1)+","+((1-v.y)/2*vh).toFixed(1)});return pts.includes(null)?"":pts.join(" ")};
function outlines(){SH.forEach((s,k)=>{const {g,a}=polys[k];a[0].setAttribute("points",corners(s,SIGN.w,SIGN.y-SIGN.h/2,SIGN.y+SIGN.h/2,.18));a[1].setAttribute("points",corners(s,DW,0,DH,.08));g.classList.toggle("on",!busy&&(over===k||lit.has(k)))})}
function render(){R&&R.render(scene,cam);outlines()}
/* opening tour, one unbroken move: from the whole hall in to CCTV, one sweep to the last shop, back out to the whole hall */
let tour3=null;
/* a is the angle along the arc of shops, p how close we stand (0 = the whole hall) */
function poseAt(a,p){const e=smooth(p),L=stand(),sp=new T.Vector3(R0*Math.sin(a),0,-R0*Math.cos(a)),n=new T.Vector3(-Math.sin(a),0,Math.cos(a)),P0=new T.Vector3(0,2.6,home.z),P1=sp.clone().addScaledVector(n,L),C=sp.clone().addScaledVector(n,L+7);
 P1.y=eyeDoor;C.y=2.5;const q=P0.clone().lerp(C,e),r=C.clone().lerp(P1,e);return{pos:q.lerp(r,e),yaw:-a*smooth(p/.75),h:mix(home.h,.5,e)}}
const TOUR=9800,ease=(x,x0,x1)=>{const q=Math.max(0,Math.min(1,(x-x0)/(x1-x0)));return .5-.5*Math.cos(Math.PI*q)};
function tourPose(ms){if(ms>=TOUR)return null;const s=ms/1000,near=vw<800?.93:.82,
 /* which shop we face: centre, to CCTV (0), across to Smart Office (8), back to the centre */
 k=s<2.4?mix(4,0,ease(s,0,2.4)):s<7.2?mix(0,8,ease(s,2.4,7.2)):mix(8,4,ease(s,7.2,9.8)),
 /* the zoom overlaps the turns, so the camera never comes to rest on the way */
 p=near*Math.min(ease(s,0,3.1),1-ease(s,6.5,9.8));
 return poseAt((k-4)*STEP,p)}
const HINT=()=>tfGuide.touch()?[["pinch","Pinch out on a shop to zoom in"],["swipe","Swipe sideways to look around"],["tap","Tap a door to go inside"]]:[["wheel","Scroll over a shop to walk closer"],["move","Drag to look around"],["click","Click a door to go inside"]];
function endTour(hint){if(!tour3)return;tour3=null;document.body.classList.remove("touring");if(hint&&window.tfGuide)tfGuide.show(HINT())}
/* a touch or scroll ends the tour: glide to the whole hall from wherever the camera is */
function skipTour(){if(!tour3||tour3.out)return;tour3.out={pos:cam.position.clone(),yaw:cam.rotation.y,t0:performance.now()};document.body.classList.remove("touring")}

function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;
 if(el.clientWidth&&(el.clientWidth!==vw||el.clientHeight!==vh))size();
 const inRoom=document.body.classList.contains("inshop"),gone=el.getBoundingClientRect().bottom<0;
 document.body.classList.toggle("ehall",!inRoom&&scrollY<innerHeight*.5);
 if(!busy&&(inRoom||gone))return;
 /* nothing to draw while an intro covers the hall; that leaves the whole device for the film */
 if(window.hallReady&&document.querySelector("#lift:not(.out),#ld:not(.opening)"))return;
 if(tour3){let c=null;if(tour3.out){const o=tour3.out,e=smooth((now-o.t0)/600),B=pose(4,0);if(e<1)c={pos:o.pos.clone().lerp(B.pos,e),yaw:mix(o.yaw,B.yaw,e),h:B.h}}else c=tourPose(tour3.t0?now-tour3.t0:0);
  if(c){place(c);spin(now);clouds.forEach(f=>f(now));render();return}endTour(!tour3.out)}
 if(!busy){const before=t;
  if(auto){const p=Math.min(1,(now-auto.t0)/auto.ms);t=tg=mix(auto.from,auto.to,smooth(p));if(p>=1){const f=auto.done;auto=null;f&&f()}}
  else{t+=Math.max(-.7*dt,Math.min(.7*dt,(tg-t)*Math.min(1,dt*6)));if(Math.abs(tg-t)<.001)t=tg}
  const k=Math.min(1,dt*5);lx+=((calm?0:mx)-lx)*k;ly+=((calm?0:my)-ly)*k;dragNow+=(drag-dragNow)*Math.min(1,dt*9);
  /* looking around fades out as you reach a door, so it lines up squarely */
  place(pose(tgt,t),1-smooth(t*1.15))}
 SH.forEach((s,k)=>{const on=over===k||lit.has(k);s.halo.material.opacity+=((on?.95:.55)-s.halo.material.opacity)*.15});
 if(floorLit&&!floorLit.transparent&&floor.material.opacity<1)floor.material=floor.material;
 spin(now);clouds.forEach(c=>c(now));render();dirty=false}
size();addEventListener("resize",()=>{size()});
if(R)el.querySelector(".flat").style.visibility="hidden";else svg.style.display="none";
requestAnimationFrame(frame);
if(!calm&&R&&document.querySelector("#ld")&&!location.hash){tour3={t0:0};document.body.classList.add("touring");
 addEventListener("introopen",e=>{if(tour3)tour3.t0=performance.now()+(e.detail&&e.detail.fromLift?150:700)},{once:true});
 for(const type of["pointerdown","wheel","keydown"])addEventListener(type,e=>{if(tour3&&tour3.t0&&!(e.target.closest&&e.target.closest("#lift")))skipTour()},{capture:true,passive:true})}
/* ---------- walking by wheel, swipe, pinch and drag ---------- */
const nearest=(x,y)=>{let best=tgt,d=1e9;SH.forEach((s,k)=>{v.set(0,2.3,0);s.g.localToWorld(v);v.project(cam);if(v.z>1)return;const q=Math.hypot((v.x+1)/2*vw-x,((1-v.y)/2*vh-y)*.35);if(q<d){d=q;best=k}});return best};
let lock=null;
const walkTo=(to,ms,done)=>{auto={from:t,to,ms:Math.max(1,calm?1:ms),t0:performance.now(),done};tg=to};
function step(amount,x,y){if(busy)return;auto=null;const r=el.getBoundingClientRect();x-=r.left;y-=r.top;
 if(amount>0&&(t<.04||!lock||Math.hypot(x-lock.x,y-lock.y)>80)){const k=nearest(x,y);if(t<.04)tgt=k;else if(k!==tgt){lock={x,y};return walkTo(0,700,()=>{tgt=k;walkTo(.5,900)})}lock={x,y}}
 tg=Math.max(0,Math.min(1,tg+amount))}
const atTop=()=>scrollY<4&&!document.body.classList.contains("lock")&&!document.body.classList.contains("inshop");
el.addEventListener("wheel",e=>{if(!atTop())return;e.preventDefault();const u=e.deltaMode==1?32:1,d=e.ctrlKey?-e.deltaY*6:e.deltaY;step(Math.max(-.22,Math.min(.22,d*u*.0011)),e.clientX,e.clientY)},{passive:false});
const pts=new Map();let moved=0,spread=0;
el.addEventListener("pointerdown",e=>{pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pts.size==1)moved=0;spread=0});
addEventListener("pointermove",e=>{if(e.pointerType=="mouse"){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5}
 const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);if(busy)return;
 if(pts.size>1){const [a,b]=[...pts.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(spread)step((d-spread)*.004,(a.x+b.x)/2,(a.y+b.y)/2);spread=d;moved+=20}
 else if(e.pointerType!="mouse"&&Math.abs(dy)>Math.abs(dx))step(-dy*.0032,e.clientX,e.clientY);
 else if(moved>8)drag=Math.max(-.5,Math.min(.5,drag+dx*.0022))});
const up=e=>{pts.delete(e.pointerId);spread=0};addEventListener("pointerup",up);addEventListener("pointercancel",up);
/* ---------- rooms ---------- */
const rooms={};
function build(k){const s=SH[k];if(!rooms[s.key]){const d=document.createElement("div");d.className="rs";box.append(d);rooms[s.key]=d;s.make()(d,()=>leave(k),calm)}return rooms[s.key]}
function open(k){const d=build(k);for(const key in rooms)rooms[key].style.display=rooms[key]===d?"block":"none";document.body.classList.add("inshop");d.world&&d.world.enter();return d}
/* once inside, the room shows itself: left, middle, right, then all of it, followed by the hand hint */
function showRoom(k){const d=rooms[SH[k].key];if(calm||!d||!d.world||!d.world.tour)return;window.tfGuide&&tfGuide.hide();d.world.tour(()=>{window.tfGuide&&tfGuide.show(tfGuide.touch()?[["swipe","Swipe to look left and right"],["tap","Tap a section to zoom in"],["tap","Back to eShop is at the bottom"]]:[["move","Move the mouse left or right to look around"],["click","Click a section to zoom in"],["click","Back to eShop is at the bottom"]],"150px")})}
const shut=()=>{document.body.classList.remove("inshop","lock","cc-secopen","cc-pvopen")};
async function view(k){const d=build(k);try{await Promise.race([d.ready3d,new Promise(ok=>setTimeout(ok,7000))]);return d.world.snapshot(innerWidth,innerHeight)}catch(e){return `/img/${SH[k].pic}-room.jpg`}}
const tween=(ms,f)=>new Promise(ok=>{const t0=performance.now();(function w(now){const p=Math.max(0,Math.min(1,(now-t0)/ms));f(p);p<1?requestAnimationFrame(w):ok()})(t0)});
const swing=(k,a)=>doors[k].forEach(leaf=>leaf.scale.x=1-.94*a);
/* between the spot in front of the door (0) and just inside it (1), on a straight line */
function passing(k,p){const s=SH[k],L=stand(),pos=s.p.clone().addScaledVector(s.n,mix(L,-.9,smooth(p)));pos.y=eyeDoor;lx=ly=drag=dragNow=0;place({pos,yaw:-s.a,h:.5})}
const shade=src=>{const o=document.createElement("div");o.className="thru";o.innerHTML=`<img alt="" src="${src}">`;document.body.append(o);o.style.opacity=0;return o};
const company=()=>document.querySelector("#about").scrollIntoView({behavior:"smooth"});
/* the centre Topform doors lead to the company's main page */
async function enter(k){if(busy)return;endTour(false);const main=!SH[k].make;over=null;lit.clear();
 window.tfGuide&&tfGuide.hide();
 if(calm){if(main)location.assign("/home-9");else open(k);return}
 const picture=main?null:view(k);scrollTo({top:0,behavior:"instant"});
 if(tgt!==k&&t>.05)await new Promise(done=>walkTo(0,600+t*600,done));
 tgt=k;drag=0;lock=null;
 await new Promise(done=>walkTo(1,900+(1-t)*1500,done));
 busy=true;
 if(main){await tween(900,p=>swing(k,smooth(p)));const w=shade("/img/eshop13.webp");w.style.background="#f4f7fb";w.firstElementChild.remove();await tween(500,p=>{passing(k,p*.55);w.style.opacity=p});location.assign("/home-9");return}
 const src=await picture,o=shade(src);await o.firstElementChild.decode().catch(()=>{});
 await tween(900,p=>swing(k,smooth(p)));
 await tween(1500,p=>{passing(k,p);o.style.opacity=smooth((p-.62)/.38)});
 open(k);await new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(ok)));
 await tween(260,p=>o.style.opacity=1-p);o.remove();swing(k,0);busy=false;showRoom(k)}
async function leave(k){if(busy)return;const s=SH[k],d=rooms[s.key];window.tfGuide&&tfGuide.hide();
 if(calm){shut();t=tg=0;return}busy=true;
 if(d.world)await d.world.face();
 const o=shade(d.world?d.world.snapshot():`/img/${s.pic}-room.jpg`);await o.firstElementChild.decode().catch(()=>{});
 scrollTo({top:0,behavior:"instant"});tgt=k;t=tg=1;swing(k,1);passing(k,1);
 await tween(240,p=>o.style.opacity=p);shut();size();passing(k,1);render();
 await tween(1500,p=>{passing(k,1-p);o.style.opacity=1-smooth(p/.38)});o.remove();
 await tween(800,p=>swing(k,1-smooth(p)));busy=false;
 lit=new Set([k]);walkTo(0,1900,()=>setTimeout(()=>lit.clear(),900))}
/* coming back with the browser's Back button finds the hall as it was at the start */
addEventListener("pageshow",e=>{if(!e.persisted)return;document.querySelectorAll(".thru").forEach(o=>o.remove());swing(4,0);busy=false;auto=null;t=tg=0;lit.clear()});
polys.forEach(({g},k)=>{g.onpointerenter=e=>{if(e.pointerType=="mouse"){over=k;mark()}};g.onpointerleave=()=>{over=null;mark()};g.onclick=e=>{if(moved>12)return;enter(k)}});
/* ---------- directory, bottom bar and chips ---------- */
const ICON={cctv:"M3 7l13 3-2 6-12-4zM16 11l5 2-1 4-5-2M6 14v4H2",door:"M6 21V3h12v18M3 21h18M14 12h1",tel:"M5 4h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4c-9 2-18-7-16-16z",net:"M7 18a4 4 0 010-8 6 6 0 0111 2 3 3 0 010 6z",web:"M7 3h10v18H7zM11 18h2",hw:"M4 5h16v10H4zM2 19h20",rep:"M8 3h8v18H8zM11 18h2",smart:"M3 11l9-8 9 8M6 10v11h12V10M10 21v-6h4v6",all:"M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",list:"M4 6h16M4 12h16M4 18h16"};
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;
const SHOPS=SH.map((s,k)=>k).filter(k=>SH[k].make);
const CHIPS=[["All Shops","all",[]],["CCTV","cctv",[0]],["Access","door",[1]],["Telecom","tel",[2]],["Networking","net",[3]],["Web & Mobile","web",[5]],["Hardware","hw",[6]],["Repair","rep",[7]],["Smart Office","smart",[8]]];
const ui=document.createElement("div");ui.className="hui";
ui.innerHTML=`<nav class="dir" aria-label="Showroom directory"><h2>${icon("list")}Showroom Directory</h2>${SHOPS.map(k=>`<button type="button" data-shop="${k}">${icon(SH[k].key)}<span>${SH[k].name}</span><em>ENTER</em></button>`).join("")}<p>Click to go inside</p></nav>
<div class="bar"><div class="hname"><strong>Topform <em>eShop</em> <i></i></strong><p>${fine?"Drag to look around · Scroll to zoom · Click any shop to enter":"Pinch to zoom • Tap any shop to enter"}</p></div>
<div class="acts"><button type="button" data-a="explore">Explore Bays</button><button type="button" data-a="filter">Filter Category</button><button type="button" data-a="help">Help Guide</button></div>
<div class="chips">${CHIPS.map(([n,i],j)=>`<button type="button" data-chip="${j}"${j?"":' class="on"'}>${icon(i)}<span>${n}</span></button>`).join("")}</div>
<div class="help">Move or drag to look around. Scroll or pinch toward a shop to walk up to it. Click or tap its door to go inside, and use “Back to eShop” to come out.</div></div>`;
el.append(ui);
ui.addEventListener("pointerdown",e=>e.stopPropagation());ui.addEventListener("wheel",e=>e.stopPropagation());
const dirs=[...ui.querySelectorAll("[data-shop]")],bar=ui.querySelector(".bar"),chips=[...ui.querySelectorAll("[data-chip]")];
function mark(){dirs.forEach(b=>b.classList.toggle("on",+b.dataset.shop===(over??(t>.5?tgt:null))))}
/* walk up to a bay and stop in front of it */
function visit(k,to=1){if(busy)return;lock=null;drag=0;scrollTo({top:0,behavior:"instant"});const go=()=>{tgt=k;walkTo(to,1500,mark)};if(tgt!==k&&t>.05)walkTo(0,800,go);else go()}
dirs.forEach(b=>{const k=+b.dataset.shop;b.onclick=()=>{lock=null;enter(k)};b.onpointerenter=()=>{over=k;mark()};b.onpointerleave=()=>{over=null;mark()}});
let tour=-1;
ui.querySelector('[data-a="explore"]').onclick=()=>{tour=(tour+1)%SHOPS.length;lit=new Set([SHOPS[tour]]);visit(SHOPS[tour])};
ui.querySelector('[data-a="filter"]').onclick=()=>{bar.classList.remove("helping");bar.classList.toggle("filtering")};
ui.querySelector('[data-a="help"]').onclick=()=>{bar.classList.remove("filtering");bar.classList.toggle("helping")};
chips.forEach((c,j)=>c.onclick=()=>{const list=CHIPS[j][2];chips.forEach(x=>x.classList.toggle("on",x===c));lit=new Set(list);
 if(!list.length){walkTo(0,1400);return}lock=null;enter(list[0])});
/* header and menu links leave the shop first */
addEventListener("click",e=>{const a=e.target.closest('a[href^="#"]');if(a&&!a.closest("#shops")){shut();t=tg=0}},true);
const hr=document.querySelector("header .hr");if(hr){const a=document.createElement("a");a.className="eyebrow hinfo";a.href="#about";a.textContent="Company info";hr.insertBefore(a,hr.querySelector(".btn"))}
document.head.insertAdjacentHTML("beforeend",`<style>
#hero,.hs{height:100svh!important;min-height:0}
.h3{touch-action:none;user-select:none;-webkit-user-select:none;text-align:left}
.h3>canvas,.h3>.flat{position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:cover}
/* colour grade: a touch more contrast and colour, and a soft fall-off at the corners */
.h3>canvas,.e3-cv{filter:contrast(1.07) saturate(1.12)}
.h3::after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(130% 100% at 50% 46%,#0000 58%,#0a16301f 82%,#0a163047)}
.h3>svg{position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none}
.h3 polygon{fill:transparent;stroke:transparent;stroke-width:3;stroke-linejoin:round;pointer-events:all;cursor:pointer}
.h3 g.on polygon{stroke:#49d3ff;fill:#49d3ff0f;filter:drop-shadow(0 0 5px #17ade8) drop-shadow(0 0 12px #17ade8)}
#shops{position:fixed;inset:0;z-index:44;display:none;background:#030a1f}body.inshop{overflow:hidden}body.inshop #shops{display:block}
.thru{position:fixed;inset:0;z-index:60;cursor:wait}.thru img{width:100%;height:100%;object-fit:cover}
header .hinfo{display:none}
body.ehall header{inset:14px 18px auto;padding:10px 14px 10px 22px;border-radius:12px;background:#f2f1eecc;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border:1px solid #fff9;box-shadow:0 8px 30px #0b235026;color:#0b1830}
body.ehall header .logo img{height:32px;filter:none}body.ehall header .eyebrow{letter-spacing:.06em;font-weight:700;font-size:.74rem}
body.ehall header .hinfo{display:inline}body.ehall header .btn{background:#1d6fd6;border-color:#1d6fd6;color:#fff;border-radius:7px;letter-spacing:.04em;text-transform:none;font-size:.8rem;font-weight:600;height:38px}
@media(max-width:600px){body.ehall header{inset:8px 8px auto;padding:9px 10px 9px 14px}body.ehall header .hinfo{display:none}body.ehall header .btn{display:inline-flex;height:34px;padding:0 12px;font-size:.72rem}body.ehall header .hb .eyebrow{display:none}body.ehall header .logo img{height:26px}}
.hui{position:absolute;inset:0;z-index:3;pointer-events:none;color:#0b1830}.hui>*{pointer-events:auto}
.hui svg{width:15px;height:15px;flex:none;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.hui .dir,.hui .bar{background:#f4f3f0d9;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border:1px solid #fffb;box-shadow:0 10px 34px #0b23502e;border-radius:10px}
.hui .dir{position:absolute;left:18px;top:96px;width:258px;overflow:hidden}
.hui h2{display:flex;gap:9px;align-items:center;font-size:13px;font-weight:700;padding:11px 14px 7px}
.hui .dir button{display:flex;gap:9px;align-items:center;width:100%;padding:5px 10px 5px 14px;white-space:nowrap;font-size:12.5px;text-align:left;color:#1c2942}
.hui .dir span{flex:1}.hui .dir em{font-style:normal;font-size:9px;font-weight:800;letter-spacing:.05em;background:#1d6fd6;color:#fff;border-radius:4px;padding:2px 6px;visibility:hidden}
.hui .dir button:hover,.hui .dir button.on{background:#1d6fd61a}.hui .dir button:hover em,.hui .dir button.on em{visibility:visible}
.hui .dir p{font-size:11.5px;text-align:center;color:#52607a;border-top:1px solid #0b183018;padding:9px;margin-top:6px}
.hui .bar{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);width:min(780px,calc(100% - 180px));display:flex;align-items:center;justify-content:space-between;gap:14px;padding:11px 14px}
.hui strong{display:block;font-size:16px;font-weight:800;color:#0b2350}.hui strong i{display:inline-block;width:8px;height:8px;border-radius:50%;background:#1d6fd6;box-shadow:0 0 8px #1d6fd6}.hui strong em{font-style:normal;color:#1d6fd6}.hui .hname p{font-size:11.5px;color:#43506a;margin:0}
.hui .acts{display:flex;gap:8px}.hui .acts button{font-size:12px;font-weight:600;padding:7px 11px;border:1px solid #0b183024;border-radius:7px;background:#fff9;color:#0b1830;white-space:nowrap}
.hui .chips,.hui .help{display:none;position:absolute;left:0;right:0;bottom:calc(100% + 8px);background:#f4f3f0f2;border-radius:10px;padding:10px;box-shadow:0 10px 34px #0b23502e}
.hui .bar.filtering .chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.hui .bar.helping .help{display:block;font-size:12.5px;color:#1c2942}
.hui .chips button{display:flex;gap:6px;align-items:center;justify-content:center;flex:none;font-size:12px;font-weight:600;padding:8px 12px;border:1px solid #0b183026;border-radius:8px;background:#fff9;color:#1c2942;white-space:nowrap}
.hui .chips button.on{background:#1d6fd6;border-color:#1d6fd6;color:#fff}
@media(max-width:1099px),(orientation:portrait){.hui .dir,.hui .acts{display:none}
.hui .bar{display:block;width:min(720px,calc(100% - 24px));bottom:12px;text-align:center;padding:14px 0 12px;border-radius:16px}
.hui strong{font-size:22px}.hui .hname p{font-size:13px;margin:2px 12px 10px}
.hui .chips{display:flex;position:static;background:none;box-shadow:none;padding:10px 12px 0;border-top:1px solid #0b183016;border-radius:0;overflow-x:auto;gap:8px;touch-action:pan-x;scrollbar-width:none}
.hui .chips button:first-child{margin-left:auto}.hui .chips button:last-child{margin-right:auto}}
@media(max-width:600px){.hui .chips button{flex-direction:column;gap:4px;min-width:82px;font-size:11px}.hui .chips svg{width:22px;height:22px}}
@media(max-height:560px) and (orientation:landscape){.hui .dir{display:none}.hui .bar .chips{display:none}}
.hui .dir,.hui .bar{transition:opacity .6s,transform .65s cubic-bezier(.22,.9,.24,1)}body.touring .hui .dir{opacity:0;pointer-events:none}
#shops .cc-top{top:auto;bottom:calc(18px + env(safe-area-inset-bottom));left:50%;translate:-50%;white-space:nowrap}
#shops .cc-bar{bottom:84px}#shops .cc-top{background:linear-gradient(135deg,#0a4fb0e6,#0a8dffd9);border:1px solid #bfe6ff;text-shadow:0 1px 3px #0009}#shops .cc-sf{padding-top:92px;padding-bottom:84px}#shops .cc-pv{padding-bottom:calc(84px + env(safe-area-inset-bottom))}
body.inshop #wa,body.inshop .wa{bottom:20px!important}
body.ehall #wa,body.ehall .wa{left:auto!important;right:18px!important;bottom:92px!important}
@media(max-width:1099px),(orientation:portrait){body.ehall #wa,body.ehall .wa{bottom:190px!important;right:14px!important}}
</style>`);
};
