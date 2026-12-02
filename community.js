(() => {
  const form=document.getElementById("community-form");
  const list=document.getElementById("community-comments");
  if(!form||!list)return;
  const status=document.getElementById("community-form-status");
  const submit=form.querySelector('button[type="submit"]');
  const lang=()=>document.documentElement.lang==="en"?"en":"es";
  const msg=(es,en)=>lang()==="en"?en:es;
  const render=async()=>{
    list.replaceChildren();
    try{
      const response=await fetch("community-approved.json",{cache:"no-store"});
      if(!response.ok)throw new Error("load failed");
      const comments=await response.json();
      if(!Array.isArray(comments)||comments.length===0){const p=document.createElement("p");p.textContent=msg("No hay comentarios aprobados todavía. ¡Puedes ser la primera persona en participar!","There are no approved comments yet. You can be the first to take part!");list.appendChild(p);return;}
      comments.filter(x=>x&&typeof x.name==="string"&&typeof x.comment==="string").forEach(item=>{
        const article=document.createElement("article");article.className="community-comment";
        const name=document.createElement("strong");name.textContent=item.name;article.appendChild(name);
        if(typeof item.date==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(item.date)){const time=document.createElement("time");time.dateTime=item.date;time.textContent=item.date;article.appendChild(time);}
        const body=document.createElement("p");body.textContent=item.comment;article.appendChild(body);list.appendChild(article);
      });
    }catch{const p=document.createElement("p");p.textContent=msg("No pudimos cargar los comentarios en este momento.","Comments could not be loaded right now.");list.appendChild(p);}
  };
  form.addEventListener("submit",async event=>{
    event.preventDefault();
    if(!form.reportValidity()){status.textContent=msg("Por favor, completa los campos obligatorios y acepta la moderación.","Please complete the required fields and agree to moderation.");return;}
    const data=Object.fromEntries(new FormData(form).entries());
    submit.disabled=true;status.textContent=msg("Enviando tu comentario…","Sending your comment…");
    try{
      const response=await fetch(form.action,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(data)});
      const raw=await response.text();
      let result={};
      try{result=JSON.parse(raw);}catch{}
      if(!response.ok||!(result.success==="true"||result.success===true)){
        const reason=typeof result.message==="string"&&result.message.trim()?result.message.trim():"HTTP "+response.status;
        throw new Error(reason);
      }
      form.reset();status.textContent=msg("Tu comentario fue recibido y está pendiente de revisión. Gracias por participar.","Your comment was received and is awaiting review. Thank you for taking part.");
    }catch(error){
      const reason=error&&typeof error.message==="string"?error.message:"";
      status.textContent=reason?msg("FormSubmit informa: "+reason,"FormSubmit reports: "+reason):msg("No se pudo conectar con FormSubmit. Comprueba tu conexión e inténtalo de nuevo.","Could not connect to FormSubmit. Check your connection and try again.");
    }
    finally{submit.disabled=false;}
  });
  document.querySelectorAll(".language-option").forEach(button=>button.addEventListener("click",()=>window.setTimeout(render,0)));
  render();
})();