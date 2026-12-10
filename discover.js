(() => {
  // Fotografías de Wikimedia Commons y Library of Congress; créditos en el registro PHOTO-CREDITS-2026-12-02.md.
  const imageById = {};
  const labels = {cine:"Cine", cultura:"Arte y cultura", ciencia:"Ciencia", comunidad:"Inclusión y aprendizaje"};
  const discoverLocales={"it":{"kicker":"OPEN PLAY · NUOVI SGUARDI","title":"Scopri per argomento","intro":"Esplora storie, idee e conoscenze provenienti da diverse parti del mondo.","searchLabel":"Cerca in Scopri per argomento","placeholder":"Che cosa vorresti scoprire?","filter":"Filtra per categoria","all":"Tutti","free":"Accesso gratuito indicato","check":"Verifica le condizioni di accesso","access":"Accessibilità: ","visit":"Visita la fonte ufficiale","visitAria":"Visita la fonte ufficiale: ","disclaimer":"Le miniature provengono da archivi e collezioni con condizioni di riutilizzo identificate. Consulta crediti e licenze nel registro dei diritti di OPEN PLAY. Disponibilità, lingua e accessibilità delle risorse esterne possono variare.","status":"risorse disponibili in questa selezione.","empty":"Nessun risultato. Prova un’altra parola o categoria.","error":"Il catalogo per argomento non è al momento disponibile. Il resto di OPEN PLAY rimane accessibile; riprova tra poco.","nav":"Scopri per argomento","categories":{"Cine":"Cinema","Documentales":"Documentari","Fotografía":"Fotografia","Historia":"Storia","Arte y cultura":"Arte e cultura","Ciencia":"Scienza","Inclusión y aprendizaje":"Inclusione e apprendimento"}},"fr":{"kicker":"OPEN PLAY · NOUVEAUX REGARDS","title":"Découvrir par thème","intro":"Explorez des histoires, des idées et des connaissances venues de différentes régions du monde.","searchLabel":"Rechercher dans Découvrir par thème","placeholder":"Que souhaitez-vous découvrir ?","filter":"Filtrer par catégorie","all":"Tout","free":"Accès gratuit indiqué","check":"Vérifier les conditions d’accès","access":"Accessibilité : ","visit":"Visiter la source officielle","visitAria":"Visiter la source officielle : ","disclaimer":"Les vignettes proviennent d’archives et de collections dont les conditions de réutilisation ont été identifiées. Consultez les crédits et licences dans le registre des droits d’OPEN PLAY. La disponibilité, la langue et l’accessibilité des ressources externes peuvent varier.","status":"ressources disponibles dans cette sélection.","empty":"Aucun résultat. Essayez un autre mot ou une autre catégorie.","error":"Le catalogue thématique est momentanément indisponible. Le reste d’OPEN PLAY demeure accessible ; veuillez réessayer bientôt.","nav":"Découvrir par thème","categories":{"Cine":"Cinéma","Documentales":"Documentaires","Fotografía":"Photographie","Historia":"Histoire","Arte y cultura":"Art et culture","Ciencia":"Sciences","Inclusión y aprendizaje":"Inclusion et apprentissage"}},"pt-BR":{"kicker":"OPEN PLAY · NOVOS OLHARES","title":"Descubra por tema","intro":"Explore histórias, ideias e conhecimentos de diferentes partes do mundo.","searchLabel":"Pesquisar em Descubra por tema","placeholder":"O que você gostaria de descobrir?","filter":"Filtrar por categoria","all":"Todos","free":"Acesso gratuito indicado","check":"Consulte as condições de acesso","access":"Acessibilidade: ","visit":"Visitar fonte oficial","visitAria":"Visitar fonte oficial: ","disclaimer":"As miniaturas são fotografias de arquivos e coleções com condições de reutilização identificadas. Consulte os créditos e as licenças no registro de direitos da OPEN PLAY. A disponibilidade, o idioma e a acessibilidade de cada recurso externo podem variar.","status":"recursos disponíveis nesta seleção.","empty":"Nenhum resultado. Tente outra palavra ou categoria.","error":"O catálogo por temas não está disponível no momento. O restante da OPEN PLAY continua acessível; tente novamente em instantes.","nav":"Descubra por tema","categories":{"Cine":"Cinema","Documentales":"Documentários","Fotografía":"Fotografia","Historia":"História","Arte y cultura":"Arte e cultura","Ciencia":"Ciência","Inclusión y aprendizaje":"Inclusão e aprendizagem"}},"de":{"kicker":"OPEN PLAY · NEUE PERSPEKTIVEN","title":"Nach Themen entdecken","intro":"Entdecke Geschichten, Ideen und Wissen aus verschiedenen Teilen der Welt.","searchLabel":"Themenkatalog durchsuchen","placeholder":"Was möchtest du entdecken?","filter":"Nach Kategorie filtern","all":"Alle","free":"Kostenloser Zugang angegeben","check":"Zugangsbedingungen prüfen","access":"Barrierefreiheit: ","visit":"Offizielle Quelle besuchen","visitAria":"Offizielle Quelle besuchen: ","disclaimer":"Die Vorschaubilder stammen aus Archiven und Sammlungen mit geprüften Wiederverwendungsbedingungen. Bildnachweise und Lizenzen findest du im Rechteverzeichnis von OPEN PLAY. Verfügbarkeit, Sprache und Barrierefreiheit externer Ressourcen können variieren.","status":"Ressourcen in dieser Auswahl verfügbar.","empty":"Keine Ergebnisse. Versuche ein anderes Wort oder eine andere Kategorie.","error":"Der Themenkatalog ist derzeit nicht verfügbar. Der Rest von OPEN PLAY bleibt zugänglich; bitte versuche es später erneut.","nav":"Nach Themen entdecken","categories":{"Cine":"Film","Documentales":"Dokumentationen","Fotografía":"Fotografie","Historia":"Geschichte","Arte y cultura":"Kunst und Kultur","Ciencia":"Wissenschaft","Inclusión y aprendizaje":"Inklusion und Lernen"}}};
  let discoverLang="es";try{const saved=localStorage.getItem("openPlayLanguage");if(["es","en","it","fr","pt-BR","de"].includes(saved))discoverLang=saved}catch{}
  const dText=(key,es,en)=>discoverLang==="es"?es:discoverLang==="en"?en:(discoverLocales[discoverLang]?.[key]||en);
  const dCategory=category=>discoverLang==="es"?category:discoverLang==="en"?({"Cine":"Cinema","Documentales":"Documentaries","Fotografía":"Photography","Historia":"History","Arte y cultura":"Art and culture","Ciencia":"Science","Inclusión y aprendizaje":"Inclusion and learning"}[category]||category):(discoverLocales[discoverLang]?.categories?.[category]||category);
  const dLanguageName=code=>({es:{es:"Español",en:"Inglés"},en:{es:"Spanish",en:"English"},it:{es:"Spagnolo",en:"Inglese"},fr:{es:"Espagnol",en:"Anglais"},"pt-BR":{es:"Espanhol",en:"Inglês"},de:{es:"Spanisch",en:"Englisch"}}[discoverLang]?.[code]||code);
  const dItemText=value=>{if(discoverLang==="es"||!value)return value;const translated=window.OPEN_PLAY_TRANSLATE?window.OPEN_PLAY_TRANSLATE(String(value),discoverLang):String(value);return translated||String(value)};
  const categoryFor = item => {
    const value=String(item.category||"");
    if (/cine|cortometrajes|film|cinema/i.test(value)) return "Cine";
    if (/documental|documentar/i.test(value)) return "Documentales";
    if (/fotografía|fotografia|photography/i.test(value)) return "Fotografía";
    if (/historia|history/i.test(value)) return "Historia";
    if (/arte|cultura|art\b|culture/i.test(value)) return "Arte y cultura";
    if (/ciencia|science/i.test(value)) return "Ciencia";
    return "Inclusión y aprendizaje";
  };
  const make = (tag, className, text) => { const el=document.createElement(tag); if(className) el.className=className; if(text!==undefined) el.textContent=text; return el; };
  const load = async () => {
    const main=document.querySelector("main");
    const currentPage=location.pathname.split("/").pop() || "index.html";
    // This catalogue belongs only to the dedicated Discover by Topic page.
    // Never append the full directory to the homepage or other sections.
    if(currentPage!=="descubrir.html" || !main || document.getElementById("descubrir")) return;
    const controller=new AbortController();
    const fetchTimeout=setTimeout(()=>controller.abort(),10000);
    let data;
    try {
      const response=await fetch("content.json",{signal:controller.signal});
      if(!response.ok) throw new Error("No se pudo cargar el catálogo");
      data=await response.json();
    } finally { clearTimeout(fetchTimeout); }
    const section=make("section","section dark-section discover-section");
    section.id="descubrir";
    section.setAttribute("aria-labelledby","discover-title");
    const head=make("div","section-head");
    const intro=make("div");
    intro.append(make("p","eyebrow red",dText("kicker","OPEN PLAY · NUEVAS MIRADAS","OPEN PLAY · NEW PERSPECTIVES")),make("h2","",dText("title","Descubre por temas","Discover by topic")),make("p","section-sub",dText("intro","Explora historias, ideas y conocimientos de distintas partes del mundo.","Explore stories, ideas and knowledge from different parts of the world.")));
    head.append(intro);
    const tools=make("div","discover-tools");
    const searchLabel=make("label","visually-hidden",dText("searchLabel","Buscar en Descubre por temas","Search Discover by Topic"));
    searchLabel.htmlFor="discover-search";
    const search=make("input","discover-search");
    search.id="discover-search"; search.type="search"; search.placeholder=dText("placeholder","¿Qué te gustaría descubrir?","What would you like to discover?"); search.setAttribute("aria-label",dText("searchLabel","Buscar en Descubre por temas","Search Discover by Topic"));
    tools.append(searchLabel,search);
    const filters=make("div","discover-filters");
    filters.setAttribute("role","group"); filters.setAttribute("aria-label",dText("filter","Filtrar por categoría","Filter by category"));
    const grid=make("div","discover-grid");
    grid.setAttribute("aria-live","polite");
    const status=make("p","discover-status"); status.setAttribute("aria-live","polite");
    const disclaimer=make("p","disclaimer",dText("disclaimer","Las miniaturas son fotografías de archivos y colecciones con condiciones de reutilización identificadas. Consulta los créditos y licencias en el registro de derechos de OPEN PLAY. La disponibilidad, el idioma y la accesibilidad de cada recurso externo pueden variar.","Thumbnails come from archives and collections with identified reuse terms. Check credits and licences in the OPEN PLAY rights register. Availability, language and accessibility of external resources may vary."));
    section.append(head,tools,filters,grid,status,disclaimer);
    const categories=["Todos",...new Set(data.items.map(categoryFor))];
    let active="Todos";
    const cards=[];
    const setFilter=(category,button)=>{
      active=category;
      filters.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
      update();
    };
    categories.forEach((category,index)=>{
      const button=make("button","discover-filter",category==="Todos"?dText("all","Todos","All"):dCategory(category));
      button.type="button"; button.setAttribute("aria-pressed",String(index===0));
      button.addEventListener("click",()=>setFilter(category,button));
      filters.append(button);
    });
    data.items.forEach(item=>{
      const card=make("article","discover-card");
      card.dataset.search=[item.category,item.title,item.description,item.provider,(item.language||[]).join(" ")].join(" ").toLocaleLowerCase();
      const media=make("div","discover-media");
      const categoryName=categoryFor(item);
      const imageByCategory={
        "Cine":"https://commons.wikimedia.org/wiki/Special:FilePath/Old%20film%20projector.jpg?width=1400",
        "Documentales":"https://commons.wikimedia.org/wiki/Special:FilePath/Collection%20of%20old%20cameras.jpg?width=1400",
        "Fotografía":"https://commons.wikimedia.org/wiki/Special:FilePath/Collection%20of%20old%20cameras.jpg?width=1400",
        "Historia":"https://tile.loc.gov/storage-services/service/pnp/ppmsca/87800/87880v.jpg",
        "Arte y cultura":"https://commons.wikimedia.org/wiki/Special:FilePath/Art%20Gallery.jpg?width=1400",
        "Ciencia":"https://commons.wikimedia.org/wiki/Special:FilePath/Laboratory.jpg?width=1400",
        "Inclusión y aprendizaje":"https://commons.wikimedia.org/wiki/Special:FilePath/Rampa%20de%20acceso%20para%20personas%20con%20movilidad%20reducida.jpg?width=1400"
      };
      const creditByCategory={
        "Cine":"Shyamal · CC0 1.0",
        "Documentales":"Pr7013 · CC0 1.0",
        "Fotografía":"Pr7013 · CC0 1.0",
        "Historia":"John Wood · Library of Congress · sin restricciones conocidas",
        "Arte y cultura":"DDDmark · dominio público",
        "Ciencia":"Bill Branson / NCI · dominio público",
        "Inclusión y aprendizaje":"Manucorera · CC BY-SA 4.0"
      };
      const thumbnail=make("img","discover-thumbnail");
      thumbnail.src=imageByCategory[categoryName]||"https://commons.wikimedia.org/wiki/Special:FilePath/Art_Gallery.jpg?width=1400";
      thumbnail.alt="";
      thumbnail.loading="lazy";
      thumbnail.decoding="async";
      thumbnail.setAttribute("aria-hidden","true");
      const category=make("span","discover-image-label",dCategory(categoryName));
      const imageCredit=make("small","discover-image-credit",creditByCategory[categoryName]||"Fuente y licencia registradas en OPEN PLAY");
      media.append(thumbnail,category,imageCredit);
      const body=make("div","discover-card-body");
      body.append(make("p","discover-provider",item.provider),make("h3","",dItemText(item.title)),make("p","discover-description",dItemText(item.description)));
      const tags=make("div","discover-tags");
      (item.language||[]).slice(0,3).forEach(language=>tags.append(make("span","discover-tag",dLanguageName(language))));
      const costText=/gratuito|gratuita|free/i.test(dItemText(item.cost))?dText("free","Acceso gratuito indicado","Free access indicated"):dText("check","Consultar acceso","Check access terms");tags.append(make("span","discover-tag",costText));
      body.append(tags);
      const access=make("p","discover-access",dText("access","Accesibilidad: ","Accessibility: ")+dItemText(item.accessibility));
      const link=document.createElement("a");
      link.className="discover-link"; link.href=item.url; link.target="_blank"; link.rel="noopener noreferrer"; link.textContent=dText("visit","Visitar fuente oficial","Visit official source"); link.setAttribute("aria-label",dText("visitAria","Visitar fuente oficial: ","Visit official source: ")+item.provider);
      body.append(access,link);
      card.append(media,body);
      cards.push({card,category:categoryFor(item)});
      grid.append(card);
    });
    const update=()=>{
      const q=search.value.trim().toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
      let visible=0;
      cards.forEach(({card,category})=>{
        const text=(card.dataset.search+" "+card.innerText).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase();
        const show=(active==="Todos"||active===category)&&(!q||text.includes(q));
        card.hidden=!show; if(show)visible++;
      });
      status.textContent=visible?visible+" "+dText("status","recursos disponibles en esta selección.","resources available in this selection.") : dText("empty","No encontramos resultados. Prueba otra palabra o categoría.","No results found. Try another word or category.");
    };
    search.addEventListener("input",update);
    update();
    document.querySelectorAll(".language-option").forEach(button=>button.addEventListener("click",()=>{setTimeout(()=>location.reload(),0)}));
    const music=document.getElementById("musica");
    main.append(section);
    const nav=document.querySelector(".main-nav");
    if(nav&&!location.pathname.endsWith("descubrir.html")&&!nav.querySelector('a[href="#descubrir"]')){const a=document.createElement("a");a.href="#descubrir";a.textContent=dText("nav","Descubre por temas","Discover by topic");nav.append(a);}
  };
  load().catch(error=>{
    console.error("OPEN PLAY:",error);
    const main=document.querySelector("main");
    if(!main || document.getElementById("discover-load-status")) return;
    const notice=document.createElement("p");
    notice.id="discover-load-status"; notice.className="discover-status"; notice.setAttribute("role","status");
    const saved=(()=>{try{return localStorage.getItem("openPlayLanguage")||"es"}catch{return "es"}})();notice.textContent=saved==="es"?"El catálogo por temas no pudo cargarse en este momento. El resto de OPEN PLAY sigue disponible; inténtalo de nuevo en unos minutos.":saved==="en"?"The topic catalogue could not be loaded right now. The rest of OPEN PLAY remains available; please try again shortly.":(discoverLocales[saved]?.error||"The topic catalogue could not be loaded right now.");
    main.append(notice);
  });
})();