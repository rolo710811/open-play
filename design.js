(() => {
  const main = document.querySelector("main");
  if (!main || document.getElementById("diseno")) return;
  const esc = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const branches = [
    {id:"diseno-grafico",num:"01",name:"Diseño gráfico",tag:"IDENTIDAD · TIPOGRAFÍA · EDITORIAL",intro:"El lenguaje visual que organiza ideas, construye identidades y comunica mensajes: desde el cartel y el libro hasta los sistemas gráficos y la imagen digital.",topics:"Identidad visual, tipografía, diseño editorial, cartel, packaging, señalética, infografía y comunicación visual.",people:"William Morris · Jan Tschichold · Paul Rand · Saul Bass · Milton Glaser · Massimo Vignelli · Paula Scher · Shigeo Fukuda",links:[
      ["AIGA Design Archives","Archivo de proyectos, identidades, carteles, tipografía y comunicación visual.","https://designarchives.org/"],
      ["The People’s Graphic Design Archive","Archivo colaborativo que conserva historias, piezas y procesos del diseño gráfico.","https://peoplesgdarchive.org/"],
      ["Letterform Archive","Libros, lettering, tipografía y cultura visual para estudiar la historia de las formas gráficas.","https://letterformarchive.org/"],
      ["The Dieline","Referente editorial para explorar diseño de packaging, marcas y sistemas de presentación de productos.","https://thedieline.com/"],
      ["Communication Arts","Revista internacional de comunicación visual, ilustración, fotografía, publicidad y diseño.","https://www.commarts.com/"]
    ]},
    {id:"diseno-ambientes",num:"02",name:"Diseño de ambientes e interiores",tag:"ESPACIO · MOBILIARIO · MATERIALES",intro:"Cómo la luz, el color, la escala, los materiales y los objetos transforman un espacio y afectan la manera en que lo habitamos.",topics:"Interiorismo residencial y comercial, iluminación, mobiliario, ergonomía, diseño sostenible, exposiciones y espacios públicos.",people:"Elsie de Wolfe · Eileen Gray · Frank Lloyd Wright · Florence Knoll · Charlotte Perriand · Lina Bo Bardi · Andrée Putman · Patricia Urquiola",links:[
      ["Vitra Design Museum","Colecciones y exposiciones sobre mobiliario, objetos, diseño industrial y cultura del habitar.","https://www.design-museum.de/en/"],
      ["Cooper Hewitt Design Collection","Colección del Smithsonian dedicada al diseño, sus objetos, procesos y transformaciones cotidianas.","https://collection.cooperhewitt.org/"],
      ["Dezeen · Interiors","Proyectos y reportajes internacionales sobre interiores, espacios, materiales y tendencias.","https://www.dezeen.com/interiors/"],
      ["ArchDaily · Interiors","Proyectos de interiorismo con fotografías, planos, materiales y datos de sus autores.","https://www.archdaily.com/search/projects/categories/interior-architecture"]
    ]},
    {id:"ilustracion",num:"03",name:"Ilustración",tag:"DIBUJO · NARRACIÓN · IMAGEN",intro:"La ilustración como lenguaje artístico y herramienta narrativa: interpreta ideas, crea mundos, explica conceptos y construye memoria visual.",topics:"Ilustración editorial, científica, infantil, conceptual, cómic, novela gráfica, dibujo, animación y técnicas tradicionales y digitales.",people:"Beatrix Potter · Norman Rockwell · Tove Jansson · Moebius · Maurice Sendak · Quentin Blake · Shaun Tan · Yuko Shimizu",links:[
      ["Illustration History","Historia, autores, movimientos y contextos de la ilustración, impulsada por la Society of Illustrators.","https://www.illustrationhistory.org/"],
      ["Society of Illustrators","Exposiciones, archivo y comunidad profesional dedicada a la ilustración.","https://societyillustrators.org/"],
      ["The National Museum of Illustration","Colecciones y exposiciones que exploran la ilustración como forma de arte y comunicación.","https://www.americanillustration.org/"],
      ["It's Nice That","Plataforma editorial que descubre ilustradores, artistas emergentes y prácticas visuales contemporáneas.","https://www.itsnicethat.com/"]
    ]},
    {id:"ux-ui",num:"04",name:"Diseño UX y UI",tag:"EXPERIENCIA · INTERFAZ · ACCESIBILIDAD",intro:"Diseñar productos y servicios digitales que sean comprensibles, útiles, accesibles y agradables. UX estudia la experiencia; UI organiza la interfaz y sus interacciones.",topics:"Investigación de usuarios, arquitectura de información, usabilidad, prototipado, sistemas de diseño, accesibilidad, interacción y evaluación.",people:"Don Norman · Susan Kare · Alan Cooper · Brenda Laurel · Jakob Nielsen · Steve Krug · Kim Goodwin · Bill Moggridge",links:[
      ["Nielsen Norman Group","Investigación, artículos y guías sobre experiencia de usuario, usabilidad y diseño centrado en las personas.","https://www.nngroup.com/articles/"],
      ["Interaction Design Foundation","Biblioteca educativa sobre UX, interacción, investigación, diseño inclusivo y pensamiento de diseño.","https://www.interaction-design.org/"],
      ["Apple Human Interface Guidelines","Principios y patrones oficiales para diseñar experiencias en plataformas Apple.","https://developer.apple.com/design/human-interface-guidelines/"],
      ["Material Design","Sistema de diseño de Google: fundamentos, componentes, accesibilidad y patrones para interfaces.","https://m3.material.io/"],
      ["W3C WAI","Estándares y recursos para hacer que la web y las interfaces digitales sean accesibles.","https://www.w3.org/WAI/"]
    ]},
    {id:"arquitectura",num:"05",name:"Arquitectura",tag:"HISTORIA · CIUDAD · CONSTRUCCIÓN",intro:"La arquitectura expresa cómo las sociedades imaginan y construyen sus espacios. Une arte, técnica, clima, cultura, política, territorio y vida cotidiana.",topics:"Historia de la arquitectura, vivienda, paisaje, urbanismo, patrimonio, arquitectura sostenible, estructuras y espacio público.",people:"Imhotep · Andrea Palladio · Antoni Gaudí · Le Corbusier · Frank Lloyd Wright · Lina Bo Bardi · Zaha Hadid · Tadao Ando · Balkrishna Doshi",links:[
      ["Canadian Centre for Architecture","Archivos, dibujos, fotografías y exposiciones para investigar la cultura arquitectónica.","https://www.cca.qc.ca/en/"],
      ["RIBA Collections","Colecciones y archivos del Royal Institute of British Architects, con dibujos, planos y documentos.","https://www.riba.org/explore/riba-collections/"],
      ["ArchDaily","Proyectos, obras construidas, entrevistas y análisis de arquitectura de todo el mundo.","https://www.archdaily.com/"],
      ["Dezeen · Architecture","Noticias, proyectos y análisis de arquitectura contemporánea, diseño y ciudades.","https://www.dezeen.com/architecture/"],
      ["The Pritzker Architecture Prize","Archivo de laureados, obras y trayectorias de uno de los principales premios internacionales de arquitectura.","https://www.pritzkerprize.com/"]
    ]}
  ];
  const card = (item,kind) => '<a class="service-card design-resource-card" data-search="'+esc(item.join(" "))+'" href="'+esc(item[2])+'" target="_blank" rel="noopener noreferrer"><b class="service-mark">'+kind+'</b><span><strong>'+esc(item[0])+'</strong><small>'+esc(item[1])+'</small></span><i aria-hidden="true">↗</i></a>';
  const branchNav = branches.map(b=>'<a href="#'+b.id+'"><span>'+b.num+'</span>'+esc(b.name)+'</a>').join("");
  const branchSections = branches.map(b=>'<article class="design-branch" id="'+b.id+'"><div class="design-branch-heading"><span class="design-number">'+b.num+'</span><div><p class="eyebrow red">'+esc(b.tag)+'</p><h3>'+esc(b.name)+'</h3><p>'+esc(b.intro)+'</p></div></div><div class="design-branch-meta"><div><b>ÁREAS DE EXPLORACIÓN</b><p>'+esc(b.topics)+'</p></div><div><b>FIGURAS FUNDAMENTALES</b><p>'+esc(b.people)+'</p></div></div><div class="service-grid">'+b.links.map(x=>card(x,b.num)).join("")+'</div></article>').join("");
  const timeline = [
    ["ARTS & CRAFTS","c. 1860–1910","Reacción a la industrialización: artesanía, materiales, belleza y función. William Morris fue una figura central."],
    ["ART NOUVEAU Y ART DÉCO","c. 1890–1940","Nuevas formas orgánicas y, después, geometría, lujo y modernidad en gráfica, objetos y arquitectura."],
    ["BAUHAUS Y MODERNISMO","1919–décadas de 1960","Integración de arte, oficio, industria y arquitectura; función, experimentación y nuevos lenguajes visuales."],
    ["ESTILO TIPOGRÁFICO INTERNACIONAL","décadas de 1950–1970","Retículas, tipografía sans serif, claridad y sistemas visuales que influyeron en el diseño editorial y corporativo."],
    ["POSMODERNIDAD Y NUEVAS VOCES","décadas de 1970–1990","Pluralidad, experimentación, cultura popular y cuestionamiento de las reglas modernistas."],
    ["ERA DIGITAL Y DISEÑO CENTRADO EN LAS PERSONAS","1990–actualidad","Interfaces, internet, interacción, accesibilidad, diseño de servicios y nuevas herramientas generativas."]
  ];
  const timelineHTML = timeline.map(t=>'<div class="design-era"><span>'+esc(t[1])+'</span><div><b>'+esc(t[0])+'</b><p>'+esc(t[2])+'</p></div></div>').join("");
  const design = document.createElement("section");
  design.className = "section dark-section curated-design";
  design.id = "diseno";
  design.innerHTML =
    '<div class="section-head design-section-head"><div><p class="eyebrow red">DISEÑO · CULTURA · VIDA COTIDIANA</p><div class="design-title-line"><span class="design-section-icon" aria-hidden="true">▧</span><div><h2>Diseño: dar forma a las ideas y al espacio</h2><p class="section-sub">El diseño conecta pensamiento, función y sensibilidad. Explora sus distintas disciplinas, conoce a quienes transformaron su historia y descubre archivos, escuelas, museos y publicaciones especializadas.</p></div></div></div></div>'+
    '<nav class="design-branch-nav" aria-label="Ramas del diseño">'+branchNav+'</nav>'+
    '<div class="design-intro-note"><b>Una disciplina, muchos lenguajes</b><p>Del cartel a la ciudad, de un libro a una aplicación: el diseño no es solo apariencia. Es una manera de resolver problemas, comunicar ideas y mejorar la relación entre las personas y su entorno.</p></div>'+
    branchSections+
    '<section class="design-history" id="historia-diseno"><div class="section-head"><div><p class="eyebrow red">UNA HISTORIA EN MOVIMIENTO</p><h3>Historia del diseño: movimientos y transformaciones</h3><p class="section-sub">Una guía cronológica para entender cómo cambiaron las ideas sobre forma, función, producción, comunicación y vida cotidiana.</p></div></div><div class="design-timeline">'+timelineHTML+'</div></section>'+
    '<section class="design-reading"><div class="section-head"><div><p class="eyebrow red">MIRADAS QUE DEJARON HUELLA</p><h3>Grandes representantes del diseño</h3><p class="section-sub">Una selección transversal —no un ranking— de creadoras y creadores cuya obra amplió los límites de sus disciplinas.</p></div></div><div class="design-people-grid">'+
    '<article><b>Diseño gráfico</b><p>William Morris, Jan Tschichold, Paul Rand, Saul Bass, Milton Glaser, Massimo Vignelli, Paula Scher y Shigeo Fukuda.</p></article>'+
    '<article><b>Interiores y objetos</b><p>Elsie de Wolfe, Eileen Gray, Frank Lloyd Wright, Florence Knoll, Charlotte Perriand, Lina Bo Bardi, Andrée Putman y Patricia Urquiola.</p></article>'+
    '<article><b>Ilustración</b><p>Beatrix Potter, Norman Rockwell, Tove Jansson, Moebius, Maurice Sendak, Quentin Blake, Shaun Tan y Yuko Shimizu.</p></article>'+
    '<article><b>UX, UI e interacción</b><p>Don Norman, Susan Kare, Alan Cooper, Brenda Laurel, Jakob Nielsen, Steve Krug, Kim Goodwin y Bill Moggridge.</p></article>'+
    '<article><b>Arquitectura</b><p>Imhotep, Andrea Palladio, Antoni Gaudí, Le Corbusier, Frank Lloyd Wright, Lina Bo Bardi, Zaha Hadid, Tadao Ando y Balkrishna Doshi.</p></article>'+
    '</div><p class="design-context-note">Las trayectorias se presentan en su contexto histórico. Las fechas, atribuciones y obras deben consultarse en archivos, museos y fuentes especializadas; ninguna lista puede representar por sí sola la diversidad mundial del diseño.</p></section>'+
    '<section class="design-journals"><div class="section-head"><div><p class="eyebrow red">PUBLICACIONES Y COMUNIDADES</p><h3>Revistas y plataformas para seguir el diseño</h3><p class="section-sub">Publicaciones y comunidades para descubrir proyectos, entrevistas, investigación, tendencias y nuevas generaciones creativas.</p></div></div><div class="service-grid">'+
    card(["Dezeen","Arquitectura, interiores, diseño de producto y cultura visual contemporánea.","https://www.dezeen.com/"],"MAG")+
    card(["Designboom","Diseño, arquitectura, arte, tecnología y proyectos experimentales de todo el mundo.","https://www.designboom.com/"],"MAG")+
    card(["It's Nice That","Ilustración, diseño gráfico, fotografía y creatividad emergente.","https://www.itsnicethat.com/"],"MAG")+
    card(["The Design Museum","Exposiciones, historias y recursos sobre diseño y su impacto en la sociedad.","https://designmuseum.org/"],"MUSEO")+
    card(["V&A Collections","Colecciones de diseño, moda, fotografía, arquitectura y artes decorativas.","https://www.vam.ac.uk/collections"],"ARCHIVO")+
    card(["Google Fonts Knowledge","Guías abiertas para aprender tipografía, familias tipográficas y uso de fuentes.","https://fonts.google.com/knowledge"],"TIPO")+
    '</div></section>'+
    '<p class="disclaimer">OPEN PLAY ofrece una selección editorial para aprender y descubrir. Los enlaces conducen a fuentes externas; los contenidos, marcas, imágenes y derechos pertenecen a sus respectivos titulares. Antes de reutilizar una obra, consulta siempre su ficha y licencia.</p>';
  design.insertAdjacentHTML("beforeend", '<div class="op-editorial-host op-editorial-host-design" data-editorial-host="design" aria-live="polite"></div>');
  const tech = document.createElement("section");
  tech.className = "section curated-design";
  tech.id = "tecnologia-arte";
  const techItems = [
    ["Whitney Museum – artport","Galería y archivo de obras creadas para internet: net art, narrativas interactivas y proyectos digitales.","https://whitney.org/artport"],
    ["Ars Electronica Archive","Archivo de arte digital y multimedia: instalaciones, animación, arte interactivo y cruces entre arte y ciencia.","https://ars.electronica.art/archive/en/"],
    ["Rhizome Archive","Archivo dedicado a preservar obras de internet, net art y proyectos digitales.","https://archive.rhizome.org/"],
    ["Open Art Institute","Plataforma de exposiciones digitales y exploración de colecciones de arte en línea.","https://www.openartinstitute.org/"]
  ];
  tech.innerHTML = '<div class="section-head"><div><p class="eyebrow red">ARTE DIGITAL · NUEVOS MEDIOS · INNOVACIÓN</p><h2>Cuando la tecnología se convierte en arte</h2><p class="section-sub">El código, los datos, la inteligencia artificial, la realidad virtual y los medios interactivos también pueden ser lenguajes artísticos. La tecnología puede convertirse en materia, concepto y experiencia.</p></div></div><div class="service-grid">'+techItems.map(item=>card(item,"NEW MEDIA")).join("")+'</div><p class="disclaimer">Las obras digitales pueden depender de navegadores, software o tecnologías que cambian con el tiempo. Algunas piezas archivadas pueden no ejecutarse en dispositivos actuales.</p>';
  const literature = document.getElementById("literatura");
  if (literature) { main.insertBefore(design,literature); main.insertBefore(tech,literature); }
  else { main.append(design,tech); }
})();