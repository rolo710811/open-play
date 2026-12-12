(() => {
"use strict";
const cfg=window.OPEN_PLAY_SUPABASE;
if(!cfg||!window.supabase?.createClient){document.getElementById("login-message").textContent="Supabase configuration is unavailable.";return;}
const db=window.supabase.createClient(cfg.url,cfg.publishableKey);
const $=id=>document.getElementById(id);
const languages=[["es","Español"],["en","English"],["it","Italiano"],["fr","Français"],["pt-BR","Português (Brasil)"],["de","Deutsch"]];
const blogs=[["el-hilo-rojo","El Hilo Rojo"],["rincon-de-pepe-buenahora","El Rincón de Pepe Buenahora"]];
let user=null,member=null,currentBlog="el-hilo-rojo",currentPostId=null,postRows=[];
const msg=(s)=>$("studio-message").textContent=s||"";
const slugify=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,180);
const val=id=>$(id).value.trim();
function renderTranslationFields(rows=[]){
 const map=new Map(rows.map(x=>[x.language,x]));
 $("translation-fields").replaceChildren();
 languages.forEach(([code,label])=>{
  const row=map.get(code)||{};
  const card=document.createElement("section");card.className="translation-card";card.dataset.language=code;
  const h=document.createElement("h3");h.textContent=label;card.append(h);
  const meta=document.createElement("div");meta.className="translation-meta";
  const statusLabel=document.createElement("label");statusLabel.textContent="Edition status";
  const status=document.createElement("select");status.dataset.field="status";
  [["draft","Draft"],["review","In review"],["approved","Approved"]].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;status.append(o);});
  status.value=row.status||"draft";statusLabel.append(status);meta.append(statusLabel);card.append(meta);
  [["title","Title",1],["excerpt","Short introduction",3],["body","Article text",7]].forEach(([field,label,lines])=>{
   const l=document.createElement("label");l.textContent=label;
   const el=lines===1?document.createElement("input"):document.createElement("textarea");
   if(lines>1)el.rows=lines;el.dataset.field=field;el.value=row[field]||"";l.append(el);card.append(l);
  });
  $("translation-fields").append(card);
 });
}
function translationPayload(){
 return [...$("translation-fields").querySelectorAll(".translation-card")].map(card=>{
  const get=k=>card.querySelector('[data-field="'+k+'"]').value.trim();
  return {language:card.dataset.language,title:get("title"),excerpt:get("excerpt"),body:get("body"),status:get("status"),post_id:currentPostId,updated_at:new Date().toISOString(),approved_at:get("status")==="approved"?new Date().toISOString():null};
 });
}
function sourceValues(){return {language:val("source-language"),title:val("post-title"),excerpt:val("post-excerpt"),body:val("post-body")};}
function fillSourceTranslation(){
 const source=sourceValues(),card=$("translation-fields").querySelector('[data-language="'+source.language+'"]');
 if(!card)return;
 ["title","excerpt","body"].forEach(k=>{card.querySelector('[data-field="'+k+'"]').value=source[k];});
 const status=card.querySelector('[data-field="status"]');if($("post-id").value&&status.value==="draft"&&$("post-form").dataset.published==="true")status.value="approved";
}
async function loadPosts(){
 msg("Loading articles…");$("post-list").replaceChildren();
 const {data,error}=await db.from("editorial_posts").select("*").eq("blog_slug",currentBlog).order("updated_at",{ascending:false}).limit(100);
 if(error){msg("Could not load articles: "+error.message);return;}
 postRows=data||[];msg("");
 if(!postRows.length){const p=document.createElement("p");p.className="muted";p.textContent="No articles yet. Create the first one."; $("post-list").append(p);return;}
 postRows.forEach(post=>{
  const b=document.createElement("button");b.type="button";b.className="post-list-item";b.setAttribute("aria-current",String(post.id===currentPostId));
  const title=document.createElement("strong");title.textContent=post.title;
  const small=document.createElement("small");small.textContent=post.status.toUpperCase()+" · "+new Date(post.updated_at).toLocaleDateString();
  b.append(title,small);b.addEventListener("click",()=>openPost(post.id));$("post-list").append(b);
 });
}
function resetEditor(){
 currentPostId=null;$("post-id").value="";$("post-form").dataset.published="false";
 ["post-title","post-slug","post-excerpt","post-body","post-category","post-image","post-image-alt"].forEach(id=>$(id).value="");
 $("source-language").value="es";$("editor-heading").textContent="New article";
 renderTranslationFields();msg("New draft. Choose Spanish or English as the source language.");
}
async function openPost(id){
 const post=postRows.find(x=>x.id===id);if(!post)return;
 currentPostId=id;$("post-id").value=id;$("editor-heading").textContent="Edit article";$("post-form").dataset.published=String(post.status==="published");
 $("source-language").value=post.source_language;$("post-title").value=post.title;$("post-slug").value=post.slug;$("post-excerpt").value=post.excerpt||"";
 $("post-body").value=post.body||"";$("post-category").value=post.category||"";$("post-image").value=post.cover_image_url||"";$("post-image-alt").value=post.cover_image_alt||"";
 const {data,error}=await db.from("editorial_translations").select("*").eq("post_id",id);
 if(error){msg("Article opened, but translations could not load: "+error.message);renderTranslationFields();return;}
 renderTranslationFields(data||[]);
 languages.forEach(([code])=>{if(code===post.source_language){const card=$("translation-fields").querySelector('[data-language="'+code+'"]');if(card){["title","excerpt","body"].forEach(k=>card.querySelector('[data-field="'+k+'"]').value=post[k]||"");if(post.status==="published")card.querySelector('[data-field="status"]').value="approved";}}});
 await loadPosts();
}
async function persistPost(status){
 const title=val("post-title"),body=val("post-body"),source=val("source-language");
 if(!title||!body){msg("Add an article title and text before saving.");return;}
 const slug=val("post-slug")||slugify(title);$("post-slug").value=slug;
 const payload={blog_slug:currentBlog,author_id:user.id,source_language:source,slug,title,excerpt:val("post-excerpt"),body,category:val("post-category"),cover_image_url:val("post-image")||null,cover_image_alt:val("post-image-alt")||null,status,updated_at:new Date().toISOString(),published_at:status==="published"?new Date().toISOString():null};
 msg("Saving article…");
 let result;
 if(currentPostId)result=await db.from("editorial_posts").update(payload).eq("id",currentPostId).select().single();
 else result=await db.from("editorial_posts").insert({...payload,author_id:user.id}).select().single();
 if(result.error){msg("Save failed: "+result.error.message);return;}
 currentPostId=result.data.id;$("post-id").value=currentPostId;$("editor-heading").textContent="Edit article";$("post-form").dataset.published=String(status==="published");
 const sourceTranslation={post_id:currentPostId,language:source,title,excerpt:payload.excerpt,body,status:status==="published"?"approved":"draft",updated_at:new Date().toISOString(),approved_at:status==="published"?new Date().toISOString():null};
 const tr=await db.from("editorial_translations").upsert(sourceTranslation,{onConflict:"post_id,language"});
 if(tr.error){msg("Article saved, but source-language edition could not be saved: "+tr.error.message);await loadPosts();return;}
 msg(status==="published"?"Article published. Only approved language editions are visible to readers.":status==="review"?"Article sent for editorial review.":"Draft saved.");
 await loadPosts();
}
async function saveTranslations(){
 if(!currentPostId){msg("Save the article first, then add its translations.");return;}
 fillSourceTranslation();const rows=translationPayload();
 for(const row of rows){if(!row.title||!row.body)continue;}
 msg("Saving language editions…");
 const {error}=await db.from("editorial_translations").upsert(rows.filter(x=>x.title&&x.body),{onConflict:"post_id,language"});
 msg(error?"Translation save failed: "+error.message:"Language editions saved. Approved versions will appear when the article is published.");
}
async function startStudio(){
 const {data:{user:u}}=await db.auth.getUser();if(!u)return;
 user=u;
 const {data:m,error}=await db.from("editorial_members").select("role,blog_slug").eq("user_id",u.id).maybeSingle();
 if(error||!m){$("login-panel").hidden=false;$("studio").hidden=true;$("login-message").textContent=error?error.message:"This account has not been assigned editorial access.";return;}
 member=m;$("login-panel").hidden=true;$("studio").hidden=false;
 $("access-label").textContent=m.role==="owner"?"Owner · Full access":"Author · Pepe's blog only";
 const select=$("blog-select");
 if(m.role==="author"){select.value=m.blog_slug;select.disabled=true;currentBlog=m.blog_slug;}
 else{select.disabled=false;currentBlog=select.value;}
 await loadPosts();resetEditor();
}
$("login-form").addEventListener("submit",async e=>{
 e.preventDefault();const f=new FormData(e.currentTarget);$("login-message").textContent="Signing in…";
 const {error}=await db.auth.signInWithPassword({email:f.get("email"),password:f.get("password")});
 if(error){$("login-message").textContent=error.message;return;}await startStudio();
});
$("logout").addEventListener("click",async()=>{await db.auth.signOut();user=null;member=null;$("studio").hidden=true;$("login-panel").hidden=false;$("login-message").textContent="You have signed out.";});
$("blog-select").addEventListener("change",async()=>{currentBlog=$("blog-select").value;resetEditor();await loadPosts();});
$("new-post").addEventListener("click",resetEditor);
$("post-title").addEventListener("input",()=>{if(!currentPostId&&!val("post-slug"))$("post-slug").value=slugify(val("post-title"));});
$("source-language").addEventListener("change",fillSourceTranslation);
$("save-draft").addEventListener("click",()=>persistPost("draft"));
$("send-review").addEventListener("click",()=>persistPost("review"));
$("publish-post").addEventListener("click",()=>persistPost("published"));
$("save-translations").addEventListener("click",saveTranslations);
db.auth.getSession().then(({data})=>{if(data.session)startStudio();});
})();