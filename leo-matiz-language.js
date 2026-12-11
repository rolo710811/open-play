(() => {
  const sections=[...document.querySelectorAll("[data-leo-language]")];
  const buttons=[...document.querySelectorAll(".language-option[data-language]")];
  const meta=selector=>document.querySelector(selector);
  const titles={es:"Leo Matiz: el mundo a través de una cámara | OPEN PLAY",en:"Leo Matiz: the world through a camera | OPEN PLAY",it:"Leo Matiz: il mondo attraverso una macchina fotografica | OPEN PLAY",fr:"Leo Matiz : le monde à travers un appareil photo | OPEN PLAY","pt-BR":"Leo Matiz: o mundo através de uma câmera | OPEN PLAY",de:"Leo Matiz: die Welt durch eine Kamera | OPEN PLAY"};
  const descriptions={es:"Un perfil editorial de Leo Matiz: fotoperiodismo, mirada social, viajes, arte y memoria visual en Colombia y América Latina.",en:"An editorial profile of Leo Matiz: photojournalism, social vision, travel, art and visual memory in Colombia and Latin America.",it:"Un profilo editoriale di Leo Matiz: fotogiornalismo, visione sociale, viaggi, arte e memoria visiva in Colombia e in America Latina.",fr:"Un portrait éditorial de Leo Matiz : photojournalisme, regard social, voyages, art et mémoire visuelle en Colombie et en Amérique latine.","pt-BR":"Um perfil editorial de Leo Matiz: fotojornalismo, visão social, viagens, arte e memória visual na Colômbia e na América Latina.",de:"Ein redaktionelles Porträt von Leo Matiz: Fotojournalismus, gesellschaftlicher Blick, Reisen, Kunst und visuelles Gedächtnis in Kolumbien und Lateinamerika."};
  const labels={es:"Selector de idioma",en:"Language selector",it:"Selettore della lingua",fr:"Sélecteur de langue","pt-BR":"Seletor de idioma",de:"Sprachauswahl"};
  const applyLanguage=lang=>{
    if(!Object.prototype.hasOwnProperty.call(titles,lang))lang="es";
    const contentLanguage=lang==="es"?"es":"en";
    sections.forEach(section=>{section.hidden=section.dataset.leoLanguage!==contentLanguage});
    document.documentElement.lang=lang;document.title=titles[lang];
    const description=meta('meta[name="description"]');if(description)description.content=descriptions[lang];
    const ogTitle=meta('meta[property="og:title"]');if(ogTitle)ogTitle.content=titles[lang].replace(" | OPEN PLAY","");
    const ogDescription=meta('meta[property="og:description"]');if(ogDescription)ogDescription.content=descriptions[lang];
    const group=document.querySelector(".language-switch");if(group)group.setAttribute("aria-label",labels[lang]);
    buttons.forEach(button=>{const active=button.dataset.language===lang;button.classList.toggle("is-active",active);button.setAttribute("aria-pressed",String(active))});
    try{localStorage.setItem("openPlayLanguage",lang)}catch{}
  };
  buttons.forEach(button=>button.addEventListener("click",()=>applyLanguage(button.dataset.language)));
  let saved="es";try{saved=localStorage.getItem("openPlayLanguage")||"es"}catch{} if(saved==="pt")saved="pt-BR";
  applyLanguage(["es","en","it","fr","pt-BR","de"].includes(saved)?saved:"es");
})();