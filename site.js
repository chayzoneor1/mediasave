(()=>{
  const ID="", banner=document.getElementById("ck"), KEY="ms_ck_v2";
  const runAnalytics=()=>{
    if(!ID||window.__msAnalyticsLoaded)return;
    window.__msAnalyticsLoaded=true;
    window.ym=window.ym||function(){(ym.a=ym.a||[]).push(arguments)};ym.l=Date.now();
    const script=document.createElement("script");script.async=true;script.src="https://mc.yandex.ru/metrika/tag.js";document.head.append(script);
    ym(ID,"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true});
  };
  let choice=null;try{choice=localStorage.getItem(KEY)}catch{}
  if(banner&&choice===null)banner.hidden=false;
  if(choice==="analytics")runAnalytics();
  banner?.addEventListener("click",event=>{
    const value=event.target?.dataset?.c;if(value===undefined)return;
    const next=value==="1"?"analytics":"necessary";
    try{localStorage.setItem(KEY,next)}catch{}
    banner.hidden=true;if(next==="analytics")runAnalytics();
  });
})();

/* скачивание — после согласий и входа через Telegram */
(()=>{const API=window.MS_SERVER||"https://mediasave.duckdns.org:25542",links=[...document.querySelectorAll('a[href$="MediaSave-Setup.exe"]')];if(!links.length)return;const exe=links[0].href;
const el=(t,a={},...k)=>{const e=Object.assign(document.createElement(t),a);e.append(...k);return e};let box,timer;
const close=()=>{clearInterval(timer);box&&box.remove();box=null};
const open=()=>{close();const c1=el("input",{type:"checkbox",id:"r1"}),c2=el("input",{type:"checkbox",id:"r2"}),msg=el("p",{id:"dl-msg"}),go=el("button",{type:"button",className:"button primary",id:"dl-go",disabled:true,textContent:"Войти через Telegram и скачать"});
msg.setAttribute("role","status");const row=(c,...k)=>el("label",{className:"dl-row"},c,el("span",{},...k)),a=(h,t)=>el("a",{href:h,target:"_blank",rel:"noopener",textContent:t});
c1.onchange=c2.onchange=()=>go.disabled=!(c1.checked&&c2.checked);
go.onclick=async()=>{go.disabled=true;const tab=window.open("","_blank");msg.textContent="Открываю Telegram…";
 try{const r=await fetch(API+"/auth/start",{method:"POST"}),d=await r.json();if(!r.ok||!d.link||!d.code)throw 0;if(!/^https:\/\/t\.me\//.test(d.link))throw 0;
  if(tab){tab.opener=null;tab.location=d.link}msg.textContent="Нажмите «Start» в боте и вернитесь сюда. ";msg.append(a(d.link,"Открыть бота"));let n=0;
  timer=setInterval(async()=>{if(++n>100){clearInterval(timer);msg.textContent="Время вышло. Попробуйте ещё раз.";go.disabled=false;return}
   try{const p=await(await fetch(API+"/auth/poll?code="+encodeURIComponent(d.code))).json();if(p.token){clearInterval(timer);msg.textContent="Вход выполнен. Скачивание началось — после установки войдите в приложении тем же Telegram. ";msg.append(a(exe,"Скачать ещё раз"));location.href=exe}}catch{}},3000)}
 catch{tab&&tab.close();msg.textContent="Сервер не отвечает. Попробуйте позже.";go.disabled=false}};
box=el("div",{id:"dl"},el("div",{className:"glass",id:"dl-card"},el("h3",{textContent:"Скачать MediaSave"}),row(c1,"Принимаю ",a("offer.html","оферту")," и ",a("terms.html","условия использования")),row(c2,"Согласен с ",a("privacy.html","политикой конфиденциальности")),go,msg,el("button",{type:"button",className:"button secondary",textContent:"Закрыть",onclick:close})));
box.setAttribute("role","dialog");box.addEventListener("click",e=>{e.target===box&&close()});document.body.append(box);c1.focus()};
links.forEach(l=>l.addEventListener("click",e=>{e.preventDefault();open()}));addEventListener("keydown",e=>e.key==="Escape"&&close())})();
/* преломление краёв «жидкого стекла» (идея dashersw/liquid-glass-js, MIT) */
(()=>{if(!(window.CSS&&CSS.supports("backdrop-filter","url(#a)")))return;const h=document.querySelector(".site-header");if(!h)return;const NS="http://www.w3.org/2000/svg",svg=document.createElementNS(NS,"svg");svg.setAttribute("width",0);svg.setAttribute("height",0);svg.style.position="absolute";document.body.append(svg);
const build=()=>{const r=h.getBoundingClientRect(),w=Math.round(r.width),ht=Math.round(r.height);if(w<40||ht<30)return;const c=document.createElement("canvas");c.width=w;c.height=ht;const g=c.getContext("2d"),im=g.createImageData(w,ht),R=ht/2,B=18;
for(let y=0;y<ht;y++)for(let x=0;x<w;x++){const cx=Math.min(Math.max(x,R),w-R),dx=x-cx,dy=y-ht/2,l=Math.hypot(dx,dy),depth=R-l,i=(y*w+x)*4,k=depth>=0&&depth<B?Math.pow(1-depth/B,2.4):0;im.data[i]=128-(l?dx/l:0)*k*127;im.data[i+1]=128-(l?dy/l:0)*k*127;im.data[i+2]=128;im.data[i+3]=255}
g.putImageData(im,0,0);svg.innerHTML=`<filter id="lgh" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage href="${c.toDataURL()}" width="${w}" height="${ht}" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="26" xChannelSelector="R" yChannelSelector="G"/></filter>`;h.style.backdropFilter="url(#lgh) blur(10px) saturate(180%)"};build();addEventListener("resize",build)})();
