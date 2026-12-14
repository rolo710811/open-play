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
async function authorize(){
 const {data:{user},error}=await db.auth.getUser();
 if(error||!user){login.hidden=false;dashboard.hidden=true;return;}
 const {data:admin,error:adminError}=await db.from("community_admins").select("user_id").eq("user_id",user.id).maybeSingle();
 if(adminError||!admin){status.textContent="This account is not authorized for OPEN PLAY administration.";await db.auth.signOut();return;}
 login.hidden=true;dashboard.hidden=false;$("logout-button").hidden=false;await loadStats();
}
async function count(table,filter){
 let q=db.from(table).select("id",{count:"exact",head:true});if(filter)q=filter(q);const r=await q;return r.error?null:r.count;
}
async function loadStats(){
 $("access-status").textContent="Loading statistics…";
 const [events,comments,reviews,pending,rows,commentCount,reviewCount]=await Promise.all([
  count("community_events"),count("community_comments"),count("community_reviews"),
  count("community_reviews",q=>q.eq("status","pending")),
  db.from("community_events").select("page_path,event_type,created_at").order("created_at",{ascending:false}).limit(500),
  count("community_comments"),count("community_reviews")
 ]);
 if(rows.error){$("access-status").textContent="Could not load community statistics. Check administrator access and database permissions.";return;}
 const data=rows.data||[];
 const likes=data.filter(x=>x.event_type==="like").length,shares=data.filter(x=>x.event_type==="share").length;
 $("total-events").textContent=events??"—";$("total-likes").textContent=likes;$("total-shares").textContent=shares;
 $("total-feedback").textContent=(commentCount??0)+(reviewCount??0);
 $("comments-count").textContent=commentCount??"—";$("reviews-count").textContent=reviewCount??"—";$("pending-reviews").textContent=pending??"—";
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