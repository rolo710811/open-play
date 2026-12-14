(() => {
"use strict";
const config=window.OPEN_PLAY_SUPABASE;
if(!config||!window.supabase){document.body.innerHTML="<p>Supabase configuration unavailable.</p>";return;}
const db=window.supabase.createClient(config.url,config.publishableKey);
const $=id=>document.getElementById(id);
const login=$("login-card"),dashboard=$("dashboard"),status=$("login-status");
$("login-form").addEventListener("submit",async e=>{
 e.preventDefault();const form=new FormData(e.currentTarget);status.textContent="Signing in…";
 const {error}=await db.auth.signInWithPassword({email:form.get("email"),password:form.get("password")});
 if(error){status.textContent=error.message;return;}await authorize();
});
$("logout-button").addEventListener("click",async()=>{await db.auth.signOut();dashboard.hidden=true;login.hidden=false;$("logout-button").hidden=true;});
$("refresh-button").addEventListener("click",loadStats);
$("ga-refresh").addEventListener("click",loadGaReports);
async function authorize(){
 const {data:{user},error}=await db.auth.getUser();
 if(error||!user){login.hidden=false;dashboard.hidden=true;return;}
 const {data:admin,error:adminError}=await db.from("community_admins").select("user_id").eq("user_id",user.id).maybeSingle();
 if(adminError||!admin){status.textContent="This account is not authorized for OPEN PLAY administration.";await db.auth.signOut();return;}
 login.hidden=true;dashboard.hidden=false;$("logout-button").hidden=false;await loadStats();await loadGaReports();
}
async function count(table,filter){
 let q=db.from(table).select("id",{count:"exact",head:true});if(filter)q=filter(q);const r=await q;return r.error?null:r.count;
}

function fmtDuration(value){const n=Math.max(0,Math.round(Number(value)||0));return Math.floor(n/60)+"m "+(n%60)+"s";}
function renderGaTable(id,headers,data){
 const host=$(id);host.replaceChildren();
 if(!data||!data.length){const p=document.createElement("p");p.textContent="No data for this period.";host.append(p);return;}
 const table=document.createElement("table"),thead=document.createElement("thead"),tr=document.createElement("tr");
 headers.forEach(x=>{const th=document.createElement("th");th.textContent=x;tr.append(th);});thead.append(tr);table.append(thead);
 const tbody=document.createElement("tbody");data.forEach(row=>{const r=document.createElement("tr");row.forEach((value,i)=>{const td=document.createElement("td");td.textContent=String(value);r.append(td);});tbody.append(r);});table.append(tbody);host.append(table);
}
async function loadGaReports(){
 const out=$("ga-status");out.textContent="Connecting securely to Google Analytics…";
 $("ga-refresh").disabled=true;
 try{
  const {data,error}=await db.functions.invoke("open-play-analytics",{body:{range:$("ga-range").value}});
  if(error)throw error;
  if(data?.setupRequired)throw new Error(data.error||"Google credentials have not been configured in Supabase.");
  if(data?.error)throw new Error(data.error);
  const m=data.summary||[];
  const n=(i)=>Number(m[i]||0);
  $("ga-users").textContent=n(0).toLocaleString();
  $("ga-new-users").textContent=n(1).toLocaleString();
  $("ga-sessions").textContent=n(2).toLocaleString();
  $("ga-pageviews").textContent=n(3).toLocaleString();
  $("ga-engagement").textContent=(n(4)*100).toFixed(1)+"%";
  $("ga-duration").textContent=fmtDuration(n(5));
  $("ga-realtime").textContent=Number(data.realtime||0).toLocaleString();
  renderGaTable("ga-pages",["Page","Views","Users"],(data.pages||[]).map(x=>[x.dimensions[1]||x.dimensions[0],Number(x.metrics[0]||0).toLocaleString(),Number(x.metrics[1]||0).toLocaleString()]));
  renderGaTable("ga-countries",["Country","Users"],(data.countries||[]).map(x=>[x.dimensions[0],Number(x.metrics[0]||0).toLocaleString()]));
  renderGaTable("ga-devices",["Device","Users"],(data.devices||[]).map(x=>[x.dimensions[0],Number(x.metrics[0]||0).toLocaleString()]));
  renderGaTable("ga-channels",["Channel","Sessions","Users"],(data.channels||[]).map(x=>[x.dimensions[0],Number(x.metrics[0]||0).toLocaleString(),Number(x.metrics[1]||0).toLocaleString()]));
  renderGaTable("ga-daily",["Date","Users","Sessions","Views"],(data.daily||[]).map(x=>[x.dimensions[0],...x.metrics.map(v=>Number(v||0).toLocaleString())]));
  out.textContent="Google Analytics reports updated · "+new Date(data.generatedAt).toLocaleString();
 }catch(error){
  out.textContent=error?.message||"Unable to load Google Analytics reports.";
 }finally{$("ga-refresh").disabled=false;}
}
async function loadStats(){
 $("access-status").textContent="Loading statistics…";
 const [events,commentCount,reviewCount,pending,rows,likesCount,sharesCount,publishedPosts,draftPosts,reviewPosts,translations,editorialComments,postComments,newsItems,pendingComments,pendingEditorialComments,pendingPostComments]=await Promise.all([
  count("community_events"),count("community_comments"),count("community_reviews"),
  count("community_reviews",q=>q.eq("status","pending")),
  db.from("community_events").select("page_path,event_type,created_at").order("created_at",{ascending:false}).limit(500),
  count("community_events",q=>q.eq("event_type","like")),
  count("community_events",q=>q.eq("event_type","share")),
  count("editorial_posts",q=>q.eq("status","published")),
  count("editorial_posts",q=>q.eq("status","draft")),
  count("editorial_posts",q=>q.eq("status","review")),
  count("editorial_translations"),count("editorial_comments"),count("editorial_post_comments"),
  count("open_play_news_items"),
  count("community_comments",q=>q.eq("status","pending")),
  count("editorial_comments",q=>q.eq("status","pending")),
  count("editorial_post_comments",q=>q.eq("status","pending"))
 ]);
 if(rows.error){$("access-status").textContent="Could not load community statistics. Check administrator access and database permissions.";return;}
 const data=rows.data||[];
 $("total-events").textContent=events??"—";$("total-likes").textContent=likesCount??"—";$("total-shares").textContent=sharesCount??"—";
 $("total-feedback").textContent=(commentCount??0)+(reviewCount??0);
 $("comments-count").textContent=commentCount??"—";$("reviews-count").textContent=reviewCount??"—";$("pending-reviews").textContent=pending??"—";
 $("published-posts").textContent=publishedPosts??"—";$("draft-posts").textContent=draftPosts??"—";$("review-posts").textContent=reviewPosts??"—";
 $("translation-count").textContent=translations??"—";$("blog-comments").textContent=(editorialComments??0)+(postComments??0);
 $("news-items").textContent=newsItems??"—";$("pending-comments").textContent=(pendingComments??0)+(pendingEditorialComments??0)+(pendingPostComments??0);
 $("pending-reviews-all").textContent=pending??"—";
 const grouped={};data.forEach(x=>{const key=x.page_path||"/";grouped[key]=(grouped[key]||0)+1;});
 const pairs=Object.entries(grouped).sort((a,b)=>b[1]-a[1]);const max=Math.max(1,...pairs.map(x=>x[1]));
 $("activity-list").replaceChildren();
 if(!pairs.length){$("activity-list").textContent="No community interactions recorded yet.";}else pairs.forEach(([path,n])=>{
  const row=document.createElement("div");row.className="activity-row";
  const label=document.createElement("span");label.className="activity-label";label.textContent=path;
  const value=document.createElement("strong");value.className="activity-count";value.textContent=n;
  const track=document.createElement("div");track.className="bar-track";const fill=document.createElement("div");fill.className="bar-fill";fill.style.width=(n/max*100)+"%";track.append(fill);
  row.append(label,value,track);$("activity-list").append(row);
 });
 $("recent-events").replaceChildren();
 if(!data.length){$("recent-events").textContent="No recent interactions.";}else data.slice(0,12).forEach(x=>{
  const row=document.createElement("div");row.className="recent-item";const label=document.createElement("span");label.textContent=(x.event_type==="like"?"Like":"Share")+" · "+x.page_path;
  const date=document.createElement("small");date.textContent=new Date(x.created_at).toLocaleString();row.append(label,date);$("recent-events").append(row);
 });
 $("access-status").textContent="Community statistics updated.";
 $("last-updated").textContent="Last updated: "+new Date().toLocaleString();
}
db.auth.getSession().then(({data})=>{if(data.session)authorize();});
})();