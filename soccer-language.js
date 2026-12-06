(function(){
  const section=document.querySelector('.millonarios-feature');
  if(!section) return;
  const buttons=section.querySelectorAll('[data-language]');
  const panels=section.querySelectorAll('[data-panel]');
  function setLanguage(language){
    panels.forEach(panel=>{panel.hidden=panel.dataset.panel!==language;});
    buttons.forEach(button=>{
      const active=button.dataset.language===language;
      button.classList.toggle('is-active',active);
      button.setAttribute('aria-pressed',active?'true':'false');
    });
    const label=section.querySelector('[data-copy="edition"]');
    if(label) label.textContent=language==='es'?'EDICIÓN BILINGÜE':'BILINGUAL EDITION';
    document.documentElement.lang=language;
  }
  buttons.forEach(button=>button.addEventListener('click',()=>setLanguage(button.dataset.language)));
  setLanguage('en');
})();