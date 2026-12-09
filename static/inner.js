/* Topform inner pages: /services (list, like the reference) and /services/<slug> (one service). Generated from home-9 shared code. */
(async()=>{
const DEF=window.DEFAULTS;let SV=window.__SV||null;if(!SV){SV={};try{const r=await fetch("/api/content",{cache:"no-store"});if(r.ok)SV=await r.json()}catch(e){}}
const C=(o=>{const dm=t=>(DEF.services.find(x=>String(x.title).trim().toLowerCase()===String(t).trim().toLowerCase())||{});(o.services||[]).forEach(s=>{["more","head","blurb"].forEach(k=>{if(s[k]===undefined&&dm(s.title)[k])s[k]=dm(s.title)[k]})});return o})({...DEF,...SV,text:{...DEF.text,...(SV.text||{})},blocks:{...DEF.blocks,...(SV.blocks||{})},spage:{...DEF.spage,...(SV.spage||{})},cfab:{...DEF.cfab,...(SV.cfab||{})},cpage:{...DEF.cpage,...(SV.cpage||{})}});
const slug=t=>String(t||"").toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
const esc=t=>String(t??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])),X=k=>esc(C.text[k]),tel=k=>"tel:"+String(C.text[k]||"").replace(/[^\d+]/g,""),
isV=u=>/\.(mp4|webm)(\?|$)/i.test(u||"");
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const HOME="/home-9",S=C.services,N=S.length,SP=C.spage,yr=new Date().getFullYear(),wa="https://wa.me/"+String(C.text.whatsapp).replace(/\D/g,"");
$("#hl").src=C.logo;const ic=document.querySelector('link[rel=icon]');if(C.icon)ic.href=C.icon;
document.body.classList.add("rd");
// ---- floating Contact us button + flyout ----
(()=>{const CF=C.cfab||{},num=String(C.text.whatsapp||"").replace(/\D/g,""),wl=(CF.consult_link||"").trim()||`https://wa.me/${num}?text=${encodeURIComponent(CF.consult_msg||"")}`;
 const ico={demo:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17M9 15l2.2 2.2L15.5 13"/></svg>',
  wa:'<svg class="w" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>',
  quote:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3.5h7l4.5 4.5V19a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5z"/><path d="M14 3.5V8h4.5M9 12.5h6M9 16h4"/></svg>',
  head:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="3" y="12.5" width="4" height="6.5" rx="1.6"/><rect x="17" y="12.5" width="4" height="6.5" rx="1.6"/><path d="M19 19c0 1.7-1.8 2.5-4.5 2.5H13"/></svg>'};
 const it=[{l:CF.demo_label,n:CF.demo_note,h:CF.demo_link||"/contact?topic=demo",i:ico.demo},{l:CF.consult_label,n:CF.consult_note,h:wl,i:ico.wa,x:1},{l:CF.quote_label,n:CF.quote_note,h:CF.quote_link||"/contact?topic=quote",i:ico.quote}];
 const box=$("#cu");if(!box)return;
 box.innerHTML=`<div class="cu-fly" id="cufly" role="menu" aria-hidden="true">${it.map((x,k)=>`<a role="menuitem" class="cu-it" style="--k:${2-k}" href="${esc(x.h)}"${x.x?' target="_blank" rel="noopener"':""}><span class="cu-ic">${x.i}</span><span class="cu-tx"><b>${esc(x.l)}</b><small>${esc(x.n)}</small></span></a>`).join("")}</div><button class="cu-btn" id="cub" type="button" aria-expanded="false" aria-controls="cufly"><span class="cu-ring"></span>${ico.head}<span>${esc(CF.button_label||"Contact us")}</span></button>`;
 const set=o=>{box.classList.toggle("on",o);$("#cub").setAttribute("aria-expanded",String(o));$("#cufly").setAttribute("aria-hidden",String(!o))};
 $("#cub").addEventListener("click",e=>{e.stopPropagation();set(!box.classList.contains("on"))});
 document.addEventListener("click",e=>{if(!e.target.closest("#cu"))set(false)});
 addEventListener("keydown",e=>{if(e.key==="Escape")set(false)});
 $("#cufly").addEventListener("click",()=>setTimeout(()=>set(false),180));
})();


const svcMenu=`<div class="dd"><a href="/services" id="svb" aria-haspopup="true" aria-expanded="false">Services</a><div class="mm"><div class="mmi"><ul style="--r:${Math.ceil(S.length/2)}">${S.map(s=>`<li><a href="/services/${slug(s.title)}"><span class="th"><img class="${s.inv?"inv":""}" src="${esc(s.img)}" alt=""></span><span>${esc(s.title)}</span></a></li>`).join("")}</ul><a class="mall" href="/services">View all services<i>→</i></a></div></div></div>`;
// nav (Services shows a two-column dropdown; the others go to the matching part of the home page)
$("#nv").innerHTML=`<a href="${HOME}#top">Home</a>${svcMenu}<a href="${HOME}#about">About</a><a href="${HOME}#why">Why us</a><a href="${HOME}#branches">Branches</a><a href="/contact">${X("get_in_touch")}</a>`;
$(".logo").href=HOME;
// header + menu
const hd=$("#hd"),nv=$("#nv"),bg=$("#bg");
const onS=()=>hd.classList.toggle("sc",scrollY>40);addEventListener("scroll",onS,{passive:true});onS();
bg.onclick=()=>{const o=nv.classList.toggle("open");bg.setAttribute("aria-expanded",o)};
nv.addEventListener("click",e=>{const a=e.target.closest("a");if(a&&!(a.id==="svb"&&matchMedia("(max-width:1060px)").matches)){nv.classList.remove("open");bg.setAttribute("aria-expanded","false")}});

const placeMM=()=>{const mm=$(".mm"),a=$("#svb");if(!mm||!a||innerWidth<=1060)return;mm.style.top=(a.getBoundingClientRect().bottom-hd.getBoundingClientRect().top-1)+"px"};
const ddEl=$(".dd");if(ddEl){["mouseenter","focusin"].forEach(ev=>ddEl.addEventListener(ev,placeMM));addEventListener("resize",placeMM);addEventListener("scroll",placeMM,{passive:true});placeMM()}

// ---------- shared builders ----------
const media=(u,s)=>u?(isV(u)?`<video src="${esc(u)}" autoplay muted loop playsinline></video>`:`<img src="${esc(u)}" alt="${esc(s&&s.title||"")}" loading="lazy">`):`<img class="ico ${s&&s.inv?"inv":""}" src="${esc(s&&s.img||"/img/shield.png")}" alt="">`;
const pageImg=s=>s.pimg||s.bg||"";
const md=t=>{const E=x=>esc(x).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");let h="",ul=0;String(t||"").split(/\r?\n/).forEach(l=>{l=l.trim();if(!l)return;if(l.startsWith("- ")){if(!ul){h+="<ul>";ul=1}h+="<li>"+E(l.slice(2))+"</li>";return}if(ul){h+="</ul>";ul=0}h+=l.startsWith("## ")?"<h3>"+E(l.slice(3))+"</h3>":"<p>"+E(l)+"</p>"});if(ul)h+="</ul>";return h};
const banner=(title,crumbs)=>`<section class="sv-ban"><div class="wrap"><h1 class="rv">${esc(title)}</h1></div><div class="orb2" aria-hidden="true">${isV(SP.banner_img)?`<video src="${esc(SP.banner_img)}" autoplay muted loop playsinline></video>`:`<img src="${esc(SP.banner_img||"/img/shield.png")}" alt="">`}</div></section><nav class="sv-crumb" aria-label="Breadcrumb">${crumbs.map((c,i)=>i<crumbs.length-1?`<a href="${c[1]}">${esc(c[0])}</a><span>/</span>`:`<b>${esc(c[0])}</b>`).join("")}</nav>`;
const formHtml=(subject)=>`<form class="fm" id="fm"><label>Name*<input name="Name" required autocomplete="name"></label><label>Mobile<input name="Mobile" type="tel" autocomplete="tel"></label><label>Email*<input name="Email" type="email" required autocomplete="email"></label><label>Device type<select name="Device"><option value="">Select</option><option>CCTV</option><option>Door access</option><option>PABX</option><option>Software</option><option>Other</option></select></label><label class="w">Subject<input name="Subject" value="${esc(subject||"")}"></label><label class="w">Description<textarea name="Description" rows="3"></textarea></label><button>Send enquiry</button><small role="status"></small></form>`;
const footer=()=>`<div class="ft"><div class="fl2 cut-tr rv l"><img src="${esc(C.logo)}" alt="Topform Technologies"><h4>${X("office_label")}</h4><address style="font-style:normal">${X("office")}</address><a class="ph" href="${tel("phone1")}">${X("phone1")}</a><a class="ph" href="${tel("phone2")}">${X("phone2")}</a>
 <form class="sf" id="sf"><input name="First Name" placeholder="First Name" aria-label="First Name" autocomplete="given-name"><input name="Last Name" placeholder="Last Name" aria-label="Last Name" autocomplete="family-name"><input name="Email" type="email" required placeholder="Email" aria-label="Email" autocomplete="email"><input name="Company" placeholder="Company" aria-label="Company" autocomplete="organization"><button class="btn2">Subscribe</button><small role="status"></small></form></div>
 <div class="fr2 cut-tl rv r" style="--d:.1s"><div class="fc"><div><b>Company</b><a href="${HOME}#about">About</a><a href="/services">Services</a><a href="${HOME}#why">Why us</a><a href="${HOME}#branches">Branches</a></div>
 <div><b>Services</b>${S.slice(0,9).map(s=>`<a href="/services/${slug(s.title)}">${esc(s.title)}</a>`).join("")}</div>
 <div><b>Get in touch</b><a href="mailto:${esc(C.text.email1)}">${X("email1")}</a><a href="mailto:${esc(C.text.email2)}">${X("email2")}</a><a href="${tel("phone2")}">${X("phone2")}</a><a href="${tel("phone1")}">${X("phone1")}</a></div>
 <div><b>Quick links</b><a href="/contact?topic=quote">Request a quote</a><a href="${wa}" target="_blank" rel="noopener">WhatsApp us</a></div></div>
 <div class="cp"><span>© ${yr} ${X("footer")}</span><span>Secure · Connect · Power</span></div></div></div>`;
$("#ft").innerHTML=footer();

// ---------- the two pages ----------
const page=document.body.dataset.page;
const demo=()=>`<section id="contact"><div class="ct"><div class="dev rv l" aria-hidden="true"><div class="scr" style="background-image:url('${esc(SP.demo_img||"/img/video-poster.jpg")}')"></div></div>
 <div class="rv" style="--d:.1s"><h2 class="h2">${esc(SP.demo_title)}</h2><p class="lead">${X("contact_sub")}</p>
 <div class="ci"><div><small>${X("office_label")}</small>${X("office")}</div><div><small>${X("call_label")}</small><a href="${tel("phone1")}">${X("phone1")}</a> &nbsp;·&nbsp; <a href="${tel("phone2")}">${X("phone2")}</a></div><div><small>${X("email_label")}</small><a href="mailto:${esc(C.text.email1)}">${X("email1")}</a><br><a href="mailto:${esc(C.text.email2)}">${X("email2")}</a></div></div></div>
 <div class="rv r" style="--d:.2s">${formHtml("")}</div></div></section>`;

if(page==="services"){
 document.title=(C.text.svc_title?C.text.svc_title+" | ":"")+"Our Services | Topform Technologies";
 const hasVid=SP.video;
 $("#top").innerHTML=`${banner(SP.banner_title,[["Home",HOME],[SP.crumb||"Our Services","/services"]])}
 <section class="sv-hero"><div class="sv-himg" style="${isV(SP.hero_img)?"":`background-image:url('${esc(SP.hero_img)}')`}">${isV(SP.hero_img)?`<video src="${esc(SP.hero_img)}" autoplay muted loop playsinline></video>`:""}<h2 class="rv l">${esc(SP.hero_title)}</h2></div>
  <div class="sv-hcard rv r"><h3>${esc(SP.card_title)}</h3><p>${esc(SP.card_text)}</p><a class="btn2" href="#contact">${esc(SP.card_btn)}</a></div></section>
 <section class="sv-vt"><div class="vg2"><div class="sh rv l"><div class="vb cut-tr" id="vb"><img src="${esc(SP.video_poster||"/img/video-poster.jpg")}" alt="">${hasVid?`<button class="pl" id="plb" aria-label="Play video"></button>`:""}</div></div>
  <div class="sv-vtx cut-tl rv r" style="--d:.12s"><p>${esc(SP.video_text)}</p><small>${esc(SP.video_note)}</small></div></div></section>
 <section class="sv-list">${S.map((s,i)=>`<article class="sv-row${i%2?" rev":""}" id="${slug(s.title)}"><div class="sv-txt rv ${i%2?"r":"l"}"><div class="lb">${esc(s.title)}</div><h2>${esc(s.head||s.title)}</h2><p>${esc(s.blurb||s.desc)}</p><a class="btn2" href="/services/${slug(s.title)}">${esc(SP.learn_btn)}</a></div><a class="sv-imgw rv ${i%2?"l":"r"}" href="/services/${slug(s.title)}" aria-label="${esc(s.title)}" tabindex="-1"><div class="sv-img ${i%2?"cut-tl":"cut-tr"}">${media(pageImg(s),s)}</div></a></article>`).join("")}</section>
 ${demo()}`;
 const pl=$("#plb");if(pl)pl.addEventListener("click",()=>{const v=SP.video;$("#vb").innerHTML=isV(v)?`<video src="${esc(v)}" controls autoplay playsinline></video>`:`<iframe src="${esc(v)}" allow="autoplay;fullscreen" allowfullscreen></iframe>`});
}else if(page==="contact"){
 const CP=C.cpage;document.title=CP.meta_title||"Contact Us | Topform Technologies";
 const ln=t=>String(t||"").split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 const topics=ln(CP.topics),codes=ln(CP.codes).map(l=>{const m=l.split(/\s+/);return{c:m[0],d:m.slice(1).join(" ")||m[0]}});
 const on=k=>CP[k]!==false&&CP[k]!=="false",field=(l,inner,req)=>`<label><span>${esc(l)}${req?"<i>*</i>":""}</span>${inner}</label>`;
 const waNum=String(C.text.whatsapp||"").replace(/\D/g,""),CFB=C.cfab||{},wlink=(CFB.consult_link||"").trim()||`https://wa.me/${waNum}?text=${encodeURIComponent(CFB.consult_msg||"")}`;
 const sv=(p)=>`<svg viewBox="0 0 24 24" fill="none" stroke="#0a7fc2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
 const IC={call:sv('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),mail:sv('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.5 7.5l8.5 6 8.5-6"/>'),chat:sv('<path d="M4 5h16v11H9l-5 4z"/><path d="M8.5 9.5h7M8.5 12.5h4"/>'),pin:sv('<path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>')};
 const card=(ic,t,body)=>`<div class="cn-c cut-tr rv"><span class="cn-ci">${ic}</span><h3>${esc(t)}</h3>${body}</div>`;
 $("#top").innerHTML=`<section class="cn-hero"><div class="cn-bg" style="${isV(CP.hero_img)?"":`background-image:url('${esc(CP.hero_img)}')`}">${isV(CP.hero_img)?`<video src="${esc(CP.hero_img)}" autoplay muted loop playsinline></video>`:""}</div>
  <div class="cn-in"><div class="cn-left rv l"><h1>${esc(CP.hero_title)}</h1><ul class="cn-list">${ln(CP.hero_list).map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
  <div class="sh rv r" style="--d:.12s" id="form"><form class="cn-card cut-tl" id="cf"><h2>${esc(CP.card_title)}</h2><p>${esc(CP.card_text)}</p><div class="cn-f">
   <div class="cn-2">${field(CP.l_first,'<input name="first" required autocomplete="given-name">',1)}${field(CP.l_last,'<input name="last" required autocomplete="family-name">',1)}</div>
   ${on("show_company")?field(CP.l_company,'<input name="company" autocomplete="organization">'):""}
   ${field(CP.l_phone,`<span class="cn-ph"><select name="code" aria-label="Country code">${codes.map(c=>`<option value="${esc(c.d)}">${esc(c.c)} ${esc(c.d)}</option>`).join("")}</select><input name="phone" type="tel" required autocomplete="tel-national"></span>`,1)}
   ${field(CP.l_email,'<input name="email" type="email" required autocomplete="email">',1)}
   ${on("show_service")?field(CP.l_service,`<select name="service"><option value=""></option>${S.map(s=>`<option>${esc(s.title)}</option>`).join("")}<option>Other</option></select>`):""}
   ${on("show_topic")?field(CP.l_topic,`<select name="topic">${topics.map(t=>`<option>${esc(t)}</option>`).join("")}</select>`):""}
   ${on("show_msg")?field(CP.l_msg,'<textarea name="msg" rows="3"></textarea>'):""}
   <button class="cn-sub" type="submit">${esc(CP.submit)}</button><small role="status" aria-live="polite"></small></div></form></div></div></section>
 <section class="cn-info"><div class="cn-wrap"><h2 class="h2 rv">${esc(CP.info_title)}</h2><div class="cn-cards">
  ${card(IC.call,CP.info_call,`<p><a href="${tel("phone1")}">${X("phone1")}</a><br><a href="${tel("phone2")}">${X("phone2")}</a></p>`)}
  ${card(IC.mail,CP.info_email,`<p><a href="mailto:${esc(C.text.email1)}">${X("email1")}</a><br><a href="mailto:${esc(C.text.email2)}">${X("email2")}</a></p>`)}
  ${card(IC.chat,CP.info_chat,`<p><a class="btn2" href="${esc(wlink)}" target="_blank" rel="noopener">${esc(CP.info_chat_btn)}</a></p>`)}
  ${card(IC.pin,CP.info_visit,`<p>${X("office")}</p>`)}</div></div></section>
 <section class="cn-mapw"><div class="cn-wrap"><h2 class="h2 rv">${esc(CP.map_title)}</h2><div class="cn-tabs">${(C.branches||[]).map((b,i)=>`<button type="button" class="${i?"":"on"}" data-q="${esc(b.q)}">${esc(b.name)}</button>`).join("")}</div>
  <div class="cn-map cut-tl-br rv"><iframe title="Map" loading="lazy" src="https://www.google.com/maps?q=${encodeURIComponent(((C.branches||[])[0]||{}).q||"")}&output=embed"></iframe></div></div></section>`;
 $$(".cn-tabs button").forEach(b=>b.addEventListener("click",()=>{$$(".cn-tabs button").forEach(x=>x.classList.toggle("on",x===b));$(".cn-map iframe").src="https://www.google.com/maps?q="+encodeURIComponent(b.dataset.q)+"&output=embed"}));
 {const q=new URLSearchParams(location.search),tp=(q.get("topic")||"").toLowerCase(),sv2=q.get("service");
  const ts=$("#cf [name=topic]");if(ts&&tp){const key={demo:"demo",quote:"quote",consultancy:"consult",consult:"consult"}[tp]||tp,o=[...ts.options].find(x=>x.text.toLowerCase().includes(key));if(o)ts.value=o.value||o.text}
  const ss=$("#cf [name=service]");if(ss&&sv2){const o=[...ss.options].find(x=>slug(x.text)===sv2);if(o)ss.value=o.value||o.text}}
 $("#cf").addEventListener("submit",async e=>{e.preventDefault();const f=e.target,v=n=>(f.elements[n]?f.elements[n].value:"").trim(),m=f.querySelector("small");
  const d={Name:(v("first")+" "+v("last")).trim(),Mobile:(v("code")+" "+v("phone")).trim(),Email:v("email"),Device:v("service"),Subject:v("topic")||"Contact page",Description:[v("company")?"Company: "+v("company"):"",v("msg")].filter(Boolean).join("\n\n")};
  m.textContent="…";try{const r=await fetch("/api/contact",{method:"POST",body:JSON.stringify(d)});if(!r.ok)throw 0;f.reset();m.textContent=CP.thanks}catch(x){m.textContent=CP.error}});

}else{
 const slugNow=decodeURIComponent(location.pathname.replace(/\/+$/,"").split("/").pop()),i=S.findIndex(s=>slug(s.title)===slugNow);
 if(i<0){document.title="Service not found | Topform Technologies";$("#top").innerHTML=`${banner("Service not found",[["Home",HOME],["Our Services","/services"]])}<div class="sd-nf"><h2 class="h2">We couldn't find that service</h2><p>It may have been renamed. Browse everything we offer on the services page.</p><a class="btn2" href="/services">All services</a></div>`}
 else{const s=S[i];document.title=`${s.title} in Dubai | Topform Technologies`;const md_=document.querySelector('meta[name=description]');if(md_)md_.content=(s.blurb||s.desc||"").slice(0,300);
  $("#top").innerHTML=`${banner(s.title,[["Home",HOME],["Our Services","/services"],[s.title,"#"]])}
  <div class="sd-wrap"><article class="sd-main"><div class="sh rv"><div class="sd-img cut-tr">${media(pageImg(s),s)}</div></div>
   <h2 class="sd-h rv">${esc(s.head||s.title)}</h2><p class="sd-lead rv">${esc(s.blurb||s.desc)}</p>
   <div class="sd-body">${md(s.more)||`<p>${esc(s.desc)}</p>`}</div>
   <div class="sd-cta"><a class="btn2" href="#contact">Get a quote</a><a class="gh2" href="${tel("phone1")}">Call ${X("phone1")}</a><a class="gh2" href="/services">All services</a></div></article>
   <aside class="sd-side"><div class="sd-card rv r"><h3>Services List</h3><ul class="sd-list">${S.map((x,k)=>`<li><a href="/services/${slug(x.title)}" class="${k===i?"on":""}">${esc(x.title)}</a></li>`).join("")}</ul></div>
   <div class="sd-q cut-tl rv r" id="contact" style="--d:.1s"><h3>Request a quote</h3>${formHtml(s.title)}</div></aside></div>`;
 }
}
// ---- services side panel ----
const spData=[{t:"All services",d:C.text.svc_sub||"",pts:[],ov:1},...S.map((s,i)=>({t:s.title,d:s.desc,pts:Array.isArray(s.pts)?s.pts:[],blurb:s.blurb||"",slug:slug(s.title),bg:s.bg,img:s.img,inv:s.inv,i}))];
document.body.insertAdjacentHTML("beforeend",`<div class="spbk" aria-hidden="true"></div><aside class="sp" id="sp" aria-label="Our services" aria-hidden="true"><div class="spb"><button class="sx" id="sx" type="button" aria-label="Close services panel">×</button><div class="spi" id="spi"><ul class="spl" id="spl">${spData.map((x,k)=>`<li style="--k:${k}"><button type="button" data-k="${k}"><span class="th"><img class="${x.inv?"inv":""}" src="${x.ov?"/img/shield.png":esc(x.img)}" alt=""></span><span>${esc(x.t)}</span></button></li>`).join("")}</ul><div class="spd" id="spd" aria-live="polite"><div class="spmw"><div class="spm cut-tr" id="spm"></div></div><h3 id="sph"></h3><p class="sd" id="spdesc"></p><div class="mx" id="spmx"></div><ul class="spp" id="sppts"></ul><div class="spa" id="spact"></div></div></div></div></aside>`);
const spMd=t=>{const E=x=>esc(x).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");let h="",ul=0;String(t||"").split(/\r?\n/).forEach(l=>{l=l.trim();if(!l)return;if(l.startsWith("- ")){if(!ul){h+="<ul>";ul=1}h+="<li>"+E(l.slice(2))+"</li>";return}if(ul){h+="</ul>";ul=0}h+=l.startsWith("## ")?"<h4>"+E(l.slice(3))+"</h4>":"<p>"+E(l)+"</p>"});if(ul)h+="</ul>";return h};
const sp=$("#sp"),svb=$("#svb");let spCur=-1;
const spShow=(k,force)=>{if(k===spCur&&!force)return;spCur=k;const x=spData[k];
 $("#spm").innerHTML=x.ov?`<img class="mi ico" src="/img/shield.png" alt="">`:x.bg?(isV(x.bg)?`<video class="mi" src="${esc(x.bg)}" autoplay muted loop playsinline></video>`:`<img class="mi" src="${esc(x.bg)}" alt="">`):`<img class="mi ico ${x.inv?"inv":""}" src="${esc(x.img)}" alt="">`;
 $("#sph").textContent=x.t;$("#spdesc").textContent=x.ov?x.d:(x.blurb||x.d);$("#spmx").innerHTML="";$("#sppts").innerHTML=x.pts.map(p=>`<li>${esc(p)}</li>`).join("");$("#spd").scrollTop=0;
 $("#spact").innerHTML=x.ov?`<a class="btn2" href="#contact">Request a quote</a>`:`<a class="btn2" href="#contact" data-s="${esc(x.t)}">Get a quote</a><a class="gh" href="/services#${x.slug}">View in page</a>`;
 $$("#spl button").forEach(b=>b.classList.toggle("on",+b.dataset.k===k));
 if(!calm){const d=$("#spd"),m=$("#spm");d.classList.remove("fl");m.classList.remove("fl");void d.offsetWidth;d.classList.add("fl");m.classList.add("fl")}};
const spOpen=o=>{sp.classList.toggle("on",o);sp.setAttribute("aria-hidden",String(!o));document.body.classList.toggle("spo",o);
 if(o){nv.classList.remove("open");bg.setAttribute("aria-expanded","false");if(spCur<0)spShow(0);setTimeout(()=>{if(sp.classList.contains("on"))$("#sx").focus({preventScroll:true})},450)}};
svb.addEventListener("click",e=>{if(matchMedia("(max-width:1060px)").matches){e.preventDefault();svb.parentElement.classList.toggle("open");svb.setAttribute("aria-expanded",String(svb.parentElement.classList.contains("open")))}});
[nv,$(".logo")].forEach(el=>el&&el.addEventListener("click",e=>{const a=e.target.closest("a");if(a&&a!==svb&&sp.classList.contains("on"))spOpen(false)}));

$("#sx").addEventListener("click",()=>spOpen(false));
let sht;$$("#spl button").forEach(b=>{const k=+b.dataset.k;
 b.addEventListener("mouseenter",()=>{clearTimeout(sht);sht=setTimeout(()=>spShow(k),70)});
 b.addEventListener("mouseleave",()=>clearTimeout(sht));
 b.addEventListener("focus",()=>spShow(k));
 b.addEventListener("click",()=>{clearTimeout(sht);spShow(k,true);if(innerWidth<=860)$("#spi").scrollTo({top:0,behavior:"smooth"})})});
$("#spl").addEventListener("keydown",e=>{if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;e.preventDefault();const bs=$$("#spl button"),i=bs.indexOf(document.activeElement),n=e.key==="ArrowDown"?Math.min(bs.length-1,i+1):Math.max(0,i-1);bs[n].focus()});
$("#spact").addEventListener("click",e=>{const a=e.target.closest("a");if(!a)return;const f=$("#fm [name=Subject]");if(f&&a.dataset.s)f.value=a.dataset.s;spOpen(false)});
addEventListener("keydown",e=>{if(e.key==="Escape"&&sp.classList.contains("on"))spOpen(false)});

// ---------- forms ----------
const send=async(form,extra)=>{const m=form.querySelector("small"),d=Object.assign(Object.fromEntries(new FormData(form)),extra||{});try{const r=await fetch("/api/contact",{method:"POST",body:JSON.stringify(d)});if(!r.ok)throw await r.text();form.reset();return true}catch(x){return false}};
const fm=$("#fm");if(fm)fm.addEventListener("submit",async e=>{e.preventDefault();const m=fm.querySelector("small"),sub=fm.querySelector("[name=Subject]").value;m.textContent=(await send(fm))?"Thank you. We will contact you shortly.":"Could not send. Please call us.";const f=fm.querySelector("[name=Subject]");if(f)f.value=sub});
$("#sf").addEventListener("submit",async e=>{e.preventDefault();const m=e.target.querySelector("small");m.textContent=(await send(e.target,{Subject:"Newsletter subscription"}))?"Thank you for subscribing.":"Could not send. Please call us."});
// scroll reveal
$$(".sv-list .sv-row").forEach(r=>r.querySelectorAll(".rv").forEach((el,k)=>el.style.setProperty("--d",(k*.12)+"s")));
const rvo=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");rvo.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -6% 0px"});
$$(".rv").forEach(el=>calm?el.classList.add("in"):rvo.observe(el));
// open the matching service when arriving with /services#slug
if(location.hash.length>1){setTimeout(()=>{const t=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(t)t.scrollIntoView({behavior:"smooth",block:"center"})},350)}
})();
