(() => {
  const main = document.querySelector("main");
  if (!main || document.getElementById("diseno")) return;
  const esc = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const groups = [
    {heading:"DISEÑO GRÁFICO Y COMUNICACIÓN VISUAL",items:[
      ["AIGA Design Archives","Archivo de proyectos de diseño, identidad, tipografía, editorial, ilustración y comunicación visual.","https://designarchives.aiga.org/"],
      ["The People’s Graphic Design Archive","Archivo colaborativo que conserva historias, piezas y procesos del diseño gráfico desde perspectivas diversas.","https://peoplesgdarchive.org/"],
      ["Letterform Archive","Colecciones de tipografía, lettering, libros y cultura visual para estudiar la historia de las formas gráficas.","https://letterformarchive.org/"],
      ["Victoria and Albert Museum","Colecciones de diseño gráfico, carteles, objetos y cultura visual del museo.","https://www.vam.ac.uk/collections"]
    ]},
    {heading:"DISEÑO DE INTERIORES, MOBILIARIO Y OBJETO",items:[
      ["Vitra Design Museum – Online Collection","Mobiliario, iluminación, textiles y archivos de diseñadores; una referencia para estudiar forma, función y materialidad.","https://collection.design-museum.de/en/"],
      ["Cooper Hewitt – Design Collection","Colección del Smithsonian dedicada al diseño, sus objetos, procesos y transformaciones en la vida cotidiana.","https://collection.cooperhewitt.org/"],
      ["Design Museum – Collection","Una colección que reúne diseño gráfico, arquitectura, moda, mobiliario, producto y transporte.","https://designmuseum.org/about-the-museum/design-museum-collection"]
    ]},
    {heading:"DISEÑO MULTIMEDIA, DIGITAL Y DE EXPERIENCIA",items:[
      ["Google Material Design","Sistema de diseño para crear experiencias digitales, interfaces, productos y servicios coherentes y accesibles.","https://m3.material.io/"],
      ["Apple Human Interface Guidelines","Principios y recursos para diseñar experiencias de usuario en aplicaciones y entornos digitales.","https://developer.apple.com/design/human-interface-guidelines/"],
      ["Blender","Herramientas y documentación para modelado 3D, animación, composición, efectos visuales y creación multimedia.","https://www.blender.org/"]
    ]},
    {heading:"ARQUITECTURA, ESPACIO Y CIUDAD",items:[
      ["Canadian Centre for Architecture – Archives","Planos, dibujos, fotografías y archivos que permiten investigar cómo se conciben y transforman los espacios.","https://www.cca.qc.ca/en/archives/"],
      ["RIBA Collections","Colecciones y archivos del Royal Institute of British Architects para explorar la historia y la práctica de la arquitectura.","https://www.architecture.com/explore-architecture/collections"],
      ["ArchDaily","Proyectos, obras construidas, entrevistas y análisis de arquitectura contemporánea de distintas partes del mundo.","https://www.archdaily.com/"]
    ]}
  ];
  const card = item => '<a class="service-card" data-search="'+esc(item.join(" "))+'" href="'+esc(item[2])+'" target="_blank" rel="noopener noreferrer"><b class="service-mark">DESIGN</b><span><strong>'+esc(item[0])+'</strong><small>'+esc(item[1])+'</small></span><i>↗</i></a>';
  const design = document.createElement("section");
  design.className = "section dark-section curated-design";
  design.id = "diseno";
  design.innerHTML = '<div class="section-head design-section-head"><div><p class="eyebrow red">DISEÑO · CULTURA · VIDA COTIDIANA</p><div class="design-title-line"><span class="design-section-icon" aria-hidden="true">▧</span><div><h2>Diseño: dar forma a las ideas y al espacio</h2><p class="section-sub">El diseño conecta pensamiento, función y sensibilidad. Explora cómo transformamos mensajes, objetos, interiores y ciudades mediante decisiones visuales, materiales y espaciales.</p></div></div></div></div>' +
    groups.map(g => '<div class="curated-category"><div class="section-head"><div><p class="eyebrow red">'+g.heading+'</p></div></div><div class="service-grid">'+g.items.map(card).join("")+'</div></div>').join("") +

    '<article class="featured-person-card editorial-feature-card"><a class="featured-person-image" href="https://www.metmuseum.org/art/collection/search/1896" target="_blank" rel="noopener noreferrer" aria-label="Consultar la silla atribuida a Duncan Phyfe en The Metropolitan Museum of Art"><img src="https://images.metmuseum.org/CRDImages/ad/original/DP104401.jpg" alt="Silla lateral atribuida a Duncan Phyfe, de caoba y latón, fabricada en Nueva York entre 1791 y 1818." loading="lazy" decoding="async"></a><div class="featured-person-copy"><p class="eyebrow red">LECTURA DESTACADA · CULTURA DEL DISEÑO</p><h3>El diseño: pensar para dar forma a la vida cotidiana</h3><p class="featured-role">Objetos, espacios y comunicación: cómo las ideas se convierten en experiencias.</p><p>El diseño conecta necesidades humanas con decisiones de forma, función, material y comunicación. Está presente en los objetos que usamos, los espacios que habitamos y los mensajes que organizan nuestra vida diaria.</p><p>Esta lectura propone observar el diseño como un proceso de investigación, creación y responsabilidad, más allá de las tendencias visuales.</p><a class="btn btn-red" href="lecturas.html?tema=design">Leer la historia completa <span>→</span></a><small class="image-credit">Attributed to Duncan Phyfe, Side Chair, 1791–1818. The Metropolitan Museum of Art, Open Access (Public Domain).</small></div></article>'+
    '<p class="disclaimer">Selección editorial para explorar archivos y colecciones. La disponibilidad de imágenes y las condiciones de reutilización dependen de cada institución.</p>';
  const tech = document.createElement("section");
  tech.className = "section curated-design";
  tech.id = "tecnologia-arte";
  const techItems = [
    ["Whitney Museum – artport","Galería y archivo de obras creadas para internet: net art, narrativas interactivas, mundos virtuales y proyectos con IA.","https://whitney.org/artport"],
    ["Ars Electronica Archive","Archivo de arte digital y multimedia desde 1979: instalaciones, animación, arte interactivo, realidad virtual y cruces entre arte y ciencia.","https://ars.electronica.art/archive/en/"],
    ["Rhizome Archive","Archivo dedicado a preservar obras de internet, net art y proyectos digitales que forman parte de la historia cultural de la red.","https://archive.rhizome.org/"],
    ["Open Art Institute","Plataforma abierta que reúne obras de colecciones de museos y propone exposiciones digitales para explorar el arte en línea.","https://www.openartinstitute.org/"]
  ];
  const techFeature = `<article class="featured-person-card editorial-feature-card"><a class="featured-person-image" href="https://commons.wikimedia.org/wiki/File:NASA_solar_power_satellite_concept_1976.jpg" target="_blank" rel="noopener noreferrer" aria-label="Consultar la ilustración conceptual de NASA de 1976 en Wikimedia Commons"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/NASA_solar_power_satellite_concept_1976.jpg/1920px-NASA_solar_power_satellite_concept_1976.jpg?_=20070405020613" alt="Ilustración conceptual de NASA de 1976: una estructura orbital de energía solar con paneles y antenas aparece sobre la Tierra." loading="lazy" decoding="async"></a><div class="featured-person-copy"><p class="eyebrow red">LECTURA DESTACADA · ARTE DIGITAL</p><h3>Cuando la tecnología se convierte en arte</h3><p class="featured-role">Código, datos, redes e inteligencia artificial como nuevos lenguajes creativos.</p><p>La tecnología no solo ofrece herramientas: también puede convertirse en material y tema de una obra. Artistas e investigadores han explorado las posibilidades expresivas de los sistemas electrónicos, las computadoras, internet y los medios interactivos.</p><p>Esta lectura recorre algunos de esos cruces y plantea preguntas sobre autoría, acceso, preservación y responsabilidad en la cultura digital.</p><a class="btn btn-red" href="lecturas.html?tema=digitalart">Leer la historia completa <span>→</span></a><small class="image-credit">NASA, Solar Power Satellite Concept, 1976. Ilustración conceptual; imagen de dominio público.</small></div></article>`;
  tech.innerHTML = '<div class="section-head"><div><p class="eyebrow red">ARTE DIGITAL · NUEVOS MEDIOS · INNOVACIÓN</p><h2>Cuando la tecnología se convierte en arte</h2><p class="section-sub">El código, los datos, la inteligencia artificial, la realidad virtual y los medios interactivos también pueden ser lenguajes artísticos. Aquí la tecnología no es solo una herramienta: puede convertirse en materia, concepto y experiencia.</p></div></div><div class="service-grid">'+techItems.map(item=>'<a class="service-card" data-search="'+esc(item.join(" "))+'" href="'+esc(item[2])+'" target="_blank" rel="noopener noreferrer"><b class="service-mark">NEW MEDIA</b><span><strong>'+esc(item[0])+'</strong><small>'+esc(item[1])+'</small></span><i>↗</i></a>').join("")+'</div>'+techFeature+'<p class="disclaimer">Las obras digitales pueden depender de navegadores, software o tecnologías que cambian con el tiempo. Algunas piezas archivadas pueden no ejecutarse en dispositivos actuales.</p>';
  const literature = document.getElementById("literatura");
  if (literature) { main.insertBefore(design, literature); main.insertBefore(tech, literature); }
  else { main.append(design, tech); }
})();