(() => {
"use strict";
const c=window.OPEN_PLAY_SUPABASE;if(!c||!window.supabase)return;
const db=window.supabase.createClient(c.url,c.publishableKey);
const $=s=>document.querySelector(s);let filter="pending";
const login=$("#login-card"),dash=$("#dashboard"),status=$("#login-status");
$("#login-form").addEventListener("submit",async e=>{e.preventDefault();const d=new FormData(e.currentTarget);status.textContent="Signing in…";const {error}=await db.auth.signInWithPassword({email:d.get("email"),password:d.get("password")});if(error){status.textContent=error.message;return;}await showDashboard();});
$("#logout-button").addEventListener("click",async()=>{await db.auth.signOut();dash.hidden=true;login.hidden=false;});
async function showDashboard(){const {data:{user}}=await db.auth.getUser();if(!user)return;login.hidden=true;dash.hidden=false;await refresh();}
async function refresh(){
 const out=$("#dashboard-status");out.textContent="Loading…";
 const [pc,pr,ev,comments,reviews,events]=await Promise.all([
 db.from("community_comments").select("id",{count:"exact",head:true}).eq("status","pending"),
 db.from("community_reviews").select("id",{count:"exact",head:true}).eq("status","pending"),
 db.from("community_events").select("id",{count:"exact",head:true}),
 db.from("community_comments").select("*").eq("status",filter).order("created_at",{ascending:false}).limit(100),
 db.from("community_reviews").select("*").eq("status",filter).order("created_at",{ascending:false}).limit(100),
 db.from("community_events").select("page_path,event_type,created_at").order("created_at",{ascending:false}).limit(500)
 ]);
 if([pc,pr,ev,comments,reviews,events].some(x=>x.error)){out.textContent="Could not load moderation data. Confirm that this account is listed in community_admins and that its email is confirmed.";return;}
 $("#pending-comments").textContent=pc.count??0;$("#pending-reviews").textContent=pr.count??0;$("#event-count").textContent=ev.count??0;
 out.textContent="";render([...comments.data.map(x=>({...x,_type:"comment"})),...reviews.data.map(x=>({...x,_type:"review"}))].sort((a,b)=>new Date(b.created_at)-new Date(a.created_at)));
 const grouped={};events.data.forEach(x=>{const k=x.page_path+" · "+x.event_type;grouped[k]=(grouped[k]||0)+1;});$("#activity").textContent=Object.keys(grouped).length?Object.entries(grouped).map(([k,v])=>k+": "+v).join(" | "):"No activity recorded yet.";
}
function render(rows){const host=$("#submissions");host.replaceChildren();if(!rows.length){host.textContent="No submissions in this filter.";return;}rows.forEach(item=>{const article=document.createElement("article");article.className="admin-item";const heading=document.createElement("h3");heading.textContent=(item._type==="comment"?"Comment":"Review")+" · "+item.display_name;const meta=document.createElement("small");meta.textContent=item.page_path+" · "+new Date(item.created_at).toLocaleString();const body=document.createElement("p");body.textContent=item._type==="comment"?(item.topic?item.topic+" — ":"")+item.comment_text:"Rating: "+item.rating+"/5"+(item.review_text?" — "+item.review_text:"");const actions=document.createElement("div");actions.className="admin-actions";if(filter!=="approved"){const yes=document.createElement("button");yes.className="approve";yes.textContent="Approve";yes.onclick=()=>moderate(item,"approved");actions.append(yes);}if(filter!=="rejected"){const no=document.createElement("button");no.className="reject";no.textContent="Reject";no.onclick=()=>moderate(item,"rejected");actions.append(no);}article.append(heading,meta,body,actions);host.append(article);});}
async function moderate(item,state){$("#dashboard-status").textContent="Saving…";const table=item._type==="comment"?"community_comments":"community_reviews";const {data:{user}}=await db.auth.getUser();const {error}=await db.from(table).update({status:state,reviewed_at:new Date().toISOString(),reviewed_by:user.id}).eq("id",item.id);if(error){$("#dashboard-status").textContent=error.message;return;}await refresh();}
document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.filter;document.querySelectorAll("[data-filter]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));refresh();}));
db.auth.getSession().then(({data})=>{if(data.session)showDashboard();});
})();