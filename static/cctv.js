/* Showrooms: section zoom + 3D product view. Prices and specs below are DEMO DATA. */
(()=>{
let lib;
/* three labelled points on each 3D model: [anchor, text] */
const PINS={"PTZ dome camera":[[0,"Optical zoom lens"],[4,"Pan and tilt mount"],[2,"Weatherproof dome"]],"Turret dome camera":[[0,"Fixed lens"],[2,"Night vision IR LED"],[3,"Waterproof base"]],"Bullet camera":[[0,"Varifocal lens"],[2,"Night vision IR"],[5,"Adjustable mount"]],"Monitoring display":[[0,"Multi-camera view"],[2,"Full HD panel"],[5,"Desk stand"]],"Network video recorder":[[0,"Drive bays"],[2,"Recording status"],[3,"Metal chassis"]],"Camera accessory":[[0,"Cable pass-through"],[1,"Screw fixing"],[4,"Die-cast body"]],"PoE network switch":[[0,"PoE ports"],[2,"Uplink"],[3,"Rack chassis"]],"Surveillance hard drive":[[0,"24/7 rated"],[4,"SATA connector"],[2,"Sealed metal case"]],"Network cable":[[0,"Connector boot"],[1,"Copper core"],[4,"RJ45 plug"]],"Face recognition terminal":[[2,"Dual face cameras"],[0,"Touch screen"],[5,"Fingerprint and card"]],"Management display":[[0,"Live dashboard"],[2,"Full HD panel"],[5,"Desk stand"]],"Card reader":[[0,"Status LED"],[2,"Card tap area"],[5,"Sealed housing"]],"Time attendance terminal":[[0,"Colour screen"],[3,"Keypad"],[1,"Wall housing"]],"Access controller":[[0,"Door outputs"],[2,"Status panel"],[3,"Metal enclosure"]],"Speed gate turnstile":[[0,"Card reader"],[2,"Glass swing barrier"],[4,"Stainless body"]],"Access control accessory":[[0,"Sealed pack"],[3,"Fittings inside"],[2,"Product label"]],"Exit and emergency button":[[0,"Push button"],[1,"Fixing plate"],[5,"Status ring"]],"Electromagnetic lock":[[0,"Magnet face"],[2,"End cap"],[3,"Armature bracket"]],"Video door station":[[0,"Wide angle camera"],[2,"Speaker and mic"],[5,"Call button"]],"Door lock hardware":[[0,"Lever handle"],[4,"Key cylinder"],[1,"Stainless plate"]],"PABX central unit":[[0,"Control panel"],[2,"Line status LEDs"],[3,"Line ports"]],"IP desk phone":[[0,"Colour display"],[1,"HD handset"],[4,"Keypad"]],"Voice gateway":[[0,"FXO / FXS ports"],[2,"Status panel"],[3,"Compact chassis"]],"Conference phone":[[1,"Microphone pod"],[0,"Speaker"],[4,"Call controls"]],"Cordless DECT phone":[[0,"Colour screen"],[1,"Earpiece"],[5,"Charging base"]],"Headset":[[2,"Ear cushion"],[4,"Boom microphone"],[0,"Padded headband"]],"PoE voice switch":[[0,"PoE ports"],[2,"Uplink"],[3,"Rack chassis"]],"PABX server rack":[[0,"PBX servers"],[2,"Vented cabinet"],[3,"Gateway shelves"]],"Telephony cable":[[0,"Connector boot"],[1,"Copper core"],[4,"Modular plug"]],"Telecom accessory":[[0,"Sealed pack"],[3,"Module inside"],[2,"Product label"]],"Network switch":[[0,"Gigabit ports"],[2,"Uplink"],[3,"Rack chassis"]],"Wi-Fi access point":[[4,"Status LED ring"],[1,"Ceiling / wall mount"],[5,"PoE port"]],"Router / gateway":[[0,"WAN and LAN ports"],[2,"Status panel"],[3,"Metal chassis"]],"Wireless router":[[0,"High gain antenna"],[2,"Status LEDs"],[4,"Vented body"]],"Security firewall":[[0,"Security appliance"],[2,"Network ports"],[1,"Rack chassis"]],"Rack server":[[0,"Hot-swap drive bays"],[1,"Control panel"],[5,"Rack chassis"]],"Network accessory":[[0,"Sealed pack"],[3,"Module inside"],[2,"Product label"]],"Cable tester":[[0,"Result screen"],[1,"Test ports"],[3,"Keypad"]],"Interactive display":[[0,"Touch screen"],[2,"Slim bezel"],[5,"Stand"]],"All-in-one collaboration PC":[[0,"Webcam"],[3,"Display"],[4,"Keyboard"]],"Video wall processor":[[2,"Power control"],[3,"Video outputs"],[4,"Cooling vents"]],"AV rack appliance":[[0,"Media bays"],[1,"Control panel"],[5,"2U rack body"]],"Conference PTZ camera":[[0,"Optical zoom lens"],[2,"Pan and tilt arm"],[4,"Status LED"]],"Video conference bar":[[0,"4K camera"],[1,"Speaker"],[4,"Status LED"]],"Touch controller":[[4,"Touch screen"],[0,"Front camera"],[1,"Slim frame"]],"Beamforming microphone":[[0,"Microphone head"],[1,"Mute status ring"],[3,"Weighted base"]],"Conference speaker":[[0,"Tweeter"],[3,"Woofer"],[1,"Sealed cabinet"]],"AV controller":[[0,"Matrix ports"],[2,"Control panel"],[3,"Rack chassis"]],"Lighting keypad panel":[[0,"Scene keys"],[4,"Key status LED"],[2,"Flush frame"]],"AV accessory":[[0,"Sealed pack"],[3,"Module inside"],[2,"Product label"]],"Occupancy sensor":[[4,"Motion sensor"],[1,"Ceiling mount"],[5,"Slim housing"]],"Inspection microscope":[[0,"Stereo eyepieces"],[2,"LED ring light"],[5,"Stable base"]],"Installer tool kit":[[0,"Driver set"],[2,"Hand tools"],[5,"Carry handle"]],"AV cable tester":[[0,"Result screen"],[1,"Test ports"],[3,"Keypad"]],"Enterprise drive":[[0,"Capacity label"],[4,"SATA / SAS connector"],[2,"Sealed metal case"]],"Display":[[0,"Display panel"],[2,"Slim bezel"],[5,"Stand"]],"Tower workstation":[[2,"Power button"],[3,"Front panel"],[4,"Tower case"]],"Memory module":[[0,"Heat edge"],[1,"Memory chips"],[3,"Gold contacts"]],"Server rack":[[0,"Server units"],[2,"Ventilation"],[3,"Cable side"]],"Processor":[[4,"Heat spreader"],[1,"Substrate"],[5,"Contact pins"]],"Graphics / add-in card":[[1,"Cooling fan"],[3,"Output bracket"],[4,"Edge connector"]],"Hardware component":[[0,"Sealed pack"],[3,"Component inside"],[2,"Product label"]],"Internal cable":[[0,"Connector boot"],[1,"Shielded core"],[4,"Plug"]],"Website package":[[0,"Browser ready"],[1,"Hero banner"],[3,"Content blocks"]],"Custom web application":[[3,"Dashboard"],[4,"User input"],[1,"Responsive layout"]],"UI / UX design":[[4,"Screen design"],[0,"Header"],[5,"Navigation"]],"E-commerce / tablet solution":[[0,"Online shop"],[3,"Checkout"],[2,"Product listing"]],"Mobile app":[[4,"App screen"],[0,"Camera and alerts"],[5,"Navigation"]],"Consultation and discovery":[[0,"Workshop board"],[2,"Roadmap"],[5,"Planning"]],"Phone repair":[[4,"Screen replacement"],[0,"Front camera"],[5,"Charging port"]],"Board and parts repair":[[0,"Main chip"],[2,"IC replacement"],[5,"Micro-soldering"]],"Diagnostic display":[[0,"Fault report"],[2,"Display panel"],[5,"Stand"]],"Repair station equipment":[[0,"Bench controls"],[2,"Status panel"],[3,"ESD safe case"]],"Microscope diagnostics":[[0,"Stereo eyepieces"],[2,"LED ring light"],[4,"Board stage"]],"Tablet repair":[[4,"Screen and glass"],[0,"Front camera"],[5,"Charging port"]],"Spare part":[[0,"Sealed pack"],[3,"Part inside"],[2,"Quality label"]],"Repair tool kit":[[0,"Precision drivers"],[2,"Opening tools"],[5,"Carry handle"]],"Multimeter":[[0,"Reading screen"],[1,"Test sockets"],[3,"Selector keys"]]};
/* icon for a spec tile, picked from its label */
const ICONS=[[/model/i,'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="8" cy="9" r="1.6"/>'],[/resolution|screen|size|display/i,'<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/><circle cx="12" cy="12" r="3.5"/>'],[/lens|zoom|camera|video|view/i,'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="M12 3v5.5M20 16l-5-2.5M4 16l5-2.5"/>'],[/night/i,'<path d="M20 14A8.5 8.5 0 1 1 10 4a7 7 0 0 0 10 10z"/>'],[/protect|secur|safety|warranty|quality|check/i,'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'],[/power|battery|voltage|backup/i,'<path d="M8 3v5M16 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>'],[/wireless|standard|range|frequency|coverage|network|uplink|connect/i,'<path d="M3 9a14 14 0 0 1 18 0M6 13a9 9 0 0 1 12 0M9.5 16.5a4 4 0 0 1 5 0"/><circle cx="12" cy="19.5" r=".8"/>'],[/speed|turnaround|delivery|throughput|bandwidth/i,'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 14l4-5"/>'],[/user|client|capacity|audience|room|person/i,'<circle cx="9" cy="8" r="3.5"/><path d="M3 20a6 6 0 0 1 12 0M16 5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3 6"/>'],[/storage|memory|data|recording|log|cache/i,'<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>'],[/mount|fit|form|body/i,'<path d="M5 21V4h15v5H10v12z"/>'],[/audio|sound|mic|voice|pickup/i,'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'],[/./,'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>']];
const icon=l=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+ICONS.find(i=>i[0].test(l))[1]+"</svg>";
/* products picked for inquiry, kept for this visit across all rooms */
const basket=[];
/* sections named after a maker put that name in the product title; the rest show it underneath */
const VENDOR=/^(Hikvision|Dahua|Axis|Hanwha Vision|Avigilon|Suprema|ZKTeco|HID|Matrix COSEC|Panasonic|Yealink|Grandstream|Avaya|Cisco|Ubiquiti|Fortinet \/ Sophos|Dell \/ HPE|Netgear \/ TP-Link|Dell Technologies|HP \/ HPE|Lenovo)$/;
const named=p=>VENDOR.test(p.brand)?p.brand+" "+p.title:p.title;
const show=({title,img,alt,sec:SEC,zm:ZM,type:TYPE,lab:LAB,ring:RING,noun="Demo model",priceLabel="Demo price"},room,back,calm)=>{
const W=1344,H=756;
/* type: p PTZ dome, t turret, b bullet, r recorder, s switch, h hard drive, c cable, a accessory, m monitor */
const items=SEC.map(([name,box,list])=>{const n={};return list.split(" ").map(s=>{const t=s[0],[x,y]=s.slice(1).split(",").map(Number);n[t]=(n[t]||0)+1;const d=TYPE[t],k=n[t];
 return{t,x,y,brand:name,title:d[0],model:`${noun} ${d[1]}-${String(k).padStart(2,"0")}`,price:d[2]+(k-1)*35,spec:d[3]}})});
const css=`.atc #ttl,.atc #exp{display:none}
.cc-room{position:absolute;inset:0;overflow:hidden;background:#d9d4cc;font-family:inherit;color:#0b1a33}
.cc-sv{position:absolute;inset:0;display:flex;overflow-x:auto;overflow-y:hidden;scrollbar-width:none}
.cc-stg{position:relative;flex:none;margin:auto;width:max(100vw,177.78svh);aspect-ratio:16/9;transform-origin:0 0;transition:transform .9s cubic-bezier(.22,.7,.2,1)}
.cc-stg>img{position:absolute;inset:0;width:100%;height:100%}
.cc-room:before{content:"";position:absolute;inset:0 0 auto;height:130px;background:linear-gradient(#030a1fc0,transparent);z-index:2;pointer-events:none}
.cc-ring{display:none;position:absolute;left:35.714%;top:14.55%;width:28.571%;height:22.487%;pointer-events:none}
.cc-stg button{position:absolute;border:0;padding:0;cursor:pointer;background:transparent}
.cc-sec{border-radius:8px;transition:box-shadow .3s,background .3s}.cc-sec:hover,.cc-sec:focus-visible{box-shadow:0 0 0 2px #17ade8,0 0 30px #17ade8bb;background:#17ade812}
.cc-dot{display:none;translate:-50% -50%;width:1.35%;aspect-ratio:1;border-radius:50%}
.cc-dot:after{content:"";position:absolute;inset:18%;border-radius:50%;border:1px solid #17ade8;box-shadow:0 0 6px #17ade8;transition:.2s}
.cc-dot:hover:after,.cc-dot:focus-visible:after{inset:-22%;background:#17ade833;border-width:2px}
.cc-dot.on{display:block}
.cc-tip{position:absolute;z-index:9;left:0;top:0;pointer-events:none;padding:7px 14px;border-radius:99px;font-size:12.5px;font-weight:700;white-space:nowrap;opacity:0;transition:opacity .2s}.cc-tip.on{opacity:1}
.cc-glass{background:#ffffff70;border:1px solid #ffffffd0;backdrop-filter:blur(14px) saturate(1.4);-webkit-backdrop-filter:blur(14px) saturate(1.4);box-shadow:0 0 24px #17ade866,inset 0 0 16px #ffffff80;color:#08183a}
.cc-bar{position:absolute;z-index:8;left:50%;bottom:22px;translate:-50%;display:grid;justify-items:center;gap:8px;width:max-content;max-width:94vw}
.cc-bar button{font:600 14px inherit;font-family:inherit;padding:11px 28px;border-radius:99px;cursor:pointer}.cc-bar button:hover{background:#ffffffb0}
.cc-bar span{font-size:12.5px;font-weight:600;padding:6px 16px;border-radius:99px;text-align:center}
.cc-pv{position:absolute;inset:0;z-index:6;display:none;flex-direction:column;align-items:center;box-sizing:border-box;padding:84px 16px calc(14px + env(safe-area-inset-bottom));overflow-x:hidden;overflow-y:auto;background:linear-gradient(#0a1224e6,#0a122480 26%,#dfe5ec55 58%,#e6ebf1d9);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.cc-pv.on{display:flex}.cc-pv:focus{outline:none}
.cc-3d{position:relative;flex:1 0 230px;align-self:stretch}
.cc-pv canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab;transition:transform .8s cubic-bezier(.22,.8,.2,1)}
.cc-3d>svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;transition:opacity .4s}
.cc-pv line{stroke:#fff;stroke-width:1.2;stroke-dasharray:4 4;filter:drop-shadow(0 0 3px #0a1a33)}.cc-pv line.hl{stroke:#4cd4ff;stroke-width:2.5;stroke-dasharray:none}
.cc-3d circle{fill:#1e9be9;stroke:#fff;stroke-width:2.5;filter:drop-shadow(0 0 6px #17ade8)}
.cc-pin{position:absolute;padding:8px 14px;border-radius:10px;font-size:14px;font-weight:500;white-space:nowrap;background:#f4f7fad9;border:1px solid #fff;box-shadow:0 4px 16px #0a1a3340;color:#12213d;transition:opacity .4s,box-shadow .25s}
.cc-pin:hover{box-shadow:0 0 20px #17ade8}
.cc-head{flex:none;text-align:center;color:#fff;text-shadow:0 2px 16px #000c}
.cc-head h3{text-transform:capitalize;margin:0;font-size:clamp(20px,2.3vw,30px);font-weight:700;line-height:1.2}.cc-head p{margin:3px 0 0;font-size:14px;opacity:.85}.cc-head p.cc-how{display:inline-block;font-size:12px;margin-top:8px;padding:5px 14px;border-radius:99px;background:#0a122466;border:1px solid #ffffff2e;text-shadow:none}.cc-m{display:none}
.cc-panel{position:relative;flex:none;width:100%;max-width:1200px;box-sizing:border-box;padding:12px;border-radius:22px;background:#eef2f6b8;border:1px solid #ffffffe0;backdrop-filter:blur(16px) saturate(1.3);-webkit-backdrop-filter:blur(16px) saturate(1.3);box-shadow:0 10px 36px #0a1a3340;color:#0b1a33}
.cc-buy{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0 2px 10px}
.cc-price{margin-right:14px;line-height:1.05}.cc-price i{font-style:normal;font-size:12px;color:#55647e;margin-left:6px}.cc-act svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linejoin:round;vertical-align:-3px;margin-right:7px}.cc-price small{display:block;font-size:9.5px;letter-spacing:.14em;text-transform:uppercase;color:#4a5a75;font-weight:700}.cc-price b{font-size:26px;font-weight:800;white-space:nowrap}
.cc-pv .cc-act{font:600 14px inherit;font-family:inherit;padding:10px 18px;border-radius:10px;border:1px solid #9aa8bd;background:#ffffff80;color:#0b1a33;cursor:pointer;text-decoration:none;white-space:nowrap;transition:box-shadow .25s}
.cc-pv .cc-act.pri{background:#163160;border-color:#163160;color:#fff}.cc-pv .cc-act:hover{box-shadow:0 0 18px #17ade8aa}
.cc-pv .cc-back{font:600 14px inherit;font-family:inherit;border:0;background:none;color:#1d2c48;cursor:pointer;padding:8px 6px;margin-left:auto}.cc-pv .cc-back:hover{color:#0772a3}
.cc-specs{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;margin:0;padding:10px 0 0;border-top:1px solid #0b1a3322}
.cc-spec{display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:11px;background:#ffffffa8;border:1px solid #fff;box-shadow:0 2px 8px #0a1a331c;min-width:0;transition:translate .25s,box-shadow .25s}
.cc-spec:hover{translate:0 -3px;box-shadow:0 0 18px #17ade899}
.cc-spec svg{flex:none;width:22px;height:22px;fill:none;stroke:#3c4d6b;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.cc-spec small{display:block;font-size:10px;letter-spacing:.04em;text-transform:uppercase;color:#4a5a75}.cc-spec b{display:block;font-size:13px;line-height:1.25}
.cc-form{position:absolute;left:50%;bottom:calc(100% + 8px);translate:-50%;width:min(380px,100%);box-sizing:border-box;display:none;gap:8px;padding:16px;border-radius:18px;background:#f6f8fbfa;box-shadow:0 14px 44px #0a1a3366;z-index:3}
.cc-form.on{display:grid}.cc-form input:not([type=hidden]){font:500 16px inherit;font-family:inherit;padding:9px 12px;border:1px solid #b6c1d2;border-radius:9px;background:#fff;color:#0b1a33}
.cc-form ul{margin:0;padding:0 0 0 18px;font-size:12.5px;max-height:76px;overflow:auto}.cc-form small{font-size:12px}.cc-form header{position:static;display:flex;justify-content:space-between;align-items:center;padding:0;color:inherit;font-weight:700;font-size:14px;z-index:auto}.cc-form header button{border:0;background:none;font-size:20px;cursor:pointer;color:inherit;position:static;padding:0 4px}
.cc-under{display:none}
.cc-fade .cc-pin,.cc-fade .cc-3d>svg{opacity:0}
.cc-room.cc-open .cc-bar{display:none}body.cc-pvopen #wa{display:none}
@media(min-width:701px){.cc-panel{max-width:min(1320px,94%);padding:16px 18px}.cc-buy{gap:14px;margin-bottom:14px}.cc-price b{font-size:30px}.cc-specs{gap:10px;padding-top:14px}.cc-spec{gap:8px;padding:10px 8px}.cc-spec svg{width:32px;height:32px;padding:6px;box-sizing:border-box;border-radius:8px;background:#e3e9f1}.cc-spec small{font-size:11px}.cc-spec b{font-size:14px}.cc-back.cc-under{display:none}}
@media(min-width:701px) and (max-width:1150px){.cc-panel{max-width:100%;padding:12px}.cc-specs{gap:6px}.cc-spec{padding:8px;gap:6px}.cc-spec svg{display:none}.cc-spec small{font-size:9.5px;letter-spacing:0}.cc-spec b{font-size:12px}}
@media(max-width:700px){.cc-bar{bottom:84px}
.cc-pv{padding:70px 10px calc(8px + env(safe-area-inset-bottom))}.cc-3d{flex-basis:200px;margin:0 -10px}.cc-head p{font-size:12.5px}.cc-pin{font-size:11.5px;padding:5px 9px;border-radius:8px}
.cc-m{display:inline}.cc-d{display:none}.cc-price i{display:block;margin:0;font-size:9.5px}.cc-act svg{display:none}.cc-panel{padding:10px;border-radius:18px}.cc-buy{margin-bottom:8px}.cc-buy{gap:6px}.cc-price{margin-right:auto}.cc-price small{font-size:8.5px;letter-spacing:.08em}.cc-price b{font-size:19px}.cc-pv .cc-act{font-size:11.5px;padding:9px 9px}.cc-buy .cc-back{display:none}
.cc-specs{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;padding-top:8px}.cc-spec{padding:6px 8px;gap:7px}.cc-spec svg{width:19px;height:19px}.cc-spec small{font-size:9px}.cc-spec b{font-size:12px}
.cc-pv .cc-under{display:block;flex:none;margin:6px auto 0}}`;
if(!document.getElementById("cc-css"))document.head.insertAdjacentHTML("beforeend",'<style id="cc-css">'+css+"</style>");
const pc=(v,t)=>(v/t*100).toFixed(2)+"%";
room.className="rs cc-rs";room.removeAttribute("style");
room.innerHTML=`<div class="cc-room"><div class="cc-sv"><div class="cc-stg"><img loading="lazy" src="${img}" alt="${alt}"><canvas class="cc-ring" width="1152" height="510" aria-hidden="true"></canvas>
${SEC.map(([n,[x1,y1,x2,y2]],i)=>`<button class="cc-sec" data-s="${i}" aria-label="${n}" data-tip="${n}" style="left:${pc(x1,W)};top:${pc(y1,H)};width:${pc(x2-x1,W)};height:${pc(y2-y1,H)}"></button>`).join("")}
${items.map((l,i)=>l.map((p,j)=>`<button class="cc-dot" data-s="${i}" data-j="${j}" aria-label="${p.brand} ${p.title}, ${p.model}" data-tip="${p.title} · AED ${p.price.toLocaleString("en-US")} (demo)" style="left:${pc(p.x,W)};top:${pc(p.y,H)}"></button>`).join("")).join("")}</div></div>
<div class="cc-pv" tabindex="-1" role="dialog" aria-label="Product details"><div class="cc-head"><h3></h3><p></p><p class="cc-how">⟷ Drag to rotate 3D model • <span class="cc-m">Pinch</span><span class="cc-d">Scroll</span> to zoom</p></div><div class="cc-3d"><canvas></canvas><svg></svg><div class="cc-pins"></div></div>
<div class="cc-panel"><div class="cc-buy"><div class="cc-price"><small>${priceLabel}</small><b></b><i>Excl. VAT</i></div><button type="button" class="cc-act pri cc-add">Add to Inquiry</button><a class="cc-act cc-wa" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 20.5l1.3-4.6A8.6 8.6 0 1 1 8 19.200z"/><path d="M8.8 8.2c.3-.5 1-.6 1.200-.1l.8 1.9-.7.9c.7 1.400 1.800 2.400 3.200 3l.8-.9 1.800.9c.1 1-.7 1.900-1.800 1.900-2.900-.2-6.300-3.500-6.200-6z"/></svg>Contact WhatsApp</a><button type="button" class="cc-back">← Go back</button></div><div class="cc-specs"></div>
<form class="cc-form" aria-label="Send inquiry"><header>Your inquiry<button type="button" aria-label="Close">×</button></header><ul></ul><input name="Name" placeholder="Your name" required autocomplete="name"><input name="Email" type="email" placeholder="Email" required autocomplete="email"><input name="Mobile" type="tel" placeholder="Mobile" autocomplete="tel"><input type="hidden" name="Subject" value="Product inquiry"><input type="hidden" name="Description"><button class="cc-act pri">Send inquiry</button><small></small></form></div>
<button type="button" class="cc-back cc-under">← Go back</button></div>
<div class="cc-tip cc-glass"></div><div class="cc-bar"><span class="cc-glass"></span><button class="cc-glass"></button></div></div>`;
const q=s=>room.querySelector(s),root=q(".cc-room"),sv=q(".cc-sv"),stg=q(".cc-stg"),pv=q(".cc-pv"),cv=q(".cc-pv canvas"),svg=q(".cc-3d>svg"),pins=q(".cc-pins"),form=q(".cc-form"),add=q(".cc-add"),hint=q(".cc-bar span"),btn=q(".cc-bar button");
let sec=-1,prod=null,last=null;
function zoom(){if(sec<0){stg.style.transform="";sv.style.overflowX="";return}
 const [x1,y1,x2,y2]=ZM[sec],u=stg.offsetWidth/W,vw=root.clientWidth,vh=root.clientHeight,top=84,bot=vw<=700?170:120;
 const k=Math.min(vw*.96/((x2-x1)*u),(vh-top-bot)/((y2-y1)*u));sv.style.overflowX="hidden";
 /* centre the section, but never pull the picture's edge into view */
 const clamp=(v,min,max)=>min>max?(min+max)/2:Math.max(min,Math.min(max,v));
 const tx=clamp(vw/2-(x1+x2)/2*u*k,vw-stg.offsetWidth*k,0)-(stg.offsetLeft-sv.scrollLeft),ty=clamp(top+(vh-top-bot)/2-(y1+y2)/2*u*k,vh-stg.offsetHeight*k,0)-stg.offsetTop;
 stg.style.transform=`translate(${tx}px,${ty}px) scale(${k})`}
function ui(){const lock=sec>=0;document.body.classList.toggle("lock",lock);const pd=document.querySelector(".pd");if(pd)pd.style.display=lock?"none":"";
 room.querySelectorAll(".cc-sec").forEach(b=>b.style.display=lock?"none":"");
 room.querySelectorAll(".cc-dot").forEach(b=>b.classList.toggle("on",+b.dataset.s===sec));
 btn.textContent=lock?"← Go back":"← Back to eShop";hint.style.display=prod?"none":"";
 hint.textContent=lock?SEC[sec][0]+" · choose an item":title+" · choose a section"}
function goBack(){tip.classList.remove("on");if(prod){close()}else if(sec>=0){sec=-1;zoom();ui()}else back()}
btn.onclick=goBack;room.querySelectorAll(".cc-back").forEach(b=>b.onclick=goBack);
const line=p=>`${named(p)}${VENDOR.test(p.brand)?"":" ("+p.brand+")"}, ${p.model} (AED ${p.price.toLocaleString("en-US")}, demo price)`;
function addState(){const has=prod&&basket.includes(line(prod));add.textContent=has?`✓ Added · send (${basket.length})`:"Add to Inquiry"}
function fill(){const ul=form.querySelector("ul");ul.textContent="";basket.forEach(t=>ul.appendChild(document.createElement("li")).textContent=t);form.elements.Description.value=basket.join("\n")}
add.onclick=()=>{const t=line(prod);if(!basket.includes(t)){basket.push(t);addState();return}fill();form.querySelector("small").textContent="";form.classList.add("on")};
form.querySelector("header button").onclick=()=>form.classList.remove("on");
/* the page's own form handler sends it and resets the form when it arrives */
form.addEventListener("reset",()=>{basket.length=0;setTimeout(()=>{fill();addState()})});
addEventListener("keydown",e=>{if(e.key=="Escape"&&sec>=0)goBack()});
addEventListener("resize",()=>{zoom();if(prod)layout()});
room.querySelectorAll(".cc-sec").forEach(b=>b.onclick=()=>{sec=+b.dataset.s;tip.classList.remove("on");zoom();ui()});
room.querySelectorAll(".cc-dot").forEach(b=>b.onclick=()=>open(items[sec][+b.dataset.j],b));
/* ---------- mouse ---------- */
const tip=q(".cc-tip"),mouse=e=>e.pointerType=="mouse";let tx=0,ty=0,mx=0,my=0,used=false,zs=1,hi=-1,centred=false;
const unhover=()=>{tip.classList.remove("on");if(sec<0)stg.style.transform=""};
root.addEventListener("pointermove",e=>{if(!mouse(e))return;const r=root.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5;used=true;
 const t=!prod&&e.target.closest("[data-tip]");
 if(t){tip.textContent=t.dataset.tip;tip.classList.add("on");tip.style.transform=`translate(${Math.min(e.clientX-r.left+16,r.width-tip.offsetWidth-8)}px,${e.clientY-r.top-44}px)`}else tip.classList.remove("on")});
root.addEventListener("pointerleave",()=>{tx=ty=0;unhover()});
/* pointing at a section walks a little closer to it */
room.querySelectorAll(".cc-sec").forEach(b=>{b.onpointerenter=e=>{if(!mouse(e)||calm||sec>=0)return;const k=1.12,cx=b.offsetLeft+b.offsetWidth/2,cy=b.offsetTop+b.offsetHeight/2;stg.style.transform=`translate(${cx*(1-k)}px,${cy*(1-k)}px) scale(${k})`};b.onpointerleave=()=>{if(sec<0)stg.style.transform=""}});
/* mouse-driven camera */
(function cam3d(t){requestAnimationFrame(cam3d);if(!sv.clientWidth)return;
 if(!calm&&!prod){rc.style.display="block";drawRing(t||0)}
 if(!centred){centred=true;sv.scrollLeft=(sv.scrollWidth-sv.clientWidth)/2}
 if(calm||prod||!matchMedia("(pointer:fine)").matches)return;mx+=(tx-mx)*.06;my+=(ty-my)*.06;const a=sec<0?1:.45;
 sv.style.transform=`perspective(1400px) translate3d(${-mx*22*a}px,${-my*14*a}px,0) rotateY(${mx*2.6*a}deg) rotateX(${-my*2*a}deg) scale(1.04)`})();
pv.addEventListener("wheel",e=>{e.preventDefault();zs=Math.max(.6,Math.min(1.5,zs-e.deltaY*.0012))},{passive:false});
pins.addEventListener("pointerover",e=>{const c=e.target.closest(".cc-pin");hi=c?[...pins.children].indexOf(c):-1});
pins.addEventListener("pointerout",()=>hi=-1);
/* ---------- the title text travels round the blue ring ---------- */
const TOP=[[488,172,196],[496,162,192],[506,153,187],[530,140,178],[553,132,171],[600,123,164],[640,120,161],[674,119,160],[720,120,162],[760,124,166],[796,132,172],[830,145,182],[845,155,189],[856,168,196]],
 LOW=[[499,207,225],[506,212,234],[520,220,242],[539,229,251],[565,236,259],[593,242,265],[640,247,270],[674,248,271],[720,247,270],[742,245,268],[780,238,261],[809,229,251],[830,219,241],[845,208,228]];
const S3=3,RX=480,RY=110,rc=q(".cc-ring"),rg=rc.getContext("2d");
function strip(text,h){const c=document.createElement("canvas"),x=c.getContext("2d"),font=`700 ${Math.round(h*.78)}px "Roboto Condensed","Arial Narrow","Helvetica Neue",Arial,sans-serif`,sq=.86;
 x.font=font;const L=Math.ceil((x.measureText(text+"   •   ").width)*sq);c.width=L*2;c.height=h;
 x.font=font;x.textBaseline="middle";x.fillStyle="#f4f9ff";x.shadowColor="#6fc4ff";x.shadowBlur=h*.12;x.scale(sq,1);
 for(let i=0;i<2;i++)x.fillText(text+"   •   ",i*L/sq,h*.53);return{c,L,mid:x.measureText(text).width*sq/2}}
const bands=[[TOP,strip(RING[0],34*S3),-1],[LOW,strip(RING[1],19*S3),1]];
function edge(B,x){let i=1;while(i<B.length-1&&B[i][0]<x)i++;const a=B[i-1],b=B[i],k=(x-a[0])/(b[0]-a[0]);return[a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k]}
const arc=x=>Math.asin(Math.max(-.985,Math.min(.985,(x-672)/192)))*192*S3;
function drawRing(t){rg.clearRect(0,0,rc.width,rc.height);
 for(const [B,st,dir] of bands){const x0=B[0][0],x1=B[B.length-1][0],Y=v=>(v-RY)*S3;
  rg.beginPath();B.forEach((p,i)=>rg[i?"lineTo":"moveTo"]((p[0]-RX)*S3,Y(p[1])));for(let i=B.length-1;i>=0;i--)rg.lineTo((B[i][0]-RX)*S3,Y(B[i][2]));rg.closePath();
  const gr=rg.createLinearGradient((x0-RX)*S3,0,(x1-RX)*S3,0);gr.addColorStop(0,"#2a2f45");gr.addColorStop(.09,"#1b3562");gr.addColorStop(.5,"#1d3a68");gr.addColorStop(.91,"#1b3562");gr.addColorStop(1,"#2a2f45");rg.fillStyle=gr;rg.fill();
  for(let x=x0;x<x1;x+=.5){const [a,b]=edge(B,x+.25),u=arc(x),du=arc(x+.5)-u,sx=(((u+dir*t*.018*S3+st.mid)%st.L)+st.L)%st.L,pad=(b-a)*.09;
   rg.drawImage(st.c,sx,0,Math.max(.2,du),st.c.height,(x-RX)*S3,Y(a+pad),1.9,(b-a-pad*2)*S3)}}}
/* ---------- 3D ---------- */
let R,scene,cam,model,anchors,raf,ry=-.5,rx=.12,drag=null;
const load=()=>lib||(lib=new Promise((ok,no)=>{const s=document.createElement("script");s.src="/three.min.js";s.onload=ok;s.onerror=()=>{lib=null;no()};document.head.append(s)}));
function build(t){const T=THREE,g=new T.Group(),M=(c,r=.45,m=.1,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,...o});
 const white=M(0xf1f2f4,.35),black=M(0x14161a,.25,.4),grey=M(0x8c929b,.4,.6),glass=M(0x0a1830,.05,.9),blue=M(0x17ade8,.3,.2,{emissive:0x0a6c96}),dark=M(0x262a31,.5,.3);
 const add=(geo,mat,x=0,y=0,z=0,p=g)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);p.add(m);return m};
 const cyl=(a,b,h,mat,x,y,z,p)=>add(new T.CylinderGeometry(a,b,h,48),mat,x,y,z,p),box=(w,h,d,mat,x,y,z,p)=>add(new T.BoxGeometry(w,h,d),mat,x,y,z,p);
 const lens=(x,y,z,r,p=g)=>{cyl(r,r,.16,black,x,y,z,p).rotation.x=Math.PI/2;add(new T.TorusGeometry(r*.72,r*.07,12,48),grey,x,y,z+.09,p);add(new T.SphereGeometry(r*.55,32,24),glass,x,y,z+.04,p)};
 let A;
 if(t=="p"){cyl(.55,.75,.35,white,0,1.15,0);cyl(.95,.95,.55,white,0,.72,0);add(new T.SphereGeometry(.95,48,24,0,Math.PI*2,Math.PI/2,Math.PI/2),black,0,.45,0);cyl(.98,.98,.09,grey,0,.45,0);lens(0,.02,.82,.34);box(.3,.16,1.3,white,0,1.3,-.6);box(.2,.9,.5,white,0,1.05,-1.25);A=[[0,.02,.95],[-.8,-.05,.3],[.75,.0,.45],[-.95,.72,0],[.7,1.15,0],[0,-.48,.2]]}
 else if(t=="t"){cyl(1.15,1.2,.4,white,0,-.75,0);cyl(.95,1.1,.2,grey,0,-.47,0);add(new T.SphereGeometry(.9,48,32),white,0,.1,0);const h=new T.Group();h.position.set(0,.1,0);h.rotation.x=-.12;g.add(h);cyl(.55,.62,.4,black,0,0,.7,h).rotation.x=Math.PI/2;lens(0,0,.92,.36,h);for(const s of[-1,1])add(new T.SphereGeometry(.06,16,12),blue,s*.42,.22,.9,h);A=[[0,.1,1.05],[-.8,.35,.3],[.42,.34,.9],[-1.15,-.7,.2],[1.1,-.75,.3],[0,-.95,.9]]}
 else if(t=="b"){const h=new T.Group();g.add(h);cyl(.58,.58,2,white,0,.3,0,h).rotation.x=Math.PI/2;box(1.3,.12,2.3,white,0,.94,.12,h);cyl(.6,.6,.18,black,0,.3,1.06,h).rotation.x=Math.PI/2;lens(0,.3,1.16,.34,h);for(let i=0;i<8;i++){const a=i*Math.PI/4;add(new T.SphereGeometry(.05,12,10),blue,Math.cos(a)*.46,.3+Math.sin(a)*.46,1.16,h)}box(.22,.8,.22,grey,0,-.45,-.45);cyl(.45,.5,.16,white,0,-.9,-.45);A=[[0,.3,1.3],[-.58,.3,.6],[.45,.55,1.15],[-.6,.95,-.3],[.6,.3,-.6],[0,-.9,-.1]]}
 else if(t=="r"||t=="s"||t=="o"){const d=t=="s"?1.3:1.7,f=d/2+.02;box(3,.55,d,dark,0,0,0);box(3.02,.5,.04,black,0,0,d/2);const n=t=="s"?12:5;for(let i=0;i<n;i++){const x=-1.2+i*(t=="s"?.19:.2);box(t=="s"?.13:.11,t=="s"?.11:.05,.04,grey,x,-.06,f);add(new T.SphereGeometry(.025,8,8),blue,x,.14,f+.01)}box(.75,.14,.04,grey,.9,0,f);A=[[-1.2,-.06,f],[1.5,.28,0],[.9,0,f],[-1.5,.2,-.3],[1.5,-.25,d/2],[0,.28,0]]}
 else if(t=="h"){box(1.6,2.2,.42,grey,0,0,0);box(1.4,1.35,.02,M(0x5b3fa0,.5),0,.2,.22);box(.9,.14,.02,white,0,.45,.235);box(1.1,.2,.3,black,0,-1.18,0);A=[[0,.45,.25],[-.8,.7,.2],[.8,.3,.2],[-.8,-.8,.2],[.55,-1.2,.15],[0,1.1,.2]]}
 else if(t=="c"){const c=M(0x1f66c9,.45);for(let i=0;i<5;i++)add(new T.TorusGeometry(1-i*.03,.085,16,80),c,0,0,(i-2)*.14);for(const s of[-1,1])box(.22,.42,.18,M(0xdfe8ee,.15,.2),s*.45,-1.15,.3);box(.25,.35,.95,black,0,1,0);A=[[0,1.18,.4],[-1,0,.3],[1,0,.3],[-.45,-1.2,.4],[.45,-1.2,.4],[.7,.7,.3]]}
 else if(t=="m"){box(3,1.75,.14,black,0,.2,0);for(const[x,y,c]of[[-.71,.62,0x2b6c9b],[.71,.62,0x39566e],[-.71,-.22,0x52748c],[.71,-.22,0x1d4f7a]])box(1.36,.8,.02,M(c,.2,.1,{emissive:c,emissiveIntensity:.35}),x,y,.08);box(.25,.5,.18,grey,0,-.9,-.05);box(1.1,.08,.6,grey,0,-1.15,0);A=[[-.7,.6,.1],[-1.5,.2,.1],[1.5,.6,.1],[-1.5,-.6,.1],[1.5,-.55,.1],[0,-1.15,.3]]}
 else if(t=="f"||t=="g"){const w=t=="f"?1.35:2.3,h=t=="f"?2.5:1.7,sy=t=="f"?.3:.12;box(w,h,.35,dark,0,0,0);box(w+.08,h+.08,.2,grey,0,0,-.12);box(w*.82,h*(t=="f"?.6:.5),.04,M(0x1d6fb0,.15,.1,{emissive:0x1d6fb0,emissiveIntensity:.45}),0,sy,.19);if(t=="f"){for(const x of[-.22,.22])lens(x,h*.41,.14,.11);box(.55,.4,.05,black,0,-.78,.19);add(new T.TorusGeometry(.12,.025,10,32),blue,0,-.78,.23)}else{for(let i=0;i<8;i++)box(.2,.13,.05,grey,-.83+i*.237,-.38,.19);box(.45,.28,.06,black,0,-.66,.19)}A=[[0,sy,.25],[-w/2,h*.42,.2],[w*.3,h*.41,.25],[-w/2,-h*.25,.2],[w/2,-h*.2,.2],[0,-h*.42,.25]]}
 else if(t=="k"){box(1,2.3,.3,dark,0,0,0);box(.86,2.14,.05,black,0,0,.17);box(.5,.08,.03,blue,0,.85,.21);for(const r of[.14,.26,.38])add(new T.TorusGeometry(r,.022,8,40,Math.PI),grey,0,-.05,.21);A=[[0,.85,.22],[-.45,.4,.18],[.4,.15,.2],[-.45,-.6,.18],[.45,-.7,.18],[0,-1.1,.2]]}
 else if(t=="n"){for(const s of[-1,1]){box(.55,1.9,1.5,grey,s*1.35,-.2,0);box(.62,.12,1.6,dark,s*1.35,.8,0);add(new T.BoxGeometry(.95,1.2,.06),M(0x9fd6ee,.05,.3,{transparent:true,opacity:.45}),s*.6,-.15,0);box(.16,.16,.05,blue,s*1.35,.45,.77)}box(.4,.6,.08,black,1.35,1.2,.3);box(.3,.4,.02,blue,1.35,1.22,.35);A=[[1.35,1.25,.4],[-1.5,.8,.3],[.6,.3,.1],[-.6,-.6,.1],[1.45,-.7,.75],[-1.35,-1.15,.5]]}
 else if(t=="l"){box(3,.6,.55,grey,0,.35,0);box(2.3,.14,.05,black,0,.45,.29);box(2.3,.14,.05,black,0,.22,.29);box(.4,.62,.57,dark,1.55,.35,0);box(2.4,.4,.22,white,-.1,-.55,0);for(const x of[-.9,.7])cyl(.1,.1,.1,dark,x,-.55,.14).rotation.x=Math.PI/2;A=[[0,.45,.32],[-1.5,.55,.2],[1.55,.6,.3],[-1.2,-.55,.15],[1,-.65,.15],[0,.05,.3]]}
 else if(t=="e"){box(.9,2.6,.18,grey,0,0,0);cyl(.3,.3,.2,white,0,.35,.18).rotation.x=Math.PI/2;box(1.5,.2,.2,white,.55,.35,.42);cyl(.2,.2,.16,dark,0,-.55,.16).rotation.x=Math.PI/2;for(const y of[-1.08,1.08])cyl(.08,.08,.08,dark,0,y,.12).rotation.x=Math.PI/2;A=[[1.2,.35,.55],[-.45,.9,.1],[0,.35,.55],[-.45,-.2,.1],[0,-.55,.28],[.45,-1.2,.1]]}
 else if(t=="x"){box(1.9,1.9,.45,M(0x1f8f55,.4),0,0,0);box(1.25,1.25,.06,white,0,0,.25);cyl(.38,.38,.22,M(0xd23b3b,.35),0,0,.36).rotation.x=Math.PI/2;add(new T.TorusGeometry(.48,.05,10,40),grey,0,0,.3);A=[[0,0,.5],[-.95,.8,.2],[.95,.8,.2],[-.95,-.8,.2],[.95,-.8,.2],[0,-.62,.3]]}
 else if(t=="i"){box(1.3,2.7,.3,grey,0,0,0);lens(0,.95,.12,.2);for(let i=0;i<5;i++)box(.8,.06,.03,black,0,.4-i*.13,.17);box(.7,.35,.04,blue,0,-.42,.17);cyl(.22,.22,.1,white,0,-.98,.18).rotation.x=Math.PI/2;A=[[0,.95,.3],[-.65,.4,.15],[.4,.15,.2],[-.65,-.5,.15],[.35,-.42,.2],[0,-.98,.25]]}
 else if(t=="d"){const b=new T.Group();b.rotation.x=-.55;g.add(b);const P=(w,h,d,m,x,y,z)=>box(w,h,d,m,x,y,z,b);P(3,2.2,.3,dark,0,0,0);P(1.35,.85,.04,M(0x1d6fb0,.15,.1,{emissive:0x1d6fb0,emissiveIntensity:.5}),.5,.55,.17);for(let r=0;r<4;r++)for(let c=0;c<3;c++)P(.26,.18,.08,grey,.14+c*.36,-.12-r*.25,.18);P(.55,2.05,.36,black,-.95,0,.33);P(.68,.55,.42,black,-.95,.82,.36);P(.68,.55,.42,black,-.95,-.82,.36);add(new T.TorusGeometry(.33,.045,10,40,Math.PI*1.5),black,-1.45,-1.15,.15,b);
  const v=(x,y,z)=>{const c=Math.cos(-.55),n=Math.sin(-.55);return[x,y*c-z*n,y*n+z*c]};A=[v(.5,.55,.22),v(-.95,.85,.6),v(1.4,.9,.18),v(-1.45,-1.15,.2),v(.5,-.5,.25),v(1.45,-1,.18)]}
 else if(t=="v"){const k=new T.Group();k.rotation.x=.55;g.add(k);cyl(.75,.85,.28,dark,0,0,0,k);for(let i=0;i<3;i++){const a=i*Math.PI*2/3,arm=box(.55,.2,1.3,black,Math.sin(a)*1.05,-.02,Math.cos(a)*1.05,k);arm.rotation.y=a;add(new T.SphereGeometry(.07,12,10),blue,Math.sin(a)*1.55,.12,Math.cos(a)*1.55,k)}cyl(.4,.4,.04,black,0,.16,0,k);add(new T.TorusGeometry(.5,.03,8,48),blue,0,.17,0,k).rotation.x=Math.PI/2;
  k.updateMatrixWorld();A=[[0,.2,0],[0,.1,1.6],[1.35,.1,-.8],[-1.35,.1,-.8],[.5,.18,.3],[-.7,-.15,.3]].map(a=>new T.Vector3(...a).applyMatrix4(k.matrix).toArray())}
 else if(t=="w"){box(.95,2.5,.35,black,0,.25,0);box(.72,.95,.04,M(0x1d6fb0,.15,.1,{emissive:0x1d6fb0,emissiveIntensity:.5}),0,.65,.19);for(let r=0;r<4;r++)for(let c=0;c<3;c++)box(.18,.13,.06,grey,-.24+c*.24,-.08-r*.2,.19);box(.3,.06,.03,grey,0,1.32,.19);box(1.4,.55,1,dark,0,-1.2,0);add(new T.SphereGeometry(.05,10,8),blue,.45,-1.1,.52);A=[[0,.65,.22],[0,1.32,.22],[.48,.1,.18],[-.48,-.3,.18],[.45,-1.1,.52],[-.7,-1.3,.4]]}
 else if(t=="y"){add(new T.TorusGeometry(1.15,.11,16,64,Math.PI),dark,0,.1,0);for(const s of[-1,1]){cyl(.52,.52,.34,black,s*1.15,-.2,0).rotation.z=Math.PI/2;add(new T.TorusGeometry(.38,.14,16,40),dark,s*.92,-.2,0).rotation.y=Math.PI/2;cyl(.2,.2,.04,blue,s*1.34,-.2,0).rotation.z=Math.PI/2}const boom=cyl(.04,.04,1.2,grey,-.95,-.8,.45);boom.rotation.set(1.0,0,-.6);add(new T.SphereGeometry(.12,16,12),black,-.55,-1.1,.92);A=[[0,1.25,0],[1.36,-.2,0],[-1.36,-.2,0],[.92,-.55,.35],[-.55,-1.1,1.0],[-.8,.95,0]]}
 else if(t=="u"){box(2.5,2.3,.75,dark,0,0,0);box(2.2,1.5,.04,black,0,.2,.39);box(.9,.1,.03,grey,-.5,.78,.42);for(let i=0;i<6;i++)add(new T.SphereGeometry(.04,8,8),blue,-.9+i*.2,-.35,.43);for(let i=0;i<8;i++)box(.18,.2,.05,grey,-.91+i*.26,-.85,.39);A=[[-.5,.78,.45],[1.25,.9,.2],[-.6,-.35,.45],[.9,-.85,.42],[-1.25,-.2,.2],[.5,.2,.45]]}
 else if(t=="z"){box(1.9,3,.9,black,0,0,0);for(let i=0;i<9;i++){const y=1.25-i*.31;box(1.65,.22,.04,i%3?dark:grey,0,y,.47);for(let j=0;j<4;j++)add(new T.SphereGeometry(.028,8,8),blue,-.65+j*.14,y,.51)}for(const x of[-.9,.9])box(.07,3.02,.05,grey,x,0,.47);A=[[0,1.25,.55],[-.95,.7,.3],[.95,.5,.3],[-.65,-.3,.55],[.6,-.6,.55],[0,-1.45,.5]]}
 else if(t=="j"){const k=new T.Group();k.rotation.x=Math.PI/2-.25;g.add(k);cyl(1.4,1.5,.34,white,0,0,0,k);cyl(1.15,1.38,.16,white,0,.24,0,k);add(new T.TorusGeometry(.5,.05,10,48),blue,0,.34,0,k).rotation.x=Math.PI/2;k.updateMatrixWorld();A=[[0,.36,-.5],[-1.3,.2,0],[1.3,.2,0],[-.8,.2,1],[.5,.36,.2],[0,0,1.45]].map(a=>new T.Vector3(...a).applyMatrix4(k.matrix).toArray())}
 else if(t=="R"){box(3,.45,1.5,black,0,-.6,0);for(const x of[-1.35,-.6,.6,1.35]){const a=box(.16,1.8,.1,dark,x*1.06,.45,-.7);a.rotation.z=-x*.1}for(let i=0;i<6;i++)add(new T.SphereGeometry(.045,8,8),blue,-.8+i*.3,-.55,.77);A=[[1.45,1.3,-.7],[-1.45,1.2,-.7],[-.2,-.55,.78],[-1.5,-.7,.4],[1.5,-.7,.4],[.2,-.38,0]]}
 else if(t=="F"){box(3,.6,1.5,M(0xe6e8eb,.35),0,0,0);box(3.02,.54,.04,dark,0,0,.75);box(.75,.56,.05,M(0xc62f35,.4),-1.05,0,.77);for(let i=0;i<8;i++)box(.13,.12,.04,grey,-.45+i*.19,-.08,.79);for(let i=0;i<5;i++)add(new T.SphereGeometry(.03,8,8),blue,-.4+i*.19,.15,.79);A=[[-1.05,0,.82],[1.5,.3,0],[.2,-.08,.82],[-1.5,-.3,.4],[1.3,0,.8],[0,.3,0]]}
 else if(t=="V"){box(3,1.1,1.8,dark,0,0,0);for(let i=0;i<8;i++){const x=-1.22+i*.3;box(.25,.82,.05,black,x,-.05,.91);box(.17,.05,.03,grey,x,.24,.95);add(new T.SphereGeometry(.028,8,8),blue,x,-.36,.95)}box(.22,.82,.06,grey,1.3,-.05,.91);A=[[-1.22,.24,.98],[1.3,.2,.95],[-.3,-.36,.98],[-1.5,-.4,.4],[1.5,-.45,.5],[0,.57,0]]}
 else if(t=="T"){box(1.55,2.7,.55,M(0xf2b61f,.45),0,0,0);box(1.2,2.3,.06,black,0,-.05,.29);box(.95,.95,.04,M(0x1d6fb0,.15,.1,{emissive:0x1d6fb0,emissiveIntensity:.5}),0,.5,.33);for(let r=0;r<3;r++)for(let c=0;c<3;c++)box(.2,.14,.06,grey,-.28+c*.28,-.3-r*.24,.33);for(const x of[-.35,.35])box(.3,.3,.3,dark,x,1.48,0);A=[[0,.5,.36],[.35,1.6,.1],[-.78,.5,.2],[.28,-.54,.36],[-.6,-1.2,.3],[.78,-.6,.2]]}
 else if(t=="P"||t=="B"){const w=t=="P"?1.35:2.9,h=t=="P"?2.75:2.1,c=M(0x1d6fb0,.12,.1,{emissive:0x1d6fb0,emissiveIntensity:.5});box(w,h,.16,black,0,0,0);box(w+.06,h+.06,.08,grey,0,0,-.05);box(w-.14,h-.14,.02,c,0,0,.09);box(.4,.1,.02,black,0,h/2-.16,.11);lens(-w/2+.28,h/2-.28,-.16,.14);for(let i=0;i<6;i++)box(.24,.24,.02,i%2?blue:white,-.36+(i%3)*.36,-.1-(i>2?.36:0),.11);A=[[0,h/2-.16,.12],[-w/2,h*.2,.08],[w/2,h*.2,.08],[-w/2,-h*.3,.08],[w*.2,0,.12],[0,-h/2,.08]]}
 else if(t=="L"){box(3.1,1.95,.12,white,0,.45,0);box(2.95,1.62,.02,M(0x1d6fb0,.15,.1,{emissive:0x1d6fb0,emissiveIntensity:.45}),0,.55,.07);box(.45,.75,.1,grey,0,-.82,-.1);box(1.2,.08,.8,grey,0,-1.2,0);box(2.2,.07,.6,white,0,-1.2,1);A=[[0,1.2,.08],[-1.55,.5,.05],[1.55,.8,.05],[-.8,.4,.09],[.9,-1.14,1.1],[0,-.8,0]]}
 else if(t=="W"){box(1.35,2.8,2.1,dark,0,0,0);box(1.2,2.6,.04,black,0,0,1.06);box(.06,1.6,.03,blue,-.4,-.1,1.09);for(let i=0;i<3;i++)box(.6,.06,.03,grey,.15,1-i*.18,1.09);cyl(.1,.1,.05,blue,.3,.3,1.09).rotation.x=Math.PI/2;A=[[0,1.4,.3],[-.68,.6,0],[.3,.3,1.12],[-.4,-.6,1.12],[.68,-.5,.3],[.3,-1.25,1.08]]}
 else if(t=="C"){box(2.4,2.4,.14,M(0x1f6b45,.5),0,0,0);box(1.75,1.75,.16,grey,0,0,.1);box(1.3,.12,.01,dark,0,.25,.19);box(.9,.09,.01,dark,0,-.05,.19);for(let i=0;i<11;i++)for(const s of[-1,1]){box(.09,.14,.04,M(0xd9a93a,.3,.8),-1+i*.2,s*1.1,.09)}A=[[0,.25,.22],[-1.2,.6,.08],[1.2,.6,.08],[-1,-1.1,.12],[.88,-.6,.2],[0,-.88,.2]]}
 else if(t=="M"){box(3.4,1,.1,M(0x1f6b45,.5),0,0,0);for(let i=0;i<8;i++)box(.3,.48,.08,black,-1.42+i*.405,.08,.09);for(let i=0;i<30;i++)box(.07,.18,.02,M(0xd9a93a,.3,.8),-1.6+i*.11,-.45,.07);box(3.4,.16,.2,dark,0,.5,0);A=[[0,.58,.1],[-1.42,.08,.14],[1.42,.08,.14],[-1,-.45,.1],[1,-.45,.1],[.2,.08,.14]]}
 else if(t=="G"){box(3.3,1.4,.45,dark,0,0,0);for(const x of[-.8,.8]){add(new T.TorusGeometry(.55,.05,10,48),grey,x,0,.25);cyl(.16,.16,.08,black,x,0,.25).rotation.x=Math.PI/2;for(let i=0;i<7;i++){const b=box(.11,.42,.04,black,x+Math.sin(i*.9)*.3,Math.cos(i*.9)*.3,.25);b.rotation.z=-i*.9}}box(.1,1.7,.55,grey,-1.72,-.05,0);box(1.8,.18,.08,M(0xd9a93a,.3,.8),-.2,-.8,0);box(3.3,.08,.47,blue,0,.72,0);A=[[0,.76,.25],[-.8,0,.3],[.8,0,.3],[-1.75,.4,.2],[.3,-.82,.06],[1.6,-.5,.25]]}
 else if(t=="D"){cyl(.95,1.05,.45,dark,0,-1,0);for(const s of[-1,1])box(.18,1.1,.5,dark,s*.82,-.3,0);const h=new T.Group();h.position.y=.15;g.add(h);add(new T.SphereGeometry(.72,48,32),black,0,0,0,h);lens(0,0,.72,.38,h);add(new T.SphereGeometry(.05,10,8),blue,0,-1,1.04);A=[[0,.15,.9],[-.5,.65,.35],[.9,-.1,.2],[-.9,-.5,.2],[0,-1,1.08],[.7,-1.1,.6]]}
 else if(t=="U"){box(3.8,.65,.6,dark,0,0,0);lens(0,0,.34,.27);for(const s of[-1,1])for(let i=0;i<7;i++)box(.07,.38,.03,black,s*(.55+i*.19),0,.31);add(new T.SphereGeometry(.05,10,8),blue,.4,.2,.31);box(1,.2,.4,grey,0,-.45,-.1);A=[[0,0,.45],[-1.3,.1,.32],[1.3,.1,.32],[-1.9,-.2,.2],[.4,.2,.34],[0,-.55,.1]]}
 else if(t=="Q"){box(1.6,2.6,1,dark,0,0,0);box(1.42,2.42,.04,black,0,0,.51);for(const[y,r]of[[.55,.33],[-.45,.55]]){add(new T.TorusGeometry(r,.055,10,48),grey,0,y,.55);add(new T.SphereGeometry(r*.45,24,16),grey,0,y,.45)}add(new T.SphereGeometry(.05,10,8),blue,0,-1.1,.55);A=[[0,.55,.62],[-.8,1,.3],[.8,.4,.3],[-.55,-.45,.58],[0,-1.1,.6],[.8,-1,.3]]}
 else if(t=="N"){cyl(.9,1.05,.3,dark,0,-1.25,0);cyl(.06,.06,2.1,grey,.0,-.15,0).rotation.z=-.22;cyl(.17,.17,.7,black,.33,1.15,0).rotation.z=-.22;add(new T.TorusGeometry(.19,.035,10,32),blue,.24,.8,0).rotation.x=Math.PI/2;add(new T.SphereGeometry(.07,10,8),blue,0,-1.15,.9);A=[[.4,1.45,.1],[.24,.8,.2],[0,-.15,.08],[-.9,-1.2,.3],[0,-1.15,.98],[.95,-1.3,.3]]}
 else if(t=="K"){box(2,2,.25,white,0,0,0);box(1.75,1.75,.03,black,0,0,.14);for(let r=0;r<3;r++)for(let c=0;c<3;c++){box(.42,.42,.04,dark,-.54+c*.54,.54-r*.54,.17);add(new T.SphereGeometry(.04,8,8),blue,-.54+c*.54,.62-r*.54,.2)}A=[[-.54,.54,.2],[.54,.54,.2],[1,0,.12],[-1,-.3,.12],[0,0,.2],[.54,-.54,.2]]}
 else if(t=="X"){box(1.9,.22,1.6,white,0,-1.35,0);box(.3,2.3,.3,grey,0,-.2,-.55);box(.9,.6,.6,white,0,.55,-.1);for(const s of[-1,1]){const e=cyl(.17,.17,.85,black,s*.25,1.15,.2);e.rotation.x=.6}cyl(.25,.18,.5,black,0,0,0);add(new T.TorusGeometry(.3,.05,8,32),blue,0,-.27,0).rotation.x=Math.PI/2;box(1,.05,.8,black,0,-1.2,.15);A=[[.25,1.45,.45],[.45,.55,.2],[0,-.27,.35],[-.15,-.2,-.5],[.5,-1.17,.5],[-.95,-1.35,.6]]}
 else if(t=="I"){box(3,2,.3,dark,0,0,0);box(2.8,1.8,.04,black,0,0,.16);for(let i=0;i<7;i++){const x=-1.15+i*.38;cyl(.11,.11,.75,i%2?blue:grey,x,.35,.28);cyl(.035,.035,.7,white,x,-.38,.25)}box(.5,.1,.06,grey,0,1.08,0);A=[[-1.15,.6,.4],[.75,.35,.4],[-.39,-.6,.3],[-1.5,-.7,.1],[1.5,-.5,.1],[0,1.12,.05]]}
 else if(t=="Y"){box(2.2,2.7,.1,M(0x1f4f6b,.55),0,0,0);box(.9,.9,.12,black,-.4,.6,.1);box(.6,.45,.1,grey,.55,.75,.09);box(1.3,.95,.14,dark,.1,-.55,.11);for(let i=0;i<14;i++)add(new T.BoxGeometry(.11,.07,.08),i%3?grey:M(0xd9a93a,.3,.8),-.9+(i%5)*.45,-1.15+(i%3)*.08+(i>9?2.3:0),.08);A=[[-.4,.6,.18],[.55,.75,.16],[.1,-.55,.2],[-1.1,0,.06],[1.1,-.2,.06],[-.45,-1.1,.12]]}
 else if(t=="E"){box(3.4,2.3,.12,white,0,0,0);box(3.4,.3,.02,dark,0,1,.07);for(let i=0;i<3;i++)add(new T.SphereGeometry(.05,10,8),blue,-1.55+i*.17,1,.1);box(3.1,.8,.03,M(0x1d6fb0,.2,.1,{emissive:0x1d6fb0,emissiveIntensity:.45}),0,.35,.09);for(let i=0;i<3;i++){box(.9,.6,.03,grey,-1.05+i*1.05,-.5,.09);box(.6,.07,.02,dark,-1.05+i*1.05,-.95,.09)}A=[[-1.2,1,.12],[0,.35,.12],[1.7,.6,.06],[-1.05,-.5,.12],[1.05,-.5,.12],[0,-1.15,.06]]}
 else if(t=="q"){box(2.6,1.8,1.1,white,0,0,0);box(2.62,.42,1.12,blue,0,.45,0);box(1.1,.7,.04,dark,-.45,-.3,.56);box(.6,.1,.03,grey,.75,-.2,.56);box(.6,.1,.03,grey,.75,-.45,.56);A=[[0,.45,.6],[-1.3,.8,.4],[.75,-.2,.6],[-.45,-.3,.6],[1.3,-.8,.4],[0,.92,0]]}
 else{box(1.8,1.8,.6,white,0,0,0);cyl(.65,.65,.14,grey,0,0,.34).rotation.x=Math.PI/2;cyl(.4,.4,.16,white,0,0,.38).rotation.x=Math.PI/2;for(const x of[-.7,.7])for(const y of[-.7,.7])add(new T.SphereGeometry(.08,12,10),grey,x,y,.31);A=[[0,0,.5],[-.9,.5,.3],[.9,.5,.3],[-.9,-.5,.3],[.9,-.5,.3],[0,-.9,.2]]}
 anchors=A.map(a=>new T.Vector3(...a));return g}
function layout(){pair=null;const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
 if(R){R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(w,h,false);cam.aspect=w/h;cam.position.z=Math.max(7.6,8.4/cam.aspect);cam.updateProjectionMatrix()}}
/* three labels, each placed in whichever corner is nearest its point */
let pair=null;
function lines(){if(!model)return;const w=cv.clientWidth,h=cv.clientHeight,list=[...pins.children];
 const pts=list.map(c=>{const v=anchors[+c.dataset.a].clone().applyMatrix4(model.matrixWorld).project(cam);return[(v.x+1)/2*w,(1-v.y)/2*h]});
 if(!pair&&w>700){pair=1;const bb=new THREE.Box3().setFromObject(model);let l=w,r=0;
  for(const x of[bb.min.x,bb.max.x])for(const y of[bb.min.y,bb.max.y])for(const z of[bb.min.z,bb.max.z]){const px=(new THREE.Vector3(x,y,z).project(cam).x+1)/2*w;l=Math.min(l,px);r=Math.max(r,px)}
  const order=pts.map((_,i)=>i).sort((a,b)=>pts[a][0]-pts[b][0]),mid=order[1],side=[];side[order[0]]=0;side[order[2]]=1;side[mid]=pts[mid][0]<w/2?0:1;
  for(const k of[0,1]){let prev=-1e9;order.filter(i=>side[i]==k).sort((a,b)=>pts[a][1]-pts[b][1]).forEach(i=>{const el=list[i],cw=el.offsetWidth,ch=el.offsetHeight;
   let y=pts[i][1]+(pts[i][1]<h/2?-30:30)-ch/2;y=Math.max(4,Math.min(h-ch-4,Math.max(y,prev+ch+14)));prev=y;
   el.style.left=Math.max(8,Math.min(w-cw-8,k?r+44:l-44-cw))+"px";el.style.top=y+"px"})}}
 if(!pair){const half=h/(.536*cam.position.z)*1.7,small=w<=700;
  const at=(c,k)=>{const cw=c.offsetWidth,ch=c.offsetHeight,left=k%2==0,x=left?Math.max(8,w/2-half-cw+(small?0:-30)):Math.min(w-cw-8,w/2+half+(small?0:30));return[x,h*(k<2?.14:.84)-ch/2]};
  let best=1e9;for(const a of[0,1,2,3])for(const b of[0,1,2,3])for(const c of[0,1,2,3]){if(a==b||b==c||a==c)continue;const m=[a,b,c];let d=0;list.forEach((el,i)=>{const [x,y]=at(el,m[i]);d+=Math.hypot(pts[i][0]-x-el.offsetWidth/2,pts[i][1]-y-el.offsetHeight/2)});if(d<best){best=d;pair=m}}
  list.forEach((el,i)=>{const [x,y]=at(el,pair[i]);el.style.left=x+"px";el.style.top=y+"px"})}
 let o="";list.forEach((c,i)=>{const [ax,ay]=pts[i],wide=w>700,cx=c.offsetLeft+(wide?(ax>c.offsetLeft+c.offsetWidth/2?c.offsetWidth:0):c.offsetWidth/2),cy=c.offsetTop+(wide?c.offsetHeight/2:ay>c.offsetTop+c.offsetHeight/2?c.offsetHeight:0);
  o+=`<line class="${i==hi?"hl":""}" x1="${cx}" y1="${cy}" x2="${ax}" y2="${ay}"/><circle cx="${ax}" cy="${ay}" r="${i==hi?9:7}"/>`});
 svg.innerHTML=o}
function frame(t){if(!prod)return;raf=requestAnimationFrame(frame);if(!model)return;
 /* the product turns to face the mouse; without a mouse it sways slowly */
 if(!drag){mx+=(tx-mx)*.09;my+=(ty-my)*.09}
 const follow=used&&!calm;model.rotation.set(rx+(follow?my*.5:0),ry+(follow?mx*1.3:drag||calm?0:Math.sin(t/1400)*.22),0);model.scale.setScalar(zs);model.updateMatrixWorld();R.render(scene,cam);lines()}
/* one finger or the mouse turns the model, two fingers zoom it */
const touches=new Map();let pinch=0;
const spread=()=>{const [a,b]=[...touches.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])};
cv.onpointerdown=e=>{touches.set(e.pointerId,[e.clientX,e.clientY]);cv.setPointerCapture(e.pointerId);if(touches.size==2){pinch=spread()/zs;drag=null}else drag=[e.clientX,e.clientY]};
cv.onpointermove=e=>{if(!touches.has(e.pointerId))return;touches.set(e.pointerId,[e.clientX,e.clientY]);
 if(touches.size==2){zs=Math.max(.6,Math.min(1.5,spread()/pinch));return}
 if(!drag)return;ry+=(e.clientX-drag[0])*.01;rx=Math.max(-.7,Math.min(.8,rx+(e.clientY-drag[1])*.008));drag=[e.clientX,e.clientY]};
cv.onpointerup=cv.onpointercancel=e=>{touches.delete(e.pointerId);drag=null};
function open(p,dot){prod=p;last=dot;ry=-.5;rx=.12;zs=1;hi=-1;tip.classList.remove("on");const from=dot.getBoundingClientRect();
 pv.classList.add("on","cc-fade");root.classList.add("cc-open");document.body.classList.add("cc-pvopen");pv.scrollTop=0;form.classList.remove("on");ui();
 q(".cc-head h3").textContent=VENDOR.test(p.brand)?p.brand+" • "+p.title:p.title;q(".cc-head p").textContent=p.model+" • "+(VENDOR.test(p.brand)?title:p.brand);
 q(".cc-price b").textContent="AED "+p.price.toLocaleString("en-US");addState();
 const wa=document.getElementById("wa");q(".cc-wa").href=((wa&&wa.getAttribute("href"))||"https://wa.me/971566644813").split("?")[0]+"?text="+encodeURIComponent("Hello, I am interested in the "+line(p)+".");
 const tile=(l,v)=>`<div class="cc-spec">${icon(l)}<div><small>${l}</small><b>${v}</b></div></div>`;
 q(".cc-specs").innerHTML=p.spec.map((v,i)=>tile(LAB[p.t][i],v)).join("")+tile("Model",p.model.replace(/^Demo model /,"Demo "));
 pins.innerHTML=(PINS[p.title]||[]).map(([a,t])=>`<div class="cc-pin" data-a="${a}">${t}</div>`).join("");svg.innerHTML="";
 const r=cv.getBoundingClientRect();
 cv.style.transition="none";cv.style.transform=calm?"":`translate(${from.x+from.width/2-r.x-r.width/2}px,${from.y+from.height/2-r.y-r.height/2}px) scale(.08)`;
 layout();pv.focus({preventScroll:true});
 load().then(()=>{if(prod!==p)return;const T=THREE;
  if(!R){R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true});scene=new T.Scene();cam=new T.PerspectiveCamera(30,1,.1,100);
   scene.add(new T.HemisphereLight(0xffffff,0x334466,1.9));const d=new T.DirectionalLight(0xffffff,2.2);d.position.set(3,4,5);scene.add(d);const b=new T.DirectionalLight(0x4cc3f2,1.6);b.position.set(-5,1,-3);scene.add(b)}
  pair=null;if(model)scene.remove(model);model=build(p.t);scene.add(model);layout();cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{cv.style.transition="";cv.style.transform="";setTimeout(()=>pv.classList.remove("cc-fade"),calm?0:750)}))
 }).catch(()=>{cv.style.transform="";pv.classList.remove("cc-fade")})}
function close(){prod=null;cancelAnimationFrame(raf);pv.classList.remove("on");root.classList.remove("cc-open");document.body.classList.remove("cc-pvopen");touches.clear();ui();last&&last.focus({preventScroll:true})}
ui();
};
const CCTV={title:"CCTV & Security Systems",img:"/img/cctv-room.jpg",ring:["CCTV & SECURITY SYSTEMS","CCTV & SECURITY SOLUTIONS"],alt:"CCTV and security systems showroom",
sec:[
["Hikvision",[18,145,230,660],"p44,371 p86,369 p125,375 t158,381 p181,378 p207,382 t55,405 t163,412 t180,412 t198,413 t55,445 t163,441 b195,442 t45,481 t163,472 t180,470 m106,428 r52,520 r98,513 r152,507 r186,502 r45,580 r92,560 r133,545 r178,534"],
["Dahua",[246,260,406,585],"p267,389 p304,390 p333,388 p362,392 p382,394 b261,419 b286,417 b355,421 b380,422 b259,446 b285,442 t355,441 b381,440 b265,465 b283,465 b355,461 b381,460 m318,431 a262,521 a305,517 a333,513 a353,502 a374,501"],
["Axis",[420,308,574,545],"p434,398 p443,404 p459,402 t479,398 t494,397 t508,398 p525,400 t540,403 t553,402 t428,424 t443,424 t458,425 t524,425 t538,425 b551,425 t428,443 t443,443 t458,443 t523,442 b552,441 m495,433 a432,500 a470,500 a502,498 a530,495 a551,494"],
["Monitoring Wall",[586,328,760,532],"m673,418"],
["Hanwha Vision",[772,322,932,545],"p794,403 p808,403 p823,403 p844,400 p867,401 p892,399 p919,399 t794,424 t809,424 t824,424 t888,423 t906,423 t921,423 b793,441 b809,441 b823,441 b902,442 b793,456 b808,457 b826,457 t900,458 t919,459 m864,427 a790,494 a825,493 a848,494 a905,495 a920,496"],
["Avigilon",[944,258,1100,590],"b967,395 p989,392 p1017,391 p1045,388 p1069,384 p1091,383 t975,420 t988,420 t1001,419 b1068,417 b1087,417 t974,441 t988,441 t1000,440 b1069,441 t1087,441 t975,459 t988,460 t1001,460 t1073,465 t1090,465 m1033,431 r977,477 r1027,481 s985,509 r1040,512 r1074,522"],
["Switching & Storage",[1112,145,1328,690],"a1155,372 a1185,370 h1270,355 h1296,352 a1147,412 a1172,412 a1210,412 h1253,408 h1276,408 c1301,409 c1321,409 a1150,450 a1200,452 h1222,450 h1280,456 s1150,491 s1215,499 s1293,510 a1148,529 a1175,533 h1212,549 a1245,558 s1297,567"]],
/* zoom area per section: the product shelves */
zm:[[20,325,222,595],[248,345,404,535],[420,370,574,520],[586,328,760,532],[772,372,932,510],[944,360,1100,535],[1112,335,1328,590]],
type:{p:["PTZ dome camera","DS",1450,["4 MP (2560×1440)","25× optical, 4.8–120 mm","IR up to 100 m","IP66 · IK10","PoE+ / 24 V"]],
t:["Turret dome camera","TD",345,["4 MP (2560×1440)","2.8 mm fixed, 103°","IR up to 30 m","IP67","PoE / 12 V"]],
b:["Bullet camera","BL",420,["5 MP (2880×1620)","2.7–13.5 mm varifocal","IR up to 60 m","IP67 · IK10","PoE / 12 V"]],
r:["Network video recorder","NVR",980,["16 channels","Up to 8 MP per channel","2 × SATA, 20 TB","HDMI 4K output","16 PoE ports"]],
s:["PoE network switch","SW",760,["24 ports + 2 SFP","Gigabit uplink","370 W PoE budget","1U rack mount","Managed (L2)"]],
h:["Surveillance hard drive","HD",390,["6 TB capacity","SATA 6 Gb/s","256 MB cache","24/7 rated","3 year warranty"]],
c:["Network cable","CB",95,["Cat6 UTP","23 AWG copper","Up to 250 MHz","30 m roll","PoE ready"]],
a:["Camera accessory","AC",120,["Junction box / mount","Die-cast aluminium","Indoor / outdoor","Cable concealment","Universal fit"]],
m:["Monitoring display","MN",1250,["32 inch LED","1920×1080","HDMI + VGA","24/7 rated","Wall mount"]]},
lab:{p:["Resolution","Zoom lens","Night vision","Protection","Power"],t:["Resolution","Lens","Night vision","Protection","Power"],b:["Resolution","Lens","Night vision","Protection","Power"],r:["Channels","Recording","Storage","Output","Ports"],s:["Ports","Uplink","PoE","Mounting","Type"],h:["Capacity","Interface","Cache","Duty","Warranty"],c:["Category","Conductor","Bandwidth","Length","Use"],a:["Item","Material","Use","Feature","Fit"],m:["Size","Resolution","Inputs","Duty","Mounting"]}};
const DOOR={title:"Door Access & Time Attendance",img:"/img/door-room.jpg",ring:["DOOR ACCESS & TIME ATTENDANCE","BIOMETRICS • ACCESS CONTROL • SECURITY SOLUTIONS"],alt:"Door access and time attendance showroom",
sec:[
["Suprema",[18,145,230,660],"f25,409 f48,411 f21,462 f45,461 m106,429 k150,415 k168,416 k183,417 k150,456 k166,456 k182,454 g46,506 g90,498 g151,490 g173,487 g195,484 o48,583 o94,565 o140,550 o185,535"],
["ZKTeco",[246,260,406,590],"g254,419 g275,420 g254,451 g276,450 g355,423 g355,448 k374,425 k374,448 f335,472 f386,469 n264,526 n326,522 n376,516 m318,432"],
["HID",[420,308,574,545],"k431,425 k444,426 k457,425 k431,448 k444,448 k457,447 k523,426 k533,426 k544,426 k553,427 k523,447 k533,446 k554,446 m493,433 g445,470 g483,471 g552,464 q433,499 q468,497 q534,494 q556,492"],
["Entrance Control",[586,328,760,532],"m636,430 k685,423 x685,444 k685,465 x752,444 l706,407 l732,408"],
["Hikvision",[772,322,932,545],"f793,423 f808,424 f823,423 f793,446 k808,447 f823,447 m856,433 i896,426 i902,449 k910,425 i923,429 i923,448 g893,469 g915,471 q787,492 q815,493 q833,491 q860,494 q880,497 q916,497"],
["Matrix COSEC",[944,258,1100,590],"g976,422 g988,422 k1000,422 k976,448 k988,448 k1000,448 m1033,431 f1072,421 f1091,420 f1073,452 f1091,453 g973,472 g993,474 g1013,476 g1052,479 g1079,482 q969,505 q996,506 q1036,514 q1060,519 q1083,522"],
["Accessories & Locks",[1112,145,1328,690],"l1173,361 l1225,351 l1176,391 l1225,385 e1163,430 e1187,430 e1222,418 e1218,458 e1236,460 e1280,405 e1303,401 e1288,429 e1287,479 x1160,459 x1185,460 x1200,461 o1180,493 o1217,498 q1142,531 q1177,541 q1213,550 q1253,563 q1300,571"]],
zm:[[18,370,222,600],[248,385,404,560],[420,400,574,520],[586,370,760,490],[772,395,932,515],[944,395,1100,535],[1112,335,1328,590]],
type:{f:["Face recognition terminal","FR",1650,["Face, card, PIN","10,000 faces","0.2 second match","IP65","TCP/IP · Wiegand"]],
g:["Time attendance terminal","TA",890,["Fingerprint, card, PIN","5,000 fingerprints","200,000 records","4.3 inch colour","TCP/IP · USB"]],
k:["Card reader","RD",320,["RFID / smart card","125 kHz + 13.56 MHz","Up to 8 cm","IP65","Wiegand / OSDP"]],
o:["Access controller","AC",1180,["4 doors","50,000 users","100,000 events","TCP/IP","12 V with backup"]],
n:["Speed gate turnstile","SG",8900,["Swing barrier","35 persons per minute","600 mm lane","Infrared anti-tailgate","Stainless steel 304"]],
l:["Electromagnetic lock","ML",260,["600 lbs (280 kg)","12 / 24 V DC","Fail safe","Door status sensor","Anodised aluminium"]],
e:["Door lock hardware","LH",410,["Electric strike / handle","Stainless steel","Fail safe or secure","500,000 cycles","Wood, metal, glass"]],
x:["Exit and emergency button","EB",85,["Push to release","NO / NC contacts","3 A at 30 V DC","Flush or surface","Indoor"]],
i:["Video door station","VD",760,["2 MP wide angle","Two-way audio","IP65 outdoor","PoE","Card unlock"]],
q:["Access control accessory","KT",190,["Boxed kit","Power, bracket or cards","New in box","1 year warranty","Universal fit"]],
m:["Management display","MN",1250,["32 inch LED","1920×1080","HDMI + VGA","24/7 rated","Wall mount"]]},
lab:{f:["Verification","Capacity","Speed","Protection","Network"],g:["Verification","Users","Log memory","Screen","Network"],k:["Card type","Frequency","Read range","Protection","Output"],o:["Doors","Users","Event memory","Network","Power"],n:["Type","Throughput","Lane width","Safety","Body"],l:["Holding force","Voltage","Mode","Sensor","Finish"],e:["Type","Material","Mode","Life","Doors"],x:["Action","Contacts","Rating","Mounting","Use"],i:["Camera","Audio","Protection","Power","Access"],q:["Item","Includes","Condition","Warranty","Fit"],m:["Size","Resolution","Inputs","Duty","Mounting"]}};
const TEL={title:"Telecom & PABX Systems",img:"/img/telecom-room.jpg",ring:["TELECOM & PABX SYSTEMS","IP PBX • VOIP PHONES • UNIFIED COMMUNICATIONS • TELEPHONY"],alt:"Telecom and PABX systems showroom",
sec:[
["Panasonic",[18,145,230,660],"u41,357 u108,366 d158,378 d184,380 d41,434 d159,435 d184,434 d44,505 d95,498 d152,490 d190,486 m106,429 o48,583 o94,564 o140,548 o184,535"],
["Yealink",[246,260,406,590],"d268,390 d267,434 d360,435 d366,399 d262,479 d262,522 v317,394 v301,519 v344,512 m318,432 w302,475 w346,472 y375,468 y376,501"],
["Grandstream",[420,308,574,545],"o444,402 o494,404 d432,435 d454,435 m493,433 w525,409 w538,408 w552,408 w524,437 w538,437 w552,436 s440,474 s483,472 s506,471 s548,469 o437,503 o468,501 o499,498 o527,496 o550,494"],
["PABX Rack Wall",[586,328,760,532],"z611,440 m673,423 z733,440"],
["Avaya",[772,322,932,545],"u809,404 d857,401 v895,403 v919,402 d796,435 d817,435 d896,435 d918,435 d799,465 m856,433 o854,470 o910,471 o804,493 o856,494 o908,501"],
["Cisco",[944,258,1100,590],"d978,397 w998,397 d1032,393 d1080,388 d978,434 w998,436 d1081,434 d976,471 d999,474 d1039,475 m1079,476 m1033,431 s980,510 s1030,516 s1077,526"],
["Headsets & Accessories",[1112,145,1328,690],"y1151,371 y1186,366 y1214,359 y1263,355 c1288,353 c1270,408 c1292,408 c1313,405 q1148,414 q1175,413 q1223,411 q1147,451 q1180,451 q1247,455 q1292,456 s1160,491 s1220,500 s1287,511 q1138,531 q1162,538 q1206,553 c1292,576 c1310,591"]],
zm:[[18,335,222,600],[246,360,404,540],[420,385,574,520],[586,370,760,490],[772,380,932,515],[944,370,1100,540],[1112,335,1328,600]],
type:{d:["IP desk phone","PH",340,["6 SIP accounts","3.5 inch colour","HD voice","2 × Gigabit, PoE","Headset port + EHS"]],
u:["PABX central unit","PX",1850,["8 lines, 32 extensions","Analog, digital, SIP","Built-in voicemail","Auto attendant","Wall mount"]],
v:["Conference phone","CF",1420,["360° pickup, 6 m","3 microphones","Full duplex HD","PoE / USB","Bluetooth"]],
w:["Cordless DECT phone","DC",290,["DECT 6.0","Up to 50 m indoors","18 hours talk","1.8 inch colour","Charging base"]],
y:["Headset","HS",260,["Stereo, noise cancelling","USB / RJ9 / Bluetooth","Boom microphone","Up to 20 hours","UC platforms"]],
z:["PABX server rack","RK",6800,["Up to 500 extensions","IP PBX with gateways","UPS backed","42U cabinet","Remote management"]],
o:["Voice gateway","GW",980,["8 FXO / FXS ports","SIP 2.0","T.38 fax","Gigabit LAN","Desktop or rack"]],
s:["PoE voice switch","SW",760,["24 ports + 2 SFP","Voice VLAN","370 W PoE budget","1U rack mount","Managed (L2)"]],
c:["Telephony cable","CB",45,["Cat6 / RJ11","Copper conductor","Up to 250 MHz","3 to 30 m","PoE ready"]],
q:["Telecom accessory","KT",120,["Boxed accessory","Adapter or module","New in box","1 year warranty","Universal fit"]],
m:["Management display","MN",1250,["32 inch LED","1920×1080","HDMI + VGA","24/7 rated","Wall mount"]]},
lab:{d:["Lines","Screen","Audio","Network","Headset"],u:["Capacity","Line types","Voicemail","Call routing","Mounting"],v:["Coverage","Microphones","Audio","Power","Wireless"],w:["Standard","Range","Battery","Screen","Includes"],y:["Sound","Connection","Microphone","Battery","Works with"],z:["Capacity","System","Backup","Size","Management"],o:["Ports","Protocol","Fax","Network","Mounting"],s:["Ports","Voice","PoE","Mounting","Type"],c:["Category","Conductor","Bandwidth","Length","Use"],q:["Item","Includes","Condition","Warranty","Fit"],m:["Size","Resolution","Inputs","Duty","Mounting"]}};
window.telRoom=(...a)=>show(TEL,...a);
const NET={title:"IT, Networking & AMC",img:"/img/network-room.jpg",ring:["IT, NETWORKING & AMC SERVICES","ROUTERS • SWITCHES • SERVERS • FIREWALLS • ANNUAL MAINTENANCE CONTRACTS"],alt:"IT networking and AMC showroom",
sec:[
["Cisco",[18,145,230,660],"s46,359 s45,406 s44,454 j85,361 j121,367 j155,372 j178,377 o157,413 o180,414 o169,450 m106,429 s50,511 s107,507 s152,500 s182,491 s45,584 s94,565 s140,547 s182,535"],
["Ubiquiti",[246,260,406,590],"j252,385 j273,387 j300,389 j328,391 j354,394 j372,394 s270,419 s269,448 s366,422 s363,447 m318,432 R356,471 R374,469 s271,486 s321,481 s273,527 s323,517 s370,507"],
["Fortinet / Sophos",[420,308,574,545],"F444,400 F492,402 F539,404 F443,424 F539,425 F443,446 F539,445 m493,433 F444,474 F498,472 F543,469 F444,502 F492,497 F539,494"],
["IT & Network Operations",[586,328,760,532],"m672,420"],
["Dell / HPE",[772,322,932,545],"V807,404 V857,401 V906,399 V807,425 V906,425 V807,444 V906,445 m856,433 V808,467 V856,469 V906,471 V806,492 V859,494 V906,499"],
["Netgear / TP-Link",[944,258,1100,590],"j978,394 j998,393 j1023,391 j1047,389 R1074,387 s985,420 s985,446 s1078,417 R1078,448 R1052,482 R1084,486 m1033,431 s980,476 o1008,480 o979,510 o1014,516 o1039,511 o1063,524 o1088,519"],
["IT AMC & Cabling",[1112,145,1328,690],"s1173,373 s1172,408 c1287,361 q1313,354 c1285,409 c1307,408 c1167,455 m1232,430 T1286,461 T1312,463 c1140,491 c1185,491 c1201,500 s1280,510 q1141,534 q1172,539 q1205,555 s1258,569 q1292,576 q1315,578"]],
zm:[[18,335,222,600],[246,365,404,540],[420,385,574,520],[586,370,760,480],[772,385,932,515],[944,370,1100,540],[1112,330,1328,590]],
type:{s:["Network switch","SW",980,["24 ports + 4 SFP","Gigabit / 10G uplink","PoE+ 370 W","1U rack mount","Managed (L2/L3)"]],
j:["Wi-Fi access point","AP",540,["Wi-Fi 6","Up to 3 Gbps","200+ clients","PoE powered","Ceiling / wall"]],
R:["Wireless router","WR",420,["Wi-Fi 6 dual band","Up to 5.4 Gbps","4 × Gigabit LAN","4 external antennas","VPN ready"]],
o:["Router / gateway","RT",1350,["Dual WAN","1 Gbps routing","IPsec and SSL VPN","4 × Gigabit","Cloud managed"]],
F:["Security firewall","FW",2900,["Next generation","1 Gbps protection","IPS, web filtering","8 × Gigabit ports","1 year licence"]],
V:["Rack server","SV",9800,["Intel Xeon","64 GB ECC","8 drive bays","2U rack mount","Redundant supply"]],
T:["Cable tester","CT",1650,["Cat5e to Cat8","Wiremap and length","Colour screen","Rechargeable","PDF reports"]],
c:["Network cable","CB",95,["Cat6 UTP","23 AWG copper","Up to 250 MHz","3 to 305 m","PoE ready"]],
q:["Network accessory","KT",140,["Boxed accessory","Module or adapter","New in box","1 year warranty","Universal fit"]],
m:["Monitoring display","MN",1250,["32 inch LED","1920×1080","HDMI + VGA","24/7 rated","Wall mount"]]},
lab:{s:["Ports","Uplink","PoE","Mounting","Type"],j:["Standard","Speed","Clients","Power","Mounting"],R:["Standard","Speed","LAN","Antennas","Security"],o:["WAN","Throughput","VPN","Ports","Management"],F:["Type","Throughput","Protection","Ports","Licence"],V:["Processor","Memory","Storage","Size","Power"],T:["Tests","Measures","Screen","Battery","Reports"],c:["Category","Conductor","Bandwidth","Length","Use"],q:["Item","Includes","Condition","Warranty","Fit"],m:["Size","Resolution","Inputs","Duty","Mounting"]}};
window.netRoom=(...a)=>show(NET,...a);
const SMART={title:"Smart Office & AV",img:"/img/smart-room.jpg",alt:"Smart Office & AV showroom",ring:["SMART OFFICE & AV SOLUTIONS","CONFERENCE ROOMS • INTERACTIVE DISPLAYS • AUDIO SYSTEMS • LIGHTING & AUTOMATION"],noun:"Demo model",priceLabel:"Demo price",
sec:[
["Interactive Displays & LED Walls",[18,145,230,660],"m40,408 m132,392 L120,480 W168,480 W201,475 V64,511 V44,581 V116,561 V164,548 V201,536"],
["Video Conferencing",[246,260,406,590],"D266,388 U318,388 D366,395 D256,421 D277,421 D257,452 D276,452 U317,456 B269,482 B320,479 B373,472 o268,525 o318,515 o374,509"],
["Audio & Microphones",[420,308,574,545],"N448,395 N494,396 Q532,402 Q551,404 N444,423 m492,434 Q538,430 N427,470 N440,470 N451,470 N462,470 o493,470 Q531,459 Q551,459 o442,500 o486,496 o541,494"],
["Control Centre",[586,328,760,532],"m600,408 m672,424 m737,408 m600,437 m737,437 B611,462 X733,465"],
["Lighting & Automation",[772,322,932,545],"K794,403 K807,403 K794,424 K807,424 K822,424 K794,444 K807,444 K822,444 K895,448 K906,449 K920,448 o809,466 B893,468 B908,470 q797,491 q816,493 q832,493 q846,494 q862,495 q878,496"],
["Room Scheduling & Sensors",[944,258,1100,590],"B978,395 B997,394 B978,422 B997,422 B978,447 j1021,392 j1036,391 j1049,391 m1035,430 B1070,389 B1084,388 B1070,419 B1084,418 B1070,450 B1084,450 o975,475 o1076,483 q1022,473 q978,505 q997,507 q1016,509"],
["AV Cabling & Controllers",[1112,145,1328,690],"X1158,368 X1263,349 X1301,345 o1190,374 I1231,360 T1248,410 o1217,412 o1291,407 q1151,415 q1164,450 q1190,452 q1212,453 T1223,493 q1163,485 I1267,501 o1169,534 V1240,558 V1282,577"]],
zm:[[26,376,215,597],[246,372,388,541],[420,379,565,516],[586,392,751,481],[780,387,932,512],[961,372,1098,525],[1137,329,1315,593]],
type:{"m":["Interactive display","ID",6900,["65 / 75 / 86 inch","4K UHD touch","20 point multi-touch","Android + OPS","Wall or stand"]],"L":["All-in-one collaboration PC","PC",4200,["Intel Core i7","16 GB","27 inch 4K","512 GB SSD","Wi-Fi + LAN"]],"W":["Video wall processor","VP",5600,["Up to 12 screens","4K inputs","HDMI 2.0","Tower chassis","Remote control"]],"V":["AV rack appliance","AV",7400,["Media distribution","4K60 over IP","Redundant power","2U rack","Web managed"]],"D":["Conference PTZ camera","PZ",2850,["4K, 30 fps","12× optical","90° wide angle","USB + HDMI + IP","Auto framing"]],"U":["Video conference bar","VB",4100,["4K camera","6 beamforming mics","Built-in speaker","USB / Android","Huddle to medium room"]],"B":["Touch controller","TC",1350,["10 inch touch","One-touch join","PoE powered","Table or wall","Teams and Zoom ready"]],"N":["Beamforming microphone","MC",1900,["360° pickup","Echo cancelling","Dante / USB","Ceiling or desk","LED mute status"]],"Q":["Conference speaker","SP",850,["Full range","60 W","70 / 100 V or 8 Ω","Wall mount","IP54"]],"o":["AV controller","CT",2300,["HDMI matrix","IP, RS-232, IR","4K60","1U / desktop","Web setup"]],"K":["Lighting keypad panel","LK",690,["8 scenes","DALI / KNX","Dimming","Flush wall","App control"]],"j":["Occupancy sensor","OS",260,["360° ceiling","PIR + microwave","8 m coverage","PoE / 24 V","Auto lights off"]],"X":["Inspection microscope","MS",1500,["Stereo zoom","7× to 45×","LED ring light","Boom or bench stand","1 year warranty"]],"I":["Installer tool kit","TK",380,["40 pieces","Hardened steel","Crimp and strip","Carry case","AV cabling"]],"T":["AV cable tester","CT",720,["HDMI and network","Wiremap","LCD screen","Battery","Signal check"]],"q":["AV accessory","KT",160,["Boxed item","Module or adapter","New in box","1 year warranty","Universal fit"]]},
lab:{"m":["Size","Resolution","Touch","System","Mounting"],"L":["Processor","Memory","Screen","Storage","Network"],"W":["Outputs","Inputs","Ports","Form","Control"],"V":["Function","Video","Power","Size","Management"],"D":["Video","Zoom","View","Outputs","Feature"],"U":["Camera","Microphones","Audio","Platform","Room size"],"B":["Screen","Feature","Power","Mounting","Works with"],"N":["Pickup","Processing","Connection","Mounting","Indicator"],"Q":["Type","Power","Impedance","Mounting","Protection"],"o":["Function","Control","Video","Size","Setup"],"K":["Scenes","Protocol","Function","Mounting","Control"],"j":["Pickup","Sensor","Range","Power","Feature"],"X":["Type","Zoom","Light","Stand","Warranty"],"I":["Pieces","Material","Functions","Case","Use"],"T":["Tests","Measures","Screen","Power","Feature"],"q":["Item","Includes","Condition","Warranty","Fit"]}};
window.smartRoom=(...a)=>show(SMART,...a);
const HW={title:"Computer & Server Hardware",img:"/img/hardware-room.jpg",alt:"Computer & Server Hardware showroom",ring:["COMPUTER & SERVER HARDWARE","SERVERS • WORKSTATIONS • DESKTOPS • STORAGE • COMPONENTS • ENTERPRISE"],noun:"Demo model",priceLabel:"Demo price",
sec:[
["Dell Technologies",[18,145,230,660],"V44,349 V44,370 V106,358 V106,378 h156,374 h188,378 V44,408 V44,435 V168,418 V168,435 m106,429 W168,480 W201,476 V116,498 V54,510 V51,578 V116,561 V164,548 V201,536"],
["HP / HPE",[246,260,406,590],"V270,392 M307,389 M330,389 M364,399 V269,432 m317,431 V367,432 W360,465 W386,462 V272,484 V269,525 V318,514 V373,508"],
["Lenovo",[420,308,574,545],"V444,402 V492,404 V541,406 V444,431 m492,432 V541,430 V446,472 W531,459 W551,458 V444,500 V492,497 V541,494"],
["Data Centre",[586,328,760,532],"z610,449 z754,449 m683,434"],
["Processors & Memory",[772,322,932,545],"C794,403 C807,403 C821,403 C851,400 C867,400 G908,397 C794,424 C807,424 C821,424 G848,424 G868,424 M900,422 M919,422 C794,444 C807,444 C821,444 C844,445 M903,445 M921,445 M808,466 M854,466 C895,470 C909,470 q794,491 q816,493 q832,493 q862,495"],
["Storage & Backup",[944,258,1100,590],"V984,396 V1033,392 h1068,389 h1082,388 V984,430 m1035,430 h1070,419 h1084,419 h1070,450 h1084,450 V981,470 V1028,473 V1067,484 V982,505 V1028,513 V1070,524"],
["Components & Custom Builds",[1112,145,1328,690],"q1158,377 q1183,372 q1234,360 h1282,353 G1163,410 G1190,410 G1221,410 c1274,404 c1299,404 G1158,450 G1190,450 q1212,450 q1266,457 q1288,457 V1155,493 V1217,498 V1267,514 V1169,534 V1240,558 V1282,577"]],
zm:[[30,333,215,594],[255,373,400,541],[430,386,565,516],[596,418,760,465],[780,381,932,511],[967,372,1098,540],[1141,337,1313,593]],
type:{"V":["Rack server","SV",9800,["Intel Xeon / AMD EPYC","64 GB ECC","8 drive bays","1U / 2U rack","Redundant supply"]],"W":["Tower workstation","WS",6400,["Intel Core i9","32 GB DDR5","RTX graphics","1 TB NVMe","3 year warranty"]],"z":["Server rack","RK",5200,["42U","Perforated doors","PDU included","Cable management","800 kg load"]],"h":["Enterprise drive","HD",690,["12 TB","SATA / SAS","7200 rpm","24/7 rated","5 year warranty"]],"C":["Processor","CPU",2400,["16 cores","32 threads","Up to 5.4 GHz","Server / desktop","3 year warranty"]],"M":["Memory module","RAM",420,["32 GB","DDR5","5600 MT/s","ECC option","Lifetime warranty"]],"G":["Graphics / add-in card","GPU",3100,["16 GB VRAM","PCIe 4.0","4 display outputs","Dual slot","3 year warranty"]],"c":["Internal cable","CB",65,["SATA / SAS","Shielded","High speed","0.5 to 1 m","Rack ready"]],"m":["Display","MN",1250,["32 inch LED","1920×1080","HDMI + VGA","24/7 rated","Wall mount"]],"q":["Hardware component","KT",240,["Boxed item","Module or adapter","New in box","1 year warranty","Universal fit"]]},
lab:{"V":["Processor","Memory","Storage","Size","Power"],"W":["Processor","Memory","Graphics","Storage","Warranty"],"z":["Height","Airflow","Power","Cabling","Load"],"h":["Capacity","Interface","Speed","Duty","Warranty"],"C":["Cores","Threads","Clock","Platform","Warranty"],"M":["Capacity","Type","Speed","Error check","Warranty"],"G":["Memory","Interface","Outputs","Size","Warranty"],"c":["Type","Build","Speed","Length","Use"],"m":["Size","Resolution","Inputs","Duty","Mounting"],"q":["Item","Includes","Condition","Warranty","Fit"]}};
window.hwRoom=(...a)=>show(HW,...a);
const WEB={title:"Web & Mobile App Development",img:"/img/web-room.jpg",alt:"Web & Mobile App Development showroom",ring:["WEB & MOBILE APP DEVELOPMENT","CUSTOM WEBSITES • IOS & ANDROID APPS • E-COMMERCE • UI/UX DESIGN • SOFTWARE SOLUTIONS"],noun:"Demo package",priceLabel:"Demo price from",
sec:[
["Website Design & Development",[18,145,230,660],"E40,368 E98,370 E161,382 E34,435 E161,440 E106,428 L51,498 L172,485 B147,520"],
["E-Commerce Solutions",[246,260,406,590],"E266,394 E316,394 E362,399 E262,439 E317,431 E362,436 q269,478 q327,479 P364,472 P378,471"],
["Mobile App Development",[420,308,574,545],"P430,406 P443,406 P457,406 P430,438 P443,438 P457,438 E493,433 P525,422 P538,431 P552,424 P440,470 P460,469 P481,468 P497,469 P513,467 P531,466 B550,466"],
["Digital Solutions & Innovation",[586,328,760,532],"m621,397 P708,399 m621,437 m672,440 m719,438"],
["UI / UX Design",[772,322,932,545],"E813,406 E859,406 E903,404 E808,442 E855,433 E906,438 B851,470 B794,469 B814,470"],
["Enterprise & Cloud",[944,258,1100,590],"E992,394 E1032,392 E1070,389 E992,430 m1035,430 E1076,435 m982,469 m1028,473 m1079,475"],
["Consultation & Discovery",[1112,145,1328,690],"m1198,415 m1290,407 L1178,493 L1285,504"]],
zm:[[20,352,186,536],[248,378,392,495],[420,390,566,486],[607,381,733,456],[780,388,920,486],[968,373,1093,491],[1164,391,1304,520]],
type:{"E":["Website package","WB",2500,["5 to 10 pages","Mobile responsive","CMS included","SEO basics","2 to 3 weeks"]],"L":["Custom web application","WA",9500,["Built to your workflow","User accounts","Dashboard and reports","Cloud hosted","6 to 10 weeks"]],"B":["UI / UX design","UX",1800,["User journeys","Wireframes","Clickable prototype","Style guide","2 weeks"]],"P":["Mobile app","APP",12000,["iOS and Android","Push notifications","Login and profiles","Store publishing","8 to 12 weeks"]],"m":["Consultation and discovery","CN",500,["Requirements workshop","Solution outline","Cost estimate","Online or on site","1 week"]],"q":["E-commerce / tablet solution","EC",6500,["Product catalogue","Payment gateway","Orders and stock","Admin panel","4 to 6 weeks"]]},
lab:{"E":["Pages","Design","Editing","Search","Delivery"],"L":["Scope","Access","Features","Hosting","Delivery"],"B":["Research","Layout","Prototype","Branding","Delivery"],"P":["Platforms","Alerts","Accounts","Launch","Delivery"],"m":["Session","Output","Budget","Where","Delivery"],"q":["Shop","Payments","Management","Control","Delivery"]}};
window.webRoom=(...a)=>show(WEB,...a);
const REP={title:"Mobile & Device Repair",img:"/img/repair-room.jpg",alt:"Mobile & Device Repair showroom",ring:["MOBILE & DEVICE REPAIR","SMARTPHONES • TABLETS • MICRO-SOLDERING • SCREEN & BATTERY REPLACEMENT"],noun:"Demo service",priceLabel:"Demo price from",
sec:[
["Apple iPhone Repair",[18,145,230,660],"P32,355 P52,358 P92,365 P110,368 P127,369 P158,373 P173,375 P187,377 P32,413 P48,413 Y38,462 m106,429 Y156,417 Y170,420 Y183,419 o116,498"],
["Samsung Galaxy Repair",[246,260,406,590],"P252,386 P264,387 P278,388 P306,391 P318,392 P331,393 P356,396 P367,396 P377,396 P250,420 P264,420 P276,421 P250,451 P264,452 P277,452 Y354,424 Y366,426 Y377,426"],
["Huawei & Xiaomi",[420,308,574,545],"P430,400 P443,400 P456,400 P482,402 P493,402 P505,402 P530,404 P541,404 P552,404 P430,426 P443,426 P454,426 P430,449 P443,449 P455,449 P531,426 P542,426 P552,426"],
["Repair Lab",[586,328,760,532],"X608,460 X734,460 m672,424 X602,424 X742,424"],
["iPad & Tablet Repair",[772,322,932,545],"B793,402 B807,402 B846,402 B867,400 B898,398 B916,397 B793,424 B807,424 B822,424 B843,424 B857,424 B872,424 B897,423 B920,422 B793,444 B807,444 B821,444 B843,445 B900,445 B921,446 q794,491 q816,493 q862,495"],
["Spare Parts & Components",[944,258,1100,590],"q970,395 q989,394 q1019,392 q1038,389 q971,421 q990,419 q971,447 q990,447 Y1070,389 Y1084,388 Y1070,419 m1035,430 Y1070,450 q976,505 q997,507 q1019,510"],
["Repair Tools & Equipment",[1112,145,1328,690],"X1158,368 X1263,349 X1301,345 o1190,374 I1231,360 T1248,410 o1217,412 o1291,407 I1151,453 I1190,452 I1221,455 I1259,457 B1163,485 T1223,493 I1301,507 o1169,534 o1240,558 o1282,577"]],
zm:[[18,339,201,514],[246,370,391,468],[420,384,566,465],[588,408,756,476],[779,381,932,511],[956,372,1098,526],[1137,329,1315,593]],
type:{"P":["Phone repair","PR",180,["Screen replacement","Battery replacement","Charging port","Same day","90 day warranty"]],"B":["Tablet repair","TR",250,["Screen and glass","Battery replacement","Charging port","1 to 2 days","90 day warranty"]],"Y":["Board and parts repair","BR",220,["Micro-soldering","IC replacement","Water damage","2 to 3 days","30 day warranty"]],"X":["Microscope diagnostics","DG",75,["Board inspection","Fault report","Data check","Same day","Fee off repair"]],"o":["Repair station equipment","EQ",650,["Bench unit","Adjustable","ESD safe","220 V","1 year warranty"]],"T":["Multimeter","MM",140,["Voltage and current","Continuity","Digital screen","Battery","Probes included"]],"I":["Repair tool kit","TK",160,["Precision drivers","Tweezers and pry tools","Magnetic bits","Carry case","Phone and tablet"]],"m":["Diagnostic display","MN",750,["Test results","Live readings","Customer view","Wall mount","Bench use"]],"q":["Spare part","SPT",120,["Screen, battery or flex","Tested before fitting","Boxed","30 day warranty","Model matched"]]},
lab:{"P":["Display","Battery","Port","Turnaround","Warranty"],"B":["Display","Battery","Port","Turnaround","Warranty"],"Y":["Skill","Parts","Recovery","Turnaround","Warranty"],"X":["Check","Report","Data","Turnaround","Offer"],"o":["Type","Control","Safety","Power","Warranty"],"T":["Measures","Tests","Screen","Power","Includes"],"I":["Drivers","Tools","Bits","Case","Use"],"m":["Shows","Data","Audience","Mounting","Use"],"q":["Part","Quality","Packing","Warranty","Fit"]}};
window.repairRoom=(...a)=>show(REP,...a);
window.cctvRoom=(...a)=>show(CCTV,...a);
window.doorRoom=(...a)=>show(DOOR,...a);
})();
