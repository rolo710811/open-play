/* OPEN PLAY — accessible mobile navigation enhancement */
(() => {
 const headers=[...document.querySelectorAll("header.topbar,header.editorial-top")];
 headers.forEach((header,index)=>{
  const nav=header.querySelector(".main-nav");
  if(!nav||header.querySelector(".mobile-nav-toggle"))return;
  const brand=header.querySelector(".brand");
  const button=document.createElement("button");
  button.type="button";button.className="mobile-nav-toggle";
  button.setAttribute("aria-controls",nav.id||("op-mobile-nav-"+index));
  if(!nav.id)nav.id="op-mobile-nav-"+index;
  button.setAttribute("aria-expanded","false");
  button.innerHTML='<span class="menu-glyph" aria-hidden="true">☰</span><span>Menú</span>';
  if(brand)brand.insertAdjacentElement("afterend",button);else header.insertBefore(button,nav);
  const close=()=>{nav.classList.remove("is-mobile-open");button.setAttribute("aria-expanded","false");button.querySelector(".menu-glyph").textContent="☰";};
  button.addEventListener("click",()=>{
   const open=button.getAttribute("aria-expanded")!=="true";
   nav.classList.toggle("is-mobile-open",open);button.setAttribute("aria-expanded",String(open));
   button.querySelector(".menu-glyph").textContent=open?"×":"☰";
   if(open)nav.querySelector("a,summary")?.focus();
  });
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{if(matchMedia("(max-width: 1000px)").matches)close();}));
  document.addEventListener("keydown",event=>{if(event.key==="Escape"&&button.getAttribute("aria-expanded")==="true"){close();button.focus();}});
  document.addEventListener("click",event=>{if(!header.contains(event.target)&&button.getAttribute("aria-expanded")==="true")close();});
  window.addEventListener("resize",()=>{if(!matchMedia("(max-width: 1000px)").matches)close();},{passive:true});
 });

 // Accessible floating return-to-top control for long editorial pages.
 if(!document.getElementById("op-back-to-top")){
  const topButton=document.createElement("button");
  topButton.id="op-back-to-top";
  topButton.type="button";
  topButton.className="op-back-to-top";
  topButton.textContent="↑ Go to top";
  topButton.setAttribute("aria-label","Go to top of page");
  topButton.hidden=true;
  document.body.appendChild(topButton);
  const updateTopButton=()=>{topButton.hidden=window.scrollY<420;};
  window.addEventListener("scroll",updateTopButton,{passive:true});
  topButton.addEventListener("click",()=>{
   const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
   window.scrollTo({top:0,behavior:reduceMotion?"auto":"smooth"});
  });
  updateTopButton();
 }

})();