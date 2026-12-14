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
$("refresh-button").addEventListener("click",async()=>{await loadStats();await loadChallengeStats();await loadSearchStats();});
$("ga-refresh").addEventListener("click",loadGaReports);
$("ga-range").addEventListener("change",async()=>{await loadGaReports();await loadChallengeStats();await loadSearchStats();});
async function authorize(){
 const {data:{user},error}=await db.auth.getUser();
 if(error||!user){login.hidden=false;dashboard.hidden=true;return;}
 const {data:admin,error:adminError}=await db.from("community_admins").select("user_id").eq("user_id",user.id).maybeSingle();
 if(adminError||!admin){status.textContent="This account is not authorized for OPEN PLAY administration.";await db.auth.signOut();return;}
 login.hidden=true;dashboard.hidden=false;$("logout-button").hidden=false;await loadStats();await loadGaReports();await loadChallengeStats();await loadSearchStats();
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
async function loadSearchStats(){
 const status=$("search-status");status.textContent="Loading search analytics…";
 const rangeDays={"7daysAgo":7,"30daysAgo":30,"90daysAgo":90}[$("ga-range").value]||30;
 const since=new Date(Date.now()-rangeDays*24*60*60*1000).toISOString();
 const {data,error}=await db.from("search_topic_events").select("topic_key,created_at").gte("created_at",since).order("created_at",{ascending:false}).limit(10000);
 if(error){status.textContent="Search analytics unavailable: "+error.message;return;}
 const events=data||[],counts={};events.forEach(x=>counts[x.topic_key]=(counts[x.topic_key]||0)+1);
 $("search-total").textContent=events.length.toLocaleString();
 $("search-topics").textContent=Object.keys(counts).length.toLocaleString();
 renderGaTable("search-by-topic",["Topic","Searches"],Object.entries(counts).sort((a,b)=>b[1]-a[1]).map(([k,n])=>[k,Number(n).toLocaleString()]));
 status.textContent="Search-topic statistics · last "+rangeDays+" days · "+events.length+" records.";
}
async function loadChallengeStats(){
 const status=$("challenge-status");status.textContent="Loading challenge analytics…";
 const rangeDays={"7daysAgo":7,"30daysAgo":30,"90daysAgo":90}[$("ga-range").value]||30;
 const since=new Date(Date.now()-rangeDays*24*60*60*1000).toISOString();
 const {data,error}=await db.from("challenge_events").select("challenge_name,event_type,mode,level,score,total_questions,correct_answers,passed,created_at").gte("created_at",since).order("created_at",{ascending:false}).limit(10000);
 if(error){status.textContent="Challenge statistics unavailable: "+error.message;return;}
 const events=data||[],starts=events.filter(x=>x.event_type==="start"),answers=events.filter(x=>x.event_type==="answer"),completions=events.filter(x=>x.event_type==="complete");
 const fmt=n=>Number(n||0).toLocaleString();
 $("challenge-starts").textContent=fmt(starts.length);
 $("challenge-completions").textContent=fmt(completions.length);
 $("challenge-answers").textContent=fmt(answers.length);
 const avg=completions.length?completions.reduce((s,x)=>s+Number(x.score||0),0)/completions.length:null;
 $("challenge-average-score").textContent=avg===null?"—":avg.toFixed(1);
 const group=(items,key)=>{const out={};items.forEach(x=>{const k=x[key]||"Unknown";out[k]=(out[k]||0)+1;});return Object.entries(out).sort((a,b)=>b[1]-a[1]);};
 renderGaTable("challenge-by-type",["Challenge","Starts","Completions","Answers"],["culture","sports","cinema"].map(k=>[k,fmt(starts.filter(x=>x.challenge_name===k).length),fmt(completions.filter(x=>x.challenge_name===k).length),fmt(answers.filter(x=>x.challenge_name===k).length)]));
 renderGaTable("challenge-by-level",["Level","Completions"],group(completions,"level").map(([k,n])=>[k,fmt(n)]));
 const types=["culture","sports","cinema"];
 renderGaTable("challenge-rates",["Challenge","Completion rate","Pass rate"],types.map(k=>{
  const s=starts.filter(x=>x.challenge_name===k).length,c=completions.filter(x=>x.challenge_name===k),passed=c.filter(x=>x.passed===true).length;
  return [k,s?(c.length/s*100).toFixed(1)+"%":"—",c.length?(passed/c.length*100).toFixed(1)+"%":"—"];
 }));
 renderGaTable("challenge-modes",["Mode","Completions"],group(completions,"mode").map(([k,n])=>[k,fmt(n)]));
 status.textContent="Challenge statistics · last "+rangeDays+" days · "+events.length+" event records. "+(events.length===10000?"Showing latest 10,000 records.":"");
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