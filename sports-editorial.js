(() => {
  const path = location.pathname.split("/").pop();
  const config = {
    "american-football.html": {
      cls:"sport-american-football", title:"The game beyond the gridiron", intro:"The quarterback is the architect of modern American football: a position defined by vision, timing, leadership and the ability to read a defence in a fraction of a second. From Johnny Unitas and Otto Graham to Joe Montana, Dan Marino, John Elway, Tom Brady, Peyton Manning and Patrick Mahomes, each era has produced a different model of greatness.",
      cards:[
        ["The pioneers: Unitas, Graham and Staubach","How early masters established the quarterback as the field general, combining command, improvisation and precision.","https://www.profootballhof.com/football-history/"],
        ["The golden age: Montana, Marino and Elway","Three contrasting styles that defined the 1980s and 1990s: calm execution, spectacular passing and competitive will.","https://www.profootballhof.com/football-history/"],
        ["The modern standard: Brady, Manning and Mahomes","A look at preparation, audibles, statistical dominance and the new creative possibilities of the position.","https://www.profootballhof.com/" ]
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
      cls:"sport-college-basketball", title:"March, memory and the campus game", intro:"Some of the NBA’s defining legends first became national stars on college courts. Kareem Abdul-Jabbar at UCLA, Michael Jordan at North Carolina, Magic Johnson at Michigan State, Larry Bird at Indiana State, Tim Duncan at Wake Forest and Stephen Curry at Davidson carried their university stories into professional greatness. Their college years reveal how coaching, competition and a defining tournament run can shape a future icon.",
      cards:[
        ["Kareem, the UCLA dynasty and the art of dominance","Lew Alcindor’s college years under John Wooden helped define an era and prepared the way for an extraordinary NBA career.","https://www.hoophall.com/"],
        ["Jordan, Magic and Bird: the college stage","North Carolina, Michigan State and Indiana State became the settings for performances that introduced future NBA legends to the nation.","https://www.ncaa.com/"],
        ["From campus icons to NBA greatness","Explore the college journeys of Tim Duncan, Stephen Curry, Patrick Ewing, Hakeem Olajuwon and other stars before the professional spotlight.","https://www.sports-reference.com/cbb/"]
      ]
    },
    "baseball.html": {
      cls:"sport-baseball", title:"Baseball: a mirror of America", intro:"Lou Gehrig’s story is one of baseball’s most enduring portraits of excellence, loyalty and quiet courage. Known as the Iron Horse, the New York Yankees first baseman built an extraordinary career beside Babe Ruth, became one of the defining figures of the club’s dynasty and later faced ALS with a dignity that gave his name a meaning far beyond the ballpark.",
      cards:[
        ["The Iron Horse","Gehrig’s consecutive-games streak, remarkable production and partnership with Babe Ruth made him a cornerstone of the Yankees dynasty.","https://baseballhall.org/hall-of-famers/gehrig-lou"],
        ["A farewell that became history","His 1939 farewell at Yankee Stadium and the words ‘luckiest man’ remain among sport’s most moving moments.","https://www.lougehrig.com/"],
        ["The legacy of ALS","How Gehrig’s diagnosis brought public attention to amyotrophic lateral sclerosis and why his legacy still reaches beyond baseball.","https://www.als.org/" ]
      ]
    },
    "tennis.html": {
      cls:"sport-tennis", title:"Tennis, change and the power of a voice", intro:"The four Grand Slam tournaments are the pillars of tennis: the Australian Open, Roland-Garros, Wimbledon and the US Open. Each grew from a distinct sporting culture, surface and tradition. Together they chart the transformation of tennis from an elite pastime into a global professional sport, while preserving four very different tests of skill and character.",
      cards:[
        ["Australian Open: summer, innovation and hard courts","From its early Australasian championships to a major global event in Melbourne, the tournament reflects tennis’s expanding reach.","https://ausopen.com/history"],
        ["Roland-Garros: the red-clay examination","The Paris championship is defined by patience, movement and the unique demands of clay-court tennis.","https://www.rolandgarros.com/en-us"],
        ["Wimbledon and the US Open: two traditions","Grass-court heritage in London and the electric hard-court theatre of New York complete the Grand Slam story.","https://www.wimbledon.com/en_GB/about/history.html"]
      ]
    },
    "formula-1.html": {
      cls:"sport-formula-1", title:"Formula 1: the human edge of engineering", intro:"Ayrton Senna was more than a three-time world champion. His extraordinary qualifying speed, instinct in the rain and uncompromising intensity made him one of Formula 1’s defining figures. His rivalry with Alain Prost became a defining drama of the sport, while his death at Imola in 1994 transformed the conversation about safety and left a legacy that continues through his racing, philanthropy and influence.",
      cards:[
        ["The art of qualifying","Senna’s pole positions revealed a rare ability to extract extraordinary performance from a single lap.","https://www.formula1.com/"],
        ["Senna and Prost: rivalry at the limit","Their contrasting temperaments and fierce championship battles became one of Formula 1’s great sporting rivalries.","https://www.mclaren.com/racing/"],
        ["Imola 1994 and a changed sport","Senna’s legacy is inseparable from the safety reforms and renewed commitment to protecting drivers.","https://www.fia.com/" ]
      ]
    },
    "ufc.html": {
      cls:"sport-ufc", title:"Mixed martial arts: adaptation as an art", intro:"The UFC began in 1993 as a tournament built around a provocative question: which martial art would prevail in an open contest? Its history is the story of a sport changing before the world’s eyes—from early style-versus-style contests to regulated mixed martial arts, defined weight classes, global champions, women’s divisions and athletes trained to master every range of combat.",
      cards:[
        ["1993: the first question","The inaugural event introduced audiences to a contest between different martial arts traditions.","https://www.ufc.com/history"],
        ["From spectacle to regulated sport","Weight classes, unified rules, athletic commissions and improved standards reshaped the competition.","https://www.abcboxing.com/"],
        ["The champions who built the eras","From Royce Gracie and Chuck Liddell to Georges St-Pierre, Anderson Silva, Ronda Rousey and modern champions, the athletes made the UFC a global phenomenon.","https://www.ufc.com/athletes"]
      ]
    },
    "boxing.html": {
      cls:"sport-boxing", title:"Boxing: the sweet science and its society", intro:"Muhammad Ali transformed boxing into theatre. He moved with a lightness that seemed impossible for a heavyweight, floated across the ring, spoke in rhythm and made footwork, timing and psychological command part of the performance. But behind the dancer was a fierce competitor whose career intersected with race, faith, war, civil rights and a changing America.",
      cards:[
        ["Float like a butterfly","Ali’s footwork, speed and ability to control distance challenged expectations of what a heavyweight could be.","https://www.ibhof.com/"],
        ["The Rumble in the Jungle","In 1974, Ali’s tactical reinvention against George Foreman in Kinshasa became one of boxing’s defining chapters.","https://www.history.com/articles/rumble-in-the-jungle-muhammad-ali-george-foreman"],
        ["The voice beyond the ring","His convictions and public presence made him a global cultural figure whose influence reached far beyond sport.","https://www.muhammadali.com/" ]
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