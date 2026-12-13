(() => {
  "use strict";
  const endpoint = "https://esjupxwmlfybezyeocnr.supabase.co/functions/v1/open-play-newswire";
  const grid = document.getElementById("newswire-grid");
  if (!grid) return;
  const status = document.getElementById("newswire-status");
  const updated = document.querySelector("[data-newswire-updated]");
  const refresh = document.getElementById("newswire-refresh");
  const previous = document.getElementById("newswire-prev");
  const next = document.getElementById("newswire-next");
  const filters = [...document.querySelectorAll("[data-news-filter]")];
  const icons = {art:"✦",cinema:"▶",design:"▧",books:"Aa",science:"⚛",technology:"⌘",history:"◷",sports:"↗",other:"●"};
  const locale = () => ({es:"es-CA",en:"en-CA",it:"it-IT",fr:"fr-CA",pt:"pt-BR","pt-BR":"pt-BR",de:"de-DE"})[document.documentElement.lang] || "es-CA";
  let items = [], active = "all", lastLoaded = 0;
  const safeUrl = value => { try { const u = new URL(value); return ["https:","http:"].includes(u.protocol) ? u.href : ""; } catch { return ""; } };
  const formatDate = value => { const d = new Date(value); return Number.isNaN(d.getTime()) ? "" : new Intl.DateTimeFormat(locale(),{day:"numeric",month:"short",year:"numeric"}).format(d); };
  const make = (tag,cls,text) => { const el=document.createElement(tag); if(cls) el.className=cls; if(text!==undefined) el.textContent=text; return el; };
  function render(){
    const visible = active === "all" ? items : items.filter(item => item.category === active);
    grid.replaceChildren();
    if (!visible.length) { grid.append(make("p","newswire-empty","No hay noticias disponibles en esta categoría por el momento.")); return; }
    visible.slice(0,9).forEach(item => {
      const card=make("article","newswire-card"), media=make("div","newswire-card-image"), imageUrl=safeUrl(item.image);
      if(imageUrl){ const img=document.createElement("img"); img.src=imageUrl; img.alt=""; img.loading="lazy"; img.referrerPolicy="no-referrer"; img.onerror=()=>media.replaceChildren(document.createTextNode(icons[item.category]||icons.other)); media.append(img); }
      else media.textContent=icons[item.category]||icons.other;
      const copy=make("div","newswire-card-copy"), meta=make("div","newswire-card-meta");
      meta.append(make("span","",item.topic||"OPEN PLAY"),make("time","",formatDate(item.date)));
      const title=make("h3","",item.title), description=make("p","",item.description||"Consulta la publicación original para conocer todos los detalles."), source=make("small","newswire-card-source",item.source||"Fuente original");
      const link=safeUrl(item.link), action=make("a","newswire-card-link","Leer en la fuente original →");
      if(link){action.href=link;action.target="_blank";action.rel="noopener noreferrer";}else action.hidden=true;
      copy.append(meta,title,description,source,action); card.append(media,copy); grid.append(card);
    });
  }
  async function load(force=false){
    if(!force && items.length && Date.now()-lastLoaded<600000){render();return;}
    status.textContent="Buscando noticias en las fuentes seleccionadas…"; if(refresh) refresh.disabled=true;
    try{
      const response=await fetch(endpoint,{headers:{Accept:"application/json"},cache:"no-store"});
      if(!response.ok) throw new Error("HTTP "+response.status);
      const payload=await response.json(); items=Array.isArray(payload.items)?payload.items:[];
      lastLoaded=Date.now(); items.sort((a,b)=>new Date(b.date||0)-new Date(a.date||0));
      status.textContent=items.length ? items.length+" noticias recientes de "+(payload.feedCount||"varias")+" fuentes editoriales." : "No se encontraron noticias en este momento. Intenta actualizar más tarde.";
      if(updated) updated.textContent="Actualizado: "+new Intl.DateTimeFormat(locale(),{hour:"2-digit",minute:"2-digit"}).format(new Date(payload.updatedAt||Date.now()));
      render();
    }catch(error){status.textContent="No pudimos conectar con las fuentes de noticias. Puedes volver a intentarlo en unos minutos.";if(!items.length)grid.replaceChildren(make("p","newswire-empty","El servicio de noticias está temporalmente fuera de línea."));}
    finally{if(refresh)refresh.disabled=false;}
  }
  filters.forEach(button=>button.addEventListener("click",()=>{
    active=button.dataset.newsFilter;
    filters.forEach(b=>{const selected=b===button;b.classList.toggle("is-active",selected);b.setAttribute("aria-pressed",String(selected));});
    render();
  }));
  if(refresh)refresh.addEventListener("click",()=>load(true));
  const scrollCarousel = direction => grid.scrollBy({left:direction*Math.max(260,grid.clientWidth*0.82),behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
  if(previous) previous.addEventListener("click",()=>scrollCarousel(-1));
  if(next) next.addEventListener("click",()=>scrollCarousel(1));
  load();
  document.addEventListener("visibilitychange",()=>{if(!document.hidden&&Date.now()-lastLoaded>600000)load(true);});
})();