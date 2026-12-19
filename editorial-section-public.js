(() => {
"use strict";
const config=window.OPEN_PLAY_SUPABASE;
const path=location.pathname.split("/").pop().replace(/\.html?$/i,"")||"index";
const sectionByPage={index:"featured",art:"art",photography:"photography",cinema:"cinema",music:"music",design:"design",history:"history",literature:"literature",science:"science",technology:"technology",sports:"sports"};
const section=sectionByPage[path];
const langs=["es","en","it","fr","pt-BR","de"];
const labels={
es:{read:"Versión original",es:"Español",en:"Inglés"},
en:{read:"Original version",es:"Spanish",en:"English"},
it:{read:"Versione originale",es:"Spagnolo",en:"Inglese"},
fr:{read:"Version originale",es:"Espagnol",en:"Anglais"},
"pt-BR":{read:"Versão original",es:"Espanhol",en:"Inglês"},
de:{read:"Originalfassung",es:"Spanisch",en:"Englisch"}
};
const lang=()=>{let value=(path==="cinema"||path==="literature")?"en":"es";try{value=localStorage.getItem("openPlayLanguage")||value}catch{}if(value==="pt")value="pt-BR";return langs.includes(value)?value:"es";};
function safeRich(value){
 const parsed=new DOMParser().parseFromString(String(value||""),"text/html");
 const allowed=new Set(["P","BR","H2","H3","STRONG","B","EM","I","UL","OL","LI","BLOCKQUOTE","A"]);
 const clean=node=>{
  if(node.nodeType===Node.TEXT_NODE)return document.createTextNode(node.textContent||"");
  if(node.nodeType!==Node.ELEMENT_NODE)return document.createDocumentFragment();
  if(!allowed.has(node.tagName)){const f=document.createDocumentFragment();[...node.childNodes].forEach(n=>f.append(clean(n)));return f;}
  const el=document.createElement(node.tagName.toLowerCase());
  if(node.tagName==="A"){const href=node.getAttribute("href")||"";if(/^https?:\/\//i.test(href)){el.href=href;el.target="_blank";el.rel="noopener noreferrer";}}
  [...node.childNodes].forEach(n=>el.append(clean(n)));return el;
 };
 const f=document.createDocumentFragment();[...parsed.body.childNodes].forEach(n=>f.append(clean(n)));return f;
}
function appendBody(host,body,format){
 const box=document.createElement("div");box.className="op-editorial-body";
 if(format==="html")box.append(safeRich(body));
 else String(body||"").split(/\n{2,}/).filter(Boolean).forEach(p=>{const el=document.createElement("p");el.textContent=p.trim();box.append(el);});
 host.append(box);
}
function render(posts,translations){
 const host=document.querySelector(`[data-editorial-host="${section}"]`);
 if(!host||!posts.length)return;
 const current=lang(),t=labels[current]||labels.es;
 const feed=document.createElement("section");
 const makeBody=(parent,post,translated)=>{
  const body=document.createElement("div");body.className="op-editorial-body";
  const content=translated?.body||post.body,format=translated?.body_format||post.body_format;
  if(format==="html")body.append(safeRich(content));
  else String(content||"").split(/\n{2,}/).filter(Boolean).forEach(p=>{const el=document.createElement("p");el.textContent=p.trim();body.append(el);});
  parent.append(body);
 };
 const makeImage=(parent,post)=>{
  if(post.cover_image_url&&/^https?:\/\//i.test(post.cover_image_url)){
   const img=document.createElement("img");img.src=post.cover_image_url;img.alt=post.cover_image_alt||"";img.loading="lazy";img.decoding="async";parent.append(img);
  }
 };
 posts.forEach(post=>{
  const translated=translations.get(post.id),titleText=translated?.title||post.title,excerptText=translated?.excerpt||post.excerpt;
  let article;
  if(section==="cinema"){
   article=document.createElement("article");article.className="featured-person-card leo-featured-card op-editorial-cinema-entry";
   if(post.cover_image_url){const media=document.createElement("div");media.className="featured-person-image op-editorial-cinema-image";makeImage(media,post);article.append(media);}
   const copy=document.createElement("div");copy.className="featured-person-copy";
   const label=document.createElement("p");label.className="eyebrow red";label.textContent=post.category||"OPEN PLAY · CINEMA";copy.append(label);
   const h=document.createElement("h3");h.textContent=titleText||"";copy.append(h);
   if(excerptText){const p=document.createElement("p");p.className="featured-role";p.textContent=excerptText;copy.append(p);}
   makeBody(copy,post,translated);
   if(post.cover_image_credit){const credit=document.createElement("small");credit.className="image-credit op-editorial-image-credit";credit.append(document.createTextNode(post.cover_image_credit+" "));if(post.cover_image_credit_url){const source=document.createElement("a");source.href=post.cover_image_credit_url;source.target="_blank";source.rel="noopener noreferrer";source.textContent=current==="es"?"Consultar fotografía y licencia":"View photo and licence";credit.append(source);}copy.append(credit);}
   if(post.further_reading_url){const more=document.createElement("a");more.className="btn btn-red op-editorial-further-reading";more.href=post.further_reading_url;more.textContent=post.further_reading_label|| (current==="es"?"Leer la nota completa →":"Read the full note →");copy.append(more);}
   if(!translated){const note=document.createElement("small");note.className="op-editorial-original";note.textContent=t.read+": "+(post.source_language==="es"?t.es:t.en);copy.append(note);}
   article.append(copy);
  }else if(section==="technology"){
   article=document.createElement("article");article.className="tech-era op-editorial-tech-entry";
   const time=document.createElement("time");time.textContent=post.category||"OPEN PLAY · TECHNOLOGY";article.append(time);
   const h=document.createElement("h3");h.textContent=titleText||"";article.append(h);
   if(excerptText){const p=document.createElement("p");p.className="op-editorial-deck";p.textContent=excerptText;article.append(p);}
   if(post.cover_image_url){const media=document.createElement("div");media.className="op-editorial-tech-image";makeImage(media,post);article.append(media);}
   makeBody(article,post,translated);
  }else if(section==="design"){
   article=document.createElement("article");article.className="featured-person-card leo-featured-card op-editorial-design-entry";
   if(post.cover_image_url){const media=document.createElement("div");media.className="featured-person-image";makeImage(media,post);article.append(media);}
   const copy=document.createElement("div");copy.className="featured-person-copy";
   const label=document.createElement("p");label.className="eyebrow red";label.textContent=post.category||"OPEN PLAY · DESIGN";copy.append(label);
   const h=document.createElement("h3");h.textContent=titleText||"";copy.append(h);
   if(excerptText){const p=document.createElement("p");p.className="featured-role";p.textContent=excerptText;copy.append(p);}
   if(post.cover_image_credit){const credit=document.createElement("small");credit.className="image-credit op-editorial-image-credit";credit.append(document.createTextNode(post.cover_image_credit+" "));if(post.cover_image_credit_url){const source=document.createElement("a");source.href=post.cover_image_credit_url;source.target="_blank";source.rel="noopener noreferrer";source.textContent=current==="es"?"Consultar fotografía y licencia":"View photo and licence";credit.append(source);}copy.append(credit);}
   if(post.further_reading_url){const more=document.createElement("a");more.className="btn btn-red op-editorial-further-reading";more.href=post.further_reading_url;more.textContent=post.further_reading_label||"Leer la nota completa →";copy.append(more);}
   if(!translated){const note=document.createElement("small");note.className="op-editorial-original";note.textContent=t.read+": "+(post.source_language==="es"?t.es:t.en);copy.append(note);}
   article.append(copy);
  }else if(section==="literature"){
   article=document.createElement("article");article.className="featured-person-card leo-featured-card op-editorial-literature-entry";if(!post.cover_image_url)article.classList.add("op-editorial-no-image");
   if(post.cover_image_url){const media=document.createElement("div");media.className="featured-person-image";makeImage(media,post);article.append(media);}
   const copy=document.createElement("div");copy.className="featured-person-copy";
   const label=document.createElement("p");label.className="eyebrow red";label.textContent=post.category||"OPEN PLAY · LITERATURE";copy.append(label);
   const h=document.createElement("h3");h.textContent=titleText||"";copy.append(h);
   if(excerptText){const p=document.createElement("p");p.className="featured-role";p.textContent=excerptText;copy.append(p);}
   makeBody(copy,post,translated);
   if(post.cover_image_credit){const credit=document.createElement("small");credit.className="image-credit op-editorial-image-credit";credit.append(document.createTextNode(post.cover_image_credit+" "));if(post.cover_image_credit_url){const source=document.createElement("a");source.href=post.cover_image_credit_url;source.target="_blank";source.rel="noopener noreferrer";source.textContent=current==="es"?"Consultar fotografía y licencia":"View photo and licence";credit.append(source);}copy.append(credit);}
   if(post.further_reading_url){const more=document.createElement("a");more.className="btn btn-red op-editorial-further-reading";more.href=post.further_reading_url;more.textContent=post.further_reading_label||(current==="es"?"Leer la nota completa →":"Read the full note →");copy.append(more);}
   if(!translated){const note=document.createElement("small");note.className="op-editorial-original";note.textContent=t.read+": "+(post.source_language==="es"?t.es:t.en);copy.append(note);}
   article.append(copy);
  }else if(section==="sports"){
   article=document.createElement("article");article.className="sports-hub-card op-editorial-sports-entry";
   const label=document.createElement("small");label.textContent=post.category||"OPEN PLAY · SPORTS";article.append(label);
   const h=document.createElement("h3");h.textContent=titleText||"";article.append(h);
   if(excerptText){const p=document.createElement("p");p.className="op-editorial-deck";p.textContent=excerptText;article.append(p);}
   if(post.cover_image_url){const media=document.createElement("div");media.className="op-editorial-sports-image";makeImage(media,post);article.append(media);}
   makeBody(article,post,translated);
  }else{
   article=document.createElement("article");article.className="featured-person-card editorial-feature-card op-editorial-entry";
   if(!post.cover_image_url)article.classList.add("op-editorial-no-image");
   if(post.cover_image_url&&/^https?:\/\//i.test(post.cover_image_url)){
    const media=document.createElement("div");media.className="featured-person-image";makeImage(media,post);article.append(media);
   }
   const copy=document.createElement("div");copy.className="featured-person-copy";
   if(post.category){const eyebrow=document.createElement("p");eyebrow.className="eyebrow red";eyebrow.textContent=post.category.toUpperCase();copy.append(eyebrow);}
   const title=document.createElement("h3");title.textContent=titleText||"";copy.append(title);
   if(excerptText){const lead=document.createElement("p");lead.className="featured-role";lead.textContent=excerptText;copy.append(lead);}
   makeBody(copy,post,translated);
   if(!translated){const note=document.createElement("small");note.className="image-credit op-editorial-original";note.textContent=t.read+": "+(post.source_language==="es"?t.es:t.en);copy.append(note);}
   article.append(copy);
  }
  if(!translated&&!["cinema","technology","sports"].includes(section)){
   // The original-language note remains inside the native copy block.
  }else if(!translated){
   const note=document.createElement("small");note.className="op-editorial-original";note.textContent=t.read+": "+(post.source_language==="es"?t.es:t.en);article.append(note);
  }
  feed.append(article);
 });
 if(section==="cinema"){feed.className="cinema-section op-editorial-feed";const head=document.createElement("div");head.className="soccer-section-head";head.innerHTML="<div><p class='soccer-eyebrow'>OPEN PLAY · EDITORIAL STORIES</p><h2>"+(current==="es"?"Lecturas editoriales":"Editorial stories")+"</h2></div>";const grid=document.createElement("div");grid.className="cinema-card-grid";[...feed.children].forEach(n=>grid.append(n));feed.append(head,grid);}
 else if(section==="technology"){feed.className="tech-section op-editorial-feed";const head=document.createElement("div");head.className="tech-section-head";head.innerHTML="<p class='eyebrow'>OPEN PLAY · EDITORIAL</p><h2>"+(current==="es"?"Lecturas y perspectivas":"Editorial readings")+"</h2>";const grid=document.createElement("div");grid.className="tech-timeline";[...feed.children].forEach(n=>grid.append(n));feed.append(head,grid);}
 else if(section==="design"){feed.className="design-reading op-editorial-feed op-editorial-design-feed";const head=document.createElement("div");head.className="section-head";head.innerHTML="<div><p class=\"eyebrow red\">OPEN PLAY · EDITORIAL</p><h3>"+(current==="es"?"Notas y perspectivas de diseño":"Design stories & perspectives")+"</h3></div>";const grid=document.createElement("div");grid.className="op-editorial-design-list";[...feed.children].forEach(n=>grid.append(n));feed.append(head,grid);}
 else if(section==="literature"){feed.className="lit-section op-editorial-feed op-editorial-literature";const head=document.createElement("div");head.className="lit-section-head";head.innerHTML="<div><p class=\"lit-eyebrow\">OPEN PLAY · EDITORIAL</p><h2>"+(current==="es"?"Lecturas y ensayos":"Editorial readings & essays")+"</h2></div>";const grid=document.createElement("div");grid.className="lit-author-grid";[...feed.children].forEach(n=>grid.append(n));feed.append(head,grid);}
 else if(section==="sports"){feed.className="sports-hub-content op-editorial-feed";const head=document.createElement("div");head.className="sports-hub-heading";head.innerHTML="<small>OPEN PLAY · EDITORIAL</small><h2>"+(current==="es"?"Historias y análisis":"Stories & analysis")+"</h2>";const grid=document.createElement("div");grid.className="sports-hub-grid";[...feed.children].forEach(n=>grid.append(n));feed.append(head,grid);}
 else feed.className="op-editorial-feed";
 host.replaceChildren(feed);
}
async function init(){
 if(!section||!config||!window.supabase?.createClient)return;
 try{
  const db=window.supabase.createClient(config.url,config.publishableKey);
  const {data:posts,error}=await db.from("editorial_posts").select("id,slug,title,excerpt,body,body_format,category,cover_image_url,cover_image_alt,cover_image_credit,cover_image_credit_url,further_reading_url,further_reading_label,published_at,source_language").eq("blog_slug","open-play").eq("section_slug",section).eq("status","published").order("published_at",{ascending:false}).limit(20);
  if(error)throw error;if(!posts?.length)return;
  const ids=posts.map(p=>p.id);
  const {data:translations,error:translationError}=await db.from("editorial_translations").select("post_id,language,title,excerpt,body,body_format").in("post_id",ids).eq("language",lang()).eq("status","approved");
  if(translationError)throw translationError;
  render(posts,new Map((translations||[]).map(t=>[t.post_id,t])));
 }catch(error){console.warn("OPEN PLAY editorial feed:",error);}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
document.addEventListener("click",event=>{if(event.target.closest("[data-language],[data-lang],[data-literature-lang]"))init();});
})();