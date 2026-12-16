/* OPEN PLAY Culture — public community client. No secret/service-role key is used. */
(() => {
  "use strict";
  const config = window.OPEN_PLAY_SUPABASE;
  if (!config || !window.supabase || !window.supabase.createClient) {
    const unavailable = (document.documentElement.lang || "en").toLowerCase().startsWith("es")
      ? "Los comentarios no están disponibles en este momento. Puedes seguir explorando la página."
      : "Comments are temporarily unavailable. You can continue exploring this page.";
    document.querySelectorAll("[data-op-comments],#community-comments").forEach(node => { node.textContent = unavailable; });
    document.querySelectorAll("[data-op-reviews]").forEach(node => { node.textContent = unavailable; });
    return;
  }
  const db = window.supabase.createClient(config.url, config.publishableKey);
  const lang = () => (document.documentElement.lang || "en").toLowerCase().startsWith("es") ? "es" : "en";
  const t = (es,en) => lang()==="es" ? es : en;
  const pagePath = location.pathname || "/";
  const sectionKey = (pagePath.split("/").pop() || "home").replace(/[^a-z0-9-]/gi,"").toLowerCase() || "home";
  const visitorKey = "openplay-community-visitor";
  let visitor = "";
  try { visitor = localStorage.getItem(visitorKey) || ""; if (!/^[0-9a-f-]{36}$/i.test(visitor)) { visitor = crypto.randomUUID(); localStorage.setItem(visitorKey,visitor); } } catch { visitor = crypto.randomUUID(); }

  const existingForm = document.getElementById("community-form");
  let root = existingForm ? existingForm.closest(".community-section") : null;
  if (!root) {
    root = document.createElement("section");
    root.className = "op-community";
    root.id = "open-play-community";
    root.innerHTML = `
      <div class="op-community-head">
        <div class="op-community-heading-copy">
          <p class="op-community-kicker">OPEN PLAY · COMMUNITY</p>
          <h2>${t("La conversación continúa aquí","Continue the conversation")}</h2>
          <p>${t("Comparte una idea, recomienda un recurso o deja una valoración. Las aportaciones se revisan antes de publicarse.","Share an idea, recommend a resource or leave a review. Contributions are moderated before publication.")}</p>
        </div>
        <div class="op-community-actions">
          <button type="button" data-op-like>♡ <span>${t("Me gusta","Like")}</span></button>
          <button type="button" data-op-share>↗ <span>${t("Compartir","Share")}</span></button>
          <span class="op-community-status" data-op-event-status role="status" aria-live="polite"></span>
        </div>
      </div>
      <div class="op-community-grid">
        <div class="op-community-panel">
          <h3>${t("Comentarios","Comments")}</h3><div data-op-comments aria-live="polite"><p>${t("Cargando comentarios…","Loading comments…")}</p></div>
        </div>
        <div class="op-community-panel">
          <h3>${t("Participa","Take part")}</h3>
          <form data-op-form>
            <label>${t("Nombre o seudónimo","Name or nickname")}<input name="display_name" maxlength="80" required autocomplete="nickname"></label>
            <label>${t("Tu comentario","Your comment")}<textarea name="comment_text" minlength="2" maxlength="4000" required></textarea></label>
            <label class="op-community-consent"><input type="checkbox" required><span>${t("Autorizo mostrar mi nombre o seudónimo y comentario si son aprobados.","I agree to display my name or nickname and comment if approved.")}</span></label>
            <button type="submit">${t("Enviar comentario","Submit comment")}</button><p class="op-community-status" data-op-form-status role="status" aria-live="polite"></p>
          </form>
          <hr style="border:0;border-top:1px solid #355675;margin:22px 0">
          <h3>${t("Valora esta página","Review this page")}</h3>
          <form data-op-review>
            <label>${t("Nombre o seudónimo","Name or nickname")}<input name="display_name" maxlength="80" required autocomplete="nickname"></label>
            <label>${t("Valoración","Rating")}<select name="rating" required><option value="">—</option><option value="5">★★★★★</option><option value="4">★★★★</option><option value="3">★★★</option><option value="2">★★</option><option value="1">★</option></select></label>
            <label>${t("Reseña (opcional)","Review (optional)")}<textarea name="review_text" maxlength="2000"></textarea></label>
            <label class="op-community-consent"><input type="checkbox" required><span>${t("Acepto que la reseña se publique solo después de ser aprobada.","I agree that the review may be published only after approval.")}</span></label>
            <button type="submit">${t("Enviar valoración","Submit review")}</button><p class="op-community-status" data-op-review-status role="status" aria-live="polite"></p>
          </form>
          <div data-op-reviews class="op-community-review-list"></div>
        </div>
      </div>`;
    const footer = document.querySelector("footer");
    if (footer && footer.parentNode) footer.parentNode.insertBefore(root,footer);
    else document.body.appendChild(root);
  }

  if(existingForm && !root.querySelector("[data-op-like]")){
    const actions=document.createElement("div");actions.className="op-community-actions";actions.innerHTML='<button type="button" data-op-like>♡ '+t("Me gusta","Like")+'</button><button type="button" data-op-share>↗ '+t("Compartir","Share")+'</button><span class="op-community-status" data-op-event-status role="status" aria-live="polite"></span>';
    const intro=root.querySelector(".community-intro");if(intro)root.insertBefore(actions,intro);
    const review=document.createElement("div");review.className="op-community-panel op-review-card";review.style.marginTop="22px";review.innerHTML='<h3>'+t("Valora OPEN PLAY","Review OPEN PLAY")+'</h3><form data-op-review><label>'+t("Nombre o seudónimo","Name or nickname")+'<input name="display_name" maxlength="80" required autocomplete="nickname"></label><label>'+t("Valoración","Rating")+'<select name="rating" required><option value="">—</option><option value="5">★★★★★</option><option value="4">★★★★</option><option value="3">★★★</option><option value="2">★★</option><option value="1">★</option></select></label><label>'+t("Reseña (opcional)","Review (optional)")+'<textarea name="review_text" maxlength="2000"></textarea></label><label class="op-community-consent"><input type="checkbox" required><span>'+t("Acepto que la reseña se publique solo después de ser aprobada.","I agree that the review may be published only after approval.")+'</span></label><button type="submit">'+t("Enviar valoración","Submit review")+'</button><p class="op-community-status" data-op-review-status role="status" aria-live="polite"></p></form><div data-op-reviews class="op-community-review-list"></div>';
    root.appendChild(review);
  }
  const commentList = root.querySelector("[data-op-comments]") || document.getElementById("community-comments");
  const statusBox = root.querySelector("[data-op-event-status]");
  const escapeText = value => String(value ?? "");
  const queryWithTimeout = async query => {
    let timer;
    try {
      const timeout = new Promise((_, reject) => { timer = setTimeout(() => reject(new Error("request-timeout")), 9000); });
      return await Promise.race([query, timeout]);
    } finally { clearTimeout(timer); }
  };
  async function loadPublic(){
    if (commentList) {
      commentList.replaceChildren();
      try {
        const {data,error} = await queryWithTimeout(db.from("community_comments").select("display_name,comment_text,created_at").eq("page_path",pagePath).eq("status","approved").order("created_at",{ascending:false}).limit(30));
        if(error) throw error;
        if(!data.length){commentList.textContent=t("Todavía no hay comentarios aprobados en esta página.","There are no approved comments on this page yet.");}
        else data.forEach(item=>{const article=document.createElement("article");article.className="op-community-item";const name=document.createElement("strong");name.textContent=escapeText(item.display_name);const time=document.createElement("time");time.dateTime=item.created_at;time.textContent=new Date(item.created_at).toLocaleDateString(lang()==="es"?"es-CA":"en-CA");const body=document.createElement("p");body.textContent=escapeText(item.comment_text);article.append(name,time,body);commentList.appendChild(article);});
      } catch(error) {
        commentList.textContent=t("Los comentarios no están disponibles en este momento. Puedes seguir explorando la página.","Comments are temporarily unavailable. You can continue exploring this page.");
        console.warn("OPEN PLAY community comments:",error);
      }
    }
    const reviewList=root.querySelector("[data-op-reviews]");
    if(reviewList){
      reviewList.replaceChildren();
      try {
        const {data,error}=await queryWithTimeout(db.from("community_reviews").select("display_name,rating,review_text,created_at").eq("page_path",pagePath).eq("status","approved").order("created_at",{ascending:false}).limit(15));
        if(error) throw error;
        if(!data.length){reviewList.textContent=t("Aún no hay reseñas aprobadas.","No approved reviews yet.");}
        else data.forEach(item=>{const article=document.createElement("article");article.className="op-community-item";const name=document.createElement("strong");name.textContent=escapeText(item.display_name);const stars=document.createElement("span");stars.textContent=" · "+"★".repeat(item.rating);const body=document.createElement("p");body.textContent=escapeText(item.review_text||"");article.append(name,stars,body);reviewList.appendChild(article);});
      } catch(error) {
        reviewList.textContent=t("Las valoraciones no están disponibles en este momento.","Reviews are temporarily unavailable.");
        console.warn("OPEN PLAY community reviews:",error);
      }
    }
  }
  async function submitRecord(table,payload,status){
    const button=status.closest("form").querySelector('button[type="submit"]');button.disabled=true;status.textContent=t("Enviando…","Sending…");
    try{
      const {error}=await queryWithTimeout(db.from(table).insert(payload));if(error)throw error;
      if(table==="community_comments")window.OPENPLAY_ANALYTICS?.trackCommunity("community_comment_submit",sectionKey);
      if(table==="community_reviews")window.OPENPLAY_ANALYTICS?.trackCommunity("community_review_submit",sectionKey);
      status.textContent=t("Recibido. Quedará visible cuando sea aprobado por moderación.","Received. It will appear after moderator approval.");status.closest("form").reset();
    }
    catch(error){status.textContent=t("No se pudo guardar. Inténtalo de nuevo. ","Could not save. Please try again. ")+(error.message||"");}
    finally{button.disabled=false;}
  }
  const publicForm=root.querySelector("[data-op-form]");
  if(publicForm) publicForm.addEventListener("submit",e=>{e.preventDefault();const d=new FormData(publicForm);submitRecord("community_comments",{page_path:pagePath,section_key:sectionKey,display_name:String(d.get("display_name")).trim(),comment_text:String(d.get("comment_text")).trim(),status:"pending"},publicForm.querySelector("[data-op-form-status]"));});
  const reviewForm=root.querySelector("[data-op-review]");
  if(reviewForm) reviewForm.addEventListener("submit",e=>{e.preventDefault();const d=new FormData(reviewForm);submitRecord("community_reviews",{page_path:pagePath,section_key:sectionKey,display_name:String(d.get("display_name")).trim(),rating:Number(d.get("rating")),review_text:String(d.get("review_text")||"").trim()||null,status:"pending"},reviewForm.querySelector("[data-op-review-status]"));});
  if(existingForm){
    existingForm.addEventListener("submit",async e=>{
      e.preventDefault();const d=new FormData(existingForm);const status=document.getElementById("community-form-status");const submit=existingForm.querySelector('button[type="submit"]');submit.disabled=true;status.textContent=t("Enviando…","Sending…");
      const payload={page_path:pagePath,section_key:"home",display_name:String(d.get("name")||"").trim(),topic:String(d.get("topic")||""),comment_text:String(d.get("message")||"").trim(),status:"pending"};
      try{const {error}=await db.from("community_comments").insert(payload);if(error)throw error;
        window.OPENPLAY_ANALYTICS?.trackCommunity("community_comment_submit","home");
        /* Keep the existing email notification as a secondary channel; database moderation is authoritative. */
        const emailData=Object.fromEntries(d.entries());try{const response=await fetch(existingForm.action,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(emailData)});if(!response.ok)console.warn("OPEN PLAY email notification did not complete",response.status);}catch(emailError){console.warn("OPEN PLAY email notification could not be sent",emailError);}
        existingForm.reset();status.textContent=t("Tu comentario fue recibido y está pendiente de revisión. Gracias por participar.","Your comment was received and is awaiting moderation. Thank you for taking part."); 
      }catch(error){status.textContent=t("No se pudo guardar el comentario: ","Could not save the comment: ")+(error.message||"");}
      finally{submit.disabled=false;}
    });
  }
  const like=root.querySelector("[data-op-like]");if(like)like.addEventListener("click",async()=>{like.disabled=true;const {error}=await db.from("community_events").insert({page_path:pagePath,section_key:sectionKey,event_type:"like",visitor_token:visitor});if(error&&error.code!=="23505"){if(statusBox)statusBox.textContent=t("No se pudo registrar el me gusta.","Could not record the like.");}else{window.OPENPLAY_ANALYTICS?.trackCommunity("community_like",sectionKey);like.textContent="♥ "+t("Te gusta","Liked");if(statusBox)statusBox.textContent=t("Gracias por participar.","Thanks for taking part.");}});
  const share=root.querySelector("[data-op-share]");if(share)share.addEventListener("click",async()=>{const {error}=await db.from("community_events").insert({page_path:pagePath,section_key:sectionKey,event_type:"share",visitor_token:visitor});if(error&&error.code!=="23505"){if(statusBox)statusBox.textContent=t("No se pudo registrar la acción de compartir.","Could not record the share action.");return;}window.OPENPLAY_ANALYTICS?.trackCommunity("community_share",sectionKey);try{if(navigator.share)await navigator.share({title:document.title,url:location.href});else if(navigator.clipboard){await navigator.clipboard.writeText(location.href);if(statusBox)statusBox.textContent=t("Enlace copiado.","Link copied.");}}catch{}});
  loadPublic();
})();
