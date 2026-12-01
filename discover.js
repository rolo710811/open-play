(() => {
  const imageById = {
    "cine-corto": "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=82",
    "cine-independiente": "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=900&q=82",
    "cine-mundo": "https://images.unsplash.com/photo-1489599849927-2ee91c63ba8a?auto=format&fit=crop&w=900&q=82",
    "familiar": "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=82",
    "arte-cultura": "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=82",
    "ciencia": "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=900&q=82",
    "inclusion": "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=82",
    "alfabetizacion": "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=900&q=82",
    "arte-prado": "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=82",
    "arte-bellasartes": "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=82",
    "arte-soumaya": "https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=900&q=82",
    "arte-mambo": "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=900&q=82",
    "arte-national-gallery": "https://images.unsplash.com/photo-1561839561-b13bcfe95249?auto=format&fit=crop&w=900&q=82",
    "arte-met": "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=82",
    "arte-louvre": "https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=900&q=82",
    "doc-rtvc": "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=900&q=82",
    "doc-rtve": "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=82",
    "doc-dw": "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=82",
    "doc-frontline": "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=82",
    "doc-nfb": "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=900&q=82",
    "doc-aljazeera": "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=82",
    "doc-tv5": "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=82",
    "doc-arte": "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=900&q=82",
    "doc-nhk": "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=900&q=82"
,
    "arte-smarthistory": "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=82",
    "arte-getty-portal": "https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=900&q=82",
    "arte-reina-sofia-archivo": "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=82",
    "arte-smithsonian": "https://images.unsplash.com/photo-1561839561-b13bcfe95249?auto=format&fit=crop&w=900&q=82",
    "arte-banrep": "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=900&q=82",
    "historia-world-history": "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=900&q=82",
    "historia-senalmemoria": "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=82",
    "historia-cultopedia": "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=900&q=82",
    "foto-eastman": "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=900&q=82",
    "foto-icp": "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=900&q=82",
    "foto-mapfre": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=82",
    "foto-europeana": "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=82",
    "foto-inah": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=82",
    "doc-art21": "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=82",
    "doc-rtve-arte": "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=82",
    "doc-arte-historia": "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=900&q=82",
    "doc-caixaforum": "https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=900&q=82"
  };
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
    const disclaimer=make("p","disclaimer","La disponibilidad, el idioma, la gratuidad y las opciones de accesibilidad pueden variar según el país y cada contenido. Comprueba los detalles en la fuente oficial.");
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
      const img=document.createElement("img");
      img.src=imageById[item.id] || "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=82";
      img.alt=""; img.loading="lazy"; img.decoding="async";
      img.addEventListener("error",()=>{media.classList.add("image-fallback");img.remove();},{once:true});
      media.append(img);
      const category=make("span","discover-image-label",item.category);
      media.append(category);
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
    main.insertBefore(section,music||null);
    const nav=document.querySelector(".nav-group:last-of-type .nav-menu");
    if(nav&&!nav.querySelector('a[href="#descubrir"]')){const a=document.createElement("a");a.href="#descubrir";a.textContent="Descubre por temas";nav.append(a);}
  };
  load().catch(error=>console.error("OPEN PLAY:",error));
})();