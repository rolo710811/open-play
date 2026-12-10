(function(){
  document.querySelectorAll('.millonarios-feature, .world-cup-section').forEach(section=>{
    const buttons=section.querySelectorAll('[data-language]');
    const panels=section.querySelectorAll('[data-panel]');
    if(!buttons.length||!panels.length) return;
    function setLanguage(language){
      language=["es","en","it","fr","pt-BR","de"].includes(language)?language:"en";
      const contentLanguage=language==="es"?"es":"en";
      panels.forEach(panel=>{panel.hidden=panel.dataset.panel!==contentLanguage;});
      buttons.forEach(button=>{
        const active=button.dataset.language===language;
        button.classList.toggle('is-active',active);
        button.setAttribute('aria-pressed',active?'true':'false');
      });
      const label=section.querySelector('[data-copy="edition"]');
      if(label) label.textContent=({es:"EDICIÓN BILINGÜE",en:"BILINGUAL EDITION",it:"EDIZIONE BILINGUE",fr:"ÉDITION BILINGUE","pt-BR":"EDIÇÃO BILÍNGUE",de:"BILINGUALE AUSGABE"})[language];
      if(section.classList.contains('millonarios-feature')) document.documentElement.lang=language;
    }
    buttons.forEach(button=>button.addEventListener('click',()=>{setLanguage(button.dataset.language);try{localStorage.setItem('openPlayLanguage',button.dataset.language)}catch{}}));
    document.querySelectorAll('[data-op-sport-language]').forEach(button=>button.addEventListener('click',()=>setLanguage(button.dataset.opSportLanguage)));
    let saved='en';try{saved=localStorage.getItem('openPlayLanguage')||'en'}catch{}
    setLanguage(['es','en','it','fr','pt-BR','de'].includes(saved)?saved:'en');
  });
})();