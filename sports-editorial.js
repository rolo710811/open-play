(() => {
  const path = location.pathname.split("/").pop();
  const config = {
    "american-football.html": {
      cls:"sport-american-football", title:"The game beyond the gridiron", intro:"Professional football is a story of changing rules, new audiences, labour, technology and the cultural power of the Sunday game.",
      cards:[
        ["The 1958 championship that changed the NFL","Revisit the Colts–Giants overtime game and the television moment that helped professional football reach a national audience.","https://www.profootballhof.com/news/greatest-game-ever-played"],
        ["How the AFL and NFL became one","Explore the rivalry, merger and Super Bowl era that reshaped professional football.","https://www.profootballhof.com/football-history/"],
        ["The science of the modern game","Follow how strategy, analytics, equipment and player safety have changed the sport.","https://operations.nfl.com/"]
      ]
    },
    "college-football.html": {cls:"sport-college-football", notreDame:true},
    "basketball.html": {
      cls:"sport-basketball", title:"Basketball as a world language", intro:"From a winter gymnasium in Massachusetts to packed arenas across continents, basketball has continually reinvented its style and its meaning.",
      cards:[
        ["The invention of the game","James Naismith’s original idea became a sport played in schools, neighbourhoods and professional arenas around the world.","https://www.hoophall.com/"],
        ["The NBA changes the global game","Explore the athletes, rivalries and international reach that helped basketball become a worldwide spectacle.","https://www.nba.com/history"],
        ["Basketball without borders","Discover how FIBA competitions and national programmes have shaped the game beyond the United States.","https://www.fiba.basketball/"]
      ]
    },
    "college-basketball.html": {
      cls:"sport-college-basketball", title:"March, memory and the campus game", intro:"College basketball is shaped by campus identity, regional rivalries and a tournament where a single performance can become part of sporting folklore.",
      cards:[
        ["The rise of March Madness","Trace the growth of the NCAA tournament and the bracket culture that captures the country each spring.","https://www.ncaa.com/march-madness-live"],
        ["Dynasties and defining coaches","Explore the programmes and leaders whose teams changed the history of college basketball.","https://www.hoophall.com/"],
        ["The stories behind the numbers","Compare seasons, tournament runs and player records across generations.","https://www.sports-reference.com/cbb/"]
      ]
    },
    "baseball.html": {
      cls:"sport-baseball", title:"Baseball: a mirror of America", intro:"The history of baseball carries stories of migration, segregation, integration, labour, statistics and the rituals that connect generations.",
      cards:[
        ["Jackie Robinson and 1947","Understand the significance of Robinson breaking Major League Baseball’s colour barrier and the wider struggle that surrounded it.","https://baseballhall.org/discover-more/stories/baseball-history/jackie-robinson"],
        ["The Negro Leagues: a history reclaimed","Explore the extraordinary players, teams and institutions whose achievements deserve a central place in baseball history.","https://www.nlbm.com/"],
        ["The numbers behind the national pastime","From the box score to Statcast, discover how data has changed the way the game is understood.","https://www.mlb.com/statcast"]
      ]
    },
    "tennis.html": {
      cls:"sport-tennis", title:"Tennis, change and the power of a voice", intro:"Tennis history is written through champions and rivalries, but also through questions of access, equality, professionalism and the global growth of the sport.",
      cards:[
        ["Billie Jean King and the Battle of the Sexes","Explore the 1973 match and the larger movement for equality in sport.","https://www.billiejeanking.com/"],
        ["Wimbledon: tradition and reinvention","Discover the history of the Championships and how one tournament became a global sporting institution.","https://www.wimbledon.com/en_GB/about/history.html"],
        ["A game played around the world","Follow the development of international tennis through the ITF and its national federations.","https://www.itftennis.com/"]
      ]
    },
    "formula-1.html": {
      cls:"sport-formula-1", title:"Formula 1: the human edge of engineering", intro:"Every Grand Prix is a meeting of design, strategy, courage and precision. The sport’s history is also a record of technological change and the pursuit of safety.",
      cards:[
        ["From 1950 to the modern championship","Trace the evolution of Formula 1, its circuits, teams and championship eras.","https://www.formula1.com/en/information/history-f1-history.3o8f7W9e0KqYVQ2mZqJ3eA"],
        ["Safety: a transformation measured in lives","Explore how drivers, engineers and governing bodies changed circuit design, cars and medical response.","https://www.fia.com/"],
        ["The data behind a lap","Understand telemetry, tyre strategy, aerodynamics and the tiny margins that define modern racing.","https://www.formula1.com/en/results.html"]
      ]
    },
    "ufc.html": {
      cls:"sport-ufc", title:"Mixed martial arts: adaptation as an art", intro:"The evolution of MMA is a story of disciplines meeting, rules developing and athletes learning to combine striking, wrestling and grappling.",
      cards:[
        ["From tournament experiment to global sport","Follow the UFC’s growth and the development of modern mixed martial arts.","https://www.ufc.com/history"],
        ["The rules that shape the contest","Explore the regulatory framework and safety standards used in professional MMA.","https://www.abcboxing.com/"],
        ["The complete athlete","Discover how elite fighters blend technical disciplines, conditioning and tactical intelligence.","https://www.ufc.com/athletes"]
      ]
    },
    "boxing.html": {
      cls:"sport-boxing", title:"Boxing: the sweet science and its society", intro:"Boxing’s history reaches beyond the ring into questions of class, race, identity, national pride, media and the meaning of individual courage.",
      cards:[
        ["Muhammad Ali: athlete and public voice","Explore Ali’s sporting brilliance and his influence on culture, politics and civil rights.","https://www.ibhof.com/"],
        ["The Rumble in the Jungle","Revisit the 1974 Ali–Foreman fight in Kinshasa and its place in global sporting culture.","https://www.history.com/articles/rumble-in-the-jungle-muhammad-ali-george-foreman"],
        ["How boxing is recorded","Learn how records, weight divisions, titles and rankings are documented across professional boxing.","https://boxrec.com/"]
      ]
    }
  };
  const item=config[path]; if(!item) return;
  document.body.classList.add(item.cls);
  const main=document.querySelector("main"); if(!main) return;
  const feature=main.querySelector("#feature");
  const history=main.querySelector("#history");
  if(item.notreDame){
    const section=document.createElement("section");
    section.className="soccer-feature sports-feature notre-dame-feature";
    section.id="notre-dame";
    section.innerHTML=`
      <div class="feature-index">OPEN PLAY · COLLEGE FOOTBALL LEGENDS / 1924—2026</div>
      <div class="sports-language-tools"><span class="soccer-eyebrow">BILINGUAL EDITION · NOTRE DAME</span><div class="millonarios-language" role="group" aria-label="Choose Notre Dame article language"><button type="button" class="is-active" data-language="en" aria-pressed="true">EN</button><button type="button" data-language="es" aria-pressed="false">ES</button></div></div>
      <div class="sports-feature-panel" data-panel="en" lang="en">
        <div class="notre-dame-heading"><div><p class="soccer-eyebrow">A UNIVERSITY · A TEAM · AN AMERICAN TRADITION</p><h2>Notre Dame: when football became a national story</h2><p class="sports-feature-deck">SOUTH BEND, INDIANA · THE FIGHTING IRISH</p></div><div class="notre-dame-mark" aria-label="Notre Dame editorial monogram"><span>ND</span><small>STRONG<br>AND TRUE</small></div></div>
        <article class="sports-history-copy notre-dame-copy">
          <p class="sports-history-lead">Few college football programmes have shaped the imagination of the sport as profoundly as the University of Notre Dame. Its story is not simply a sequence of victories. It is a history of a university that turned a football team into a national symbol—through the vision of Knute Rockne, the charisma of the Four Horsemen, generations of celebrated coaches and a tradition that travelled far beyond the campus in South Bend, Indiana.</p>
          <div class="notre-dame-columns"><div><h3>The Rockne revolution</h3><p>Knute Rockne coached Notre Dame from 1918 to 1930, building a programme whose influence reached beyond tactics. He understood the power of storytelling, radio and national attention. The 1924 team became immortal through the image and nickname of the Four Horsemen: quarterback Harry Stuhldreher, halfbacks Jim Crowley and Don Miller, and fullback Elmer Layden. Their performance helped carry Notre Dame to an undefeated season and its first consensus national championship.</p><p>The legend grew after a 27–10 victory over Stanford in the 1925 Rose Bowl. Grantland Rice’s celebrated newspaper description transformed four players into enduring figures in American sporting mythology.</p></div><div><h3>A tradition built across generations</h3><p>Notre Dame’s influence continued under Frank Leahy, whose teams won national titles in the 1940s and early 1950s, and later under Ara Parseghian, Dan Devine and Lou Holtz. The 1966, 1973, 1977 and 1988 championship seasons became landmarks in the modern era. Across generations, the programme’s identity was shaped by discipline, historic rivalries, academic tradition and a national following.</p><p>The university’s history also describes how the nickname “Fighting Irish” was embraced in the late 1920s, replacing labels that had been used disparagingly. The team’s public identity came to express belonging, resilience and community as well as competition.</p></div></div>
          <blockquote>At Notre Dame, football became more than a Saturday game: it became a language through which a university told its story to the country.</blockquote>
          <div class="notre-dame-columns"><div><h3>From radio to a national audience</h3><p>Notre Dame’s reach expanded through radio broadcasts, newspaper coverage and a schedule connecting South Bend with major programmes across the country. Its independent profile and historic rivalries gave each season a larger national narrative.</p></div><div><h3>What the legacy means today</h3><p>The programme’s past is preserved in university archives, annual reviews, photographs and a curated timeline. These sources allow fans to examine changing strategies, the evolution of college athletics and the people whose work shaped the game.</p></div></div>
          <div class="sports-feature-source"><span>PRIMARY & INSTITUTIONAL SOURCES</span><a href="https://fightingirish.com/the-four-horsemen" target="_blank" rel="noopener noreferrer">Notre Dame Athletics · The Four Horsemen ↗</a><a href="https://125.nd.edu/" target="_blank" rel="noopener noreferrer">University of Notre Dame · 125 Years of Football ↗</a><a href="https://archives.nd.edu/Football/Football.htm" target="_blank" rel="noopener noreferrer">Notre Dame Archives · Football Reviews, 1901–2010 ↗</a><a href="https://archives.nd.edu/research/texts/rice.htm" target="_blank" rel="noopener noreferrer">University Archives · Grantland Rice’s 1924 article ↗</a><a href="https://www.nd.edu/about/history/" target="_blank" rel="noopener noreferrer">University of Notre Dame · Institutional history ↗</a></div>
        </article>
      </div>
      <div class="sports-feature-panel" data-panel="es" lang="es" hidden>
        <div class="notre-dame-heading"><div><p class="soccer-eyebrow">UNA UNIVERSIDAD · UN EQUIPO · UNA TRADICIÓN ESTADOUNIDENSE</p><h2>Notre Dame: cuando el fútbol americano se convirtió en una historia nacional</h2><p class="sports-feature-deck">SOUTH BEND, INDIANA · THE FIGHTING IRISH</p></div><div class="notre-dame-mark" aria-label="Monograma editorial de Notre Dame"><span>ND</span><small>STRONG<br>AND TRUE</small></div></div>
        <article class="sports-history-copy notre-dame-copy">
          <p class="sports-history-lead">Pocos programas del fútbol americano universitario han marcado tanto la imaginación de este deporte como la Universidad de Notre Dame. Su historia no es solamente una sucesión de victorias. Es la trayectoria de una institución que convirtió a su equipo en un símbolo nacional gracias a la visión de Knute Rockne, al carisma de los Four Horsemen, a generaciones de entrenadores y a una tradición que trascendió el campus de South Bend, Indiana.</p>
          <div class="notre-dame-columns"><div><h3>La revolución de Rockne</h3><p>Knute Rockne dirigió a Notre Dame entre 1918 y 1930 y construyó un programa cuya influencia superó lo táctico. Comprendió el poder de la narración, la radio y la atención nacional. El equipo de 1924 quedó inmortalizado por los Four Horsemen: el quarterback Harry Stuhldreher, los halfbacks Jim Crowley y Don Miller, y el fullback Elmer Layden. Su rendimiento condujo a Notre Dame a una temporada invicta y a su primer campeonato nacional reconocido por consenso.</p><p>La leyenda creció después de la victoria 27–10 sobre Stanford en el Rose Bowl de 1925. La célebre crónica de Grantland Rice convirtió a aquellos cuatro jugadores en figuras perdurables de la mitología deportiva estadounidense.</p></div><div><h3>Una tradición construida por generaciones</h3><p>La influencia de Notre Dame continuó con Frank Leahy, cuyos equipos conquistaron títulos nacionales en los años cuarenta y comienzos de los cincuenta, y más tarde con Ara Parseghian, Dan Devine y Lou Holtz. Las temporadas campeonas de 1966, 1973, 1977 y 1988 fueron hitos de la era moderna. La identidad del programa se formó con disciplina, rivalidades históricas, tradición académica y una afición extendida por todo el país.</p><p>La universidad explica que el apodo “Fighting Irish” fue asumido a finales de los años veinte, en sustitución de denominaciones despectivas. La identidad pública del equipo pasó a expresar pertenencia, resiliencia y comunidad, además de competencia deportiva.</p></div></div>
          <blockquote>En Notre Dame, el fútbol americano llegó a ser mucho más que un partido de sábado: se convirtió en un lenguaje con el que la universidad contó su historia al país.</blockquote>
          <div class="notre-dame-columns"><div><h3>De la radio a una audiencia nacional</h3><p>La proyección de Notre Dame creció gracias a las transmisiones radiales, la prensa y un calendario que conectó South Bend con grandes programas del país. Su perfil independiente y sus rivalidades históricas dieron a cada temporada una narrativa nacional.</p></div><div><h3>El significado de su legado hoy</h3><p>El pasado del programa se conserva en archivos universitarios, reseñas anuales, fotografías y una cronología de momentos decisivos. Estas fuentes permiten estudiar la evolución de las estrategias, del deporte universitario y de las personas que transformaron el juego.</p></div></div>
          <div class="sports-feature-source"><span>FUENTES INSTITUCIONALES Y DE ARCHIVO</span><a href="https://fightingirish.com/the-four-horsemen" target="_blank" rel="noopener noreferrer">Notre Dame Athletics · Los Four Horsemen ↗</a><a href="https://125.nd.edu/" target="_blank" rel="noopener noreferrer">Universidad de Notre Dame · 125 años de fútbol americano ↗</a><a href="https://archives.nd.edu/Football/Football.htm" target="_blank" rel="noopener noreferrer">Archivos de Notre Dame · Reseñas de fútbol, 1901–2010 ↗</a><a href="https://archives.nd.edu/research/texts/rice.htm" target="_blank" rel="noopener noreferrer">Archivo universitario · Crónica de Grantland Rice de 1924 ↗</a><a href="https://www.nd.edu/about/history/" target="_blank" rel="noopener noreferrer">Universidad de Notre Dame · Historia institucional ↗</a></div>
        </article>
      </div>`;
    if(history) main.insertBefore(section,history);
    const nav=document.querySelector(".soccer-subnav"); if(nav){const a=document.createElement("a");a.href="#notre-dame";a.textContent="Notre Dame";nav.appendChild(a);}
    return;
  }
  if(!feature || !history) return;
  const section=document.createElement("section");
  section.className="soccer-section sports-perspectives";
  section.id="perspectives";
  section.innerHTML=`<div class="soccer-section-head"><div><p class="soccer-eyebrow">CONTEXT · PEOPLE · CULTURE</p><h2>${item.title}</h2><p>${item.intro}</p></div><span class="section-number">OPEN PLAY</span></div><div class="resource-grid">${item.cards.map(c=>`<a href="${c[2]}" target="_blank" rel="noopener noreferrer"><b>${c[0]}</b><span>${c[1]}</span><i>↗</i></a>`).join("")}</div>`;
  main.insertBefore(section,history);
  const nav=document.querySelector(".soccer-subnav"); if(nav){const a=document.createElement("a");a.href="#perspectives";a.textContent="Perspectives";nav.appendChild(a);}
})();