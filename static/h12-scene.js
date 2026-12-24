import * as THREE from "three";
import {EffectComposer} from "three/examples/jsm/postprocessing/EffectComposer.js";
import {RenderPass} from "three/examples/jsm/postprocessing/RenderPass.js";
import {UnrealBloomPass} from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
const cv=document.querySelector("canvas"),R=new THREE.WebGL1Renderer({canvas:cv,antialias:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.1,200);cam.position.z=8;
const load=s=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=s});
const [logo,sky]=await Promise.all([load("/icon.png"),load("/img/h11-scene.jpg")]);
const bg=new THREE.Texture(sky);bg.needsUpdate=true;bg.minFilter=THREE.LinearFilter;bg.generateMipmaps=false;scene.background=bg;
/* ball skin: pale blue with the logo wrapped on the front */
const tc=document.createElement("canvas");tc.width=2048;tc.height=1024;const g=tc.getContext("2d");
g.fillStyle="#bcdcfb";g.fillRect(0,0,2048,1024);const lw=330,lh=lw*logo.height/logo.width;g.imageSmoothingQuality="high";g.drawImage(logo,512-lw/2,512-lh/2,lw,lh);
const skin=new THREE.CanvasTexture(tc);skin.anisotropy=8;
const V=`varying vec2 u;varying vec3 n,v,o;void main(){u=uv;o=position;n=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);v=-m.xyz;gl_Position=projectionMatrix*m;}`,H=`varying vec2 u;varying vec3 n,v,o;uniform float t,a;uniform sampler2D map;`;
const U={t:{value:0},map:{value:skin}};
const mat=(f,a=1,x={})=>new THREE.ShaderMaterial({uniforms:{...U,a:{value:a}},vertexShader:V,fragmentShader:H+f,...x});
const ballF=`void main(){vec3 N=normalize(n),E=normalize(v),L=normalize(vec3(-.5,.7,.6));vec3 c=texture2D(map,u).rgb;float d=dot(N,L)*.5+.5,f=pow(1.-max(dot(N,E),0.),2.4);
vec3 r=reflect(-E,N);c*=mix(vec3(.72,.82,.98),vec3(1.08),d);c=mix(c,mix(vec3(.62,.68,.86),vec3(.55,.74,.98),smoothstep(-.3,.5,r.y)),f*.6);
c+=pow(max(dot(r,L),0.),60.)*.8+vec3(.75,.98,1.)*pow(f,2.)*.55;gl_FragColor=vec4(c,a);}`;
const geo=new THREE.SphereGeometry(1,128,96);
const rig=new THREE.Group(),ball=new THREE.Group();rig.add(ball);scene.add(rig);
ball.add(new THREE.Mesh(geo,mat(ballF)));
const noise=`float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
/* three drifting cloud shells */
const clouds=[[1.008,.32,.06],[1.03,.24,.14],[1.075,.18,.1]].map(([s,a,w],i)=>{const m=new THREE.Mesh(geo,mat(noise+`void main(){vec3 p=o*${(2.4+i).toFixed(2)}+t*.05;float c=ns(p)*.6+ns(p*2.3)*.3+ns(p*5.)*.1;gl_FragColor=vec4(1.,1.,1.,smoothstep(.52,.82,c)*a);}`,a,{transparent:true,depthWrite:false}));m.scale.setScalar(s);m.userData.w=w;rig.add(m);return m});
const halo=new THREE.Mesh(geo,mat(`void main(){float f=pow(max(0.,-dot(normalize(n),normalize(v))),2.5);gl_FragColor=vec4(.85,.95,1.,f*a);}`,.75,{side:THREE.BackSide,transparent:true,depthWrite:false}));halo.scale.setScalar(1.22);rig.add(halo);
/* dots: radar pings on the ball, motes and sparkles around */
function dots(n,pos,color,size,ring,parent){const p=new Float32Array(n*3),q=new Float32Array(n);for(let i=0;i<n;i++){p.set(pos(),i*3);q[i]=Math.random()}
const G=new THREE.BufferGeometry();G.setAttribute("position",new THREE.BufferAttribute(p,3));G.setAttribute("q",new THREE.BufferAttribute(q,1));
const m=new THREE.ShaderMaterial({uniforms:{t:U.t,c:{value:new THREE.Color(color)},s:{value:size}},transparent:true,depthWrite:false,
vertexShader:`attribute float q;uniform float t,s;varying float k;void main(){k=fract(q+t*${ring?".5":".12"});vec3 p=position;${ring?"":"p.y+=sin(t*.5+q*40.)*.12;"}vec4 m=modelViewMatrix*vec4(p,1.);gl_PointSize=s*(8./-m.z);gl_Position=projectionMatrix*m;}`,
fragmentShader:`uniform vec3 c;varying float k;void main(){float d=length(gl_PointCoord-.5)*2.;float a=${ring?"(smoothstep(.12,0.,abs(d-k))*(1.-k)+smoothstep(.2,0.,d))":"smoothstep(1.,0.,d)*abs(sin(k*6.283))"};gl_FragColor=vec4(c,a);}`});
const P=new THREE.Points(G,m);parent.add(P);return P}
const onBall=()=>{const v=new THREE.Vector3().randomDirection().multiplyScalar(1.02);return[v.x,v.y,v.z]},around=()=>[(Math.random()-.5)*16,(Math.random()-.5)*8,(Math.random()-.5)*5];
const pings=dots(60,onBall,"#ffc24d",18,true,ball);dots(160,around,"#ffffff",7,false,scene);dots(260,around,"#e8f4ff",3,false,scene);
/* mirror reflection and soft shadow */
const mirror=new THREE.Mesh(geo,mat(ballF,.24,{transparent:true,depthWrite:false}));scene.add(mirror);
const sc=document.createElement("canvas");sc.width=sc.height=128;const x=sc.getContext("2d"),gr=x.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,"rgba(40,60,110,.55)");gr.addColorStop(1,"rgba(40,60,110,0)");x.fillStyle=gr;x.fillRect(0,0,128,128);
const shadow=new THREE.Mesh(new THREE.PlaneGeometry(2.4,.32),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(sc),transparent:true,depthWrite:false}));scene.add(shadow);
const comp=new EffectComposer(R);comp.addPass(new RenderPass(scene,cam));comp.addPass(new UnrealBloomPass(new THREE.Vector2(1,1),.28,.5,.93));
let W=0,Hh=0,mx=0,my=0,cur=0;
function size(){W=cv.clientWidth;Hh=cv.clientHeight;R.setSize(W,Hh,false);comp.setSize(W,Hh);cam.aspect=W/Hh;cam.updateProjectionMatrix();
const ia=sky.width/sky.height,k=cam.aspect/ia;bg.repeat.set(Math.min(k,1),Math.min(1/k,1));bg.offset.set((1-bg.repeat.x)/2,(1-bg.repeat.y)/2)}
addEventListener("resize",size);size();addEventListener("pointermove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
/* page progress, x (of half width), y and radius (of half height), tilt: huge like the template's Earth */
const K=[[0,0,-1.5,1.2,-.88],[.18,-.62,-.25,1.05,-.1],[.42,.6,-.15,.95,0],[.64,-.6,-.1,.9,.05],[.83,.55,-.1,.9,0],[1,0,-.15,1.02,-.05]];
const at=p=>{let i=0;while(i<K.length-2&&p>K[i+1][0])i++;const a=K[i],b=K[i+1];let k=Math.min(1,Math.max(0,(p-a[0])/(b[0]-a[0])));k=k*k*(3-2*k);return[1,2,3,4].map(n=>a[n]+(b[n]-a[n])*k)};
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches,start=performance.now();
(function frame(now=start){const t=calm?0:(now-start)/1000,max=document.documentElement.scrollHeight-innerHeight;
cur+=((max>0?scrollY/max:0)-cur)*(calm?1:.07);
const [fx,fy,fr,tilt]=at(cur),h=2.91,r=fr*h*Math.min(1,cam.aspect*1.25),rise=calm?0:Math.max(0,1-t/1.6)**3;
rig.position.set(fx*h*cam.aspect,fy*h+(fr*h-r)*Math.max(0,1-cur/.18)+Math.sin(t*1.2)*.07-rise*3,0);rig.scale.setScalar(r);
ball.rotation.set(tilt+my*.12,Math.sin(t*.35)*.18+mx*.3,0);
clouds.forEach(c=>c.rotation.y=t*c.userData.w);pings.rotation.y=t*.03;
const floor=Math.min(-1.7,rig.position.y-r*1.12);
shadow.position.set(rig.position.x,floor,0);shadow.scale.setScalar(r);
mirror.position.set(rig.position.x,2*floor-rig.position.y,0);mirror.scale.set(r,-r,r);mirror.rotation.copy(ball.rotation);
U.t.value=t;comp.render();requestAnimationFrame(frame)})();
