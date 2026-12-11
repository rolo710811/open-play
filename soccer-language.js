(function(){
  const languageNames={en:"BILINGUAL EDITION",es:"EDICIÓN BILINGÜE",it:"EDIZIONE MULTILINGUE",fr:"ÉDITION MULTILINGUE",pt:"EDIÇÃO MULTILÍNGUE",de:"MEHRSPRACHIGE AUSGABE"};
  document.querySelectorAll('.millonarios-feature, .world-cup-section').forEach(section=>{
    const buttons=section.querySelectorAll('[data-language]');
    const panels=section.querySelectorAll('[data-panel]');
    if(!buttons.length||!panels.length) return;
    function setLanguage(language){
      if(language==="pt-BR")language="pt";
      panels.forEach(panel=>{panel.hidden=panel.dataset.panel!==language;});
      buttons.forEach(button=>{
        const active=button.dataset.language===language;
        button.classList.toggle('is-active',active);
        button.setAttribute('aria-pressed',active?'true':'false');
      });
      const label=section.querySelector('[data-copy="edition"]');
      if(label) label.textContent=languageNames[language]||languageNames.en;
      document.querySelectorAll('[data-op-sport-language]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.opSportLanguage===language)));
      if(window.openPlaySportsTranslateStatic)window.openPlaySportsTranslateStatic(language);
      const group=section.querySelector('.millonarios-language');
      if(group)group.setAttribute('aria-label',({en:"Choose article language",es:"Elige el idioma del artículo",it:"Scegli la lingua dell’articolo",fr:"Choisir la langue de l’article",pt:"Escolha o idioma do artigo",de:"Artikelsprache auswählen"})[language]);
      if(section.classList.contains('millonarios-feature')) document.documentElement.lang=language==="pt"?"pt-BR":language;
    }
    buttons.forEach(button=>button.addEventListener('click',()=>setLanguage(button.dataset.language)));
    const saved=(()=>{try{return localStorage.getItem('openPlayLanguage')}catch{return null}})();
    setLanguage(['en','es','it','fr','pt','de'].includes(saved)?saved:'en');
  });
})();