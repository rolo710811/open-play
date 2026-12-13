(() => {
"use strict";
const cfg=window.OPEN_PLAY_SUPABASE;
if(!cfg||!window.supabase?.createClient){document.getElementById("login-message").textContent="Supabase configuration is unavailable.";return;}
const db=window.supabase.createClient(cfg.url,cfg.publishableKey);
const $=id=>document.getElementById(id);
const languages=[["es","Español"],["en","English"],["it","Italiano"],["fr","Français"],["pt-BR","Português (Brasil)"],["de","Deutsch"]];
const currentBlog="el-hilo-rojo";
const sections=[["el-hilo-rojo","El Hilo Rojo"],["featured","Featured"],["art","Art"],["photography","Photography"],["cinema","Cinema"],["music","Music"],["design","Design"],["history","History"],["literature","Literature"],["science","Science"],["technology","Technology"],["sports","Sports"],["culture","Culture"]];
const sectionLabel=()=>sections.find(x=>x[0]===val("post-section"))?.[1]||"OPEN PLAY";
const editor=()=>$("post-body-editor");
function syncEditor(){ $("post-body").value=editor().innerHTML.trim(); }
function safeEditorHtml(html){const doc=new DOMParser().parseFromString(html||"","text/html");const allowed=new Set(["P","BR","H2","H3","STRONG","B","EM","I","UL","OL","LI","BLOCKQUOTE","A"]);const walk=node=>{[...node.childNodes].forEach(child=>{if(child.nodeType===1){if(!allowed.has(child.tagName)){child.replaceWith(...child.childNodes);return;}[...child.attributes].forEach(a=>{if(child.tagName!=="A"||a.name!=="href"||!/^https?:\/\//i.test(a.value))child.removeAttribute(a.name);});walk(child);}else if(child.nodeType!==3)child.remove();});};walk(doc.body);return doc.body.innerHTML;}

let user=null,currentPostId=null,postRows=[];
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
  return {language:card.dataset.language,title:get("title"),excerpt:get("excerpt"),body:get("body"),body_format:card.dataset.language===val("source-language")?"html":"plain",status:get("status"),post_id:currentPostId,updated_at:new Date().toISOString(),approved_at:get("status")==="approved"?new Date().toISOString():null};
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
 const {data,error}=await db.from("editorial_posts").select("*").eq("section_slug",val("post-section")||"el-hilo-rojo").order("updated_at",{ascending:false}).limit(100);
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
 const selectedSection=$("post-section").value||"el-hilo-rojo";
 currentPostId=null;$("post-id").value="";$("post-form").dataset.published="false";
 ["post-title","post-slug","post-excerpt","post-body","post-category","post-image","post-image-alt"].forEach(id=>$(id).value="");editor().innerHTML="";$("post-section").value=selectedSection;
 $("source-language").value="es";$("editor-heading").textContent="New article";
 renderTranslationFields();msg("New draft. Choose Spanish or English as the source language.");
}
async function openPost(id){
 const post=postRows.find(x=>x.id===id);if(!post)return;
 currentPostId=id;$("post-id").value=id;$("editor-heading").textContent="Edit article";$("post-form").dataset.published=String(post.status==="published");
 $("source-language").value=post.source_language;$("post-title").value=post.title;$("post-slug").value=post.slug;$("post-excerpt").value=post.excerpt||"";
 $("post-body").value=post.body||"";editor().innerHTML=post.body_format==="html"?safeEditorHtml(post.body):("<p>"+String(post.body||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\r?\n\r?\n/g,"</p><p>").replace(/\r?\n/g,"<br>")+"</p>");$("post-section").value=post.section_slug||"el-hilo-rojo";$("post-category").value=post.category||"";$("post-image").value=post.cover_image_url||"";$("post-image-alt").value=post.cover_image_alt||"";
 const {data,error}=await db.from("editorial_translations").select("*").eq("post_id",id);
 if(error){msg("Article opened, but translations could not load: "+error.message);renderTranslationFields();return;}
 renderTranslationFields(data||[]);
 languages.forEach(([code])=>{if(code===post.source_language){const card=$("translation-fields").querySelector('[data-language="'+code+'"]');if(card){["title","excerpt","body"].forEach(k=>card.querySelector('[data-field="'+k+'"]').value=post[k]||"");if(post.status==="published")card.querySelector('[data-field="status"]').value="approved";}}});
 await loadPosts();
}
async function persistPost(status){
 syncEditor();const title=val("post-title"),body=safeEditorHtml(val("post-body")),source=val("source-language");
 if(!title||!body){msg("Add an article title and text before saving.");return;}
 const slug=val("post-slug")||slugify(title);$("post-slug").value=slug;
 const section=val("post-section");const payload={blog_slug:section==="el-hilo-rojo"?currentBlog:"open-play",section_slug:section,body_format:"html",author_id:user.id,source_language:source,slug,title,excerpt:val("post-excerpt"),body,category:val("post-category"),cover_image_url:val("post-image")||null,cover_image_alt:val("post-image-alt")||null,status,updated_at:new Date().toISOString(),published_at:status==="published"?new Date().toISOString():null};
 msg("Saving article…");
 let result;
 if(currentPostId)result=await db.from("editorial_posts").update(payload).eq("id",currentPostId).select().single();
 else result=await db.from("editorial_posts").insert({...payload,author_id:user.id}).select().single();
 if(result.error){msg("Save failed: "+result.error.message);return;}
 currentPostId=result.data.id;$("post-id").value=currentPostId;$("editor-heading").textContent="Edit article";$("post-form").dataset.published=String(status==="published");
 const sourceTranslation={post_id:currentPostId,language:source,title,excerpt:payload.excerpt,body,body_format:"html",status:status==="published"?"approved":"draft",updated_at:new Date().toISOString(),approved_at:status==="published"?new Date().toISOString():null};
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

const legacySectionById={blues:"music",photography:"photography",cinema:"cinema",history:"history",literature:"literature",science:"science",design:"design",digitalart:"art",comicanime:"art",proportion:"art",bauhaus:"design",marvel:"culture"};
const escapeHtml=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function legacyBody(article){
 const blocks=(article.sections||[]).map(([heading,paragraph])=>"<h2>"+escapeHtml(heading)+"</h2><p>"+escapeHtml(paragraph)+"</p>").join("");
 const credit=article.image?.credit?"<p><em>Image credit: "+escapeHtml(article.image.credit)+"</em></p>":"";
 const refs=(article.refs||[]).length?"<h2>References and further reading</h2><ul>"+article.refs.map(([label,url])=>"<li><a href=\""+escapeHtml(url)+"\">"+escapeHtml(label)+"</a></li>").join("")+"</ul>":"";
 return "<p>"+escapeHtml(article.dek||"")+"</p>"+blocks+credit+refs;
}
async function importLegacyLibrary(){
 const library=window.OPEN_PLAY_ARTICLES;
 if(!library?.es){msg("The existing editorial library could not be loaded.");return;}
 const {data:existing,error}=await db.from("editorial_posts").select("slug,section_slug").eq("blog_slug","open-play");
 if(error){msg("Could not check existing articles: "+error.message);return;}
 const seen=new Set((existing||[]).map(p=>p.section_slug+"::"+p.slug));
 const entries=Object.entries(library.es).filter(([id])=>legacySectionById[id]);
 if(!entries.length){msg("No eligible legacy articles were found.");return;}
 const totalCount=entries.length+Object.keys(window.OPEN_PLAY_SPORTS_ARTICLES||{}).length+4;
 if(!confirm("Import up to "+totalCount+" existing articles as drafts? Existing articles will be skipped. Nothing will be published."))return;
 const langMap=[["es","es"],["en","en"],["it","it"],["fr","fr"],["pt","pt-BR"],["de","de"]];
 let imported=0,skipped=0,failed=0;
 for(const [id,source] of entries){
  const section=legacySectionById[id],slug=slugify(id);
  if(seen.has(section+"::"+slug)){skipped++;continue;}
  const postPayload={blog_slug:"open-play",section_slug:section,author_id:user.id,source_language:"es",slug,title:source.title,excerpt:source.dek||"",body:legacyBody(source),body_format:"html",category:source.category||"",cover_image_url:source.image?.url||null,cover_image_alt:source.image?.alt||"",status:"draft",updated_at:new Date().toISOString(),published_at:null};
  const {data:post,error:postError}=await db.from("editorial_posts").insert(postPayload).select("id").single();
  if(postError){failed++;msg("Import stopped at "+id+": "+postError.message);break;}
  const editions=langMap.map(([legacyCode,dbCode])=>{const article=library[legacyCode]?.[id];if(!article)return null;return {post_id:post.id,language:dbCode,title:article.title||source.title,excerpt:article.dek||"",body:legacyBody(article),body_format:"html",status:"draft",updated_at:new Date().toISOString(),approved_at:null};}).filter(Boolean);
  const {error:translationError}=await db.from("editorial_translations").upsert(editions,{onConflict:"post_id,language"});
  if(translationError){failed++;msg("Article "+id+" imported, but translations need attention: "+translationError.message);break;}
  imported++;seen.add(section+"::"+slug);
 }
 const sportsResult=await importSportsLibrary(seen);imported+=sportsResult.imported;skipped+=sportsResult.skipped;failed+=sportsResult.failed;
 const pageResult=await importStaticPageArticles(seen);imported+=pageResult.imported;skipped+=pageResult.skipped;failed+=pageResult.failed;
 await loadPosts();
 if(!failed)msg("Import complete: "+imported+" articles added as drafts; "+skipped+" existing articles skipped. No articles were published.");
}


function sportsLegacyBody(d,item){
 const parts=[["",d.lead],[d.aTitle,d.a],[d.bTitle,d.b],[d.cTitle,d.c],[d.dTitle,d.d]];
 const content=parts.map(([h,p])=>(h?"<h2>"+escapeHtml(h)+"</h2>":"")+"<p>"+escapeHtml(p||"")+"</p>").join("");
 const quote=d.quote?"<blockquote>"+escapeHtml(d.quote)+"</blockquote>":"";
 const coda=d.coda?"<p>"+escapeHtml(d.coda)+"</p>":"";
 const credit=item.credit?"<p><em>"+escapeHtml(item.credit.replace(/<[^>]*>/g,""))+"</em></p>":"";
 const refs=(item.source||[]).length?"<h2>References and further reading</h2><ul>"+item.source.map(([label,url])=>"<li><a href=\""+escapeHtml(url)+"\">"+escapeHtml(label)+"</a></li>").join("")+"</ul>":"";
 return content+quote+coda+credit+refs;
}
async function importSportsLibrary(seen){
 const library=window.OPEN_PLAY_SPORTS_ARTICLES;if(!library)return {imported:0,skipped:0,failed:0};
 let imported=0,skipped=0,failed=0;
 for(const [file,item] of Object.entries(library)){
  const slug=file.replace(/\.html?$/i,""),section="sports";
  if(seen.has(section+"::"+slug)){skipped++;continue;}
  const d=item.en||item.es;if(!d){skipped++;continue;}
  const payload={blog_slug:"open-play",section_slug:section,author_id:user.id,source_language:item.en?"en":"es",slug,title:d.title,excerpt:d.deck||d.eyebrow||"",body:sportsLegacyBody(d,item),body_format:"html",category:"Sports history",cover_image_url:item.image||null,cover_image_alt:item.alt||"",status:"draft",updated_at:new Date().toISOString(),published_at:null};
  const {data:post,error}=await db.from("editorial_posts").insert(payload).select("id").single();
  if(error){failed++;msg("Sports import stopped at "+slug+": "+error.message);break;}
  const editions=["en","es"].filter(code=>item[code]).map(code=>({post_id:post.id,language:code,title:item[code].title||d.title,excerpt:item[code].deck||"",body:sportsLegacyBody(item[code],item),body_format:"html",status:"draft",updated_at:new Date().toISOString(),approved_at:null}));
  const {error:trError}=await db.from("editorial_translations").upsert(editions,{onConflict:"post_id,language"});
  if(trError){failed++;msg("Sports article "+slug+" imported, but translations need attention: "+trError.message);break;}
  imported++;seen.add(section+"::"+slug);
 }
 return {imported,skipped,failed};
}


async function importStaticPageArticles(seen){
 const pages=[
  {url:"personaje-leo-matiz.html",slug:"leo-matiz",section:"photography",category:"Photography · Profile",kind:"leo"},
  {url:"soccer.html",slug:"millonarios-ballet-azul",section:"sports",category:"Sports history",kind:"soccer"},
  {url:"basketball.html",slug:"pioneers-nba",section:"sports",category:"Basketball history",kind:"sports"},
  {url:"tennis.html",slug:"billie-jean-king",section:"sports",category:"Tennis history",kind:"sports"}
 ];
 let imported=0,skipped=0,failed=0;
 const extract=(doc,entry,lang)=>{
  let panel,content,title,excerpt,image=null,alt="",credit="";
  if(entry.kind==="leo"){
   panel=doc.querySelector('[data-leo-language="'+lang+'"]');content=panel?.querySelector("article");
   title=content?.querySelector("h1")?.textContent?.trim();excerpt=content?.querySelector(".article-lead")?.textContent?.trim();
   const img=content?.querySelector("figure img");if(img){image=img.getAttribute("src");alt=img.getAttribute("alt")||"";}
   credit=content?.querySelector("figure figcaption")?.textContent?.trim()||"";
  }else if(entry.kind==="soccer"){
   panel=doc.querySelector('.millonarios-language-panel[data-panel="'+lang+'"]');content=panel?.querySelector(".millonarios-article");
   title=panel?.querySelector(".millonarios-heading h2")?.textContent?.trim();excerpt=content?.querySelector(".millonarios-lead")?.textContent?.trim();
   const img=panel?.querySelector(".millonarios-photo img");if(img){image=img.getAttribute("src");alt=img.getAttribute("alt")||"";}
   credit=panel?.querySelector(".millonarios-photo figcaption")?.textContent?.trim()||"";
  }else{
   panel=doc.querySelector('.sports-feature-panel[data-panel="'+lang+'"]');content=panel?.querySelector(".sports-history-copy");
   title=panel?.querySelector(".sports-feature-heading h2")?.textContent?.trim();excerpt=content?.querySelector("p")?.textContent?.trim();
  }
  if(!content||!title)return null;
  const clone=content.cloneNode(true);
  clone.querySelectorAll("h1,.eyebrow,.article-lead,.millonarios-lead,figure,img,figcaption,button,nav").forEach(n=>n.remove());
  let body=safeEditorHtml(clone.innerHTML);
  if(credit)body+="<p><em>"+escapeHtml(credit)+"</em></p>";
  return {title,excerpt:excerpt||"",body,image,alt,credit};
 };
 for(const entry of pages){
  if(seen.has(entry.section+"::"+entry.slug)){skipped++;continue;}
  try{
   const response=await fetch(entry.url);if(!response.ok)throw new Error("Could not read "+entry.url);
   const doc=new DOMParser().parseFromString(await response.text(),"text/html");
   const en=extract(doc,entry,"en"),es=extract(doc,entry,"es"),source=en||es;
   if(!source){skipped++;continue;}
   const payload={blog_slug:"open-play",section_slug:entry.section,author_id:user.id,source_language:en?"en":"es",slug:entry.slug,title:source.title,excerpt:source.excerpt,body:source.body,body_format:"html",category:entry.category,cover_image_url:source.image||null,cover_image_alt:source.alt||"",status:"draft",updated_at:new Date().toISOString(),published_at:null};
   const {data:post,error}=await db.from("editorial_posts").insert(payload).select("id").single();
   if(error)throw error;
   const editions=[["en",en],["es",es]].filter(x=>x[1]).map(([language,item])=>({post_id:post.id,language,title:item.title,excerpt:item.excerpt,body:item.body,body_format:"html",status:"draft",updated_at:new Date().toISOString(),approved_at:null}));
   const {error:trError}=await db.from("editorial_translations").upsert(editions,{onConflict:"post_id,language"});
   if(trError)throw trError;
   imported++;seen.add(entry.section+"::"+entry.slug);
  }catch(error){failed++;msg("Page article import stopped at "+entry.url+": "+error.message);break;}
 }
 return {imported,skipped,failed};
}


async function loadPendingComments(){
 const host=$("pending-comments");if(!host||!db)return;
 host.innerHTML='<p class="muted">Loading reader comments…</p>';
 const {data,error}=await db.from("editorial_post_comments").select("id,display_name,comment_text,created_at,post_id").eq("status","pending").order("created_at",{ascending:true}).limit(100);
 host.innerHTML="";
 if(error){host.textContent="Could not load comments: "+error.message;return;}
 if(!data?.length){host.innerHTML='<p class="muted">There are no comments waiting for approval.</p>';return;}
 const ids=[...new Set(data.map(x=>x.post_id))];
 const posts=await db.from("editorial_posts").select("id,title").in("id",ids);
 const titles=new Map((posts.data||[]).map(p=>[p.id,p.title]));
 data.forEach(row=>{
  const card=document.createElement("article");card.className="pending-comment";
  const meta=document.createElement("p");meta.className="eyebrow";meta.textContent=(titles.get(row.post_id)||"Article")+" · "+row.display_name+" · "+new Date(row.created_at).toLocaleString();
  const body=document.createElement("p");body.textContent=row.comment_text;
  const actions=document.createElement("div");actions.className="button-row";
  [["Approve","approved"],["Reject","rejected"]].forEach(([label,status])=>{
   const button=document.createElement("button");button.type="button";button.textContent=label;if(status==="rejected")button.className="secondary";
   button.addEventListener("click",async()=>{
    button.disabled=true;
    const {error:updateError}=await db.from("editorial_post_comments").update({status,moderated_at:new Date().toISOString(),moderated_by:user.id}).eq("id",row.id);
    if(updateError){button.disabled=false;msg("Comment moderation failed: "+updateError.message);return;}
    card.remove();if(!host.children.length)host.innerHTML='<p class="muted">There are no comments waiting for approval.</p>';
    msg(status==="approved"?"Comment approved and visible to readers.":"Comment rejected.");
   });actions.append(button);
  });
  card.append(meta,body,actions);host.append(card);
 });
}

async function startStudio(){
 const {data:{user:u}}=await db.auth.getUser();if(!u)return;
 user=u;
 const {data:m,error}=await db.from("editorial_members").select("role").eq("user_id",u.id).maybeSingle();
 if(error||!m||m.role!=="owner"){$("login-panel").hidden=false;$("studio").hidden=true;$("login-message").textContent=error?error.message:"This account is not registered as an OPEN PLAY editorial owner.";return;}
 $("login-panel").hidden=true;$("studio").hidden=false;
 $("access-label").textContent="Owner · All editorial sections";
 await loadPosts();await loadPendingComments();resetEditor();
}
$("login-form").addEventListener("submit",async e=>{
 e.preventDefault();const f=new FormData(e.currentTarget);$("login-message").textContent="Signing in…";
 const {error}=await db.auth.signInWithPassword({email:f.get("email"),password:f.get("password")});
 if(error){$("login-message").textContent=error.message;return;}await startStudio();
});
$("logout").addEventListener("click",async()=>{await db.auth.signOut();user=null;$("studio").hidden=true;$("login-panel").hidden=false;$("login-message").textContent="You have signed out.";});

$("refresh-comments")?.addEventListener("click",loadPendingComments);
$("new-post").addEventListener("click",resetEditor);
$("import-legacy").addEventListener("click",importLegacyLibrary);
$("post-section").addEventListener("change",async()=>{await loadPosts();resetEditor();});
$("post-body-editor").addEventListener("input",syncEditor);
document.querySelectorAll(".rich-toolbar button").forEach(button=>button.addEventListener("click",()=>{editor().focus();const command=button.dataset.command;if(command==="createLink"){const url=prompt("Enter the link URL (https://…)");if(url&&/^https?:\/\//i.test(url))document.execCommand(command,false,url);}else document.execCommand(command,false,button.dataset.value||null);syncEditor();}));
$("post-title").addEventListener("input",()=>{if(!currentPostId&&!val("post-slug"))$("post-slug").value=slugify(val("post-title"));});
$("source-language").addEventListener("change",fillSourceTranslation);
$("save-draft").addEventListener("click",()=>persistPost("draft"));
$("send-review").addEventListener("click",()=>persistPost("review"));
$("publish-post").addEventListener("click",()=>persistPost("published"));
$("save-translations").addEventListener("click",saveTranslations);
db.auth.getSession().then(({data})=>{if(data.session)startStudio();});
})();