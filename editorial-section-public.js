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
const lang=()=>{let value="es";try{value=localStorage.getItem("openPlayLanguage")||"es"}catch{}if(value==="pt")value="pt-BR";return langs.includes(value)?value:"es";};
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
 const current=lang(),t=labels[current]||labels.es,feed=document.createElement("section");
 feed.className="op-editorial-feed";feed.setAttribute("aria-label",current==="es"?"Lecturas editoriales de OPEN PLAY":"OPEN PLAY editorial readings");
 posts.forEach(post=>{
  const translated=translations.get(post.id),titleText=translated?.title||post.title,excerptText=translated?.excerpt||post.excerpt;
  const article=document.createElement("article");article.className="featured-person-card editorial-feature-card op-editorial-entry";
  if(!post.cover_image_url)article.classList.add("op-editorial-no-image");
  if(post.cover_image_url&&/^https?:\/\//i.test(post.cover_image_url)){
   const media=document.createElement("div");media.className="featured-person-image";
   const img=document.createElement("img");img.src=post.cover_image_url;img.alt=post.cover_image_alt||"";img.loading="lazy";img.decoding="async";media.append(img);article.append(media);
  }
  const copy=document.createElement("div");copy.className="featured-person-copy";
  if(post.category){const eyebrow=document.createElement("p");eyebrow.className="eyebrow red";eyebrow.textContent=post.category.toUpperCase();copy.append(eyebrow);}
  const title=document.createElement("h3");title.textContent=titleText||"";copy.append(title);
  if(excerptText){const lead=document.createElement("p");lead.className="featured-role";lead.textContent=excerptText;copy.append(lead);}
  appendBody(copy,translated?.body||post.body,translated?.body_format||post.body_format);
  if(!translated){const note=document.createElement("small");note.className="image-credit op-editorial-original";note.textContent=t.read+": "+(post.source_language==="es"?t.es:t.en);copy.append(note);}
  article.append(copy);feed.append(article);
 });
 host.replaceChildren(feed);
}
async function init(){
 if(!section||!config||!window.supabase?.createClient)return;
 try{
  const db=window.supabase.createClient(config.url,config.publishableKey);
  const {data:posts,error}=await db.from("editorial_posts").select("id,slug,title,excerpt,body,body_format,category,cover_image_url,cover_image_alt,published_at,source_language").eq("blog_slug","open-play").eq("section_slug",section).eq("status","published").order("published_at",{ascending:false}).limit(20);
  if(error)throw error;if(!posts?.length)return;
  const ids=posts.map(p=>p.id);
  const {data:translations,error:translationError}=await db.from("editorial_translations").select("post_id,language,title,excerpt,body,body_format").in("post_id",ids).eq("language",lang()).eq("status","approved");
  if(translationError)throw translationError;
  render(posts,new Map((translations||[]).map(t=>[t.post_id,t])));
 }catch(error){console.warn("OPEN PLAY editorial feed:",error);}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();