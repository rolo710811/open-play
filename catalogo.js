(() => {
  const titles = [
    {name:"Pedro el Escamoso",type:"Novela colombiana",genre:"Comedia",year:"2001",country:"Colombia"},
    {name:"Pasión de Gavilanes",type:"Novela colombiana",genre:"Drama",year:"2003",country:"Colombia"},
    {name:"La Reina del Flow",type:"Serie colombiana",genre:"Música y drama",year:"2018",country:"Colombia"},
    {name:"Yo soy Betty, la fea",type:"Novela colombiana",genre:"Comedia romántica",year:"1999",country:"Colombia"},
    {name:"Café con aroma de mujer",type:"Novela colombiana",genre:"Romance",year:"1994",country:"Colombia"},
    {name:"Nuevo rico, nuevo pobre",type:"Novela colombiana",genre:"Comedia",year:"2007",country:"Colombia"},
    {name:"Sin tetas no hay paraíso",type:"Serie colombiana",genre:"Drama",year:"2006",country:"Colombia"},
    {name:"El cartel de los sapos",type:"Serie colombiana",genre:"Drama",year:"2008",country:"Colombia"},
    {name:"Oye bonita",type:"Novela colombiana",genre:"Romance y música",year:"2008",country:"Colombia"},
    {name:"Rafael Orozco, el ídolo",type:"Serie colombiana",genre:"Biografía musical",year:"2012",country:"Colombia"},
    {name:"La primera vez",type:"Serie colombiana",genre:"Drama",year:"2023",country:"Colombia"},
    {name:"Arelys Henao: canto para no llorar",type:"Serie colombiana",genre:"Biografía musical",year:"2022",country:"Colombia"},
    {name:"Los colores de la montaña",type:"Película colombiana",genre:"Drama",year:"2010",country:"Colombia"},
    {name:"El abrazo de la serpiente",type:"Película colombiana",genre:"Aventura y drama",year:"2015",country:"Colombia"},
    {name:"La estrategia del caracol",type:"Película colombiana",genre:"Comedia dramática",year:"1993",country:"Colombia"},
    {name:"Encanto",type:"Película",genre:"Animación",year:"2021",country:"Internacional"},
    {name:"The Truman Show",type:"Película",genre:"Drama y ciencia ficción",year:"1998",country:"Internacional"},
    {name:"The Pursuit of Happyness",type:"Película",genre:"Drama",year:"2006",country:"Internacional"},
    {name:"Sherlock",type:"Serie",genre:"Misterio",year:"2010",country:"Internacional"},
    {name:"Planet Earth",type:"Documental",genre:"Naturaleza",year:"2006",country:"Internacional"}
  ];
  const section = document.createElement("section");
  section.className = "section expanded-catalog";
  section.id = "directorio";
  section.innerHTML = '<div class="section-head"><div><p class="eyebrow red">OPEN PLAY · DIRECTORIO</p><h2>Encuentra dónde verlo</h2><p class="section-sub">Busca un título y consulta opciones de disponibilidad en Canadá. Los resultados dependen del país y pueden cambiar.</p></div></div><div class="catalog-controls"><input id="catalog-query" type="search" placeholder="Escribe el nombre de una película o serie..." aria-label="Buscar en el directorio"><select id="catalog-type" aria-label="Filtrar por tipo"><option value="">Todas las categorías</option><option>Novela colombiana</option><option>Serie colombiana</option><option>Película colombiana</option><option>Película</option><option>Serie</option><option>Documental</option></select></div><p class="catalog-count" id="catalog-count" aria-live="polite"></p><div class="catalog-results" id="catalog-results"></div><p class="disclaimer">Este directorio no aloja películas ni episodios. El botón consulta servicios y catálogos externos; OPEN PLAY no garantiza que un título esté disponible gratis o en una plataforma determinada.</p>';
  const style = document.createElement("style");
  style.textContent = '.catalog-controls{display:flex;gap:12px;margin:20px 0 12px}.catalog-controls input,.catalog-controls select{background:#151515;color:#eee;border:1px solid #ffffff26;border-radius:4px;padding:13px 15px;font:inherit;font-size:12px;min-width:0}.catalog-controls input{flex:1}.catalog-controls select{width:220px}.catalog-count{font-size:10px;color:#888}.catalog-results{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.catalog-item{background:#151515;border:1px solid #ffffff14;border-radius:5px;padding:16px;min-height:150px;display:flex;flex-direction:column}.catalog-item .catalog-kicker{font-size:9px;color:#ed6268;letter-spacing:1px;text-transform:uppercase}.catalog-item h3{font:600 16px "Space Grotesk";margin:12px 0 5px}.catalog-item p{font-size:10px;color:#929292;margin:0 0 14px}.catalog-item a{font-size:10px;font-weight:700;color:#fff;margin-top:auto}.catalog-item a:hover{color:#ed6268}.catalog-empty{color:#aaa;font-size:13px;grid-column:1/-1}@media(max-width:800px){.catalog-results{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:520px){.catalog-controls{flex-direction:column}.catalog-controls select{width:100%}.catalog-results{grid-template-columns:1fr 1fr}}';
  document.head.appendChild(style);
  document.querySelector("footer").before(section);
  const query = section.querySelector("#catalog-query");
  const type = section.querySelector("#catalog-type");
  const results = section.querySelector("#catalog-results");
  const count = section.querySelector("#catalog-count");
  function render(){
    const q = query.value.trim().toLocaleLowerCase("es");
    const kind = type.value;
    const filtered = titles.filter(item => (!kind || item.type === kind) && (!q || (item.name+" "+item.type+" "+item.genre+" "+item.country).toLocaleLowerCase("es").includes(q)));
    count.textContent = filtered.length + " títulos en el directorio";
    results.innerHTML = filtered.length ? filtered.map(item => {
      const searchUrl = "https://www.justwatch.com/ca/search?q=" + encodeURIComponent(item.name);
      return '<article class="catalog-item" data-search="'+item.name+' '+item.type+' '+item.genre+' '+item.country+'"><span class="catalog-kicker">'+item.type+' · '+item.country+'</span><h3>'+item.name+'</h3><p>'+item.year+' · '+item.genre+'</p><a href="'+searchUrl+'" target="_blank" rel="noopener noreferrer">Consultar dónde verlo ↗</a></article>';
    }).join("") : '<p class="catalog-empty">No encontramos títulos con esa búsqueda. Prueba con otro nombre o categoría.</p>';
  }
  query.addEventListener("input",render);
  type.addEventListener("change",render);
  render();

  const animeTitles = [{"name":"Naruto","genre":"Acción · Aventura"},{"name":"One Piece","genre":"Aventura · Fantasía"},{"name":"Dragon Ball Z","genre":"Acción · Artes marciales"},{"name":"Dragon Ball","genre":"Acción · Aventura"},{"name":"Attack on Titan","genre":"Acción · Drama"},{"name":"Death Note","genre":"Suspenso · Misterio"},{"name":"Demon Slayer: Kimetsu no Yaiba","genre":"Acción · Fantasía"},{"name":"Jujutsu Kaisen","genre":"Acción · Sobrenatural"},{"name":"My Hero Academia","genre":"Superhéroes · Acción"},{"name":"Fullmetal Alchemist: Brotherhood","genre":"Fantasía · Aventura"},{"name":"Hunter x Hunter","genre":"Aventura · Acción"},{"name":"Bleach","genre":"Acción · Sobrenatural"},{"name":"Pokémon","genre":"Aventura · Familiar"},{"name":"Sailor Moon","genre":"Fantasía · Romance"},{"name":"One Punch Man","genre":"Acción · Comedia"},{"name":"Tokyo Ghoul","genre":"Terror · Fantasía"},{"name":"Spy x Family","genre":"Comedia · Espionaje"},{"name":"Chainsaw Man","genre":"Acción · Terror"},{"name":"Haikyu!!","genre":"Deportes · Drama"},{"name":"Your Name","genre":"Película · Romance"},{"name":"Cowboy Bebop","genre":"Ciencia ficción · Acción"},{"name":"Neon Genesis Evangelion","genre":"Ciencia ficción · Drama"},{"name":"JoJo's Bizarre Adventure","genre":"Aventura · Acción"},{"name":"Code Geass","genre":"Ciencia ficción · Drama"},{"name":"Steins;Gate","genre":"Ciencia ficción · Suspenso"},{"name":"Vinland Saga","genre":"Histórico · Acción"},{"name":"Black Clover","genre":"Fantasía · Acción"},{"name":"Fairy Tail","genre":"Fantasía · Aventura"},{"name":"The Seven Deadly Sins","genre":"Fantasía · Aventura"},{"name":"Sword Art Online","genre":"Fantasía · Ciencia ficción"},{"name":"Mob Psycho 100","genre":"Acción · Comedia"},{"name":"Dr. Stone","genre":"Ciencia · Aventura"},{"name":"Tokyo Revengers","genre":"Drama · Acción"},{"name":"Blue Lock","genre":"Deportes · Drama"},{"name":"Berserk","genre":"Fantasía oscura"},{"name":"Monster","genre":"Suspenso · Crimen"},{"name":"Frieren: Beyond Journey's End","genre":"Fantasía · Aventura"},{"name":"The Apothecary Diaries","genre":"Misterio · Drama"},{"name":"Rurouni Kenshin","genre":"Histórico · Acción"},{"name":"Inuyasha","genre":"Fantasía · Romance"},{"name":"Yu-Gi-Oh!","genre":"Aventura · Fantasía"},{"name":"Digimon Adventure","genre":"Aventura · Familiar"},{"name":"Crayon Shin-chan","genre":"Comedia · Familiar"},{"name":"Detective Conan","genre":"Misterio · Crimen"},{"name":"Akira","genre":"Película · Ciencia ficción"},{"name":"Spirited Away","genre":"Película · Fantasía"},{"name":"Princess Mononoke","genre":"Película · Fantasía"},{"name":"Howl's Moving Castle","genre":"Película · Fantasía"},{"name":"A Silent Voice","genre":"Película · Drama"},{"name":"Dragon Ball Super","genre":"Acción · Aventura"}];
  const animeSection = document.createElement("section");
  animeSection.className = "section dark-section anime-top-section";
  animeSection.id = "anime-top-50";
  animeSection.innerHTML = '<div class="section-head"><div><p class="eyebrow red">SELECCIÓN OPEN PLAY</p><h2>Anime Top 50</h2><p class="section-sub">50 títulos populares para explorar. Busca cada serie o película y consulta dónde está disponible legalmente en Canadá.</p></div></div><div class="catalog-controls"><input id="anime-query" type="search" placeholder="Buscar anime por nombre o género..." aria-label="Buscar anime"><select id="anime-genre" aria-label="Filtrar anime por género"><option value="">Todos los géneros</option><option value="Acción">Acción</option><option value="Aventura">Aventura</option><option value="Fantasía">Fantasía</option><option value="Drama">Drama</option><option value="Ciencia ficción">Ciencia ficción</option><option value="Película">Películas</option><option value="Comedia">Comedia</option></select></div><p class="catalog-count" id="anime-count" aria-live="polite"></p><div class="catalog-results" id="anime-results"></div><p class="disclaimer">La lista es una selección editorial, no un ranking oficial. La disponibilidad cambia y algunos títulos requieren suscripción. El enlace consulta JustWatch Canadá; no garantiza que el anime sea gratuito.</p>';
  document.querySelector("footer").before(animeSection);
  const animeQuery = animeSection.querySelector("#anime-query");
  const animeGenre = animeSection.querySelector("#anime-genre");
  const animeResults = animeSection.querySelector("#anime-results");
  const animeCount = animeSection.querySelector("#anime-count");
  function renderAnime(){
    const q = animeQuery.value.trim().toLocaleLowerCase("es");
    const genre = animeGenre.value.toLocaleLowerCase("es");
    const filtered = animeTitles.filter(item => (!genre || item.genre.toLocaleLowerCase("es").includes(genre)) && (!q || (item.name+" "+item.genre).toLocaleLowerCase("es").includes(q)));
    animeCount.textContent = filtered.length + " de 50 títulos";
    animeResults.innerHTML = filtered.length ? filtered.map(item => {
      const url = "https://www.justwatch.com/ca/search?q=" + encodeURIComponent(item.name);
      return '<article class="catalog-item" data-search="'+item.name+' '+item.genre+' anime"><span class="catalog-kicker">ANIME · '+String(animeTitles.indexOf(item)+1).padStart(2,"0")+'</span><h3>'+item.name+'</h3><p>'+item.genre+'</p><a href="'+url+'" target="_blank" rel="noopener noreferrer">Consultar dónde verlo ↗</a></article>';
    }).join("") : '<p class="catalog-empty">No encontramos ese anime. Prueba con otro título o género.</p>';
  }
  animeQuery.addEventListener("input",renderAnime);
  animeGenre.addEventListener("change",renderAnime);
  renderAnime();

})();