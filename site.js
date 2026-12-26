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
