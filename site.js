(()=>{
  const banner=document.getElementById("ck"),KEY="ms_ck_v2";
  let choice=null;try{choice=localStorage.getItem(KEY)}catch{}
  if(banner&&choice===null)banner.hidden=false;
  banner?.addEventListener("click",event=>{
    const value=event.target?.dataset?.c;if(value===undefined)return;
    const next=value==="1"?"analytics":"necessary";
    try{localStorage.setItem(KEY,next)}catch{}
    banner.hidden=true;
  });
})();

/* Optional support-bot URL is configured on the server; the bot token is never exposed to the site. */
(()=>{
  const links=[...document.querySelectorAll("[data-support-link]")];if(!links.length)return;
  const endpoint="https://mediasave.duckdns.org:25542/support/link";
  fetch(endpoint,{cache:"no-store",mode:"cors",signal:AbortSignal.timeout(4500)})
    .then(response=>response.ok?response.json():null)
    .then(data=>{
      const url=String(data?.url||"");
      if(!/^https:\/\/t\.me\/[A-Za-z0-9_]{5,32}$/.test(url))return;
      links.forEach(link=>{link.href=url;link.setAttribute("aria-label","Открыть службу поддержки MediaSave")});
    }).catch(()=>{});
})();

/* Downloads no longer require a Telegram login on the website. Account login remains inside the desktop app. */
(()=>{
  const links=[...document.querySelectorAll('a[href$="MediaSave-Setup.exe"]')];if(!links.length)return;
  const exe=links[0].href;let dialog=null;
  const el=(tag,props={},...children)=>{const node=document.createElement(tag);Object.assign(node,props);for(const child of children)if(child)node.append(child);return node};
  const link=(href,label)=>el("a",{href,target:"_blank",rel:"noopener noreferrer",textContent:label});
  const close=()=>{dialog?.remove();dialog=null};
  const open=()=>{
    close();
    const terms=el("input",{type:"checkbox",id:"dl-terms"});
    const privacy=el("input",{type:"checkbox",id:"dl-privacy"});
    const status=el("p",{id:"dl-msg",role:"status",textContent:"Подтвердите ознакомление с документами, чтобы скачать установщик."});
    const go=el("button",{type:"button",className:"button primary",disabled:true,textContent:"Скачать MediaSave ↓"});
    const sync=()=>go.disabled=!(terms.checked&&privacy.checked);
    terms.addEventListener("change",sync);privacy.addEventListener("change",sync);
    go.addEventListener("click",()=>{
      if(!(terms.checked&&privacy.checked))return;
      try{localStorage.setItem("ms_download_consent_v1",new Date().toISOString())}catch{}
      status.textContent="Скачивание установщика началось. Вход в Telegram на сайте не требуется — войдите в аккаунте уже внутри приложения.";
      go.disabled=true;go.textContent="Открываю загрузку…";
      window.location.assign(exe);
      setTimeout(close,900);
    });
    const row=(control,...content)=>el("label",{className:"dl-row"},control,el("span",{},...content));
    const card=el("div",{className:"glass",id:"dl-card"},el("div",{className:"dl-mark",textContent:"M"}),el("h3",{textContent:"Скачать MediaSave"}),el("p",{className:"dl-intro",textContent:"Остался один шаг — подтвердите, что ознакомились с документами."}),
      row(terms,"Принимаю ",link("offer.html","публичную оферту")," и ",link("terms.html","условия использования")),
      row(privacy,"Ознакомился(ась) с ",link("privacy.html","политикой конфиденциальности")),go,status,
      el("button",{type:"button",className:"button secondary",textContent:"Закрыть",onclick:close}));
    dialog=el("div",{id:"dl",role:"dialog","aria-modal":"true","aria-label":"Скачать MediaSave"},card);
    dialog.addEventListener("click",event=>{if(event.target===dialog)close()});document.body.append(dialog);terms.focus();
  };
  links.forEach(a=>a.addEventListener("click",event=>{event.preventDefault();open()}));
  addEventListener("keydown",event=>{if(event.key==="Escape")close()});
})();

/* Subtle entrance transitions only; no cursor effects or decorative glow. */
(()=>{
  const targets=[...document.querySelectorAll(".hero,.trust-row,.section,.contact-section,.site-footer,.feature-card,.price-card,.steps article")];
  if(!("IntersectionObserver" in window))return;
  targets.forEach(node=>node.classList.add("ms-reveal"));
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target)}
  }),{threshold:.08,rootMargin:"0px 0px -24px 0px"});
  targets.forEach(node=>observer.observe(node));
})();
