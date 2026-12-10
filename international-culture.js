(() => {
  const section = document.createElement("section");
  section.className = "section dark-section";
  section.id = "arte-paises";
  const groups = [
    {regionEs:"PLATAFORMAS INTERNACIONALES",regionEn:"INTERNATIONAL PLATFORMS",titleEs:"Grandes colecciones y patrimonio digital del mundo",titleEn:"Global collections and digital heritage",items:[
      ["MUNDO","Europeana Collections","Europeana Collections","Millones de obras, fotografías, libros, música y archivos de instituciones culturales europeas.","Millions of artworks, photographs, books, music and archival records from European cultural institutions.","https://www.europeana.eu/en"],
      ["MUNDO","Google Arts & Culture","Google Arts & Culture","Exposiciones digitales, recorridos virtuales y colecciones de museos de numerosos países.","Digital exhibitions, virtual tours and museum collections from countries around the world.","https://artsandculture.google.com/"],
      ["MUNDO","UNESCO – Memory of the World","UNESCO – Memory of the World","Documentos y archivos documentales de valor universal preservados por instituciones de todo el mundo.","Documentary heritage and archives of global significance preserved by institutions worldwide.","https://www.unesco.org/en/memory-world"],
      ["MUNDO","Digital Public Library of America","Digital Public Library of America","Fotografías, manuscritos, mapas, arte y documentos de bibliotecas, archivos y museos de Estados Unidos.","Photographs, manuscripts, maps, art and documents from libraries, archives and museums across the United States.","https://dp.la/"]
    ]},
    {regionEs:"AMÉRICA DEL NORTE",regionEn:"NORTH AMERICA",titleEs:"Canadá y Estados Unidos",titleEn:"Canada and the United States",items:[
      ["CANADÁ","Art Gallery of Ontario – Colección","Art Gallery of Ontario – Collection","Colección de arte canadiense e internacional, con exposiciones y recursos digitales.","Canadian and international art collection, exhibitions and digital resources.","https://ago.ca/collection"],
      ["CANADÁ","Library and Archives Canada – Fotografías","Library and Archives Canada – Photographs","Archivos fotográficos, retratos, paisajes y memoria documental de Canadá.","Photographic archives, portraits, landscapes and documentary history of Canada.","https://www.bac-lac.gc.ca/eng/collectionsearch/Pages/collectionsearch.aspx"],
      ["ESTADOS UNIDOS","Smithsonian Open Access","Smithsonian Open Access","Millones de imágenes y objetos digitales de museos y archivos; identifica los recursos CC0.","Millions of digital images and objects from museums and archives; look for CC0 resources.","https://www.si.edu/openaccess"],
      ["ESTADOS UNIDOS","The Met – Colección","The Met – Collection","Arte de distintas culturas y épocas, con búsqueda por artista, título y periodo.","Art from cultures and eras around the world, searchable by artist, title and period.","https://www.metmuseum.org/art/collection"],
      ["CANADÁ","National Gallery of Canada – Colección","National Gallery of Canada – Collection","Arte canadiense, indígena e internacional, fotografía y obras de distintas épocas.","Canadian, Indigenous and international art, photography and works from different periods.","https://www.gallery.ca/collection"],
      ["ESTADOS UNIDOS","Art Institute of Chicago – Colección","Art Institute of Chicago – Collection","Pintura, fotografía, diseño, arte moderno y obras de diversas culturas.","Painting, photography, design, modern art and works from many cultures.","https://www.artic.edu/collection"]
    ]},
    {regionEs:"AMÉRICA LATINA",regionEn:"LATIN AMERICA",titleEs:"México, Brasil, Colombia, Argentina y Perú",titleEn:"Mexico, Brazil, Colombia, Argentina and Peru",items:[
      ["MÉXICO","Museo Amparo – Colección","Museo Amparo – Collection","Arte prehispánico, virreinal, moderno y contemporáneo de México.","Pre-Hispanic, colonial, modern and contemporary Mexican art.","https://museoamparo.com/colecciones"],
      ["MÉXICO","Museo Nacional de Arte (MUNAL)","National Museum of Art (MUNAL)","Pintura y escultura mexicana desde el siglo XVI hasta la primera mitad del XX.","Mexican painting and sculpture from the 16th century to the first half of the 20th century.","https://munal.mx/"],
      ["BRASIL","Pinacoteca de São Paulo","Pinacoteca de São Paulo","Colección y exposiciones de arte brasileño desde el siglo XIX hasta la actualidad.","Brazilian art collection and exhibitions from the 19th century to today.","https://pinacoteca.org.br/"],
      ["BRASIL","Instituto Moreira Salles – Fotografía","Instituto Moreira Salles – Photography","Colección de fotografía, exposiciones, investigación y revista ZUM.","Photography collection, exhibitions, research and ZUM magazine.","https://ims.com.br/"],
      ["COLOMBIA","Banrepcultural – Arte y cultura","Banrepcultural – Art and Culture","Museos, bibliotecas, colecciones de arte, historia y patrimonio colombiano.","Museums, libraries, art collections, history and Colombian heritage.","https://www.banrepcultural.org/"],
      ["COLOMBIA","Biblioteca Digital de Bogotá","Bogotá Digital Library","Libros, fotografías, documentos y colecciones sobre la memoria de Bogotá.","Books, photographs, documents and collections on Bogotá's memory.","https://www.bibliotecadigitaldebogota.gov.co/"],
      ["ARGENTINA","MALBA – Colección","MALBA – Collection","Arte moderno y contemporáneo de América Latina, artistas y exposiciones.","Modern and contemporary Latin American art, artists and exhibitions.","https://www.malba.org.ar/coleccion/"],
      ["PERÚ","Museo Larco – Colección","Museo Larco – Collection","Arte del antiguo Perú y objetos arqueológicos de las culturas precolombinas.","Ancient Peruvian art and archaeological objects from pre-Columbian cultures.","https://www.museolarco.org/"],
      ["CHILE","Museo Nacional de Bellas Artes – Colección","National Museum of Fine Arts – Collection","Pintura, escultura y arte chileno e internacional en el museo nacional de Santiago.","Chilean and international painting, sculpture and art at Santiago's national museum.","https://www.mnba.gob.cl/colecciones"]
    ]},
    {regionEs:"EUROPA",regionEn:"EUROPE",titleEs:"Reino Unido, Francia, España, Italia, Alemania y Países Bajos",titleEn:"United Kingdom, France, Spain, Italy, Germany and the Netherlands",items:[
      ["REINO UNIDO","Tate – Colección","Tate – Collection","Arte británico e internacional, desde obras históricas hasta prácticas contemporáneas.","British and international art, from historical works to contemporary practice.","https://www.tate.org.uk/art"],
      ["REINO UNIDO","Victoria and Albert Museum – Colecciones","Victoria and Albert Museum – Collections","Diseño, fotografía, moda, artes decorativas y cultura visual.","Design, photography, fashion, decorative arts and visual culture.","https://www.vam.ac.uk/collections"],
      ["FRANCIA","Louvre – Colecciones","Louvre – Collections","Pintura, escultura, antigüedades y patrimonio artístico de distintas civilizaciones.","Painting, sculpture, antiquities and artistic heritage from many civilizations.","https://collections.louvre.fr/en/"],
      ["FRANCIA","Gallica – Biblioteca Nacional de Francia","Gallica – French National Library","Fotografías, grabados, libros, mapas y prensa histórica digitalizada.","Digitized photographs, prints, books, maps and historical newspapers.","https://gallica.bnf.fr/"],
      ["ESPAÑA","Museo del Prado – Colección","Museo del Prado – Collection","Pintura europea y española, con fichas de obras y artistas.","European and Spanish painting, with artwork and artist records.","https://www.museodelprado.es/coleccion"],
      ["ESPAÑA","Biblioteca Digital Hispánica","Hispanic Digital Library","Fotografía histórica, grabados, mapas, manuscritos y publicaciones de España.","Historical photography, prints, maps, manuscripts and publications from Spain.","https://www.bne.es/es/catalogos/biblioteca-digital-hispanica"],
      ["ITALIA","Uffizi Galleries – Colección","Uffizi Galleries – Collection","Obras maestras del Renacimiento italiano y arte europeo.","Italian Renaissance masterpieces and European art.","https://www.uffizi.it/en/artworks"],
      ["ALEMANIA","Staatliche Museen zu Berlin – Colecciones","Berlin State Museums – Collections","Arte, arqueología, fotografía y cultura material en museos de Berlín.","Art, archaeology, photography and material culture across Berlin museums.","https://www.smb.museum/en/collections-research/"],
      ["PAÍSES BAJOS","Rijksmuseum – Colección","Rijksmuseum – Collection","Arte e historia neerlandesa, fotografía y objetos históricos.","Dutch art and history, photography and historical objects.","https://www.rijksmuseum.nl/en/collection"],
      ["ESPAÑA","Museo Reina Sofía – Colección","Museo Reina Sofía – Collection","Arte moderno y contemporáneo, con especial atención a las vanguardias y al arte español.","Modern and contemporary art, with a focus on avant-garde movements and Spanish art.","https://www.museoreinasofia.es/coleccion"],
      ["FRANCIA","Centre Pompidou – Colección","Centre Pompidou – Collection","Arte moderno y contemporáneo, diseño, fotografía y nuevos medios.","Modern and contemporary art, design, photography and new media.","https://www.centrepompidou.fr/en/collections"],
      ["REINO UNIDO","Art UK","Art UK","Colecciones públicas del Reino Unido: pintura, escultura y artistas de distintas regiones.","Public art collections across the UK: paintings, sculpture and artists from different regions.","https://artuk.org/"]
    ]},
    {regionEs:"ASIA",regionEn:"ASIA",titleEs:"Japón, India, China y Corea del Sur",titleEn:"Japan, India, China and South Korea",items:[
      ["JAPÓN","Tokyo National Museum – Colección","Tokyo National Museum – Collection","Pintura, caligrafía, escultura, artes decorativas y arqueología japonesa y asiática.","Japanese and Asian painting, calligraphy, sculpture, decorative arts and archaeology.","https://www.tnm.jp/modules/r_free_page/index.php?id=95&lang=en"],
      ["JAPÓN","National Museum of Art – Catálogo conjunto","National Museum of Art – Union Catalogue","Búsqueda de obras en los museos nacionales de arte de Japón.","Search artworks across Japan's national art museums.","https://search.artmuseums.go.jp/"],
      ["INDIA","Museum of Art & Photography (MAP)","Museum of Art & Photography (MAP)","Arte, fotografía, textiles y cultura visual de India y el sur de Asia.","Art, photography, textiles and visual culture from India and South Asia.","https://map-india.org/"],
      ["CHINA","The Palace Museum – Colecciones","The Palace Museum – Collections","Patrimonio artístico e histórico de la Ciudad Prohibida y las colecciones imperiales.","Artistic and historical heritage of the Forbidden City and imperial collections.","https://en.dpm.org.cn/"],
      ["COREA DEL SUR","National Museum of Korea – Colección","National Museum of Korea – Collection","Arte, arqueología y patrimonio cultural coreano.","Korean art, archaeology and cultural heritage.","https://www.museum.go.kr/site/eng/home"],
      ["SINGAPUR","National Gallery Singapore","National Gallery Singapore","Más de ocho mil obras de arte moderno y contemporáneo del sudeste asiático.","More than eight thousand modern and contemporary artworks from Southeast Asia.","https://www.nationalgallery.sg/sg/en/our-collections.html"],
      ["TAIWÁN","National Palace Museum – Digital Archive","National Palace Museum – Digital Archive","Colecciones digitales de arte, objetos históricos y patrimonio imperial chino.","Digital collections of art, historical objects and Chinese imperial heritage.","https://digitalarchive.npm.gov.tw/"]
    ]},
    {regionEs:"ÁFRICA Y OCEANÍA",regionEn:"AFRICA AND OCEANIA",titleEs:"Sudáfrica, Ghana y Australia",titleEn:"South Africa, Ghana and Australia",items:[
      ["SUDÁFRICA","Iziko Museums – Colecciones","Iziko Museums – Collections","Arte sudafricano, historia, patrimonio y colecciones de Ciudad del Cabo.","South African art, history, heritage and Cape Town collections.","https://www.iziko.org.za/"],
      ["GHANA","Nuku Studio – Fotografía y cultura visual","Nuku Studio – Photography and Visual Culture","Plataforma cultural de Tamale dedicada a la fotografía y las narrativas visuales africanas.","Tamale-based cultural platform dedicated to photography and African visual narratives.","https://www.nukustudio.org/"],
      ["AUSTRALIA","Art Gallery of New South Wales – Colección","Art Gallery of New South Wales – Collection","Arte australiano, indígena e internacional, con exposiciones y recursos digitales.","Australian, First Nations and international art, exhibitions and digital resources.","https://www.artgallery.nsw.gov.au/collection/"],
      ["AUSTRALIA","National Library of Australia – Trove","National Library of Australia – Trove","Fotografías, periódicos, mapas y materiales culturales de colecciones australianas.","Photographs, newspapers, maps and cultural materials from Australian collections.","https://trove.nla.gov.au/"],
      ["SUDÁFRICA","Zeitz MOCAA – Art & Artists","Zeitz MOCAA – Art & Artists","Arte contemporáneo de África y su diáspora desde una perspectiva panafricana.","Contemporary art from Africa and its diaspora through a pan-African perspective.","https://zeitzmocaa.museum/art-artists/"],
      ["NUEVA ZELANDA","Museum of New Zealand Te Papa – Collections","Museum of New Zealand Te Papa – Collections","Arte, fotografía, historia natural y patrimonio cultural de Aotearoa Nueva Zelanda.","Art, photography, natural history and cultural heritage of Aotearoa New Zealand.","https://collections.tepapa.govt.nz/"]
    ]}
  ];

  const locale = {
    "it": {
      "ARTE, PATRIMONIO Y FOTOGRAFÍA POR PAÍSES":"ARTE, PATRIMONIO E FOTOGRAFIA PER PAESE",
      "Una mirada al mundo, país por país":"Uno sguardo al mondo, paese per paese",
      "Instituciones, museos, archivos y colecciones de referencia. Enlaces seleccionados para descubrir el arte, la historia y la fotografía de distintas regiones.":"Istituzioni, musei, archivi e collezioni di riferimento. Link selezionati per scoprire l'arte, la storia e la fotografia di diverse regioni.",
      "Selección editorial de instituciones y proyectos culturales. Los enlaces llevan a sus sitios originales; la disponibilidad de imágenes, idiomas y derechos de reutilización depende de cada institución.":"Selezione editoriale di istituzioni e progetti culturali. I link rimandano ai siti originali; disponibilità di immagini, lingue e diritti di riutilizzo dipendono da ciascuna istituzione.",
      "PLATAFORMAS INTERNACIONALES":"PIATTAFORME INTERNAZIONALI","AMÉRICA DEL NORTE":"AMERICA DEL NORD","AMÉRICA LATINA":"AMERICA LATINA","EUROPA":"EUROPA","ASIA":"ASIA","ÁFRICA Y OCEANÍA":"AFRICA E OCEANIA",
      "Grandes colecciones y patrimonio digital del mundo":"Grandi collezioni e patrimonio digitale del mondo","Canadá y Estados Unidos":"Canada e Stati Uniti","México, Brasil, Colombia, Argentina y Perú":"Messico, Brasile, Colombia, Argentina e Perù","Reino Unido, Francia, España, Italia, Alemania y Países Bajos":"Regno Unito, Francia, Spagna, Italia, Germania e Paesi Bassi","Japón, India, China y Corea del Sur":"Giappone, India, Cina e Corea del Sud","Sudáfrica, Ghana y Australia":"Sudafrica, Ghana e Australia",
      "MUNDO":"MONDO","CANADÁ":"CANADA","ESTADOS UNIDOS":"STATI UNITI","MÉXICO":"MESSICO","BRASIL":"BRASILE","COLOMBIA":"COLOMBIA","ARGENTINA":"ARGENTINA","PERÚ":"PERÙ","CHILE":"CILE","REINO UNIDO":"REGNO UNITO","FRANCIA":"FRANCIA","ESPAÑA":"SPAGNA","ITALIA":"ITALIA","ALEMANIA":"GERMANIA","PAÍSES BAJOS":"PAESI BASSI","JAPÓN":"GIAPPONE","INDIA":"INDIA","CHINA":"CINA","COREA DEL SUR":"COREA DEL SUD","SINGAPUR":"SINGAPORE","TAIWÁN":"TAIWAN","SUDÁFRICA":"SUDAFRICA","GHANA":"GHANA","AUSTRALIA":"AUSTRALIA","NUEVA ZELANDA":"NUOVA ZELANDA"
    },
    "fr": {
      "ARTE, PATRIMONIO Y FOTOGRAFÍA POR PAÍSES":"ART, PATRIMOINE ET PHOTOGRAPHIE PAR PAYS",
      "Una mirada al mundo, país por país":"Un regard sur le monde, pays par pays",
      "Instituciones, museos, archivos y colecciones de referencia. Enlaces seleccionados para descubrir el arte, la historia y la fotografía de distintas regiones.":"Institutions, musées, archives et collections de référence. Une sélection de liens pour découvrir l'art, l'histoire et la photographie de différentes régions.",
      "Selección editorial de instituciones y proyectos culturales. Los enlaces llevan a sus sitios originales; la disponibilidad de imágenes, idiomas y derechos de reutilización depende de cada institución.":"Sélection éditoriale d'institutions et de projets culturels. Les liens renvoient aux sites d'origine ; la disponibilité des images, des langues et des droits de réutilisation dépend de chaque institution.",
      "PLATAFORMAS INTERNACIONALES":"PLATEFORMES INTERNATIONALES","AMÉRICA DEL NORTE":"AMÉRIQUE DU NORD","AMÉRICA LATINA":"AMÉRIQUE LATINE","EUROPA":"EUROPE","ASIA":"ASIE","ÁFRICA Y OCEANÍA":"AFRIQUE ET OCÉANIE",
      "Grandes colecciones y patrimonio digital del mundo":"Grandes collections et patrimoine numérique mondial","Canadá y Estados Unidos":"Canada et États-Unis","México, Brasil, Colombia, Argentina y Perú":"Mexique, Brésil, Colombie, Argentine et Pérou","Reino Unido, Francia, España, Italia, Alemania y Países Bajos":"Royaume-Uni, France, Espagne, Italie, Allemagne et Pays-Bas","Japón, India, China y Corea del Sur":"Japon, Inde, Chine et Corée du Sud","Sudáfrica, Ghana y Australia":"Afrique du Sud, Ghana et Australie",
      "MUNDO":"MONDE","CANADÁ":"CANADA","ESTADOS UNIDOS":"ÉTATS-UNIS","MÉXICO":"MEXIQUE","BRASIL":"BRÉSIL","COLOMBIA":"COLOMBIE","ARGENTINA":"ARGENTINE","PERÚ":"PÉROU","CHILE":"CHILI","REINO UNIDO":"ROYAUME-UNI","FRANCIA":"FRANCE","ESPAÑA":"ESPAGNE","ITALIA":"ITALIE","ALEMANIA":"ALLEMAGNE","PAÍSES BAJOS":"PAYS-BAS","JAPÓN":"JAPON","INDIA":"INDE","CHINA":"CHINE","COREA DEL SUR":"CORÉE DU SUD","SINGAPUR":"SINGAPOUR","TAIWÁN":"TAÏWAN","SUDÁFRICA":"AFRIQUE DU SUD","GHANA":"GHANA","AUSTRALIA":"AUSTRALIE","NUEVA ZELANDA":"NOUVELLE-ZÉLANDE"
    },
    "pt-BR": {
      "ARTE, PATRIMONIO Y FOTOGRAFÍA POR PAÍSES":"ARTE, PATRIMÔNIO E FOTOGRAFIA POR PAÍS",
      "Una mirada al mundo, país por país":"Um olhar sobre o mundo, país por país",
      "Instituciones, museos, archivos y colecciones de referencia. Enlaces seleccionados para descubrir el arte, la historia y la fotografía de distintas regiones.":"Instituições, museus, arquivos e coleções de referência. Links selecionados para descobrir a arte, a história e a fotografia de diferentes regiões.",
      "Selección editorial de instituciones y proyectos culturales. Los enlaces llevan a sus sitios originales; la disponibilidad de imágenes, idiomas y derechos de reutilización depende de cada institución.":"Seleção editorial de instituições e projetos culturais. Os links levam aos sites originais; a disponibilidade de imagens, idiomas e direitos de reutilização depende de cada instituição.",
      "PLATAFORMAS INTERNACIONALES":"PLATAFORMAS INTERNACIONAIS","AMÉRICA DEL NORTE":"AMÉRICA DO NORTE","AMÉRICA LATINA":"AMÉRICA LATINA","EUROPA":"EUROPA","ASIA":"ÁSIA","ÁFRICA Y OCEANÍA":"ÁFRICA E OCEANIA",
      "Grandes colecciones y patrimonio digital del mundo":"Grandes coleções e patrimônio digital do mundo","Canadá y Estados Unidos":"Canadá e Estados Unidos","México, Brasil, Colombia, Argentina y Perú":"México, Brasil, Colômbia, Argentina e Peru","Reino Unido, Francia, España, Italia, Alemania y Países Bajos":"Reino Unido, França, Espanha, Itália, Alemanha e Países Baixos","Japón, India, China y Corea del Sur":"Japão, Índia, China e Coreia do Sul","Sudáfrica, Ghana y Australia":"África do Sul, Gana e Austrália",
      "MUNDO":"MUNDO","CANADÁ":"CANADÁ","ESTADOS UNIDOS":"ESTADOS UNIDOS","MÉXICO":"MÉXICO","BRASIL":"BRASIL","COLOMBIA":"COLÔMBIA","ARGENTINA":"ARGENTINA","PERÚ":"PERU","CHILE":"CHILE","REINO UNIDO":"REINO UNIDO","FRANCIA":"FRANÇA","ESPAÑA":"ESPANHA","ITALIA":"ITÁLIA","ALEMANIA":"ALEMANHA","PAÍSES BAJOS":"PAÍSES BAIXOS","JAPÓN":"JAPÃO","INDIA":"ÍNDIA","CHINA":"CHINA","COREA DEL SUR":"COREIA DO SUL","SINGAPUR":"CINGAPURA","TAIWÁN":"TAIWAN","SUDÁFRICA":"ÁFRICA DO SUL","GHANA":"GANA","AUSTRALIA":"AUSTRÁLIA","NUEVA ZELANDA":"NOVA ZELÂNDIA"
    },
    "de": {
      "ARTE, PATRIMONIO Y FOTOGRAFÍA POR PAÍSES":"KUNST, KULTURERBE UND FOTOGRAFIE NACH LÄNDERN",
      "Una mirada al mundo, país por país":"Ein Blick auf die Welt, Land für Land",
      "Instituciones, museos, archivos y colecciones de referencia. Enlaces seleccionados para descubrir el arte, la historia y la fotografía de distintas regiones.":"Führende Institutionen, Museen, Archive und Sammlungen. Ausgewählte Links zur Entdeckung von Kunst, Geschichte und Fotografie verschiedener Regionen.",
      "Selección editorial de instituciones y proyectos culturales. Los enlaces llevan a sus sitios originales; la disponibilidad de imágenes, idiomas y derechos de reutilización depende de cada institución.":"Redaktionelle Auswahl kultureller Institutionen und Projekte. Die Links führen zu den Originalseiten; Verfügbarkeit von Bildern, Sprachen und Weiternutzungsrechten hängt von der jeweiligen Institution ab.",
      "PLATAFORMAS INTERNACIONALES":"INTERNATIONALE PLATTFORMEN","AMÉRICA DEL NORTE":"NORDAMERIKA","AMÉRICA LATINA":"LATEINAMERIKA","EUROPA":"EUROPA","ASIA":"ASIEN","ÁFRICA Y OCEANÍA":"AFRIKA UND OZEANIEN",
      "Grandes colecciones y patrimonio digital del mundo":"Große Sammlungen und digitales Welterbe","Canadá y Estados Unidos":"Kanada und Vereinigte Staaten","México, Brasil, Colombia, Argentina y Perú":"Mexiko, Brasilien, Kolumbien, Argentinien und Peru","Reino Unido, Francia, España, Italia, Alemania y Países Bajos":"Vereinigtes Königreich, Frankreich, Spanien, Italien, Deutschland und Niederlande","Japón, India, China y Corea del Sur":"Japan, Indien, China und Südkorea","Sudáfrica, Ghana y Australia":"Südafrika, Ghana und Australien",
      "MUNDO":"WELT","CANADÁ":"KANADA","ESTADOS UNIDOS":"VEREINIGTE STAATEN","MÉXICO":"MEXIKO","BRASIL":"BRASILIEN","COLOMBIA":"KOLUMBIEN","ARGENTINA":"ARGENTINIEN","PERÚ":"PERU","CHILE":"CHILE","REINO UNIDO":"VEREINIGTES KÖNIGREICH","FRANCIA":"FRANKREICH","ESPAÑA":"SPANIEN","ITALIA":"ITALIEN","ALEMANIA":"DEUTSCHLAND","PAÍSES BAJOS":"NIEDERLANDE","JAPÓN":"JAPAN","INDIA":"INDIEN","CHINA":"CHINA","COREA DEL SUR":"SÜDKOREA","SINGAPUR":"SINGAPUR","TAIWÁN":"TAIWAN","SUDÁFRICA":"SÜDAFRIKA","GHANA":"GHANA","AUSTRALIA":"AUSTRALIEN","NUEVA ZELANDA":"NEUSEELAND"
    }
  };


  Object.assign(locale.it, {
    "Europeana Collections":"Europeana Collections",
    "Google Arts & Culture":"Google Arts & Culture",
    "UNESCO – Memory of the World":"UNESCO – Memoria del mondo",
    "Digital Public Library of America":"Digital Public Library of America",
    "Millones de obras, fotografías, libros, música y archivos de instituciones culturales europeas.":"Milioni di opere, fotografie, libri, musica e archivi di istituzioni culturali europee.",
    "Exposiciones digitales, recorridos virtuales y colecciones de museos de numerosos países.":"Mostre digitali, visite virtuali e collezioni museali di numerosi paesi.",
    "Documentos y archivos documentales de valor universal preservados por instituciones de todo el mundo.":"Documenti e archivi documentari di valore universale conservati da istituzioni di tutto il mondo.",
    "Fotografías, manuscritos, mapas, arte y documentos de bibliotecas, archivos y museos de Estados Unidos.":"Fotografie, manoscritti, mappe, opere d'arte e documenti di biblioteche, archivi e musei degli Stati Uniti."
  });
  Object.assign(locale.fr, {
    "UNESCO – Memory of the World":"UNESCO – Mémoire du monde",
    "Millones de obras, fotografías, libros, música y archivos de instituciones culturales europeas.":"Des millions d'œuvres, de photographies, de livres, de documents musicaux et d'archives d'institutions culturelles européennes.",
    "Exposiciones digitales, recorridos virtuales y colecciones de museos de numerosos países.":"Expositions numériques, visites virtuelles et collections de musées de nombreux pays.",
    "Documentos y archivos documentales de valor universal preservados por instituciones de todo el mundo.":"Documents et archives documentaires de valeur universelle préservés par des institutions du monde entier.",
    "Fotografías, manuscritos, mapas, arte y documentos de bibliotecas, archivos y museos de Estados Unidos.":"Photographies, manuscrits, cartes, œuvres d'art et documents de bibliothèques, d'archives et de musées des États-Unis."
  });
  Object.assign(locale["pt-BR"], {
    "UNESCO – Memory of the World":"UNESCO – Memória do Mundo",
    "Millones de obras, fotografías, libros, música y archivos de instituciones culturales europeas.":"Milhões de obras, fotografias, livros, música e arquivos de instituições culturais europeias.",
    "Exposiciones digitales, recorridos virtuales y colecciones de museos de numerosos países.":"Exposições digitais, visitas virtuais e coleções de museus de diversos países.",
    "Documentos y archivos documentales de valor universal preservados por instituciones de todo el mundo.":"Documentos e arquivos documentais de valor universal preservados por instituições do mundo todo.",
    "Fotografías, manuscritos, mapas, arte y documentos de bibliotecas, archivos y museos de Estados Unidos.":"Fotografias, manuscritos, mapas, obras de arte e documentos de bibliotecas, arquivos e museus dos Estados Unidos."
  });
  Object.assign(locale.de, {
    "UNESCO – Memory of the World":"UNESCO – Gedächtnis der Welt",
    "Millones de obras, fotografías, libros, música y archivos de instituciones culturales europeas.":"Millionen Kunstwerke, Fotografien, Bücher, Musikstücke und Archivbestände europäischer Kultureinrichtungen.",
    "Exposiciones digitales, recorridos virtuales y colecciones de museos de numerosos países.":"Digitale Ausstellungen, virtuelle Rundgänge und Museumssammlungen aus zahlreichen Ländern.",
    "Documentos y archivos documentales de valor universal preservados por instituciones de todo el mundo.":"Dokumente und Archive von universellem Wert, die von Einrichtungen weltweit bewahrt werden.",
    "Fotografías, manuscritos, mapas, arte y documentos de bibliotecas, archivos y museos de Estados Unidos.":"Fotografien, Manuskripte, Karten, Kunstwerke und Dokumente aus Bibliotheken, Archiven und Museen der Vereinigten Staaten."
  });

  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const card = item => '<a class="service-card" data-search="'+esc(item[0]+" "+item[1]+" "+item[2]+" "+item[3]+" "+item[4])+'" href="'+esc(item[5])+'" target="_blank" rel="noopener noreferrer"><b class="service-mark">'+esc(item[0])+'</b><span><strong data-es="'+esc(item[1])+'" data-en="'+esc(item[2])+'">'+esc(item[1])+'</strong><small data-es="'+esc(item[3])+'" data-en="'+esc(item[4])+'">'+esc(item[3])+'</small></span><i>↗</i></a>';
  section.innerHTML = '<div class="section-head"><div><p class="eyebrow red" data-es="ARTE, PATRIMONIO Y FOTOGRAFÍA POR PAÍSES" data-en="ART, HERITAGE AND PHOTOGRAPHY BY COUNTRY">ARTE, PATRIMONIO Y FOTOGRAFÍA POR PAÍSES</p><h2 data-es="Una mirada al mundo, país por país" data-en="Explore the world, country by country">Una mirada al mundo, país por país</h2><p class="section-sub" data-es="Instituciones, museos, archivos y colecciones de referencia. Enlaces seleccionados para descubrir el arte, la historia y la fotografía de distintas regiones." data-en="Leading institutions, museums, archives and collections. Curated links to discover art, history and photography across regions.">Instituciones, museos, archivos y colecciones de referencia. Enlaces seleccionados para descubrir el arte, la historia y la fotografía de distintas regiones.</p></div></div>' +
    groups.map((g,index) => {
      const symbols = [
        '<circle cx="12" cy="12" r="8.5"/><path d="m14.8 9.2-2 5.6-5.6 2 2-5.6 5.6-2Z"/><path d="M12 2v2M22 12h-2M12 22v-2M2 12h2"/>',
        '<path d="M12 3 14.4 8.6 20 11l-5.6 2.4L12 19l-2.4-5.6L4 11l5.6-2.4L12 3Z"/><path d="m19 15 1.2 2.8L23 19l-2.8 1.2L19 23l-1.2-2.8L15 19l2.8-1.2L19 15Z"/>',
        '<path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-8h6v8M3 9h18M8 9V6m8 3V6"/>',
        '<path d="M4 20h16M6 20V9l6-5 6 5v11M9 20v-6h6v6M3 9h18M12 4V2"/>',
        '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9S9.5 5.5 12 3Z"/>'
      ];
      const icon = '<span class="region-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">'+symbols[index]+'</svg></span>';
      return '<div class="section-head region-heading region-heading-'+(index+1)+'" data-region="'+esc(g.regionEn)+'"><div class="region-heading-inner">'+icon+'<div class="region-heading-copy"><p class="eyebrow red" data-es="'+esc(g.regionEs)+'" data-en="'+esc(g.regionEn)+'">'+esc(g.regionEs)+'</p><h3 data-es="'+esc(g.titleEs)+'" data-en="'+esc(g.titleEn)+'">'+esc(g.titleEs)+'</h3></div><span class="region-index" aria-hidden="true">0'+(index+1)+'</span></div></div><div class="service-grid">'+g.items.map(card).join("")+'</div>';
    }).join("") +
    '<p class="disclaimer" data-es="Selección editorial de instituciones y proyectos culturales. Los enlaces llevan a sus sitios originales; la disponibilidad de imágenes, idiomas y derechos de reutilización depende de cada institución." data-en="An editorial selection of cultural institutions and projects. Links lead to original websites; image availability, languages and reuse rights depend on each institution.">Selección editorial de instituciones y proyectos culturales. Los enlaces llevan a sus sitios originales; la disponibilidad de imágenes, idiomas y derechos de reutilización depende de cada institución.</p>';
  const main = document.querySelector("main");
  const science = document.getElementById("ciencia");
  const art = document.getElementById("arte-cultura");
  if (main && !document.getElementById("arte-paises")) {
    if (science) main.insertBefore(section, science);
    else if (art) art.insertAdjacentElement("afterend", section);
  }
  const applyLanguage = lang => {
    const pack = locale[lang];
    section.querySelectorAll("[data-es][data-en]").forEach(el => {
      const source = el.dataset.es;
      el.textContent = pack?.[source] || (lang === "en" ? el.dataset.en : source);
    });
    section.querySelectorAll("[data-country]").forEach(el => {
      const source = el.dataset.country;
      el.textContent = pack?.[source] || source;
    });
    const navLink = document.querySelector('.nav-group-arts .nav-menu a[href="#arte-paises"]');
    if (navLink) navLink.textContent = pack?.["Arte y fotografía por países"] || (lang === "en" ? navLink.dataset.en : navLink.dataset.es);
  };
  const currentLanguage = () => {
    const saved = localStorage.getItem("openPlayLanguage") || "es";
    return ["es","en","it","fr","pt-BR","de"].includes(saved) ? saved : "es";
  };
  applyLanguage(currentLanguage());
  document.querySelectorAll(".language-option").forEach(button => button.addEventListener("click", () => {
    window.setTimeout(() => applyLanguage(currentLanguage()), 0);
  }));
  const nav = document.querySelector(".nav-group-arts .nav-menu");
  if (nav && !nav.querySelector('a[href="#arte-paises"]')) {
    const link = document.createElement("a");
    link.href = "#arte-paises";
    link.dataset.es = "Arte y fotografía por países";
    link.dataset.en = "Art and photography by country";
    link.textContent = currentLanguage() === "en" ? link.dataset.en : (locale[currentLanguage()]?.["Arte y fotografía por países"] || link.dataset.es);
    link.addEventListener("click", () => {
      window.setTimeout(() => { link.textContent = currentLanguage() === "en" ? link.dataset.en : (locale[currentLanguage()]?.["Arte y fotografía por países"] || link.dataset.es); }, 0);
    });
    nav.append(link);
  }
})();