(() => {
  const root=document.getElementById("literature-content");
  if(!root)return;
  const genres=[
    {id:"historical",en:"Historical fiction",es:"Novela histórica",descEn:"Novels that revisit real periods, political upheavals and the lives behind history.",descEs:"Novelas que regresan a épocas, transformaciones políticas y vidas detrás de la historia.",books:[["War and Peace","Leo Tolstoy","1869","A vast portrait of society, war, family and moral change in Napoleonic Europe.","https://www.gutenberg.org/ebooks/2600"],["A Tale of Two Cities","Charles Dickens","1859","Revolution, sacrifice and social inequality in London and Paris.","https://www.gutenberg.org/ebooks/98"],["The Name of the Rose","Umberto Eco","1980","A murder mystery and intellectual labyrinth set in a medieval abbey.","https://www.penguinrandomhouse.com/books/705312/el-nombre-de-la-rosa--the-name-of-the-rose-by-umberto-eco/"]]},
    {id:"history",en:"History, biography & memoir",es:"Historia, biografía y memorias",descEn:"Historical testimony, life writing and documentary accounts that help us read the past through human experience.",descEs:"Testimonios históricos, relatos de vida y documentos que permiten leer el pasado a través de la experiencia humana.",books:[["The Histories","Herodotus","c. 5th century BCE","A foundational work of historical inquiry, travel and cultural encounter.","https://www.gutenberg.org/ebooks/2707"],["History of the Peloponnesian War","Thucydides","5th century BCE","A rigorous account of conflict, power and political decision-making in ancient Greece.","https://www.gutenberg.org/ebooks/7142"],["Narrative of the Life of Frederick Douglass","Frederick Douglass","1845","A first-person account of slavery, literacy, resistance and the struggle for freedom.","https://www.gutenberg.org/ebooks/23"]]},
    {id:"romance",en:"Love & relationships",es:"Amor y relaciones",descEn:"Desire, intimacy, marriage, longing, heartbreak and the social codes that shape love.",descEs:"Deseo, intimidad, matrimonio, anhelo, desamor y los códigos sociales que condicionan el amor.",books:[["Pride and Prejudice","Jane Austen","1813","A sharp comedy of manners about love, class, judgement and independence.","https://www.gutenberg.org/ebooks/1342"],["Jane Eyre","Charlotte Brontë","1847","A woman's search for autonomy, dignity and emotional truth.","https://www.gutenberg.org/ebooks/1260"],["Wuthering Heights","Emily Brontë","1847","A dark, unsettling exploration of passion, memory and obsession.","https://www.gutenberg.org/ebooks/768"]]},
    {id:"erotic",en:"Erotic literature · 18+",es:"Literatura erótica · 18+",descEn:"Adult literature exploring the body, desire, power, censorship and changing moral codes. Mature themes.",descEs:"Literatura adulta que explora el cuerpo, el deseo, el poder, la censura y los cambios morales. Temas para mayores de edad.",books:[["Fanny Hill","John Cleland","1748","A historically influential, controversial novel for the study of erotic writing and censorship.","https://www.gutenberg.org/ebooks/25305"],["Venus in Furs","Leopold von Sacher-Masoch","1870","A disturbing literary study of desire, power and consent in a nineteenth-century context.","https://www.gutenberg.org/ebooks/6852"]]},
    {id:"crime",en:"Crime, mystery & noir",es:"Crimen, misterio y novela negra",descEn:"Detectives, forensic clues, moral ambiguity, social violence and the architecture of suspense.",descEs:"Detectives, pistas, ambigüedad moral, violencia social y la construcción del suspenso.",books:[["The Adventures of Sherlock Holmes","Arthur Conan Doyle","1892","The detective story as observation, deduction and narrative puzzle.","https://www.gutenberg.org/ebooks/1661"],["Crime and Punishment","Fyodor Dostoevsky","1866","A psychological investigation of guilt, poverty, justice and responsibility.","https://www.gutenberg.org/ebooks/2554"],["The Moonstone","Wilkie Collins","1868","A foundational detective novel told through conflicting witnesses.","https://www.gutenberg.org/ebooks/155"]]},
    {id:"horror",en:"Horror & the gothic",es:"Terror y literatura gótica",descEn:"Fear as a mirror of the unconscious, social anxieties, science and the unknown.",descEs:"El miedo como espejo del inconsciente, las ansiedades sociales, la ciencia y lo desconocido.",books:[["Frankenstein","Mary Shelley","1818","Creation, responsibility and the ethics of scientific ambition.","https://www.gutenberg.org/ebooks/84"],["Dracula","Bram Stoker","1897","An epistolary novel about contagion, modernity, sexuality and fear.","https://www.gutenberg.org/ebooks/345"],["The Turn of the Screw","Henry James","1898","An ambiguous ghost story about perception, repression and uncertainty.","https://www.gutenberg.org/ebooks/209"]]},
    {id:"drama",en:"Drama & theatre",es:"Drama y teatro",descEn:"Conflict written for the stage: tragedy, comedy, political theatre and modern identity.",descEs:"Conflictos escritos para la escena: tragedia, comedia, teatro político e identidad moderna.",books:[["Hamlet","William Shakespeare","c. 1600","A tragedy of thought, power, grief and the difficulty of action.","https://www.gutenberg.org/ebooks/1524"],["A Doll's House","Henrik Ibsen","1879","A landmark modern drama about marriage, freedom and social expectations.","https://www.gutenberg.org/ebooks/2542"],["The Importance of Being Earnest","Oscar Wilde","1895","A comedy that exposes class performance and Victorian respectability.","https://www.gutenberg.org/ebooks/844"]]},
    {id:"scifi",en:"Science fiction",es:"Ciencia ficción",descEn:"Speculative worlds that test technology, power, ecology, identity and possible futures.",descEs:"Mundos especulativos que ponen a prueba la tecnología, el poder, la ecología, la identidad y los futuros posibles.",books:[["The Time Machine","H. G. Wells","1895","A journey through time that questions class and human evolution.","https://www.gutenberg.org/ebooks/35"],["The War of the Worlds","H. G. Wells","1898","Invasion fiction that reflects imperial anxiety and technological vulnerability.","https://www.gutenberg.org/ebooks/36"],["Twenty Thousand Leagues Under the Seas","Jules Verne","1870","Scientific imagination, exploration and the limits of progress.","https://www.gutenberg.org/ebooks/164"]]},
    {id:"fantasy",en:"Fantasy & myth",es:"Fantasía y mito",descEn:"Mythic structures, imagined worlds, folklore and the symbolic language of the marvellous.",descEs:"Estructuras míticas, mundos imaginarios, folclore y lenguaje simbólico de lo maravilloso.",books:[["Alice's Adventures in Wonderland","Lewis Carroll","1865","A playful philosophical journey through language, logic and identity.","https://www.gutenberg.org/ebooks/11"],["The Wonderful Wizard of Oz","L. Frank Baum","1900","A modern fairy tale about courage, friendship and belonging.","https://www.gutenberg.org/ebooks/55"],["The Odyssey","Homer","Ancient Greece","An epic of homecoming, memory, hospitality and human endurance.","https://www.gutenberg.org/ebooks/1727"]]},
    {id:"poetry",en:"Poetry",es:"Poesía",descEn:"Lyric, epic, spoken word and experimental forms: language at its most concentrated.",descEs:"Lírica, épica, poesía oral y formas experimentales: el lenguaje en su máxima concentración.",books:[["Leaves of Grass","Walt Whitman","1855–1892","A radically expansive voice on democracy, body, nature and the self.","https://www.gutenberg.org/ebooks/1322"],["The Sonnets","William Shakespeare","1609","A sequence that transforms love, time, beauty and mortality into form.","https://www.folger.edu/explore/shakespeares-works/shakespeares-sonnets/"]]},
    {id:"essays",en:"Essays, ideas & philosophy",es:"Ensayo, ideas y filosofía",descEn:"Literature as inquiry: politics, identity, ethics, memory and the meaning of being human.",descEs:"La literatura como indagación: política, identidad, ética, memoria y el sentido de lo humano.",books:[["The Essays","Michel de Montaigne","1580","A personal form of thinking that helped invent the modern essay.","https://www.gutenberg.org/ebooks/3600"],["The Souls of Black Folk","W. E. B. Du Bois","1903","A foundational work of cultural criticism, history and political thought.","https://www.gutenberg.org/ebooks/408"]]}
  ];
  const authors=[
    ["Jane Austen","1775–1817","England","Romance, social satire and women's agency","Pride and Prejudice · Emma · Persuasion","https://www.britannica.com/biography/Jane-Austen","https://www.loc.gov/item/18001222/"],
    ["Mary Shelley","1797–1851","England","Gothic fiction, science, ethics and the birth of science fiction","Frankenstein · The Last Man","https://www.britannica.com/biography/Mary-Wollstonecraft-Shelley","https://www.loc.gov/item/ca10001157/"],
    ["Virginia Woolf","1882–1941","England","Modernism, interior life, feminism and experimental narrative","Mrs Dalloway · To the Lighthouse · A Room of One's Own","https://www.britannica.com/biography/Virginia-Woolf","https://www.gutenberg.org/ebooks/71865","ebook"],
    ["Gabriela Mistral","1889–1957","Chile","Poetry, education, childhood, grief and Latin American identity","Desolación · Tala · Lagar","https://www.nobelprize.org/prizes/literature/1945/mistral/facts/","https://www.mgmistral.gob.cl/publicaciones/obra-reunida-de-gabriela-mistral"],
    ["Clarice Lispector","1920–1977","Brazil / Ukraine","Psychological fiction, consciousness and existential questions","The Hour of the Star · Near to the Wild Heart","https://www.britannica.com/biography/Clarice-Lispector"],
    ["Toni Morrison","1931–2019","United States","Historical memory, race, community and the afterlives of slavery","Beloved · Song of Solomon · Sula","https://www.nobelprize.org/prizes/literature/1993/morrison/facts/"],
    ["Isabel Allende","1942–","Chile","Historical fiction, family sagas, memory and magical realism","The House of the Spirits · Eva Luna","https://www.isabelallende.com/"],
    ["Sor Juana Inés de la Cruz","1648–1695","New Spain / Mexico","Baroque poetry, theatre, knowledge and women's intellectual rights","Respuesta a Sor Filotea · Primero sueño","https://www.britannica.com/biography/Sor-Juana-Ines-de-la-Cruz","https://www.cervantesvirtual.com/obra/prosa-completa-de-sor-juana-ines-de-la-cruz-1260927/"],
    ["Chimamanda Ngozi Adichie","1977–","Nigeria","Contemporary fiction, migration, feminism and postcolonial identity","Half of a Yellow Sun · Americanah","https://www.chimamanda.com/"],
    ["Nawal El Saadawi","1931–2021","Egypt","Feminist writing, medicine, social power and political critique","Woman at Point Zero · The Hidden Face of Eve","https://www.britannica.com/biography/Nawal-El-Saadawi"],
    ["Arundhati Roy","1961–","India","Political fiction, environmental justice, inequality and the afterlives of empire","The God of Small Things · The Ministry of Utmost Happiness","https://www.britannica.com/biography/Arundhati-Roy"],
    ["Han Kang","1970–","South Korea","Embodiment, violence, memory, trauma and the limits of language","The Vegetarian · Human Acts · Greek Lessons","https://www.nobelprize.org/prizes/literature/2024/summary/"],
    ["William Shakespeare","1564–1616","England","Tragedy, comedy, history plays and the complexity of human motives","Hamlet · Macbeth · King Lear · Othello","https://www.shakespeare.org.uk/explore-shakespeare/","https://www.folger.edu/explore/shakespeares-works/download/"],
    ["Jorge Luis Borges","1899–1986","Argentina","Metaphysical fiction, labyrinths, memory and fantastic literature","Ficciones · El Aleph · Labyrinths","https://www.britannica.com/biography/Jorge-Luis-Borges"],
    ["Gabriel García Márquez","1927–2014","Colombia","Magical realism, political history, memory and the Caribbean","One Hundred Years of Solitude · Chronicle of a Death Foretold","https://www.nobelprize.org/prizes/literature/1982/marquez/facts/"],
    ["Chinua Achebe","1930–2013","Nigeria","Colonial encounter, oral tradition and African modernity","Things Fall Apart · No Longer at Ease","https://www.britannica.com/biography/Chinua-Achebe"],
    ["Fyodor Dostoevsky","1821–1881","Russia","Psychological fiction, crime, faith, freedom and moral responsibility","Crime and Punishment · The Brothers Karamazov","https://www.britannica.com/biography/Fyodor-Dostoyevsky","https://www.gutenberg.org/ebooks/2554","ebook"],
    ["Franz Kafka","1883–1924","Prague / Austro-Hungarian Empire","Modern alienation, bureaucracy, absurdity and existential anxiety","The Trial · The Metamorphosis · The Castle","https://www.britannica.com/biography/Franz-Kafka","https://www.gutenberg.org/files/5200/5200-h/5200-h.htm","ebook"],
    ["Haruki Murakami","1949–","Japan","Dreamlike fiction, urban solitude, music and contemporary Japanese life","Kafka on the Shore · Norwegian Wood · 1Q84","https://www.britannica.com/biography/Haruki-Murakami"]
  ];
  const translations={
    "A vast portrait of society, war, family and moral change in Napoleonic Europe.":"Un retrato vasto de la sociedad, la guerra, la familia y el cambio moral en la Europa napoleónica.",
    "Revolution, sacrifice and social inequality in London and Paris.":"Revolución, sacrificio y desigualdad social en Londres y París.",
    "A murder mystery and intellectual labyrinth set in a medieval abbey.":"Un misterio de asesinato y laberinto intelectual en una abadía medieval.",
    "A sharp comedy of manners about love, class, judgement and independence.":"Una aguda comedia de costumbres sobre el amor, la clase social, el juicio y la independencia.",
    "A woman's search for autonomy, dignity and emotional truth.":"La búsqueda de autonomía, dignidad y verdad emocional de una mujer.",
    "A dark, unsettling exploration of passion, memory and obsession.":"Una exploración oscura e inquietante de la pasión, la memoria y la obsesión.",
    "A historically influential, controversial novel for the study of erotic writing and censorship.":"Una novela influyente y polémica para estudiar la escritura erótica y la censura.",
    "A disturbing literary study of desire, power and consent in a nineteenth-century context.":"Un inquietante estudio literario del deseo, el poder y el consentimiento en el contexto del siglo XIX.",
    "The detective story as observation, deduction and narrative puzzle.":"El relato detectivesco como observación, deducción y rompecabezas narrativo.",
    "A psychological investigation of guilt, poverty, justice and responsibility.":"Una investigación psicológica sobre la culpa, la pobreza, la justicia y la responsabilidad.",
    "A foundational detective novel told through conflicting witnesses.":"Una novela fundacional del género policial narrada mediante testimonios contradictorios.",
    "Creation, responsibility and the ethics of scientific ambition.":"Creación, responsabilidad y ética de la ambición científica.",
    "An epistolary novel about contagion, modernity, sexuality and fear.":"Una novela epistolar sobre contagio, modernidad, sexualidad y miedo.",
    "An ambiguous ghost story about perception, repression and uncertainty.":"Una historia de fantasmas ambigua sobre percepción, represión e incertidumbre.",
    "A tragedy of thought, power, grief and the difficulty of action.":"Una tragedia sobre el pensamiento, el poder, el duelo y la dificultad de actuar.",
    "A landmark modern drama about marriage, freedom and social expectations.":"Una obra fundamental del drama moderno sobre matrimonio, libertad y expectativas sociales.",
    "A comedy that exposes class performance and Victorian respectability.":"Una comedia que revela las actuaciones de clase y la respetabilidad victoriana.",
    "A journey through time that questions class and human evolution.":"Un viaje en el tiempo que cuestiona la clase social y la evolución humana.",
    "Invasion fiction that reflects imperial anxiety and technological vulnerability.":"Una ficción de invasión que refleja la ansiedad imperial y la vulnerabilidad tecnológica.",
    "Scientific imagination, exploration and the limits of progress.":"Imaginación científica, exploración y límites del progreso.",
    "A playful philosophical journey through language, logic and identity.":"Un viaje filosófico y lúdico por el lenguaje, la lógica y la identidad.",
    "A modern fairy tale about courage, friendship and belonging.":"Un cuento moderno sobre el valor, la amistad y el sentido de pertenencia.",
    "An epic of homecoming, memory, hospitality and human endurance.":"Una epopeya sobre el regreso al hogar, la memoria, la hospitalidad y la resistencia humana.",
    "A radically expansive voice on democracy, body, nature and the self.":"Una voz expansiva y radical sobre democracia, cuerpo, naturaleza y el yo.",
    "A sequence that transforms love, time, beauty and mortality into form.":"Una secuencia que transforma el amor, el tiempo, la belleza y la mortalidad en forma.",
    "A personal form of thinking that helped invent the modern essay.":"Una forma personal de pensamiento que contribuyó a inventar el ensayo moderno.",
    "A foundational work of cultural criticism, history and political thought.":"Una obra fundamental de crítica cultural, historia y pensamiento político.",
"A foundational work of historical inquiry, travel and cultural encounter.":"Una obra fundacional de investigación histórica, viajes y encuentro cultural.",
    "A rigorous account of conflict, power and political decision-making in ancient Greece.":"Un relato riguroso sobre conflicto, poder y decisiones políticas en la antigua Grecia.",
    "A first-person account of slavery, literacy, resistance and the struggle for freedom.":"Un testimonio en primera persona sobre la esclavitud, la alfabetización, la resistencia y la lucha por la libertad.",
    "Romance, social satire and women's agency":"Romance, sátira social y autonomía femenina",
    "Gothic fiction, science, ethics and the birth of science fiction":"Ficción gótica, ciencia, ética y nacimiento de la ciencia ficción",
    "Modernism, interior life, feminism and experimental narrative":"Modernismo, vida interior, feminismo y narrativa experimental",
    "Poetry, education, childhood, grief and Latin American identity":"Poesía, educación, infancia, duelo e identidad latinoamericana",
    "Psychological fiction, consciousness and existential questions":"Ficción psicológica, conciencia y preguntas existenciales",
    "Historical memory, race, community and the afterlives of slavery":"Memoria histórica, raza, comunidad y las huellas de la esclavitud",
    "Historical fiction, family sagas, memory and magical realism":"Novela histórica, sagas familiares, memoria y realismo mágico",
    "Baroque poetry, theatre, knowledge and women's intellectual rights":"Poesía barroca, teatro, conocimiento y derechos intelectuales de las mujeres",
    "Contemporary fiction, migration, feminism and postcolonial identity":"Ficción contemporánea, migración, feminismo e identidad poscolonial",
    "Feminist writing, medicine, social power and political critique":"Escritura feminista, medicina, poder social y crítica política",
    "Political fiction, environmental justice, inequality and the afterlives of empire":"Ficción política, justicia ambiental, desigualdad y herencias del colonialismo",
    "Embodiment, violence, memory, trauma and the limits of language":"Cuerpo, violencia, memoria, trauma y límites del lenguaje",
    "Tragedy, comedy, history plays and the complexity of human motives":"Tragedia, comedia, dramas históricos y complejidad de las motivaciones humanas",
    "Metaphysical fiction, labyrinths, memory and fantastic literature":"Ficción metafísica, laberintos, memoria y literatura fantástica",
    "Magical realism, political history, memory and the Caribbean":"Realismo mágico, historia política, memoria y el Caribe",
    "Colonial encounter, oral tradition and African modernity":"Encuentro colonial, tradición oral y modernidad africana",
    "Psychological fiction, crime, faith, freedom and moral responsibility":"Ficción psicológica, crimen, fe, libertad y responsabilidad moral",
    "Modern alienation, bureaucracy, absurdity and existential anxiety":"Alienación moderna, burocracia, absurdo y angustia existencial",
    "Dreamlike fiction, urban solitude, music and contemporary Japanese life":"Ficción onírica, soledad urbana, música y vida japonesa contemporánea",
    "England":"Inglaterra",
    "Chile":"Chile",
    "Brazil / Ukraine":"Brasil / Ucrania",
    "United States":"Estados Unidos",
    "New Spain / Mexico":"Nueva España / México",
    "Nigeria":"Nigeria",
    "Egypt":"Egipto",
    "Russia":"Rusia",
    "Argentina":"Argentina",
    "Prague / Austro-Hungarian Empire":"Praga / Imperio austrohúngaro"
  };
  const literatureLocaleDraft={
    it:{
      "A WORLD OF BOOKS · VOICES · IDEAS":"UN MONDO DI LIBRI · VOCI · IDEE",
      "Reading is a way of travelling through other minds.":"Leggere è viaggiare attraverso altre menti.",
      "Search the literary guide":"Cerca nella guida letteraria",
      "Search authors, books, genres, themes…":"Cerca autori, libri, generi, temi…",
      "READ BY GENRE":"LEGGI PER GENERE",
      "Find your way into literature":"Trova la tua strada nella letteratura",
      "A genre is not a closed box: many works cross boundaries. Use these paths as invitations to read, compare and discover.":"Un genere non è una categoria chiusa: molte opere attraversano i confini. Segui questi percorsi per leggere, confrontare e scoprire.",
      "Filter by genre":"Filtra per genere",
      "All genres":"Tutti i generi",
      "WRITERS & THINKERS":"SCRITTORI E PENSATORI",
      "The people behind the pages":"Le persone dietro le pagine",
      "Women writers & intellectuals":"Scrittrici e intellettuali",
      "Writers & thinkers across the world":"Scrittori e pensatori del mondo",
      "LITERATURE THROUGH TIME":"LA LETTERATURA NEL TEMPO",
      "Movements, periods and turning points":"Movimenti, epoche e svolte",
      "READ, LISTEN & RESEARCH":"LEGGI, ASCOLTA E FAI RICERCA",
      "Digital libraries & free reading":"Biblioteche digitali e lettura gratuita",
      "Biography & research":"Biografia e ricerca",
      "Find library access":"Trova libri in biblioteca",
      "Explore the period":"Esplora il periodo",
      "Explore resource ↗":"Esplora la risorsa ↗",
      "A NOTE ON READING":"UNA NOTA SULLA LETTURA",
      "The canon is a conversation, not a monument.":"Il canone è una conversazione, non un monumento.",
      "results":"risultati"
    },
    fr:{
      "A WORLD OF BOOKS · VOICES · IDEAS":"UN MONDE DE LIVRES · DE VOIX · D’IDÉES",
      "Reading is a way of travelling through other minds.":"Lire, c’est voyager dans l’esprit des autres.",
      "Search the literary guide":"Rechercher dans le guide littéraire",
      "Search authors, books, genres, themes…":"Rechercher des auteurs, des livres, des genres, des thèmes…",
      "READ BY GENRE":"LIRE PAR GENRE",
      "Find your way into literature":"Trouvez votre chemin dans la littérature",
      "A genre is not a closed box: many works cross boundaries. Use these paths as invitations to read, compare and discover.":"Un genre n’est pas une catégorie fermée : de nombreuses œuvres en franchissent les frontières. Ces pistes invitent à lire, comparer et découvrir.",
      "Filter by genre":"Filtrer par genre",
      "All genres":"Tous les genres",
      "WRITERS & THINKERS":"ÉCRIVAINES, ÉCRIVAINS ET PENSEURS",
      "The people behind the pages":"Les personnes derrière les pages",
      "Women writers & intellectuals":"Écrivaines et intellectuelles",
      "Writers & thinkers across the world":"Écrivains et penseurs du monde entier",
      "LITERATURE THROUGH TIME":"LA LITTÉRATURE À TRAVERS LE TEMPS",
      "Movements, periods and turning points":"Mouvements, périodes et tournants",
      "READ, LISTEN & RESEARCH":"LIRE, ÉCOUTER ET FAIRE DES RECHERCHES",
      "Digital libraries & free reading":"Bibliothèques numériques et lecture gratuite",
      "Biography & research":"Biographie et recherche",
      "Find library access":"Trouver un accès en bibliothèque",
      "Explore the period":"Explorer cette période",
      "Explore resource ↗":"Découvrir la ressource ↗",
      "A NOTE ON READING":"NOTE SUR LA LECTURE",
      "The canon is a conversation, not a monument.":"Le canon est une conversation, pas un monument.",
      "results":"résultats"
    },
    "pt-BR":{
      "A WORLD OF BOOKS · VOICES · IDEAS":"UM MUNDO DE LIVROS · VOZES · IDEIAS",
      "Reading is a way of travelling through other minds.":"Ler é viajar por outras formas de pensar.",
      "Search the literary guide":"Pesquisar no guia de literatura",
      "Search authors, books, genres, themes…":"Pesquisar autores, livros, gêneros e temas…",
      "READ BY GENRE":"LEIA POR GÊNERO",
      "Find your way into literature":"Encontre seu caminho pela literatura",
      "A genre is not a closed box: many works cross boundaries. Use these paths as invitations to read, compare and discover.":"Um gênero não é uma categoria fechada: muitas obras atravessam fronteiras. Explore estes caminhos para ler, comparar e descobrir.",
      "Filter by genre":"Filtrar por gênero",
      "All genres":"Todos os gêneros",
      "WRITERS & THINKERS":"ESCRITORAS, ESCRITORES E PENSADORES",
      "The people behind the pages":"As pessoas por trás das páginas",
      "Women writers & intellectuals":"Escritoras e intelectuais",
      "Writers & thinkers across the world":"Escritores e pensadores do mundo todo",
      "LITERATURE THROUGH TIME":"A LITERATURA AO LONGO DO TEMPO",
      "Movements, periods and turning points":"Movimentos, períodos e momentos decisivos",
      "READ, LISTEN & RESEARCH":"LEIA, OUÇA E PESQUISE",
      "Digital libraries & free reading":"Bibliotecas digitais e leitura gratuita",
      "Biography & research":"Biografia e pesquisa",
      "Find library access":"Encontrar acesso em bibliotecas",
      "Explore the period":"Explore o período",
      "Explore resource ↗":"Conheça o recurso ↗",
      "A NOTE ON READING":"UMA NOTA SOBRE A LEITURA",
      "The canon is a conversation, not a monument.":"O cânone é uma conversa, não um monumento.",
      "results":"resultados"
    },
    de:{
      "A WORLD OF BOOKS · VOICES · IDEAS":"EINE WELT AUS BÜCHERN · STIMMEN · IDEEN",
      "Reading is a way of travelling through other minds.":"Lesen heißt, durch die Gedanken anderer zu reisen.",
      "Search the literary guide":"Literaturführer durchsuchen",
      "Search authors, books, genres, themes…":"Autorinnen und Autoren, Bücher, Genres und Themen suchen …",
      "READ BY GENRE":"NACH GENRE LESEN",
      "Find your way into literature":"Finden Sie Ihren Zugang zur Literatur",
      "A genre is not a closed box: many works cross boundaries. Use these paths as invitations to read, compare and discover.":"Ein Genre ist keine feste Schublade: Viele Werke überschreiten Grenzen. Diese Wege laden zum Lesen, Vergleichen und Entdecken ein.",
      "Filter by genre":"Nach Genre filtern",
      "All genres":"Alle Genres",
      "WRITERS & THINKERS":"AUTORINNEN, AUTOREN UND DENKER",
      "The people behind the pages":"Die Menschen hinter den Seiten",
      "Women writers & intellectuals":"Schriftstellerinnen und Intellektuelle",
      "Writers & thinkers across the world":"Schriftsteller und Denker aus aller Welt",
      "LITERATURE THROUGH TIME":"LITERATUR IM WANDEL DER ZEIT",
      "Movements, periods and turning points":"Strömungen, Epochen und Wendepunkte",
      "READ, LISTEN & RESEARCH":"LESEN, HÖREN UND RECHERCHIEREN",
      "Digital libraries & free reading":"Digitale Bibliotheken und kostenloses Lesen",
      "Biography & research":"Biografie und Forschung",
      "Find library access":"Bibliothekszugang finden",
      "Explore the period":"Die Epoche entdecken",
      "Explore resource ↗":"Ressource entdecken ↗",
      "A NOTE ON READING":"EINE ANMERKUNG ZUM LESEN",
      "The canon is a conversation, not a monument.":"Der Kanon ist ein Gespräch, kein Denkmal.",
      "results":"Ergebnisse"
    }
  };
  Object.assign(literatureLocaleDraft.it,{
    "Historical fiction":"Narrativa storica","History, biography & memoir":"Storia, biografia e memorie","Love & relationships":"Amore e relazioni","Erotic literature · 18+":"Letteratura erotica · 18+","Crime, mystery & noir":"Giallo, mistero e noir","Horror & the gothic":"Horror e gotico","Drama & theatre":"Dramma e teatro","Science fiction":"Fantascienza","Fantasy & myth":"Fantasy e mito","Poetry":"Poesia","Essays, ideas & philosophy":"Saggi, idee e filosofia",
    "Novels that revisit real periods, political upheavals and the lives behind history.":"Romanzi che attraversano epoche reali, sconvolgimenti politici e le vite dietro la storia.",
    "Historical testimony, life writing and documentary accounts that help us read the past through human experience.":"Testimonianze storiche, racconti di vita e documenti che ci aiutano a leggere il passato attraverso l’esperienza umana.",
    "Desire, intimacy, marriage, longing, heartbreak and the social codes that shape love.":"Desiderio, intimità, matrimonio, nostalgia, sofferenza amorosa e codici sociali che plasmano l’amore.",
    "Adult literature exploring the body, desire, power, censorship and changing moral codes. Mature themes.":"Letteratura per adulti che esplora corpo, desiderio, potere, censura e codici morali in evoluzione. Temi maturi.",
    "Detectives, forensic clues, moral ambiguity, social violence and the architecture of suspense.":"Investigatori, indizi forensi, ambiguità morale, violenza sociale e costruzione della suspense.",
    "Fear as a mirror of the unconscious, social anxieties, science and the unknown.":"La paura come specchio dell’inconscio, delle ansie sociali, della scienza e dell’ignoto.",
    "Conflict written for the stage: tragedy, comedy, political theatre and modern identity.":"Conflitti scritti per il palcoscenico: tragedia, commedia, teatro politico e identità moderna.",
    "Speculative worlds that test technology, power, ecology, identity and possible futures.":"Mondi immaginari che mettono alla prova tecnologia, potere, ecologia, identità e futuri possibili.",
    "Mythic structures, imagined worlds, folklore and the symbolic language of the marvellous.":"Strutture mitiche, mondi immaginari, folclore e linguaggio simbolico del meraviglioso.",
    "Lyric, epic, spoken word and experimental forms: language at its most concentrated.":"Lirica, epica, poesia orale e forme sperimentali: il linguaggio nella sua massima concentrazione.",
    "Literature as inquiry: politics, identity, ethics, memory and the meaning of being human.":"La letteratura come indagine: politica, identità, etica, memoria e significato dell’essere umano."
  });
  Object.assign(literatureLocaleDraft.fr,{
    "Historical fiction":"Roman historique","History, biography & memoir":"Histoire, biographie et mémoires","Love & relationships":"Amour et relations","Erotic literature · 18+":"Littérature érotique · 18+","Crime, mystery & noir":"Polar, mystère et roman noir","Horror & the gothic":"Horreur et gothique","Drama & theatre":"Drame et théâtre","Science fiction":"Science-fiction","Fantasy & myth":"Fantasy et mythes","Poetry":"Poésie","Essays, ideas & philosophy":"Essais, idées et philosophie",
    "Novels that revisit real periods, political upheavals and the lives behind history.":"Des romans qui revisitent des périodes historiques, des bouleversements politiques et les vies qui se cachent derrière l’Histoire.",
    "Historical testimony, life writing and documentary accounts that help us read the past through human experience.":"Des témoignages historiques, récits de vie et documents qui permettent de comprendre le passé à travers l’expérience humaine.",
    "Desire, intimacy, marriage, longing, heartbreak and the social codes that shape love.":"Désir, intimité, mariage, nostalgie, chagrin d’amour et codes sociaux qui façonnent les relations.",
    "Adult literature exploring the body, desire, power, censorship and changing moral codes. Mature themes.":"Une littérature adulte qui explore le corps, le désir, le pouvoir, la censure et l’évolution des normes morales. Thèmes réservés aux adultes.",
    "Detectives, forensic clues, moral ambiguity, social violence and the architecture of suspense.":"Enquêteurs, indices médico-légaux, ambiguïté morale, violence sociale et construction du suspense.",
    "Fear as a mirror of the unconscious, social anxieties, science and the unknown.":"La peur comme miroir de l’inconscient, des angoisses sociales, de la science et de l’inconnu.",
    "Conflict written for the stage: tragedy, comedy, political theatre and modern identity.":"Des conflits écrits pour la scène : tragédie, comédie, théâtre politique et identité moderne.",
    "Speculative worlds that test technology, power, ecology, identity and possible futures.":"Des mondes imaginaires qui interrogent la technologie, le pouvoir, l’écologie, l’identité et les futurs possibles.",
    "Mythic structures, imagined worlds, folklore and the symbolic language of the marvellous.":"Structures mythiques, mondes imaginaires, folklore et langage symbolique du merveilleux.",
    "Lyric, epic, spoken word and experimental forms: language at its most concentrated.":"Poésie lyrique et épique, spoken word et formes expérimentales : le langage à son plus haut degré de concentration.",
    "Literature as inquiry: politics, identity, ethics, memory and the meaning of being human.":"La littérature comme questionnement : politique, identité, éthique, mémoire et sens de l’existence humaine."
  });
  Object.assign(literatureLocaleDraft["pt-BR"],{
    "Historical fiction":"Ficção histórica","History, biography & memoir":"História, biografia e memórias","Love & relationships":"Amor e relacionamentos","Erotic literature · 18+":"Literatura erótica · 18+","Crime, mystery & noir":"Crime, mistério e noir","Horror & the gothic":"Terror e literatura gótica","Drama & theatre":"Drama e teatro","Science fiction":"Ficção científica","Fantasy & myth":"Fantasia e mitologia","Poetry":"Poesia","Essays, ideas & philosophy":"Ensaios, ideias e filosofia",
    "Novels that revisit real periods, political upheavals and the lives behind history.":"Romances que revisitam períodos históricos, transformações políticas e as vidas por trás da história.",
    "Historical testimony, life writing and documentary accounts that help us read the past through human experience.":"Testemunhos históricos, relatos de vida e documentos que ajudam a compreender o passado pela experiência humana.",
    "Desire, intimacy, marriage, longing, heartbreak and the social codes that shape love.":"Desejo, intimidade, casamento, saudade, desilusões e os códigos sociais que moldam o amor.",
    "Adult literature exploring the body, desire, power, censorship and changing moral codes. Mature themes.":"Literatura adulta que explora o corpo, o desejo, o poder, a censura e as mudanças nos códigos morais. Temas maduros.",
    "Detectives, forensic clues, moral ambiguity, social violence and the architecture of suspense.":"Detetives, pistas forenses, ambiguidade moral, violência social e construção do suspense.",
    "Fear as a mirror of the unconscious, social anxieties, science and the unknown.":"O medo como espelho do inconsciente, das ansiedades sociais, da ciência e do desconhecido.",
    "Conflict written for the stage: tragedy, comedy, political theatre and modern identity.":"Conflitos escritos para o palco: tragédia, comédia, teatro político e identidade moderna.",
    "Speculative worlds that test technology, power, ecology, identity and possible futures.":"Mundos especulativos que questionam tecnologia, poder, ecologia, identidade e futuros possíveis.",
    "Mythic structures, imagined worlds, folklore and the symbolic language of the marvellous.":"Estruturas míticas, mundos imaginários, folclore e a linguagem simbólica do maravilhoso.",
    "Lyric, epic, spoken word and experimental forms: language at its most concentrated.":"Lírica, épica, poesia falada e formas experimentais: a linguagem em sua forma mais concentrada.",
    "Literature as inquiry: politics, identity, ethics, memory and the meaning of being human.":"Literatura como investigação: política, identidade, ética, memória e o significado de ser humano."
  });
  Object.assign(literatureLocaleDraft.de,{
    "Historical fiction":"Historische Romane","History, biography & memoir":"Geschichte, Biografie und Memoiren","Love & relationships":"Liebe und Beziehungen","Erotic literature · 18+":"Erotische Literatur · ab 18","Crime, mystery & noir":"Krimi, Mystery und Noir","Horror & the gothic":"Horror und Schauerliteratur","Drama & theatre":"Drama und Theater","Science fiction":"Science-Fiction","Fantasy & myth":"Fantasy und Mythologie","Poetry":"Lyrik","Essays, ideas & philosophy":"Essays, Ideen und Philosophie",
    "Novels that revisit real periods, political upheavals and the lives behind history.":"Romane, die historische Epochen, politische Umbrüche und die Lebensgeschichten hinter der Geschichte neu beleuchten.",
    "Historical testimony, life writing and documentary accounts that help us read the past through human experience.":"Historische Zeugnisse, Lebensberichte und dokumentarische Texte, die Vergangenheit durch menschliche Erfahrungen erschließen.",
    "Desire, intimacy, marriage, longing, heartbreak and the social codes that shape love.":"Begehren, Nähe, Ehe, Sehnsucht, Liebeskummer und gesellschaftliche Normen, die Beziehungen prägen.",
    "Adult literature exploring the body, desire, power, censorship and changing moral codes. Mature themes.":"Literatur für Erwachsene über Körper, Begehren, Macht, Zensur und den Wandel moralischer Vorstellungen. Themen für Erwachsene.",
    "Detectives, forensic clues, moral ambiguity, social violence and the architecture of suspense.":"Ermittler, forensische Hinweise, moralische Mehrdeutigkeit, gesellschaftliche Gewalt und die Dramaturgie der Spannung.",
    "Fear as a mirror of the unconscious, social anxieties, science and the unknown.":"Angst als Spiegel des Unbewussten, gesellschaftlicher Sorgen, der Wissenschaft und des Unbekannten.",
    "Conflict written for the stage: tragedy, comedy, political theatre and modern identity.":"Bühnenkonflikte: Tragödie, Komödie, politisches Theater und moderne Identität.",
    "Speculative worlds that test technology, power, ecology, identity and possible futures.":"Spekulative Welten, die Technologie, Macht, Ökologie, Identität und mögliche Zukünfte hinterfragen.",
    "Mythic structures, imagined worlds, folklore and the symbolic language of the marvellous.":"Mythische Strukturen, erfundene Welten, Folklore und die Symbolsprache des Wunderbaren.",
    "Lyric, epic, spoken word and experimental forms: language at its most concentrated.":"Lyrik, Epos, Spoken Word und experimentelle Formen: Sprache in ihrer verdichteten Gestalt.",
    "Literature as inquiry: politics, identity, ethics, memory and the meaning of being human.":"Literatur als Erkundung von Politik, Identität, Ethik, Erinnerung und der Bedeutung des Menschseins."
  });
  Object.assign(literatureLocaleDraft.it,{
    "Romance, social satire and women's agency":"Romanzo, satira sociale e autonomia femminile",
    "Gothic fiction, science, ethics and the birth of science fiction":"Narrativa gotica, scienza, etica e nascita della fantascienza",
    "Modernism, interior life, feminism and experimental narrative":"Modernismo, vita interiore, femminismo e narrativa sperimentale",
    "Poetry, education, childhood, grief and Latin American identity":"Poesia, istruzione, infanzia, lutto e identità latinoamericana",
    "Psychological fiction, consciousness and existential questions":"Narrativa psicologica, coscienza e interrogativi esistenziali",
    "Historical memory, race, community and the afterlives of slavery":"Memoria storica, razza, comunità e conseguenze durature della schiavitù",
    "Historical fiction, family sagas, memory and magical realism":"Narrativa storica, saghe familiari, memoria e realismo magico",
    "Baroque poetry, theatre, knowledge and women's intellectual rights":"Poesia barocca, teatro, sapere e diritti intellettuali delle donne",
    "Contemporary fiction, migration, feminism and postcolonial identity":"Narrativa contemporanea, migrazione, femminismo e identità postcoloniale",
    "Feminist writing, medicine, social power and political critique":"Scrittura femminista, medicina, potere sociale e critica politica",
    "Political fiction, environmental justice, inequality and the afterlives of empire":"Narrativa politica, giustizia ambientale, disuguaglianza ed eredità dell’impero",
    "Embodiment, violence, memory, trauma and the limits of language":"Corpo, violenza, memoria, trauma e limiti del linguaggio",
    "Tragedy, comedy, history plays and the complexity of human motives":"Tragedia, commedia, drammi storici e complessità delle motivazioni umane",
    "Metaphysical fiction, labyrinths, memory and fantastic literature":"Narrativa metafisica, labirinti, memoria e letteratura fantastica",
    "Magical realism, political history, memory and the Caribbean":"Realismo magico, storia politica, memoria e Caraibi",
    "Colonial encounter, oral tradition and African modernity":"Incontro coloniale, tradizione orale e modernità africana",
    "Psychological fiction, crime, faith, freedom and moral responsibility":"Narrativa psicologica, crimine, fede, libertà e responsabilità morale",
    "Modern alienation, bureaucracy, absurdity and existential anxiety":"Alienazione moderna, burocrazia, assurdità e angoscia esistenziale",
    "Dreamlike fiction, urban solitude, music and contemporary Japanese life":"Narrativa onirica, solitudine urbana, musica e vita giapponese contemporanea",
    "England":"Inghilterra","United States":"Stati Uniti","New Spain / Mexico":"Nuova Spagna / Messico","Egypt":"Egitto","Russia":"Russia","Argentina":"Argentina","Prague / Austro-Hungarian Empire":"Praga / Impero austro-ungarico",
    "A WORLD OF BOOKS · VOICES · IDEAS":"UN MONDO DI LIBRI · VOCI · IDEE",
    "A living map of writers, books and literary traditions. Explore by genre, encounter women and men who changed the written word, and follow the histories and ideas that continue to shape our world.":"Una mappa viva di autori, libri e tradizioni letterarie. Esplora i generi, incontra chi ha trasformato la parola scritta e segui le storie e le idee che continuano a plasmare il nostro mondo.",
    "A curated reading room for classic literature, poetry, digital collections and literary discovery.":"Uno spazio di lettura curato per la letteratura classica, la poesia, le raccolte digitali e la scoperta letteraria.",
    "Interviews, fiction, poetry and essays from an influential literary quarterly and its online archive.":"Interviste, narrativa, poesia e saggi da un'importante rivista letteraria trimestrale e dal suo archivio online.",
    "International literary magazine publishing new fiction, memoir, reportage and photography.":"Rivista letteraria internazionale che pubblica narrativa inedita, memorie, reportage e fotografia.",
    "Daily literary news, criticism, author interviews, essays and reading recommendations.":"Notizie letterarie quotidiane, critica, interviste agli autori, saggi e consigli di lettura.",
    "International literature in translation, introducing writers and voices from around the world.":"Letteratura internazionale in traduzione, con autori e voci da tutto il mondo.",
    "Explore the library ↓":"Esplora la biblioteca ↓","Authors & writers":"Autori e scrittori","Literary history":"Storia della letteratura","Free reading":"Lettura gratuita"
  });
  Object.assign(literatureLocaleDraft.fr,{
    "Romance, social satire and women's agency":"Roman, satire sociale et émancipation des femmes",
    "Gothic fiction, science, ethics and the birth of science fiction":"Roman gothique, science, éthique et naissance de la science-fiction",
    "Modernism, interior life, feminism and experimental narrative":"Modernisme, vie intérieure, féminisme et narration expérimentale",
    "Poetry, education, childhood, grief and Latin American identity":"Poésie, éducation, enfance, deuil et identité latino-américaine",
    "Psychological fiction, consciousness and existential questions":"Fiction psychologique, conscience et interrogations existentielles",
    "Historical memory, race, community and the afterlives of slavery":"Mémoire historique, race, communauté et héritages de l’esclavage",
    "Historical fiction, family sagas, memory and magical realism":"Roman historique, sagas familiales, mémoire et réalisme magique",
    "Baroque poetry, theatre, knowledge and women's intellectual rights":"Poésie baroque, théâtre, savoir et droits intellectuels des femmes",
    "Contemporary fiction, migration, feminism and postcolonial identity":"Fiction contemporaine, migration, féminisme et identité postcoloniale",
    "Feminist writing, medicine, social power and political critique":"Écriture féministe, médecine, pouvoir social et critique politique",
    "Political fiction, environmental justice, inequality and the afterlives of empire":"Fiction politique, justice environnementale, inégalités et héritages de l’empire",
    "Embodiment, violence, memory, trauma and the limits of language":"Corps, violence, mémoire, traumatisme et limites du langage",
    "Tragedy, comedy, history plays and the complexity of human motives":"Tragédie, comédie, pièces historiques et complexité des motivations humaines",
    "Metaphysical fiction, labyrinths, memory and fantastic literature":"Fiction métaphysique, labyrinthes, mémoire et littérature fantastique",
    "Magical realism, political history, memory and the Caribbean":"Réalisme magique, histoire politique, mémoire et Caraïbes",
    "Colonial encounter, oral tradition and African modernity":"Rencontre coloniale, tradition orale et modernité africaine",
    "Psychological fiction, crime, faith, freedom and moral responsibility":"Fiction psychologique, crime, foi, liberté et responsabilité morale",
    "Modern alienation, bureaucracy, absurdity and existential anxiety":"Aliénation moderne, bureaucratie, absurde et angoisse existentielle",
    "Dreamlike fiction, urban solitude, music and contemporary Japanese life":"Fiction onirique, solitude urbaine, musique et vie japonaise contemporaine",
    "England":"Angleterre","United States":"États-Unis","New Spain / Mexico":"Nouvelle-Espagne / Mexique","Egypt":"Égypte","Russia":"Russie","Argentina":"Argentine","Prague / Austro-Hungarian Empire":"Prague / Empire austro-hongrois",
    "A living map of writers, books and literary traditions. Explore by genre, encounter women and men who changed the written word, and follow the histories and ideas that continue to shape our world.":"Une cartographie vivante des auteurs, des livres et des traditions littéraires. Explorez les genres, découvrez celles et ceux qui ont transformé l’écrit et suivez les histoires et les idées qui façonnent encore notre monde.",
    "A curated reading room for classic literature, poetry, digital collections and literary discovery.":"Un espace de lecture consacré aux classiques, à la poésie, aux collections numériques et à la découverte littéraire.",
    "Interviews, fiction, poetry and essays from an influential literary quarterly and its online archive.":"Entretiens, fiction, poésie et essais issus d’une revue littéraire trimestrielle reconnue et de ses archives en ligne.",
    "International literary magazine publishing new fiction, memoir, reportage and photography.":"Revue littéraire internationale publiant de nouvelles fictions, des mémoires, des reportages et de la photographie.",
    "Daily literary news, criticism, author interviews, essays and reading recommendations.":"Actualités littéraires, critiques, entretiens avec des auteurs, essais et conseils de lecture au quotidien.",
    "International literature in translation, introducing writers and voices from around the world.":"Littérature internationale traduite, qui fait découvrir des auteurs et des voix du monde entier.",
    "Explore the library ↓":"Explorer la bibliothèque ↓","Authors & writers":"Auteurs et écrivains","Literary history":"Histoire littéraire","Free reading":"Lecture gratuite"
  });
  Object.assign(literatureLocaleDraft["pt-BR"],{
    "Romance, social satire and women's agency":"Romance, sátira social e autonomia feminina",
    "Gothic fiction, science, ethics and the birth of science fiction":"Ficção gótica, ciência, ética e o nascimento da ficção científica",
    "Modernism, interior life, feminism and experimental narrative":"Modernismo, vida interior, feminismo e narrativa experimental",
    "Poetry, education, childhood, grief and Latin American identity":"Poesia, educação, infância, luto e identidade latino-americana",
    "Psychological fiction, consciousness and existential questions":"Ficção psicológica, consciência e questões existenciais",
    "Historical memory, race, community and the afterlives of slavery":"Memória histórica, raça, comunidade e os legados da escravidão",
    "Historical fiction, family sagas, memory and magical realism":"Ficção histórica, sagas familiares, memória e realismo mágico",
    "Baroque poetry, theatre, knowledge and women's intellectual rights":"Poesia barroca, teatro, conhecimento e direitos intelectuais das mulheres",
    "Contemporary fiction, migration, feminism and postcolonial identity":"Ficção contemporânea, migração, feminismo e identidade pós-colonial",
    "Feminist writing, medicine, social power and political critique":"Escrita feminista, medicina, poder social e crítica política",
    "Political fiction, environmental justice, inequality and the afterlives of empire":"Ficção política, justiça ambiental, desigualdade e heranças do império",
    "Embodiment, violence, memory, trauma and the limits of language":"Corpo, violência, memória, trauma e os limites da linguagem",
    "Tragedy, comedy, history plays and the complexity of human motives":"Tragédia, comédia, peças históricas e a complexidade das motivações humanas",
    "Metaphysical fiction, labyrinths, memory and fantastic literature":"Ficção metafísica, labirintos, memória e literatura fantástica",
    "Magical realism, political history, memory and the Caribbean":"Realismo mágico, história política, memória e Caribe",
    "Colonial encounter, oral tradition and African modernity":"Encontro colonial, tradição oral e modernidade africana",
    "Psychological fiction, crime, faith, freedom and moral responsibility":"Ficção psicológica, crime, fé, liberdade e responsabilidade moral",
    "Modern alienation, bureaucracy, absurdity and existential anxiety":"Alienação moderna, burocracia, absurdo e angústia existencial",
    "Dreamlike fiction, urban solitude, music and contemporary Japanese life":"Ficção onírica, solidão urbana, música e vida japonesa contemporânea",
    "England":"Inglaterra","United States":"Estados Unidos","New Spain / Mexico":"Nova Espanha / México","Egypt":"Egito","Russia":"Rússia","Argentina":"Argentina","Prague / Austro-Hungarian Empire":"Praga / Império Austro-Húngaro",
    "A living map of writers, books and literary traditions. Explore by genre, encounter women and men who changed the written word, and follow the histories and ideas that continue to shape our world.":"Um mapa vivo de autores, livros e tradições literárias. Explore gêneros, conheça pessoas que transformaram a palavra escrita e acompanhe histórias e ideias que continuam moldando nosso mundo.",
    "A curated reading room for classic literature, poetry, digital collections and literary discovery.":"Um espaço de leitura selecionado para literatura clássica, poesia, coleções digitais e descobertas literárias.",
    "Interviews, fiction, poetry and essays from an influential literary quarterly and its online archive.":"Entrevistas, ficção, poesia e ensaios de uma importante revista literária trimestral e de seu arquivo on-line.",
    "International literary magazine publishing new fiction, memoir, reportage and photography.":"Revista literária internacional que publica ficção inédita, memórias, reportagens e fotografia.",
    "Daily literary news, criticism, author interviews, essays and reading recommendations.":"Notícias literárias diárias, crítica, entrevistas com autores, ensaios e recomendações de leitura.",
    "International literature in translation, introducing writers and voices from around the world.":"Literatura internacional traduzida, apresentando autores e vozes de todo o mundo.",
    "Explore the library ↓":"Explore a biblioteca ↓","Authors & writers":"Autores e escritoras/es","Literary history":"História da literatura","Free reading":"Leitura gratuita"
  });
  Object.assign(literatureLocaleDraft.de,{
    "Romance, social satire and women's agency":"Gesellschaftsroman, Satire und weibliche Selbstbestimmung",
    "Gothic fiction, science, ethics and the birth of science fiction":"Schauerroman, Wissenschaft, Ethik und die Entstehung der Science-Fiction",
    "Modernism, interior life, feminism and experimental narrative":"Moderne, Innenleben, Feminismus und experimentelles Erzählen",
    "Poetry, education, childhood, grief and Latin American identity":"Lyrik, Bildung, Kindheit, Trauer und lateinamerikanische Identität",
    "Psychological fiction, consciousness and existential questions":"Psychologische Literatur, Bewusstsein und existenzielle Fragen",
    "Historical memory, race, community and the afterlives of slavery":"Historisches Gedächtnis, Herkunft, Gemeinschaft und die Nachwirkungen der Sklaverei",
    "Historical fiction, family sagas, memory and magical realism":"Historische Romane, Familiensagas, Erinnerung und magischer Realismus",
    "Baroque poetry, theatre, knowledge and women's intellectual rights":"Barocke Lyrik, Theater, Wissen und die geistigen Rechte von Frauen",
    "Contemporary fiction, migration, feminism and postcolonial identity":"Gegenwartsliteratur, Migration, Feminismus und postkoloniale Identität",
    "Feminist writing, medicine, social power and political critique":"Feministisches Schreiben, Medizin, gesellschaftliche Macht und politische Kritik",
    "Political fiction, environmental justice, inequality and the afterlives of empire":"Politische Literatur, Umweltgerechtigkeit, Ungleichheit und das Erbe des Imperiums",
    "Embodiment, violence, memory, trauma and the limits of language":"Körperlichkeit, Gewalt, Erinnerung, Trauma und die Grenzen der Sprache",
    "Tragedy, comedy, history plays and the complexity of human motives":"Tragödie, Komödie, Historienstücke und die Vielschichtigkeit menschlicher Motive",
    "Metaphysical fiction, labyrinths, memory and fantastic literature":"Metaphysische Literatur, Labyrinthe, Erinnerung und fantastische Literatur",
    "Magical realism, political history, memory and the Caribbean":"Magischer Realismus, politische Geschichte, Erinnerung und die Karibik",
    "Colonial encounter, oral tradition and African modernity":"Koloniale Begegnung, mündliche Überlieferung und afrikanische Moderne",
    "Psychological fiction, crime, faith, freedom and moral responsibility":"Psychologische Literatur, Verbrechen, Glaube, Freiheit und moralische Verantwortung",
    "Modern alienation, bureaucracy, absurdity and existential anxiety":"Moderne Entfremdung, Bürokratie, Absurdität und existenzielle Angst",
    "Dreamlike fiction, urban solitude, music and contemporary Japanese life":"Traumartige Literatur, urbane Einsamkeit, Musik und das heutige Japan",
    "England":"England","United States":"Vereinigte Staaten","New Spain / Mexico":"Neuspanien / Mexiko","Egypt":"Ägypten","Russia":"Russland","Argentina":"Argentinien","Prague / Austro-Hungarian Empire":"Prag / Österreichisch-Ungarische Monarchie",
    "A living map of writers, books and literary traditions. Explore by genre, encounter women and men who changed the written word, and follow the histories and ideas that continue to shape our world.":"Eine lebendige Karte der Literatur, ihrer Autorinnen und Autoren, Bücher und Traditionen. Entdecken Sie Genres, begegnen Sie Menschen, die das geschriebene Wort verändert haben, und verfolgen Sie Geschichten und Ideen, die unsere Welt bis heute prägen.",
    "A curated reading room for classic literature, poetry, digital collections and literary discovery.":"Ein kuratierter Leseraum für klassische Literatur, Lyrik, digitale Sammlungen und literarische Entdeckungen.",
    "Interviews, fiction, poetry and essays from an influential literary quarterly and its online archive.":"Interviews, Erzählungen, Lyrik und Essays aus einer einflussreichen Literaturzeitschrift und ihrem Online-Archiv.",
    "International literary magazine publishing new fiction, memoir, reportage and photography.":"Internationale Literaturzeitschrift mit neuer Prosa, Erinnerungen, Reportagen und Fotografie.",
    "Daily literary news, criticism, author interviews, essays and reading recommendations.":"Tägliche Literaturmeldungen, Rezensionen, Autorengespräche, Essays und Leseempfehlungen.",
    "International literature in translation, introducing writers and voices from around the world.":"Übersetzte internationale Literatur, die Autorinnen, Autoren und Stimmen aus aller Welt vorstellt.",
    "Explore the library ↓":"Bibliothek entdecken ↓","Authors & writers":"Autorinnen und Autoren","Literary history":"Literaturgeschichte","Free reading":"Kostenlos lesen"
  });
  Object.assign(literatureLocaleDraft.it,{
    "A living map of writers, books and literary traditions. Explore by genre, encounter women and men who changed the written word, and follow the histories and ideas that continue to shape our world.":"Una mappa viva di autori, libri e tradizioni letterarie. Esplora i generi, incontra chi ha trasformato la parola scritta e segui le storie e le idee che continuano a plasmare il nostro mondo.",
    "Women writers are part of the literary canon, not a separate footnote. This growing selection places voices from different continents, languages and periods in conversation.":"Le scrittrici fanno parte del canone letterario, non sono una nota a margine. Questa selezione in crescita mette in dialogo voci di continenti, lingue ed epoche diverse.",
    "A selection of women whose work reshaped literary language, political thought and cultural memory.":"Una selezione di donne che hanno trasformato il linguaggio letterario, il pensiero politico e la memoria culturale.",
    "Movements, periods and turning points":"Movimenti, periodi e momenti decisivi",
    "Epic poetry, oral traditions, Greek tragedy, Sanskrit classics and foundational stories.":"Poesia epica, tradizioni orali, tragedia greca, classici sanscriti e racconti fondativi.",
    "Manuscripts, courtly love, religious writing, humanism and the revival of classical forms.":"Manoscritti, amor cortese, scrittura religiosa, umanesimo e riscoperta delle forme classiche.",
    "Reason, revolution, the individual, nature and the imagination.":"Ragione, rivoluzione, individuo, natura e immaginazione.",
    "Industrial society, class, urban life, psychology and the modern novel.":"Società industriale, classi sociali, vita urbana, psicologia e romanzo moderno.",
    "Fragmented time, interior monologue, experimentation and new forms of consciousness.":"Tempo frammentato, monologo interiore, sperimentazione e nuove forme di coscienza.",
    "Postcolonial writing, migration, memory, gender, climate and multilingual identities.":"Scrittura postcoloniale, migrazione, memoria, genere, clima e identità multilingui.",
    "Access depends on each title's copyright status, country and lending terms. Public-domain works are free to read; newer titles may be available only as previews or library loans.":"L’accesso dipende dal diritto d’autore di ogni titolo, dal paese e dalle condizioni di prestito. Le opere di pubblico dominio sono gratuite; i titoli più recenti possono essere disponibili solo in anteprima o tramite prestito bibliotecario.",
    "79,000+ public-domain ebooks; read online or download.":"Oltre 79.000 ebook di pubblico dominio, da leggere online o scaricare.",
    "Spanish and Latin American literature, authors and research.":"Letteratura spagnola e latinoamericana, autori e risorse di ricerca.",
    "Digitized books and magazines; access varies by title and lending status.":"Libri e riviste digitalizzati; l’accesso varia in base al titolo e alle condizioni di prestito.",
    "A discovery catalogue with digital lending for eligible titles.":"Un catalogo per scoprire libri e prendere in prestito digitalmente i titoli disponibili.",
    "Volunteer-read public-domain audiobooks.":"Audiolibri di pubblico dominio letti da volontari.",
    "Carefully formatted public-domain ebooks in English.":"Ebook in inglese di pubblico dominio, curati nella formattazione.",
    "Research library with millions of digitized books; full access varies.":"Biblioteca di ricerca con milioni di libri digitalizzati; l’accesso completo varia.",
    "Research guides, manuscripts, archives and literary collections.":"Guide di ricerca, manoscritti, archivi e collezioni letterarie.",
    "AUTHOR SPOTLIGHT · RUSSIAN LITERATURE":"AUTORE IN EVIDENZA · LETTERATURA RUSSA",
    "Leo Tolstoy: the human being inside the great story":"Lev Tolstoj: l’essere umano dentro la grande storia",
    "Leo Tolstoy (1828–1910) transformed the novel into a vast inquiry into human experience. In War and Peace, private lives unfold within the upheaval of the Napoleonic wars; in Anna Karenina, intimate choices expose the pressures of family, class and social convention. His characters are never merely symbols: they hesitate, contradict themselves, seek meaning and struggle with the consequences of their decisions.":"Lev Tolstoj (1828–1910) trasformò il romanzo in una vasta indagine sull’esperienza umana. In Guerra e pace, le vite private si svolgono nel tumulto delle guerre napoleoniche; in Anna Karenina, le scelte intime rivelano le pressioni della famiglia, delle classi sociali e delle convenzioni. I suoi personaggi non sono mai semplici simboli: esitano, si contraddicono, cercano un significato e affrontano le conseguenze delle proprie decisioni.",
    "Tolstoy’s literary power lies in the way he connects individual conscience with history. He invites readers to look beyond heroic narratives and ask how ordinary people live through events they cannot control. That tension between personal freedom, moral responsibility and social change keeps his work alive across generations.":"La forza letteraria di Tolstoj sta nel modo in cui collega la coscienza individuale alla storia. Invita i lettori a guardare oltre i racconti eroici e a chiedersi come le persone comuni vivano eventi che non possono controllare. Questa tensione tra libertà personale, responsabilità morale e cambiamento sociale mantiene viva la sua opera attraverso le generazioni.",
    "The canon is a conversation, not a monument.":"Il canone è una conversazione, non un monumento.",
    "Literary history is always being reread. We will place celebrated works beside overlooked writers, translated voices and traditions that have not always received equal attention. A book can be a work of art, a historical document and a challenge to the ideas of its time.":"La storia letteraria viene continuamente riletta. Affiancheremo opere celebri ad autori trascurati, voci tradotte e tradizioni che non hanno sempre ricevuto la stessa attenzione. Un libro può essere un’opera d’arte, un documento storico e una sfida alle idee del suo tempo."
  });
  Object.assign(literatureLocaleDraft.fr,{
    "A living map of writers, books and literary traditions. Explore by genre, encounter women and men who changed the written word, and follow the histories and ideas that continue to shape our world.":"Une cartographie vivante des auteurs, des livres et des traditions littéraires. Explorez les genres, découvrez celles et ceux qui ont transformé l’écrit et suivez les histoires et les idées qui façonnent encore notre monde.",
    "Women writers are part of the literary canon, not a separate footnote. This growing selection places voices from different continents, languages and periods in conversation.":"Les écrivaines font partie du canon littéraire ; elles n’en sont pas une note de bas de page. Cette sélection grandissante fait dialoguer des voix de continents, de langues et d’époques différents.",
    "A selection of women whose work reshaped literary language, political thought and cultural memory.":"Une sélection de femmes dont l’œuvre a renouvelé le langage littéraire, la pensée politique et la mémoire culturelle.",
    "Epic poetry, oral traditions, Greek tragedy, Sanskrit classics and foundational stories.":"Poésie épique, traditions orales, tragédie grecque, classiques sanskrits et récits fondateurs.",
    "Manuscripts, courtly love, religious writing, humanism and the revival of classical forms.":"Manuscrits, amour courtois, écrits religieux, humanisme et renouveau des formes classiques.",
    "Reason, revolution, the individual, nature and the imagination.":"Raison, révolution, individu, nature et imagination.",
    "Industrial society, class, urban life, psychology and the modern novel.":"Société industrielle, classes sociales, vie urbaine, psychologie et roman moderne.",
    "Fragmented time, interior monologue, experimentation and new forms of consciousness.":"Temps fragmenté, monologue intérieur, expérimentation et nouvelles formes de conscience.",
    "Postcolonial writing, migration, memory, gender, climate and multilingual identities.":"Écritures postcoloniales, migration, mémoire, genre, climat et identités multilingues.",
    "Access depends on each title's copyright status, country and lending terms. Public-domain works are free to read; newer titles may be available only as previews or library loans.":"L’accès dépend du statut des droits d’auteur de chaque titre, du pays et des conditions de prêt. Les œuvres du domaine public sont gratuites ; les titres récents peuvent être proposés uniquement en aperçu ou en prêt de bibliothèque.",
    "79,000+ public-domain ebooks; read online or download.":"Plus de 79 000 livres numériques du domaine public, à lire en ligne ou à télécharger.",
    "Spanish and Latin American literature, authors and research.":"Littérature espagnole et latino-américaine, auteurs et ressources de recherche.",
    "Digitized books and magazines; access varies by title and lending status.":"Livres et revues numérisés ; l’accès varie selon le titre et les conditions de prêt.",
    "A discovery catalogue with digital lending for eligible titles.":"Un catalogue de découverte proposant le prêt numérique pour les titres disponibles.",
    "Volunteer-read public-domain audiobooks.":"Livres audio du domaine public lus par des bénévoles.",
    "Carefully formatted public-domain ebooks in English.":"Livres numériques en anglais du domaine public, soigneusement mis en forme.",
    "Research library with millions of digitized books; full access varies.":"Bibliothèque de recherche réunissant des millions de livres numérisés ; l’accès intégral varie.",
    "Research guides, manuscripts, archives and literary collections.":"Guides de recherche, manuscrits, archives et collections littéraires.",
    "AUTHOR SPOTLIGHT · RUSSIAN LITERATURE":"PORTRAIT D’AUTEUR · LITTÉRATURE RUSSE",
    "Leo Tolstoy: the human being inside the great story":"Léon Tolstoï : l’être humain au cœur de la grande histoire",
    "The canon is a conversation, not a monument.":"Le canon est une conversation, pas un monument."
  });
  Object.assign(literatureLocaleDraft["pt-BR"],{
    "A living map of writers, books and literary traditions. Explore by genre, encounter women and men who changed the written word, and follow the histories and ideas that continue to shape our world.":"Um mapa vivo de autores, livros e tradições literárias. Explore os gêneros, conheça quem transformou a palavra escrita e acompanhe histórias e ideias que continuam moldando nosso mundo.",
    "Women writers are part of the literary canon, not a separate footnote. This growing selection places voices from different continents, languages and periods in conversation.":"As escritoras fazem parte do cânone literário, não são uma nota de rodapé. Esta seleção em expansão coloca em diálogo vozes de diferentes continentes, idiomas e épocas.",
    "A selection of women whose work reshaped literary language, political thought and cultural memory.":"Uma seleção de mulheres cuja obra transformou a linguagem literária, o pensamento político e a memória cultural.",
    "Epic poetry, oral traditions, Greek tragedy, Sanskrit classics and foundational stories.":"Poesia épica, tradições orais, tragédia grega, clássicos em sânscrito e narrativas fundamentais.",
    "Manuscripts, courtly love, religious writing, humanism and the revival of classical forms.":"Manuscritos, amor cortês, escrita religiosa, humanismo e retomada das formas clássicas.",
    "Reason, revolution, the individual, nature and the imagination.":"Razão, revolução, indivíduo, natureza e imaginação.",
    "Industrial society, class, urban life, psychology and the modern novel.":"Sociedade industrial, classes sociais, vida urbana, psicologia e romance moderno.",
    "Fragmented time, interior monologue, experimentation and new forms of consciousness.":"Tempo fragmentado, monólogo interior, experimentação e novas formas de consciência.",
    "Postcolonial writing, migration, memory, gender, climate and multilingual identities.":"Escrita pós-colonial, migração, memória, gênero, clima e identidades multilíngues.",
    "Access depends on each title's copyright status, country and lending terms. Public-domain works are free to read; newer titles may be available only as previews or library loans.":"O acesso depende dos direitos autorais de cada título, do país e das condições de empréstimo. Obras em domínio público são gratuitas; títulos recentes podem estar disponíveis apenas em prévias ou por empréstimo em bibliotecas.",
    "79,000+ public-domain ebooks; read online or download.":"Mais de 79 mil e-books em domínio público para ler on-line ou baixar.",
    "Spanish and Latin American literature, authors and research.":"Literatura espanhola e latino-americana, autores e materiais de pesquisa.",
    "Digitized books and magazines; access varies by title and lending status.":"Livros e revistas digitalizados; o acesso varia conforme o título e as condições de empréstimo.",
    "A discovery catalogue with digital lending for eligible titles.":"Catálogo para descobrir livros, com empréstimo digital para títulos disponíveis.",
    "Volunteer-read public-domain audiobooks.":"Audiolivros em domínio público narrados por voluntários.",
    "Carefully formatted public-domain ebooks in English.":"E-books em inglês de domínio público, cuidadosamente formatados.",
    "Research library with millions of digitized books; full access varies.":"Biblioteca de pesquisa com milhões de livros digitalizados; o acesso integral varia.",
    "Research guides, manuscripts, archives and literary collections.":"Guias de pesquisa, manuscritos, arquivos e coleções literárias.",
    "AUTHOR SPOTLIGHT · RUSSIAN LITERATURE":"AUTOR EM DESTAQUE · LITERATURA RUSSA",
    "Leo Tolstoy: the human being inside the great story":"Liev Tolstói: o ser humano dentro da grande história",
    "The canon is a conversation, not a monument.":"O cânone é uma conversa, não um monumento."
  });
  Object.assign(literatureLocaleDraft.de,{
    "A living map of writers, books and literary traditions. Explore by genre, encounter women and men who changed the written word, and follow the histories and ideas that continue to shape our world.":"Eine lebendige Übersicht über Autorinnen und Autoren, Bücher und literarische Traditionen. Entdecken Sie Genres, begegnen Sie Menschen, die das geschriebene Wort verändert haben, und verfolgen Sie Geschichten und Ideen, die unsere Welt bis heute prägen.",
    "Women writers are part of the literary canon, not a separate footnote. This growing selection places voices from different continents, languages and periods in conversation.":"Schriftstellerinnen gehören zum literarischen Kanon und sind keine Randnotiz. Diese wachsende Auswahl bringt Stimmen aus verschiedenen Kontinenten, Sprachen und Epochen miteinander ins Gespräch.",
    "A selection of women whose work reshaped literary language, political thought and cultural memory.":"Eine Auswahl von Frauen, deren Werke Literatursprache, politisches Denken und kulturelles Gedächtnis geprägt haben.",
    "Epic poetry, oral traditions, Greek tragedy, Sanskrit classics and foundational stories.":"Epische Dichtung, mündliche Überlieferungen, griechische Tragödien, Sanskrit-Klassiker und grundlegende Erzählungen.",
    "Manuscripts, courtly love, religious writing, humanism and the revival of classical forms.":"Handschriften, höfische Liebe, religiöse Texte, Humanismus und die Wiederbelebung klassischer Formen.",
    "Reason, revolution, the individual, nature and the imagination.":"Vernunft, Revolution, das Individuum, Natur und Vorstellungskraft.",
    "Industrial society, class, urban life, psychology and the modern novel.":"Industriegesellschaft, soziale Klassen, Stadtleben, Psychologie und der moderne Roman.",
    "Fragmented time, interior monologue, experimentation and new forms of consciousness.":"Fragmentierte Zeit, innerer Monolog, Experimente und neue Bewusstseinsformen.",
    "Postcolonial writing, migration, memory, gender, climate and multilingual identities.":"Postkoloniales Schreiben, Migration, Erinnerung, Geschlecht, Klima und mehrsprachige Identitäten.",
    "Access depends on each title's copyright status, country and lending terms. Public-domain works are free to read; newer titles may be available only as previews or library loans.":"Der Zugang hängt vom Urheberrechtsstatus des Titels, vom Land und den Ausleihbedingungen ab. Gemeinfreie Werke sind kostenlos; neuere Titel sind möglicherweise nur als Vorschau oder über Bibliotheksausleihe verfügbar.",
    "79,000+ public-domain ebooks; read online or download.":"Mehr als 79.000 gemeinfreie E-Books zum Online-Lesen oder Herunterladen.",
    "Spanish and Latin American literature, authors and research.":"Spanische und lateinamerikanische Literatur, Autorinnen und Autoren sowie Forschung.",
    "Digitized books and magazines; access varies by title and lending status.":"Digitalisierte Bücher und Zeitschriften; der Zugang hängt vom Titel und den Ausleihbedingungen ab.",
    "A discovery catalogue with digital lending for eligible titles.":"Ein Suchkatalog mit digitaler Ausleihe für verfügbare Titel.",
    "Volunteer-read public-domain audiobooks.":"Von Freiwilligen eingelesene Hörbücher gemeinfreier Werke.",
    "Carefully formatted public-domain ebooks in English.":"Sorgfältig formatierte gemeinfreie E-Books in englischer Sprache.",
    "Research library with millions of digitized books; full access varies.":"Forschungsbibliothek mit Millionen digitalisierter Bücher; der vollständige Zugang ist unterschiedlich geregelt.",
    "Research guides, manuscripts, archives and literary collections.":"Forschungsleitfäden, Handschriften, Archive und literarische Sammlungen.",
    "AUTHOR SPOTLIGHT · RUSSIAN LITERATURE":"AUTOREN-PORTRÄT · RUSSISCHE LITERATUR",
    "Leo Tolstoy: the human being inside the great story":"Lew Tolstoi: der Mensch im großen Erzählwerk",
    "The canon is a conversation, not a monument.":"Der Kanon ist ein Gespräch, kein Denkmal."
  });

  // Reviewed descriptions for the literary catalogue: book blurbs and period summaries.
  const bookBlurbs={
    "A vast portrait of society, war, family and moral change in Napoleonic Europe.":["Un vasto affresco della società, della guerra, della famiglia e del cambiamento morale nell’Europa napoleonica.","Un vaste portrait de la société, de la guerre, de la famille et des transformations morales dans l’Europe napoléonienne.","Um amplo retrato da sociedade, da guerra, da família e das mudanças morais na Europa napoleônica.","Ein weitreichendes Porträt von Gesellschaft, Krieg, Familie und moralischem Wandel im napoleonischen Europa."],
    "Revolution, sacrifice and social inequality in London and Paris.":["Rivoluzione, sacrificio e disuguaglianza sociale a Londra e Parigi.","Révolution, sacrifice et inégalités sociales à Londres et à Paris.","Revolução, sacrifício e desigualdade social em Londres e Paris.","Revolution, Opferbereitschaft und soziale Ungleichheit in London und Paris."],
    "A murder mystery and intellectual labyrinth set in a medieval abbey.":["Un giallo e un labirinto intellettuale ambientati in un’abbazia medievale.","Une énigme criminelle et un labyrinthe intellectuel dans une abbaye médiévale.","Um mistério de assassinato e um labirinto intelectual em uma abadia medieval.","Ein Kriminalrätsel und intellektuelles Labyrinth in einer mittelalterlichen Abtei."],
    "A foundational work of historical inquiry, travel and cultural encounter.":["Un’opera fondamentale di ricerca storica, viaggio e incontro tra culture.","Une œuvre fondatrice de l’enquête historique, du voyage et de la rencontre des cultures.","Uma obra fundamental da investigação histórica, da viagem e do encontro entre culturas.","Ein grundlegendes Werk historischer Forschung, des Reisens und der kulturellen Begegnung."],
    "A rigorous account of conflict, power and political decision-making in ancient Greece.":["Un resoconto rigoroso del conflitto, del potere e delle decisioni politiche nell’antica Grecia.","Un récit rigoureux des conflits, du pouvoir et des décisions politiques dans la Grèce antique.","Um relato rigoroso dos conflitos, do poder e das decisões políticas na Grécia antiga.","Eine präzise Darstellung von Konflikten, Macht und politischen Entscheidungen im antiken Griechenland."],
    "A first-person account of slavery, literacy, resistance and the struggle for freedom.":["Una testimonianza in prima persona sulla schiavitù, l’alfabetizzazione, la resistenza e la lotta per la libertà.","Un récit à la première personne sur l’esclavage, l’alphabétisation, la résistance et la lutte pour la liberté.","Um relato em primeira pessoa sobre escravidão, alfabetização, resistência e luta pela liberdade.","Ein autobiografischer Bericht über Sklaverei, Bildung, Widerstand und den Kampf um Freiheit."],
    "A sharp comedy of manners about love, class, judgement and independence.":["Una brillante commedia di costume su amore, classe sociale, pregiudizio e indipendenza.","Une brillante comédie de mœurs sur l’amour, les classes sociales, le jugement et l’indépendance.","Uma comédia de costumes perspicaz sobre amor, classe social, julgamento e independência.","Eine scharfsinnige Gesellschaftskomödie über Liebe, Klasse, Vorurteile und Unabhängigkeit."],
    "A woman's search for autonomy, dignity and emotional truth.":["La ricerca di autonomia, dignità e verità emotiva da parte di una donna.","La quête d’autonomie, de dignité et de vérité émotionnelle d’une femme.","A busca de uma mulher por autonomia, dignidade e verdade emocional.","Die Suche einer Frau nach Selbstbestimmung, Würde und emotionaler Wahrheit."],
    "A dark, unsettling exploration of passion, memory and obsession.":["Un’esplorazione cupa e inquietante della passione, della memoria e dell’ossessione.","Une exploration sombre et troublante de la passion, de la mémoire et de l’obsession.","Uma exploração sombria e perturbadora da paixão, da memória e da obsessão.","Eine düstere, verstörende Erkundung von Leidenschaft, Erinnerung und Besessenheit."],
    "A historically influential, controversial novel for the study of erotic writing and censorship.":["Un romanzo controverso e storicamente influente per lo studio della scrittura erotica e della censura.","Un roman controversé et historiquement influent pour l’étude de l’écriture érotique et de la censure.","Um romance controverso e historicamente influente para o estudo da escrita erótica e da censura.","Ein historisch einflussreicher, kontroverser Roman zur Erforschung erotischer Literatur und Zensur."],
    "A disturbing literary study of desire, power and consent in a nineteenth-century context.":["Un’analisi letteraria inquietante di desiderio, potere e consenso nel contesto ottocentesco.","Une étude littéraire troublante du désir, du pouvoir et du consentement au XIXe siècle.","Um estudo literário perturbador sobre desejo, poder e consentimento no contexto do século XIX.","Eine verstörende literarische Untersuchung von Begehren, Macht und Zustimmung im 19. Jahrhundert."],
    "The detective story as observation, deduction and narrative puzzle.":["Il racconto investigativo come osservazione, deduzione e rompicapo narrativo.","Le récit policier comme exercice d’observation, de déduction et d’énigme narrative.","A narrativa policial como exercício de observação, dedução e enigma.","Die Detektivgeschichte als Beobachtung, Schlussfolgerung und erzählerisches Rätsel."],
    "A psychological investigation of guilt, poverty, justice and responsibility.":["Un’indagine psicologica su colpa, povertà, giustizia e responsabilità.","Une exploration psychologique de la culpabilité, de la pauvreté, de la justice et de la responsabilité.","Uma investigação psicológica sobre culpa, pobreza, justiça e responsabilidade.","Eine psychologische Untersuchung von Schuld, Armut, Gerechtigkeit und Verantwortung."],
    "A foundational detective novel told through conflicting witnesses.":["Un romanzo poliziesco fondamentale narrato attraverso testimonianze contrastanti.","Un roman policier fondateur raconté à travers des témoignages contradictoires.","Um romance policial fundamental narrado por meio de depoimentos conflitantes.","Ein wegweisender Kriminalroman, erzählt durch widersprüchliche Zeugenaussagen."],
    "Creation, responsibility and the ethics of scientific ambition.":["Creazione, responsabilità ed etica dell’ambizione scientifica.","Création, responsabilité et éthique de l’ambition scientifique.","Criação, responsabilidade e ética da ambição científica.","Schöpfung, Verantwortung und die Ethik wissenschaftlichen Ehrgeizes."],
    "An epistolary novel about contagion, modernity, sexuality and fear.":["Un romanzo epistolare su contagio, modernità, sessualità e paura.","Un roman épistolaire sur la contagion, la modernité, la sexualité et la peur.","Um romance epistolar sobre contágio, modernidade, sexualidade e medo.","Ein Briefroman über Ansteckung, Moderne, Sexualität und Angst."],
    "An ambiguous ghost story about perception, repression and uncertainty.":["Una storia di fantasmi ambigua su percezione, rimozione e incertezza.","Une histoire de fantômes ambiguë sur la perception, le refoulement et l’incertitude.","Uma história de fantasmas ambígua sobre percepção, repressão e incerteza.","Eine vieldeutige Geistergeschichte über Wahrnehmung, Verdrängung und Ungewissheit."],
    "A tragedy of thought, power, grief and the difficulty of action.":["Una tragedia del pensiero, del potere, del lutto e della difficoltà di agire.","Une tragédie de la pensée, du pouvoir, du deuil et de la difficulté d’agir.","Uma tragédia sobre pensamento, poder, luto e a dificuldade de agir.","Eine Tragödie über Denken, Macht, Trauer und die Schwierigkeit des Handelns."],
    "A landmark modern drama about marriage, freedom and social expectations.":["Un’opera fondamentale del teatro moderno su matrimonio, libertà e aspettative sociali.","Une œuvre majeure du théâtre moderne sur le mariage, la liberté et les attentes sociales.","Uma obra marcante do drama moderno sobre casamento, liberdade e expectativas sociais.","Ein Schlüsselwerk des modernen Dramas über Ehe, Freiheit und gesellschaftliche Erwartungen."],
    "A comedy that exposes class performance and Victorian respectability.":["Una commedia che mette a nudo le convenzioni di classe e la rispettabilità vittoriana.","Une comédie qui dévoile les codes de classe et la respectabilité victorienne.","Uma comédia que expõe os códigos de classe e a respeitabilidade vitoriana.","Eine Komödie, die gesellschaftliche Rollen und viktorianische Respektabilität entlarvt."],
    "A journey through time that questions class and human evolution.":["Un viaggio nel tempo che mette in discussione le classi sociali e l’evoluzione umana.","Un voyage dans le temps qui interroge les classes sociales et l’évolution humaine.","Uma viagem no tempo que questiona as classes sociais e a evolução humana.","Eine Zeitreise, die Klassenverhältnisse und die menschliche Evolution hinterfragt."],
    "Invasion fiction that reflects imperial anxiety and technological vulnerability.":["Un racconto d’invasione che riflette le paure imperiali e la vulnerabilità tecnologica.","Un récit d’invasion qui reflète les inquiétudes impériales et la vulnérabilité technologique.","Uma narrativa de invasão que reflete a ansiedade imperial e a vulnerabilidade tecnológica.","Eine Invasionsgeschichte, die imperiale Ängste und technologische Verwundbarkeit widerspiegelt."],
    "Scientific imagination, exploration and the limits of progress.":["Immaginazione scientifica, esplorazione e limiti del progresso.","Imagination scientifique, exploration et limites du progrès.","Imaginação científica, exploração e os limites do progresso.","Wissenschaftliche Vorstellungskraft, Entdeckungsdrang und die Grenzen des Fortschritts."],
    "A playful philosophical journey through language, logic and identity.":["Un viaggio filosofico e giocoso attraverso linguaggio, logica e identità.","Un voyage philosophique et ludique à travers le langage, la logique et l’identité.","Uma jornada filosófica e lúdica pela linguagem, pela lógica e pela identidade.","Eine spielerisch-philosophische Reise durch Sprache, Logik und Identität."],
    "A modern fairy tale about courage, friendship and belonging.":["Una fiaba moderna su coraggio, amicizia e appartenenza.","Un conte moderne sur le courage, l’amitié et le sentiment d’appartenance.","Um conto de fadas moderno sobre coragem, amizade e pertencimento.","Ein modernes Märchen über Mut, Freundschaft und Zugehörigkeit."],
    "An epic of homecoming, memory, hospitality and human endurance.":["Un’epopea sul ritorno a casa, la memoria, l’ospitalità e la resistenza umana.","Une épopée du retour, de la mémoire, de l’hospitalité et de l’endurance humaine.","Uma epopeia sobre o retorno ao lar, a memória, a hospitalidade e a resistência humana.","Ein Epos über Heimkehr, Erinnerung, Gastfreundschaft und menschliche Ausdauer."],
    "A radically expansive voice on democracy, body, nature and the self.":["Una voce radicalmente ampia su democrazia, corpo, natura e identità.","Une voix d’une ampleur radicale sur la démocratie, le corps, la nature et le moi.","Uma voz de alcance radical sobre democracia, corpo, natureza e o eu.","Eine radikal weitreichende Stimme über Demokratie, Körper, Natur und das Selbst."],
    "A sequence that transforms love, time, beauty and mortality into form.":["Una sequenza che dà forma all’amore, al tempo, alla bellezza e alla mortalità.","Une suite qui donne forme à l’amour, au temps, à la beauté et à la mortalité.","Uma sequência que transforma amor, tempo, beleza e mortalidade em forma.","Eine Gedichtfolge, die Liebe, Zeit, Schönheit und Sterblichkeit in Form bringt."],
    "A personal form of thinking that helped invent the modern essay.":["Una forma personale di pensiero che contribuì a inventare il saggio moderno.","Une forme personnelle de réflexion qui a contribué à inventer l’essai moderne.","Uma forma pessoal de pensamento que ajudou a criar o ensaio moderno.","Eine persönliche Denkform, die zur Entstehung des modernen Essays beitrug."],
    "A foundational work of cultural criticism, history and political thought.":["Un’opera fondamentale di critica culturale, storia e pensiero politico.","Une œuvre fondatrice de critique culturelle, d’histoire et de pensée politique.","Uma obra fundamental de crítica cultural, história e pensamento político.","Ein grundlegendes Werk der Kulturkritik, Geschichtsschreibung und politischen Theorie."]
  };
  ["it","fr","pt-BR","de"].forEach((locale,index)=>Object.entries(bookBlurbs).forEach(([source,values])=>{literatureLocaleDraft[locale][source]=values[index]}));


  const literatureEditorialTranslations={
    "Access depends on each title's copyright status, country and lending terms. Public-domain works are free to read; newer titles may be available only as previews or library loans.":[
      "L’accesso dipende dallo stato dei diritti di ciascun titolo, dal paese e dalle condizioni di prestito. Le opere di pubblico dominio sono gratuite; i titoli più recenti possono essere disponibili solo in anteprima o tramite prestito bibliotecario.",
      "L’accès dépend du statut des droits de chaque titre, du pays et des conditions de prêt. Les œuvres du domaine public sont gratuites ; les titres récents peuvent être accessibles uniquement en aperçu ou par emprunt en bibliothèque.",
      "O acesso depende da situação dos direitos autorais de cada título, do país e das condições de empréstimo. Obras em domínio público são gratuitas; títulos mais recentes podem estar disponíveis apenas em prévias ou por empréstimo em bibliotecas.",
      "Der Zugang hängt vom Urheberrechtsstatus des jeweiligen Titels, vom Land und von den Ausleihbedingungen ab. Gemeinfreie Werke sind kostenlos; neuere Titel sind möglicherweise nur als Vorschau oder über die Bibliotheksausleihe verfügbar."
    ],
    "Industrial society, class, urban life, psychology and the modern novel.":[
      "Società industriale, classi sociali, vita urbana, psicologia e romanzo moderno.",
      "Société industrielle, classes sociales, vie urbaine, psychologie et roman moderne.",
      "Sociedade industrial, classes sociais, vida urbana, psicologia e romance moderno.",
      "Industriegesellschaft, soziale Klassen, Stadtleben, Psychologie und der moderne Roman."
    ],
    "Fragmented time, interior monologue, experimentation and new forms of consciousness.":[
      "Tempo frammentato, monologo interiore, sperimentazione e nuove forme di coscienza.",
      "Temps fragmenté, monologue intérieur, expérimentation et nouvelles formes de conscience.",
      "Tempo fragmentado, monólogo interior, experimentação e novas formas de consciência.",
      "Fragmentierte Zeit, innerer Monolog, Experimente und neue Formen des Bewusstseins."
    ],
    "Postcolonial writing, migration, memory, gender, climate and multilingual identities.":[
      "Scritture postcoloniali, migrazione, memoria, genere, clima e identità multilingui.",
      "Écritures postcoloniales, migration, mémoire, genre, climat et identités multilingues.",
      "Escritas pós-coloniais, migração, memória, gênero, clima e identidades multilíngues.",
      "Postkoloniales Schreiben, Migration, Erinnerung, Geschlecht, Klima und mehrsprachige Identitäten."
    ],
    "Literary history is always being reread. We will place celebrated works beside overlooked writers, translated voices and traditions that have not always received equal attention. A book can be a work of art, a historical document and a challenge to the ideas of its time.":[
      "La storia letteraria viene continuamente riletta. Accosteremo opere celebri ad autori poco conosciuti, voci tradotte e tradizioni che non hanno sempre ricevuto la stessa attenzione. Un libro può essere un’opera d’arte, un documento storico e una sfida alle idee del proprio tempo.",
      "L’histoire littéraire est sans cesse relue. Nous mettrons en regard des œuvres célèbres, des écrivains oubliés, des voix traduites et des traditions qui n’ont pas toujours reçu la même attention. Un livre peut être une œuvre d’art, un document historique et une remise en question des idées de son époque.",
      "A história literária está sempre sendo relida. Vamos aproximar obras consagradas de autores pouco reconhecidos, vozes traduzidas e tradições que nem sempre receberam a mesma atenção. Um livro pode ser uma obra de arte, um documento histórico e um desafio às ideias de seu tempo.",
      "Literaturgeschichte wird immer wieder neu gelesen. Wir stellen gefeierte Werke neben übersehene Autorinnen und Autoren, übersetzte Stimmen und Traditionen, die nicht immer die gleiche Aufmerksamkeit erhalten haben. Ein Buch kann Kunstwerk, historisches Dokument und eine Herausforderung an die Ideen seiner Zeit sein."
    ],
    "The canon is a conversation, not a monument.":[
      "Il canone è una conversazione, non un monumento.",
      "Le canon est une conversation, pas un monument.",
      "O cânone é uma conversa, não um monumento.",
      "Der Kanon ist ein Gespräch, kein Denkmal."
    ]
  };
  ["it","fr","pt-BR","de"].forEach((locale,index)=>Object.entries(literatureEditorialTranslations).forEach(([source,values])=>{literatureLocaleDraft[locale][source]=values[index]}));
  const local=s=>lang==="es"?(translations[s]||s):(literatureLocaleDraft[lang]?.[s]||s);
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  let lang="en",activeGenre="all";
  try{lang=localStorage.getItem("openPlayLanguage")==="es"?"es":"en"}catch{}
  const t=(en,es)=>lang==="es"?es:(lang==="en"?en:(literatureLocaleDraft[lang]?.[en]||en));
  const render=()=>{
    const genresHtml=genres.map((g,i)=>'<article class="lit-genre" data-genre-card="'+g.id+'" data-search="'+esc([g.en,g.es,g.descEn,g.descEs,...g.books.flat()].join(" "))+'"><span class="lit-index">0'+(i+1)+' / GENRE</span><h3>'+t(g.en,g.es)+'</h3><p>'+t(g.descEn,g.descEs)+'</p><div class="lit-book-list">'+g.books.map(b=>{const host=b[4]||"";const free=host.includes("gutenberg.org")||host.includes("folger.edu");const label=host.includes("gutenberg.org")?t("Free eBook · EPUB / online","Libro gratis · EPUB / lectura"):host.includes("folger.edu")?t("Free text & editions","Texto y ediciones gratuitas"):t("Book / publisher information","Información del libro / editorial");const library="https://openlibrary.org/search?q="+encodeURIComponent(b[0]+" "+b[1]);return '<div class="lit-book"><strong>'+esc(b[0])+'</strong><small>'+esc(b[1])+' · '+esc(b[2])+'</small><p>'+local(b[3])+'</p><a class="lit-book-edition'+(free?' lit-free-edition':'')+'" href="'+esc(b[4])+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a><a class="lit-book-library" href="'+esc(library)+'" target="_blank" rel="noopener noreferrer">'+t("Find library access","Buscar acceso en bibliotecas")+' ↗</a></div>'}).join("")+'</div></article>').join("");
    const authorCard=(a,i)=>'<article class="lit-author" data-search="'+esc([a[0],a[1],local(a[2]),local(a[3]),a[4]].join(" "))+'"><span class="lit-author-no">'+String(i+1).padStart(2,"0")+'</span><div><h3>'+esc(a[0])+'</h3><p class="lit-author-meta">'+esc(a[1])+' · '+esc(local(a[2]))+'</p><p>'+esc(local(a[3]))+'</p><small>'+esc(a[4])+'</small><a href="'+esc(a[5])+'" target="_blank" rel="noopener noreferrer">'+t("Biography & research","Biografía e investigación")+' ↗</a>'+(a[6]?'<a class="lit-free-pdf" href="'+esc(a[6])+'" target="_blank" rel="noopener noreferrer">'+(a[7]==="ebook"?t("Free eBook · EPUB / online","Libro gratis · EPUB / lectura"):t("Free books · PDF","Libros gratis · PDF"))+' ↗</a>':'<a class="lit-library-link" href="https://openlibrary.org/search?q='+encodeURIComponent(a[0])+'" target="_blank" rel="noopener noreferrer">'+t("Find library access","Buscar acceso en bibliotecas")+' ↗</a>')+'</div></article>';
    const womenHtml=authors.slice(0,12).map(authorCard).join("");
    const writersHtml=authors.slice(12).map((a,i)=>authorCard(a,i+12)).join("");
    root.innerHTML='<section class="lit-intro" id="lit-intro"><p class="lit-eyebrow">'+t("A WORLD OF BOOKS · VOICES · IDEAS","UN MUNDO DE LIBROS · VOCES · IDEAS")+'</p><h2>'+t("Reading is a way of travelling through other minds.","Leer es viajar por otras formas de pensar.")+'</h2><p>'+t("Literature preserves memory, invents worlds and questions the present. Explore it through genres, authors, historical periods and works that continue to shape our imagination.","La literatura conserva la memoria, inventa mundos y cuestiona el presente. Explórala a través de géneros, autores, épocas y obras que siguen transformando nuestra imaginación.")+'</p></section>'+
    '<section class="lit-tools"><label for="lit-search">'+t("Search the literary guide","Buscar en la guía literaria")+'</label><input id="lit-search" type="search" placeholder="'+t("Search authors, books, genres, themes…","Buscar autores, libros, géneros, temas…")+'"><span id="lit-count" aria-live="polite"></span></section>'+
    '<section class="lit-section" id="genres"><div class="lit-section-head"><div><p class="lit-eyebrow">01 · '+t("READ BY GENRE","LEER POR GÉNERO")+'</p><h2>'+t("Find your way into literature","Encuentra tu puerta de entrada a la literatura")+'</h2><p>'+t("A genre is not a closed box: many works cross boundaries. Use these paths as invitations to read, compare and discover.","Un género no es una caja cerrada: muchas obras cruzan fronteras. Estas rutas son invitaciones a leer, comparar y descubrir.")+'</p></div></div><div class="lit-filters" role="group" aria-label="'+t("Filter by genre","Filtrar por género")+'"><button class="is-active" data-filter="all">'+t("All genres","Todos")+'</button>'+genres.map(g=>'<button data-filter="'+g.id+'">'+t(g.en,g.es)+'</button>').join("")+'</div><div class="lit-genre-grid">'+genresHtml+'</div></section>'+
    '<section class="lit-section lit-authors-section" id="authors"><div class="lit-section-head"><div><p class="lit-eyebrow">02 · '+t("WRITERS & THINKERS","AUTORAS, AUTORES Y PENSADORES")+'</p><h2>'+t("The people behind the pages","Las personas detrás de las páginas")+'</h2><p>'+t("Women writers are part of the literary canon, not a separate footnote. This growing selection places voices from different continents, languages and periods in conversation.","Las escritoras forman parte del canon literario, no son una nota al margen. Esta selección en crecimiento reúne voces de distintos continentes, lenguas y épocas.")+'</p></div></div><div class="lit-author-subhead"><h3>'+t("Women writers & intellectuals","Escritoras e intelectuales")+'</h3><p>'+t("A selection of women whose work reshaped literary language, political thought and cultural memory.","Una selección de mujeres que transformaron el lenguaje literario, el pensamiento político y la memoria cultural.")+'</p></div><div class="lit-author-grid">'+womenHtml+'</div><div class="lit-author-subhead lit-author-subhead-second"><h3>'+t("Writers & thinkers across the world","Escritores y pensadores del mundo")+'</h3></div><div class="lit-author-grid">'+writersHtml+'</div></section>'+
    '<section class="lit-section" id="history"><div class="lit-section-head"><div><p class="lit-eyebrow">03 · '+t("LITERATURE THROUGH TIME","LITERATURA A TRAVÉS DEL TIEMPO")+'</p><h2>'+t("Movements, periods and turning points","Movimientos, épocas y momentos decisivos")+'</h2></div></div><div class="lit-period-grid">'+[
      ["Ancient worlds","Mundos antiguos","Epic poetry, oral traditions, Greek tragedy, Sanskrit classics and foundational stories.","Épica, tradición oral, tragedia griega, clásicos sánscritos y relatos fundacionales.","https://www.perseus.tufts.edu/hopper/"],
      ["Medieval & Renaissance","Edad Media y Renacimiento","Manuscripts, courtly love, religious writing, humanism and the revival of classical forms.","Manuscritos, amor cortés, escritura religiosa, humanismo y recuperación de los clásicos.","https://manuscrits-france-angleterre.org/polonsky/en/content/accueil-en?mode=desktop"],
      ["Enlightenment & Romanticism","Ilustración y Romanticismo","Reason, revolution, the individual, nature and the imagination.","Razón, revolución, individuo, naturaleza e imaginación.","https://www.bl.uk/about/learn/learning-resources"],
      ["Realism & modernity","Realismo y modernidad","Industrial society, class, urban life, psychology and the modern novel.","Sociedad industrial, clase, vida urbana, psicología y novela moderna.","https://www.bl.uk/about/learn/learning-resources/about-discovering-literature"],
      ["Modernism & the avant-garde","Modernismo y vanguardias","Fragmented time, interior monologue, experimentation and new forms of consciousness.","Tiempo fragmentado, monólogo interior, experimentación y nuevas formas de conciencia.","https://www.poetryfoundation.org/"],
      ["Contemporary & global voices","Literatura contemporánea y global","Postcolonial writing, migration, memory, gender, climate and multilingual identities.","Escrituras poscoloniales, migración, memoria, género, clima e identidades plurilingües.","https://www.nobelprize.org/prizes/literature/"]
    ].map((p,i)=>'<article class="lit-period"><span>0'+(i+1)+'</span><h3>'+t(p[0],p[1])+'</h3><p>'+t(p[2],p[3])+'</p><a href="'+p[4]+'" target="_blank" rel="noopener noreferrer">'+t("Explore the period","Explorar la época")+' ↗</a></article>').join("")+'</div></section>'+
    '<section class="lit-section lit-library" id="free-reading"><div class="lit-section-head"><div><p class="lit-eyebrow">04 · '+t("READ, LISTEN & RESEARCH","LEER, ESCUCHAR E INVESTIGAR")+'</p><h2>'+t("Digital libraries & free reading","Bibliotecas digitales y lectura gratuita")+'</h2><p>'+t("Access depends on each title's copyright status, country and lending terms. Public-domain works are free to read; newer titles may be available only as previews or library loans.","El acceso depende de los derechos de cada título, el país y las condiciones de préstamo. Las obras de dominio público son gratuitas; títulos recientes pueden ofrecer solo vistas previas o préstamos bibliotecarios.")+'</p></div></div><div class="lit-resource-grid">'+[
      ["Project Gutenberg","79,000+ public-domain ebooks; read online or download.","Más de 79.000 libros electrónicos de dominio público; lectura en línea o descarga.","https://www.gutenberg.org/"],
      ["Biblioteca Virtual Miguel de Cervantes","Spanish and Latin American literature, authors and research.","Literatura española e hispanoamericana, autores e investigación.","https://www.cervantesvirtual.com/"],
      ["Internet Archive · Texts","Digitized books and magazines; access varies by title and lending status.","Libros y revistas digitalizados; el acceso depende del título y del préstamo.","https://archive.org/details/texts"],
      ["Open Library","A discovery catalogue with digital lending for eligible titles.","Catálogo para descubrir libros y préstamo digital en títulos disponibles.","https://openlibrary.org/"],
      ["LibriVox","Volunteer-read public-domain audiobooks.","Audiolibros de dominio público leídos por voluntarios.","https://librivox.org/"],
      ["Standard Ebooks","Carefully formatted public-domain ebooks in English.","Ediciones digitales cuidadas de libros de dominio público en inglés.","https://standardebooks.org/"],
      ["HathiTrust","Research library with millions of digitized books; full access varies.","Biblioteca de investigación con millones de libros digitalizados; el acceso completo varía.","https://www.hathitrust.org/"],
      ["Library of Congress · Literature","Research guides, manuscripts, archives and literary collections.","Guías de investigación, manuscritos, archivos y colecciones literarias.","https://guides.loc.gov/language-literature"]
    ].map((r,i)=>'<a class="lit-resource" href="'+r[3]+'" target="_blank" rel="noopener noreferrer"><span>0'+(i+1)+'</span><div><strong>'+r[0]+'</strong><small>'+t(r[1],r[2])+'</small></div><b>↗</b></a>').join("")+'</div></section>'+
    '<section class="lit-tolstoy-feature" aria-labelledby="lit-tolstoy-title"><div class="lit-tolstoy-image"><img src="images/openplay/editorial/tolstoy-literature.svg" alt="'+t("Editorial portrait illustration of Leo Tolstoy","Ilustración editorial de León Tolstói")+'" loading="lazy"></div><div class="lit-tolstoy-copy"><p class="lit-eyebrow">'+t("AUTHOR SPOTLIGHT · RUSSIAN LITERATURE","AUTOR DESTACADO · LITERATURA RUSA")+'</p><h2 id="lit-tolstoy-title">'+t("Leo Tolstoy: the human being inside the great story","León Tolstói: el ser humano dentro de la gran historia")+'</h2><p>'+t("Leo Tolstoy (1828–1910) transformed the novel into a vast inquiry into human experience. In War and Peace, private lives unfold within the upheaval of the Napoleonic wars; in Anna Karenina, intimate choices expose the pressures of family, class and social convention. His characters are never merely symbols: they hesitate, contradict themselves, seek meaning and struggle with the consequences of their decisions.","León Tolstói (1828–1910) convirtió la novela en una exploración profunda de la experiencia humana. En Guerra y paz, las vidas privadas transcurren en medio de las convulsiones de las guerras napoleónicas; en Anna Karénina, las decisiones íntimas revelan las presiones de la familia, la clase social y las convenciones de su época. Sus personajes no son simples símbolos: dudan, se contradicen, buscan sentido y afrontan las consecuencias de sus decisiones.")+'</p><p>'+t("Tolstoy’s literary power lies in the way he connects individual conscience with history. He invites readers to look beyond heroic narratives and ask how ordinary people live through events they cannot control. That tension between personal freedom, moral responsibility and social change keeps his work alive across generations.","La fuerza literaria de Tolstói está en su capacidad para conectar la conciencia individual con la historia. Invita a mirar más allá de los relatos heroicos y a preguntarnos cómo viven las personas comunes los acontecimientos que no pueden controlar. Esa tensión entre libertad personal, responsabilidad moral y transformación social mantiene vigente su obra.")+'</p><a class="lit-tolstoy-link" href="https://www.gutenberg.org/ebooks/2600" target="_blank" rel="noopener noreferrer">'+t("Read War and Peace · Project Gutenberg ↗","Leer Guerra y paz · Project Gutenberg ↗")+'</a></div></section>'+ 
    '<section class="lit-editorial-note"><p class="lit-eyebrow">'+t("A NOTE ON READING","UNA NOTA SOBRE LA LECTURA")+'</p><h2>'+t("The canon is a conversation, not a monument.","El canon es una conversación, no un monumento.")+'</h2><p>'+t("Literary history is always being reread. We will place celebrated works beside overlooked writers, translated voices and traditions that have not always received equal attention. A book can be a work of art, a historical document and a challenge to the ideas of its time.","La historia literaria se relee constantemente. Pondremos obras celebradas junto a escritoras y escritores olvidados, voces traducidas y tradiciones que no siempre han recibido la misma atención. Un libro puede ser una obra de arte, un documento histórico y un desafío a las ideas de su época.")+'</p></section>';
    bind();
  };
  const bind=()=>{
    const search=root.querySelector("#lit-search");
    const cards=[...root.querySelectorAll("[data-genre-card],.lit-author,.lit-period,.lit-resource")];
    const filters=[...root.querySelectorAll("[data-filter]")];
    const apply=()=>{
      const q=(search.value||"").toLocaleLowerCase();
      let shown=0;
      cards.forEach(card=>{
        const genre=card.dataset.genreCard;
        const genreOk=!genre||activeGenre==="all"||genre===activeGenre;
        const searchOk=!q||(card.dataset.search||card.textContent).toLocaleLowerCase().includes(q);
        const visible=genreOk&&searchOk;
        card.hidden=!visible;if(visible)shown++;
      });
      root.querySelector("#lit-count").textContent=t(shown+" results","Resultados: "+shown);
    };
    search.addEventListener("input",apply);
    filters.forEach(btn=>btn.addEventListener("click",()=>{activeGenre=btn.dataset.filter;filters.forEach(b=>b.classList.toggle("is-active",b===btn));apply()}));
    apply();
  };
  const switchLanguage=next=>{lang=next==="es"?"es":"en";document.documentElement.lang=lang;try{localStorage.setItem("openPlayLanguage",lang)}catch{}document.querySelectorAll("[data-lit-en][data-lit-es]").forEach(el=>{el.textContent=lang==="es"?el.dataset.litEs:el.dataset.litEn});document.querySelectorAll("[data-literature-lang]").forEach(b=>{const active=b.dataset.literatureLang===lang;b.classList.toggle("is-active",active);b.setAttribute("aria-pressed",String(active))});render()};
  document.querySelectorAll("[data-literature-lang]").forEach(b=>b.addEventListener("click",()=>switchLanguage(b.dataset.literatureLang)));
  document.querySelectorAll("[data-literature-lang]").forEach(b=>b.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();switchLanguage(b.dataset.literatureLang)}}));
  const edition=document.querySelector("[data-literature-edition]");if(edition)edition.textContent=lang==="es"?"OPEN PLAY · EDICIÓN BILINGÜE":"OPEN PLAY · BILINGUAL EDITION";
  switchLanguage(lang);
})();