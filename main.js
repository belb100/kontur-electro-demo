"use strict";
const $ = s => document.querySelector(s);
const all = s => document.querySelectorAll(s);
const d = DATA;
const idx = i => String(i + 1).padStart(2, "0");
const repeat = (n, fn) => Array.from({length:n}, (_,i) => fn(i)).join("");
const esc = s => String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;");
const fill = s => esc(s.replaceAll("{experience}",d.experience).replaceAll("{hours}",d.hours));
const icons = {
  arrow:'<path d="M5 19 19 5M6 5h13v13"/>',
  phone:'<path d="M6 3H4a2 2 0 0 0-2 2c1 9 8 16 17 17a2 2 0 0 0 2-2v-3l-5-2-2 2a16 16 0 0 1-7-7l2-2-2-5Z"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V3H3v13h2"/>',
  Telegram:'<path fill="currentColor" stroke="none" d="M2 11 21 3q2-.7 1.4 2L19 20q-.4 2-2 1l-6-4.6 7-8q.6-.9-.5-.3L8 15l-6-2q-2-1 0-2"/>',
  WhatsApp:'<path d="M4 17a10 10 0 1 1 3 3l-5 2Z"/><path fill="currentColor" stroke="none" d="M8 6.7q1-.5 1.6.4l1 2.4-1.1 1.6q1.2 2.3 3.8 3.3l1.4-1.5 2.7 1.3q.7 2.7-2.7 3-4-.4-7-5-2-3.3.3-5.5"/>',
  MAX:'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M2 12a10 10 0 1 1 5 8.7L3 22ZM7 12l.7 5 1.9-.6A5 5 0 1 0 7 12"/>',
  award:'<circle cx="12" cy="9" r="7"/><path d="M8 15 6 22l6-3 6 3-2-7M9 9l2 2 4-4"/>',
  team:'<circle cx="9" cy="8" r="4"/><path d="M2 21v-2a7 5 0 0 1 14 0v2M16 4a4 4 0 0 1 0 8m2 3q4 1 4 6"/>',
  doc:'<path d="M5 2h10l4 4v16H5ZM14 2v5h5M9 11h6m-6 4h6m-6 3h3"/>',
  clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'
};
const icon = key => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[key]}</svg>`;
const logo = `<svg viewBox="0 0 46 44" fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true"><path d="M3 42V3h16L10 15v27M17 42V19L30 3h10L24 22l17 19H30L17 26"/></svg>`;
const cross = (x,y) => `<path d="M${x-6} ${y}h12m-6-6v12" stroke="#828991"/>`;

function panel(){
  const screw = (x,y,r=3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#101419"/><path d="M${x-r*.65} ${y+r*.65}l${r*1.3} -${r*1.3}"/>`;
  const breaker = (i,row) => {
    const active = (row===0 && i<3) || (row===1 && i===4) || (row===2 && i===9);
    return `<g transform="translate(${i*22} 0)">
      <path d="M0 0l-20-18H1L21 0Z" fill="#343a41"/>
      <path d="M0 0l-20-18v76L0 76Z" fill="#15191e"/>
      <rect width="21" height="76" rx="1" fill="url(#metal)"/>
      ${screw(10,7,3.8)}${screw(10,69,3.8)}
      <path d="M0 14h21M0 61h21M0 19h21M0 56h21M3 23h10m-10 3h6m2 0h4"/>
      <rect x="5" y="30" width="11" height="19" fill="#0b0e11"/>
      <path d="M4 42v-9h13v9Z" fill="#17191c"/>
      <path d="M4 33l5 4h13l-5-4Z" fill="${active?'#ffcd81':'#737a82'}"/>
      <path d="M9 37h13v7H9Z" fill="${active?'#e79b38':'#333940'}" stroke="${active?'#ffb456':'#b0b6bc'}"/>
      <path d="M3 52h15" stroke="${active?'#ffb456':'#adb4b9'}" stroke-width="1.6"/>
    </g>`;
  };
  const bank = row => `<g transform="translate(0 ${55+row*110})">
    <g stroke-width="1.35" fill="none">${repeat(12,i=>{
      const x=18+22*i;
      return `<path stroke="${(i+row)%4===0?'#f0a744':'#808994'}" d="M${x} 3v-16q0-7 ${i<6?-7:7}-7H${i<6?-12-i*2:300+i*2} M${x} 51v24q0 7 ${i<6?-7:7} 7H${i<6?-14-i*2:300+i*2}" transform="translate(0 ${i%5*2})"/>`;
    })}</g>
    <path d="M-18 17h325v32H-18Z" fill="#333941"/><path d="M-18 21h325M-18 45h325"/>
    ${screw(-10,33)}${screw(298,33)}
    <g transform="translate(26 8)">${repeat(12,i=>breaker(i,row))}</g>
  </g>`;
  return `<svg class="panel" viewBox="0 0 640 600" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#a2aab2" stroke-width=".85" stroke-linejoin="round">
    <defs>
      <linearGradient id="metal" x2="1" y2=".3"><stop stop-color="#40474f"/><stop offset="1" stop-color="#242a31"/></linearGradient>
      <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 5 5 0" stroke="#555f68" stroke-width=".6"/></pattern>
    </defs>
    <g opacity=".46" stroke-dasharray="5 6"><path d="M25 175 504 2M90 599 617 409M42 468 595 268M132 60v490M534 22v483M198 103v485M66 98l520 312M65 483l182 109"/></g>
    <g stroke="#69727c"><path d="M107 137v388m-9-388h30m-30 388h30m-26 5 10-10m-10-378 10-10M202 579l335-121m-335 109v21m335-139v20m-340 115 10-10m325-111 10-10"/></g>
    <g transform="matrix(.94 -.34 0 1 132 137)">
      <path d="M0 0h360v388H0Z" fill="#171c22"/>
      <path d="M0 0h360l68 64H68Z" fill="#2b3138"/>
      <path d="M0 0h360l68 64H68Z" fill="url(#hatch)"/>
      <path d="M0 0l68 64v388L0 388Z" fill="#191e24"/>
      <path d="M8 8v377l51 48V56ZM15 15v364l38 36V52M8 8h349l50 47H58"/>
      ${repeat(9,i=>`<path d="M24 ${58+i*5}l19 18m-19 220 19 18" stroke="#69727c"/>`)}
      <g transform="translate(68 64)">
        <rect width="360" height="388" fill="#11151a"/>
        <path d="M10 10h340v368H10Z" fill="#20252b"/>
        <path d="M10 378V10h340l-21 20H30v328Z" fill="#101419"/>
        <path d="M30 30h300v328H30Z" fill="#15191e" stroke="#606972"/>
        ${repeat(8,i=>`<path stroke="${i===2||i===6?'#eb9f40':'#616b77'}" stroke-width="1.5" d="M${19+i*3} 354V${42+i*3}q0-15 15-15h${275-i*6}q14 0 14 14v${308-i*3}"/>`)}
        <g transform="translate(40 -3)">${repeat(3,bank)}</g>
        <g transform="translate(71 357)"><rect width="214" height="13" fill="#252930" stroke="#de9d4c"/>${repeat(18,i=>screw(8+i*11.6,6.5))}</g>
        <path d="M0 0h360v388H0ZM6 6h348v376H6Z" fill-rule="evenodd" fill="#343940" stroke="#cdd1d4"/>
        ${screw(12,12)}${screw(348,12)}${screw(12,376)}${screw(348,376)}
      </g>
    </g>
    <g stroke="#dca258"><path d="M286 210 162 86H36M473 264l92-92h54M430 416l109 109h78"/>
    ${[[286,210],[473,264],[430,416]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6"/><circle cx="${x}" cy="${y}" r="2" fill="#ffb053"/>`).join("")}</g>
    <g stroke="none" fill="#e7ac61" font-size="12" font-family="JetBrains Mono,monospace">
      <text x="36" y="76">QF / 01</text><text x="618" y="162" text-anchor="end">QF / 02</text><text x="617" y="515" text-anchor="end">PE</text>
      <g fill="#919aa5"><text transform="translate(97 343) rotate(-90)">540</text><text transform="translate(364 535) rotate(-20)">450</text></g>
    </g>
    ${cross(27,30)}${cross(612,30)}${cross(27,570)}${cross(612,570)}
  </svg>`;
}

function plan(office){
  const light=(x,y)=>`<g transform="translate(${x} ${y})" stroke="#e9a850"><circle r="8"/><path d="M-6-6 6 6M-6 6 6-6"/></g>`;
  return `<svg viewBox="0 0 400 260" stroke="#a2aab2" fill="none">
    <path d="M30 22h340M30 12v23m340-23v23M15 40v180m-7-180h15M8 220h15M30 238h340m-340-9v17m340-17v17" opacity=".55"/>
    <path stroke-width="5" d="M168 220H30V40h340v180H202${office?'M261 40v74m0 32v74M261 130h109':'M149 40v96m0 30v54M244 40v96m0 30v54M149 108h95M30 173h75'}"/>
    <path d="M168 220v-34a34 34 0 0 1 34 34M50 36h70v8H50Zm230 0h60v8h-60Z"/>
    ${office?repeat(6,i=>`<g transform="translate(${60+i%3*70} ${64+Math.floor(i/3)*85})"><rect width="30" height="46"/><path d="M0 23h30m-36-17h6v12h-6Zm36 23h6v12h-6Z"/></g>`):'<path d="M40 53h55v78H40Zm4 4h20v14H44Zm24 0h22v14H68ZM355 60v106h-25V60Zm-25 34h25m-25 34h25M159 51h75v20h-75Z"/>'}
    <path stroke="#e9a850" stroke-dasharray="4 3" d="${office?'M215 214V85H75v85h140M145 85v85M215 85h100v85H215':'M216 214V80H115v109h181V90h-80M115 189H70'}"/>
    ${(office?[[75,85],[145,85],[215,85],[75,170],[145,170],[215,170],[315,85],[315,170]]:[[115,80],[216,80],[70,189],[296,90],[296,189],[216,189]]).map(v=>light(...v)).join("")}
    <rect x="208" y="209" width="16" height="7" fill="#e9a850"/>
  </svg>`;
}
function artwork(item){
  const drawing=item.drawing && item.drawing!=="panel"?plan(item.drawing==="office"):panel();
  return item.image ? `<img src="${esc(item.image)}" alt="${esc(item.title)}"><template>${drawing}</template>` : drawing;
}
all(".brand").forEach(a=>a.innerHTML=logo+esc(d.name));
$("#menu").innerHTML=Object.entries(d.nav).map(([id,title])=>`<a href="#${id}">${esc(title)}</a>`).join("")+'<button class="btn primary" data-request>Вызвать мастера</button>';
all("[data-phone]").forEach(a=>{a.href="tel:"+d.number;a.textContent=d.phone});
$("#location").textContent=d.location;
$("#headline").innerHTML=d.hero.title.map(esc).join("<br>")+'<span>.</span>';
$("#subtitle").textContent=d.hero.subtitle;
$("#badges").innerHTML=d.badges.map(b=>`<li>${fill(b)}</li>`).join("");
$("#drawing").innerHTML=artwork(d.hero);
const link=(url,title,key)=>`<a class="btn" target="_blank" rel="noopener" href="${esc(url)}">${icon(key)}${title}</a>`;
all(".actions").forEach((el,i)=>{
  el.innerHTML=(i?"":`<a class="btn primary" href="tel:${d.number}">${icon("phone")}Позвонить</a>`)+
    link(d.telegram,"Telegram","Telegram")+link(d.whatsapp,"WhatsApp","WhatsApp")+
    (d.maxUrl?link(d.maxUrl,"MAX","MAX"):`<button class="btn max">${icon("MAX")}MAX</button>`);
});
$("#facts").innerHTML=d.facts.map(([key,title,desc])=>`<div>${icon(key)}<div><strong>${fill(title)}</strong><small>${fill(desc)}</small></div></div>`).join("");
$("#catalog").innerHTML=d.services.map(([title,text,price],i)=>`<article>
  <span class="index">${idx(i)}</span><div><h3>${esc(title)}</h3><p>${esc(text)}</p></div>
  <small>${esc(price)}</small><button data-request="${i}" class="calc">Рассчитать ${icon("arrow")}</button></article>`).join("");
$("#businessTitle").textContent=d.business.title;
$("#businessText").textContent=d.business.text;
$("#businessBtn").dataset.request=d.business.service;
$("#businessBtn").insertAdjacentHTML("beforeend",icon("arrow"));
$("#cards").innerHTML=d.projects.map((p,i)=>`<article><div class="art">${artwork(p)}</div><small>${idx(i)} / ${esc(p.type)}</small><h3>${esc(p.title)}</h3></article>`).join("");
all("img").forEach(img=>{
  const fallback=()=>{if(img.isConnected)img.replaceWith(img.nextElementSibling.content.cloneNode(true))};
  img.onerror=fallback;
  if(img.complete&&!img.naturalWidth)fallback();
});
$("#steps").innerHTML=d.steps.map(([title,text],i)=>`<article><span class="index">/ ${idx(i)}</span><h3>${esc(title)}</h3><p>${esc(text)}</p></article>`).join("");
$("#hours").textContent=d.days+" · "+d.hours;
$("#area").textContent=d.area;
$("#status").textContent=d.status;
$(".copy").innerHTML=icon("copy");

const menu=$("#menu"),burger=$(".burger"),dialog=$("dialog"),form=$("form"),ready=$("#ready");
function toggleMenu(open){
  menu.classList.toggle("open",open);
  burger.setAttribute("aria-expanded",String(open));
}
burger.onclick=()=>toggleMenu(!menu.classList.contains("open"));
document.addEventListener("click",e=>{if(!burger.contains(e.target))toggleMenu(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape")toggleMenu(false)});
let timer;
function toast(text){
  const el=$("#toast");
  (dialog.open?dialog:document.body).append(el);
  el.textContent=text;
  el.classList.add("show");
  clearTimeout(timer);
  timer=setTimeout(()=>el.classList.remove("show"),2600);
}
async function copy(value,message){
  try{
    await navigator.clipboard.writeText(value);
  }catch{
    const temp=document.createElement("textarea");
    temp.value=value;
    temp.style.cssText="position:fixed;top:0;opacity:0";
    (dialog.open?dialog:document.body).append(temp);
    temp.select();
    let ok=false;
    try{ok=document.execCommand("copy")}catch{}
    temp.remove();
    if(!ok){window.prompt("Скопируйте вручную",value);return}
  }
  toast(message);
}
$(".copy").onclick=()=>copy(d.number,"Номер скопирован");
const copyMax=()=>copy(d.number,"Номер скопирован для MAX");
all(".max").forEach(btn=>btn.onclick=copyMax);
const fields=form.elements;
fields.service.add(new Option("Консультация и оценка",""));
d.services.forEach(([title])=>fields.service.add(new Option(title,title)));
function edit(){
  ready.hidden=true;
  form.hidden=false;
  $("form .hint").textContent="Проверьте текст на следующем шаге и отправьте его в мессенджере.";
}
all("[data-request]").forEach(btn=>btn.onclick=()=>{
  fields.service.value=d.services[btn.dataset.request]?.[0]||"";
  edit();
  dialog.showModal();
});
$(".close").onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog){
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
}};
$("#back").onclick=edit;
fields.phone.oninput=()=>fields.phone.setCustomValidity("");
form.onsubmit=e=>{
  e.preventDefault();
  const phone=fields.phone.value.trim();
  if(!/^[+\d()\s-]+$/.test(phone)||!/^([78]?\d{10})$/.test(phone.replace(/\D/g,""))){
    fields.phone.setCustomValidity("Укажите телефон с кодом города или оператора, например +7 999 123-45-67");
    fields.phone.reportValidity();
    return;
  }
  const msg=`Здравствуйте! Нужна помощь электрика.\n${fields.service.value||"Консультация и оценка"}\n${fields.client.value.trim()}, ${phone}`;
  const channel=fields.channel.value;
  form.hidden=true;
  ready.hidden=false;
  $("#ready textarea").value=msg;
  $("#copyText").onclick=()=>copy(msg,"Текст заявки скопирован");
  const send=$("#send"),max=channel==="MAX";
  send.onclick=null;
  send.textContent="Открыть "+channel;
  $("#ready .hint").textContent=max?"Скопируйте текст и вставьте его в чат MAX.":"Если текст не появится в чате, скопируйте его вручную. Нажмите «Отправить» в "+channel+".";
  if(max&&!d.maxUrl){
    $("#ready .hint").textContent="Найдите нас в MAX по номеру "+d.number+", затем скопируйте текст заявки и отправьте в чат.";
    send.textContent="Скопировать номер для MAX";
    send.removeAttribute("href");
    send.tabIndex=0;
    send.setAttribute("role","button");
    send.onclick=copyMax;
  }else{
    send.removeAttribute("role");
    send.href=max?d.maxUrl:(channel==="Telegram"?d.telegram:d.whatsapp)+"?text="+encodeURIComponent(msg);
  }
  $("#copyText").focus();
};
$("#send").onkeydown=e=>{
  if(!e.currentTarget.hasAttribute("href")&&["Enter"," "].includes(e.key)){e.preventDefault();copyMax()}
};
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("seen");
      observer.unobserve(entry.target);
    }
  }));
  all("article,.business").forEach(el=>observer.observe(el));
}
