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
  const article=document.createElement("article");
  article.className="featured-person-card leo-featured-card op-editorial-unified-card";
  if(!post.cover_image_url)article.classList.add("op-editorial-no-image");
  if(post.cover_image_url&&/^https?:\/\//i.test(post.cover_image_url)){
   const media=document.createElement("div");media.className="featured-person-image op-editorial-unified-image";makeImage(media,post);article.append(media);
  }
  const copy=document.createElement("div");copy.className="featured-person-copy op-editorial-unified-copy";
  const label=document.createElement("p");label.className="eyebrow red";label.textContent=post.category||("OPEN PLAY · "+section.toUpperCase());copy.append(label);
  const title=document.createElement("h3");title.textContent=titleText||"";copy.append(title);
  if(excerptText){const lead=document.createElement("p");lead.className="featured-role";lead.textContent=excerptText;copy.append(lead);}
  makeBody(copy,post,translated);
  if(post.cover_image_credit){
   const credit=document.createElement("small");credit.className="image-credit op-editorial-image-credit";credit.append(document.createTextNode(post.cover_image_credit+" "));
   if(post.cover_image_credit_url){const source=document.createElement("a");source.href=post.cover_image_credit_url;source.target="_blank";source.rel="noopener noreferrer";source.textContent=current==="es"?"Consultar fotografía y licencia":"View photo and licence";credit.append(source);}
   copy.append(credit);
  }
  if(post.further_reading_url){const more=document.createElement("a");more.className="btn btn-red op-editorial-further-reading";more.href=post.further_reading_url;more.textContent=post.further_reading_label||(current==="es"?"Leer la nota completa →":"Read the full note →");copy.append(more);}
  if(!translated){const note=document.createElement("small");note.className="op-editorial-original";note.textContent=t.read+": "+(post.source_language==="es"?t.es:t.en);copy.append(note);}
  article.append(copy);feed.append(article);
 });
 feed.className="op-editorial-feed op-editorial-unified-feed";
 const heading=document.createElement("div");heading.className="op-editorial-unified-heading";
 const eyebrow=document.createElement("p");eyebrow.className="eyebrow red";eyebrow.textContent="OPEN PLAY · EDITORIAL";heading.append(eyebrow);
 const h=document.createElement("h2");
 const headings={featured:["Notas destacadas","Featured notes"],art:["Notas y perspectivas","Stories & perspectives"],photography:["Historias de fotografía","Photography stories"],cinema:["Lecturas editoriales","Editorial stories"],music:["Notas y perspectivas musicales","Music stories & perspectives"],design:["Notas y perspectivas de diseño","Design stories & perspectives"],history:["Lecturas de historia","History readings"],literature:["Lecturas y ensayos","Editorial readings & essays"],science:["Ideas y descubrimientos","Ideas & discoveries"],technology:["Lecturas y perspectivas","Editorial readings"],sports:["Historias y análisis","Stories & analysis"]};
 h.textContent=(headings[section]||headings.featured)[current==="es"?0:1];heading.append(h);
 const grid=document.createElement("div");grid.className="op-editorial-unified-grid";
 [...feed.children].forEach(n=>grid.append(n));feed.append(heading,grid);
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
  const translationMap=new Map((translations||[]).map(t=>[t.post_id,t]));
  // Literature already has one curated Tolstoy feature in its page content.
  // Exclude Tolstoy-related database posts here, before cards are created.
  const visiblePosts=section==="literature"
    ?posts.filter(post=>{
      const translated=translationMap.get(post.id);
      return !/tolst(?:oy|oi|ói|oj)/i.test([
        post.slug,post.title,post.excerpt,post.body,
        translated?.title,translated?.excerpt,translated?.body
      ].filter(Boolean).join(" "));
    })
    :posts;
  render(visiblePosts,translationMap);
 }catch(error){console.warn("OPEN PLAY editorial feed:",error);}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
document.addEventListener("click",event=>{if(event.target.closest("[data-language],[data-lang],[data-literature-lang]"))init();});
})();