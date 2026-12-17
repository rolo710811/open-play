(() => {
  // Fotografías de Wikimedia Commons y Library of Congress; créditos en el registro PHOTO-CREDITS-2026-12-02.md.
  const imageById = {};
  const labels = {cine:"Cine", cultura:"Arte y cultura", ciencia:"Ciencia", comunidad:"Inclusión y aprendizaje"};
  const categoryFor = item => {
    if (/cine|cortometrajes/i.test(item.category)) return "Cine";
    if (/documental/i.test(item.category)) return "Documentales";
    if (/fotografía|fotografia/i.test(item.category)) return "Fotografía";
    if (/historia/i.test(item.category)) return "Historia";
    if (/arte|cultura/i.test(item.category)) return "Arte y cultura";
    if (/ciencia/i.test(item.category)) return "Ciencia";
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
    intro.append(make("p","eyebrow red","OPEN PLAY · NUEVAS MIRADAS"),make("h2","","Descubre por temas"),make("p","section-sub","Explora historias, ideas y conocimientos de distintas partes del mundo."));
    head.append(intro);
    const tools=make("div","discover-tools");
    const searchLabel=make("label","visually-hidden","Buscar en Descubre por temas");
    searchLabel.htmlFor="discover-search";
    const search=make("input","discover-search");
    search.id="discover-search"; search.type="search"; search.placeholder="¿Qué te gustaría descubrir?"; search.setAttribute("aria-label","Buscar en Descubre por temas");
    tools.append(searchLabel,search);
    const filters=make("div","discover-filters");
    filters.setAttribute("role","group"); filters.setAttribute("aria-label","Filtrar por categoría");
    const grid=make("div","discover-grid");
    grid.setAttribute("aria-live","polite");
    const status=make("p","discover-status"); status.setAttribute("aria-live","polite");
    const disclaimer=make("p","disclaimer","Las miniaturas son fotografías de archivos y colecciones con condiciones de reutilización identificadas. Consulta los créditos y licencias en el registro de derechos de OPEN PLAY. La disponibilidad, el idioma y la accesibilidad de cada recurso externo pueden variar.");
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
      const button=make("button","discover-filter",category);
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
        "Historia":"https://commons.wikimedia.org/wiki/Special:Redirect/file/Emanuel_Leutze_Washington_Crossing_the_Delaware_The_Metropolitan_Museum_of_Art.jpg",
        "Arte y cultura":"https://commons.wikimedia.org/wiki/Special:FilePath/Art%20Gallery.jpg?width=1400",
        "Ciencia":"https://commons.wikimedia.org/wiki/Special:FilePath/Laboratory.jpg?width=1400",
        "Inclusión y aprendizaje":"https://commons.wikimedia.org/wiki/Special:FilePath/Rampa%20de%20acceso%20para%20personas%20con%20movilidad%20reducida.jpg?width=1400"
      };
      const creditByCategory={
        "Cine":"Shyamal · CC0 1.0",
        "Documentales":"Wilfredor · Wikimedia Commons · CC0 1.0",
        "Fotografía":"Wilfredor · Wikimedia Commons · CC0 1.0",
        "Historia":"Emanuel Leutze, 1851 · The Met · Public Domain Mark 1.0",
        "Arte y cultura":"DDDmark · dominio público",
        "Ciencia":"Bill Branson / NCI · dominio público",
        "Inclusión y aprendizaje":"Manucorera · CC BY-SA 4.0"
      };
      const sourceByCategory={
        "Cine":"https://commons.wikimedia.org/wiki/File:Old_film_projector.jpg",
        "Documentales":"https://commons.wikimedia.org/wiki/File:Collection_of_old_cameras.jpg",
        "Fotografía":"https://commons.wikimedia.org/wiki/File:Collection_of_old_cameras.jpg",
        "Historia":"https://www.metmuseum.org/art/collection/search/11417",
        "Arte y cultura":"https://commons.wikimedia.org/wiki/File:Art_Gallery.jpg",
        "Ciencia":"https://commons.wikimedia.org/wiki/File:Laboratory.jpg",
        "Inclusión y aprendizaje":"https://commons.wikimedia.org/wiki/File:Rampa_de_acceso_para_personas_con_movilidad_reducida.jpg"
      };
      const thumbnail=make("img","discover-thumbnail");
      thumbnail.src=imageByCategory[categoryName]||"https://commons.wikimedia.org/wiki/Special:FilePath/Art_Gallery.jpg?width=1400";
      thumbnail.alt="";
      thumbnail.loading="lazy";
      thumbnail.decoding="async";
      thumbnail.setAttribute("aria-hidden","true");
      const category=make("span","discover-image-label",item.category);
      const imageCredit=make("small","discover-image-credit",creditByCategory[categoryName]||"Fuente y licencia registradas en OPEN PLAY");
      const imageSource=document.createElement("a");
      imageSource.href=sourceByCategory[categoryName]||"https://commons.wikimedia.org/";
      imageSource.target="_blank";
      imageSource.rel="noopener noreferrer";
      imageSource.textContent="Fuente de imagen";
      imageSource.setAttribute("aria-label","Consultar fuente y licencia de la imagen: "+categoryName);
      imageCredit.append(document.createTextNode(" · "),imageSource);
      media.append(thumbnail,category,imageCredit);
      const body=make("div","discover-card-body");
      body.append(make("p","discover-provider",item.provider),make("h3","",item.title),make("p","discover-description",item.description));
      const tags=make("div","discover-tags");
      (item.language||[]).slice(0,3).forEach(lang=>tags.append(make("span","discover-tag",lang==="es"?"Español":lang==="en"?"English":lang)));
      tags.append(make("span","discover-tag",/gratuito|gratuita/i.test(item.cost)?"Acceso gratuito indicado":"Consultar acceso"));
      body.append(tags);
      const access=make("p","discover-access","Accesibilidad: "+item.accessibility);
      const link=document.createElement("a");
      link.className="discover-link"; link.href=item.url; link.target="_blank"; link.rel="noopener noreferrer"; link.textContent="Visitar fuente oficial"; link.setAttribute("aria-label","Visitar fuente oficial: "+item.provider);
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
      status.textContent=visible?visible+" recursos disponibles en esta selección.":"No encontramos resultados. Prueba otra palabra o categoría.";
    };
    search.addEventListener("input",update);
    update();
    const music=document.getElementById("musica");
    main.append(section);
    const nav=document.querySelector(".main-nav");
    if(nav&&!location.pathname.endsWith("descubrir.html")&&!nav.querySelector('a[href="#descubrir"]')){const a=document.createElement("a");a.href="#descubrir";a.textContent="Descubre por temas";nav.append(a);}
  };
  load().catch(error=>{
    console.error("OPEN PLAY:",error);
    const main=document.querySelector("main");
    if(!main || document.getElementById("discover-load-status")) return;
    const notice=document.createElement("p");
    notice.id="discover-load-status"; notice.className="discover-status"; notice.setAttribute("role","status");
    notice.textContent=(document.documentElement.lang||"es").toLowerCase().startsWith("en") ? "The topic catalogue could not be loaded right now. The rest of OPEN PLAY remains available; please try again shortly." : "El catálogo por temas no pudo cargarse en este momento. El resto de OPEN PLAY sigue disponible; inténtalo de nuevo en unos minutos.";
    main.append(notice);
  });
})();