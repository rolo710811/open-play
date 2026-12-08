(() => {
  const section=document.querySelector("#comunidad");
  if(!section)return;
  const group=section.querySelector(".community-stars");
  const hidden=section.querySelector("#community-rating-value");
  const status=section.querySelector(".community-rating-value");
  const form=section.querySelector("#community-form");
  if(!group||!hidden||!status)return;
  const buttons=[...group.querySelectorAll("[data-rating]")];
  const labels=["","No nos convenció","Podemos mejorar","Está bien","Muy bien","¡Excelente!"];
  const select=value=>{
    hidden.value=String(value);
    buttons.forEach(button=>{
      const active=Number(button.dataset.rating)<=value;
      button.classList.toggle("is-lit",active);
      button.setAttribute("aria-checked",String(Number(button.dataset.rating)===value));
    });
    status.textContent=value+" / 5 · "+labels[value];
  };
  buttons.forEach((button,index)=>{
    button.addEventListener("click",()=>select(Number(button.dataset.rating)));
    button.addEventListener("keydown",event=>{
      if(!["ArrowLeft","ArrowRight","Home","End"].includes(event.key))return;
      event.preventDefault();
      const next=event.key==="Home"?0:event.key==="End"?4:event.key==="ArrowRight"?Math.min(4,index+1):Math.max(0,index-1);
      buttons[next].focus();
      select(next+1);
    });
  });
  form?.addEventListener("reset",()=>window.setTimeout(()=>{
    hidden.value="";
    buttons.forEach(button=>{button.classList.remove("is-lit");button.setAttribute("aria-checked","false");});
    status.textContent="Selecciona de 1 a 5";
  },0));
})();