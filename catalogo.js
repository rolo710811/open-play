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
      return '<article class="catalog-item"><span class="catalog-kicker">'+item.type+' · '+item.country+'</span><h3>'+item.name+'</h3><p>'+item.year+' · '+item.genre+'</p><a href="'+searchUrl+'" target="_blank" rel="noopener noreferrer">Consultar dónde verlo ↗</a></article>';
    }).join("") : '<p class="catalog-empty">No encontramos títulos con esa búsqueda. Prueba con otro nombre o categoría.</p>';
  }
  query.addEventListener("input",render);
  type.addEventListener("change",render);
  render();
})();