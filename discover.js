(() => {
  // No se cargan miniaturas remotas sin ficha individual de procedencia y licencia.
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
    if(!main || document.getElementById("descubrir")) return;
    const response=await fetch("content.json");
    if(!response.ok) throw new Error("No se pudo cargar el catálogo");
    const data=await response.json();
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
    const disclaimer=make("p","disclaimer","Las miniaturas son ilustraciones originales creadas para OPEN PLAY. La disponibilidad, el idioma, la gratuidad y las opciones de accesibilidad pueden variar según el país y cada contenido. Comprueba los detalles en la fuente oficial.");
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
        "Cine":"images/openplay/subjects/cinema.svg",
        "Documentales":"images/openplay/subjects/documentary.svg",
        "Fotografía":"images/openplay/subjects/photography.svg",
        "Historia":"images/openplay/subjects/history.svg",
        "Arte y cultura":"images/openplay/subjects/art-culture.svg",
        "Ciencia":"images/openplay/subjects/science.svg",
        "Inclusión y aprendizaje":"images/openplay/subjects/inclusion.svg"
      };
      const thumbnail=make("img","discover-thumbnail");
      thumbnail.src=imageByCategory[categoryName]||"images/openplay/subjects/art-culture.svg";
      thumbnail.alt="";
      thumbnail.loading="lazy";
      thumbnail.decoding="async";
      thumbnail.setAttribute("aria-hidden","true");
      const category=make("span","discover-image-label",item.category);
      media.append(thumbnail,category);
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
    if(nav&&!nav.querySelector('a[href="#descubrir"]')){const a=document.createElement("a");a.href="#descubrir";a.textContent="Descubre por temas";nav.append(a);}
  };
  load().catch(error=>console.error("OPEN PLAY:",error));
})();