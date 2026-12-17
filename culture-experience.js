/* OPEN PLAY — Your Culture Experience */
(() => {
  const root = document.documentElement;
  const musicBase = location.hostname.endsWith("github.io") ? "/open-play/public/music/" : "/public/music/";
  const tracks = {
    calm: { label: "Forest Mist Whispers", file: "mixkit-forest-mist-whispers-148.mp3" },
    latin: { label: "Latin Lovers", file: "mixkit-latin-lovers-39.mp3" },
    jazz: { label: "Smooth Like Jazz", file: "mixkit-smooth-like-jazz-24.mp3" },
    spanish: { label: "Spanish Heart", file: "mixkit-spanish-heart-974.mp3" }
  };
  const styles = [["gallery","Gallery / Curatorial","Galería / Curatorial","","Exhibition-like space, generous imagery and quiet framing.","Espacio de exposición, imágenes protagonistas y marcos sutiles."],["cinematic","Cinematic / Film","Cinematográfico / Cine","","Deep shadows, dramatic light and film-inspired contrast.","Sombras profundas, luz dramática y contraste cinematográfico."],["contemporary","Avant-garde / Experimental","Vanguardia / Experimental","","Bold graphic rhythm, asymmetry and expressive typography.","Ritmo gráfico, asimetría y tipografía expresiva."],["organic","Organic / Atelier","Orgánico / Atelier","","Fluid shapes, tactile surfaces and atmospheric softness.","Formas fluidas, superficies táctiles y suavidad atmosférica."],["editorial","Editorial / Art Journal","Editorial / Revista de arte","","A refined art publication with typographic hierarchy.","Una revista de arte con jerarquía tipográfica refinada."]];
  const palettes = [["mist","Cyanotype","Cianotipo","#8fc5ed"],["glacier","Arctic Light","Luz ártica","#c3e8f7"],["atlantic","Ultramarine","Ultramar","#4169d8"],["periwinkle","Iris","Iris","#9d9be8"]];
  const defaults = {style:"gallery",palette:"mist",mood:"calm",volume:0.35};
  let prefs = {...defaults};
  try { prefs = {...defaults,...JSON.parse(localStorage.getItem("openPlayCultureExperience")||"{}")}; } catch {}
  if (!styles.some(([key])=>key===prefs.style)) prefs.style=defaults.style;
  if (!palettes.some(([key])=>key===prefs.palette)) prefs.palette=defaults.palette;
  if (!tracks[prefs.mood]) prefs.mood=defaults.mood;
  prefs.volume=Math.max(0,Math.min(1,Number.isFinite(Number(prefs.volume))?Number(prefs.volume):defaults.volume));
  const audio=new Audio(); audio.loop=true; audio.preload="none"; audio.volume=prefs.volume;
  let activeTrack="", isPlaying=false;
  const host=document.createElement("aside"); host.id="op-experience";
  host.innerHTML=`
    <button class="op-launch" type="button" aria-expanded="false" aria-controls="op-culture-panel"><span class="op-launch-mark" aria-hidden="true">✳</span><span data-copy="launch">Tu experiencia</span></button>
    <section class="op-panel" id="op-culture-panel" aria-label="Tu experiencia en OPEN PLAY" hidden>
      <div class="op-panel-head"><div><div class="op-kicker">OPEN PLAY / PERSONAL MODE</div><h2 data-copy="title">Dale forma<br>a tu ambiente.</h2></div><button class="op-close" type="button" aria-label="Cerrar">×</button></div>
      <p data-copy="intro">Combina una atmósfera visual y una banda sonora para acompañar tu recorrido cultural.</p>
      <div class="op-group"><h3 data-copy="stylesTitle">01 / Estilos visuales</h3><div class="op-chip-grid" id="op-styles"></div></div>
      <div class="op-group"><h3 data-copy="paletteTitle">02 / Paleta de color</h3><div class="op-palette-grid" id="op-palettes"></div></div>
      <div class="op-group"><h3 data-copy="musicTitle">03 / Música ambiental</h3><label class="op-kicker" for="op-mood" data-copy="musicHelp">Elige una atmósfera sonora</label>
        <select class="op-select" id="op-mood"><option value="calm">Forest Mist Whispers · Calma</option><option value="latin">Latin Lovers · Ritmo</option><option value="jazz">Smooth Like Jazz · Jazz</option><option value="spanish">Spanish Heart · Guitarra</option></select>
        <div class="op-actions"><button class="op-action" id="op-play" type="button" data-copy="play">▶ Reproducir</button><button class="op-action secondary" id="op-stop" type="button" data-copy="pause" disabled>Ⅱ Pausar</button></div>
        <label class="op-kicker op-volume-label" for="op-volume" data-copy="volume">Volumen</label><input class="op-volume" id="op-volume" type="range" min="0" max="1" step=".05">
        <p class="op-status" id="op-status" role="status" aria-live="polite" data-copy="statusOff">La música está apagada. Pulsa reproducir cuando quieras escucharla.</p>
      </div>
      <div class="op-group op-reset-group"><button class="op-action secondary" id="op-reset" type="button" data-copy="reset">Restablecer experiencia</button></div>
    </section>`;
  document.body.appendChild(host);
  const $=selector=>host.querySelector(selector), panel=$(".op-panel"), launch=$(".op-launch");
  const status=$("#op-status"), mood=$("#op-mood"), play=$("#op-play"), pause=$("#op-stop"), volume=$("#op-volume");
  const words={
    es:{launch:"Tu experiencia",title:"Dale forma<br>a tu ambiente.",intro:"Combina una atmósfera visual y una banda sonora para acompañar tu recorrido cultural.",stylesTitle:"01 / Estilos visuales",paletteTitle:"02 / Paleta de color",musicTitle:"03 / Música ambiental",musicHelp:"Elige una atmósfera sonora",play:"▶ Reproducir",pause:"Ⅱ Pausar",volume:"Volumen",statusOff:"La música está apagada. Pulsa reproducir cuando quieras escucharla.",statusPlaying:"Reproduciendo: ",statusPaused:"Música en pausa.",statusError:"No se pudo reproducir esta pista. Inténtalo de nuevo.",reset:"Restablecer experiencia",close:"Cerrar"},
    en:{launch:"Your experience",title:"Shape your<br>cultural mood.",intro:"Combine a visual atmosphere and a soundtrack to accompany your cultural journey.",stylesTitle:"01 / Visual styles",paletteTitle:"02 / Colour palette",musicTitle:"03 / Ambient music",musicHelp:"Choose a sound atmosphere",play:"▶ Play",pause:"Ⅱ Pause",volume:"Volume",statusOff:"Music is off. Press play whenever you want to listen.",statusPlaying:"Now playing: ",statusPaused:"Music paused.",statusError:"This track could not be played. Please try again.",reset:"Reset experience",close:"Close"},
    it:{launch:"La tua esperienza",title:"Crea la tua<br>atmosfera culturale.",intro:"Abbina un’atmosfera visiva e una colonna sonora al tuo percorso culturale.",stylesTitle:"01 / Stili visivi",paletteTitle:"02 / Palette colori",musicTitle:"03 / Musica d’ambiente",musicHelp:"Scegli un’atmosfera sonora",play:"▶ Riproduci",pause:"Ⅱ Pausa",volume:"Volume",statusOff:"La musica è spenta. Premi Riproduci quando vuoi ascoltarla.",statusPlaying:"In riproduzione: ",statusPaused:"Musica in pausa.",statusError:"Impossibile riprodurre questa traccia. Riprova.",reset:"Reimposta esperienza",close:"Chiudi"},
    fr:{launch:"Votre expérience",title:"Créez votre<br>ambiance culturelle.",intro:"Associez une ambiance visuelle et une bande-son à votre parcours culturel.",stylesTitle:"01 / Styles visuels",paletteTitle:"02 / Palette de couleurs",musicTitle:"03 / Musique d’ambiance",musicHelp:"Choisissez une ambiance sonore",play:"▶ Lire",pause:"Ⅱ Pause",volume:"Volume",statusOff:"La musique est désactivée. Appuyez sur Lire pour l’écouter.",statusPlaying:"Lecture : ",statusPaused:"Musique en pause.",statusError:"Impossible de lire cette piste. Veuillez réessayer.",reset:"Réinitialiser l’expérience",close:"Fermer"},
    pt:{launch:"Sua experiência",title:"Crie sua<br>atmosfera cultural.",intro:"Combine uma atmosfera visual e uma trilha sonora para acompanhar seu percurso cultural.",stylesTitle:"01 / Estilos visuais",paletteTitle:"02 / Paleta de cores",musicTitle:"03 / Música ambiente",musicHelp:"Escolha uma atmosfera sonora",play:"▶ Reproduzir",pause:"Ⅱ Pausar",volume:"Volume",statusOff:"A música está desligada. Pressione Reproduzir quando quiser ouvir.",statusPlaying:"Reproduzindo: ",statusPaused:"Música pausada.",statusError:"Não foi possível reproduzir esta faixa. Tente novamente.",reset:"Redefinir experiência",close:"Fechar"},
    de:{launch:"Dein Erlebnis",title:"Gestalte deine<br>kulturelle Atmosphäre.",intro:"Verbinde eine visuelle Atmosphäre mit Musik für deine kulturelle Entdeckungsreise.",stylesTitle:"01 / Visuelle Stile",paletteTitle:"02 / Farbpalette",musicTitle:"03 / Hintergrundmusik",musicHelp:"Wähle eine Klangatmosphäre",play:"▶ Abspielen",pause:"Ⅱ Pause",volume:"Lautstärke",statusOff:"Die Musik ist ausgeschaltet. Drücke auf Abspielen, wenn du zuhören möchtest.",statusPlaying:"Wird abgespielt: ",statusPaused:"Musik pausiert.",statusError:"Dieser Titel konnte nicht abgespielt werden. Bitte versuche es erneut.",reset:"Erlebnis zurücksetzen",close:"Schließen"}
  };
  const language=()=>{const value=(root.lang||"es").toLowerCase();return value.startsWith("en")?"en":value.startsWith("it")?"it":value.startsWith("fr")?"fr":value.startsWith("pt")?"pt":value.startsWith("de")?"de":"es";};
  const copy=key=>words[language()][key];
  const choiceWords={
    gallery:{it:["Galleria / Curatoriale","Spazio espositivo, immagini protagoniste e cornici discrete."],fr:["Galerie / Curatorial","Espace d’exposition, images généreuses et encadrement discret."],pt:["Galeria / Curatorial","Espaço de exposição, imagens em destaque e molduras sutis."],de:["Galerie / Kuratorisch","Ausstellungsraum mit großzügigen Bildern und zurückhaltender Rahmung."]},
    cinematic:{it:["Cinematografico / Cinema","Ombre profonde, luce drammatica e contrasto ispirato al cinema."],fr:["Cinématographique / Cinéma","Ombres profondes, lumière dramatique et contraste inspiré du cinéma."],pt:["Cinematográfico / Cinema","Sombras profundas, luz dramática e contraste inspirado no cinema."],de:["Filmisch / Kino","Tiefe Schatten, dramatisches Licht und filmischer Kontrast."]},
    contemporary:{it:["Avanguardia / Sperimentale","Ritmo grafico deciso, asimmetria e tipografia espressiva."],fr:["Avant-garde / Expérimental","Rythme graphique affirmé, asymétrie et typographie expressive."],pt:["Vanguarda / Experimental","Ritmo gráfico marcante, assimetria e tipografia expressiva."],de:["Avantgarde / Experimentell","Markanter grafischer Rhythmus, Asymmetrie und ausdrucksstarke Typografie."]},
    organic:{it:["Organico / Atelier","Forme fluide, superfici tattili e morbidezza atmosferica."],fr:["Organique / Atelier","Formes fluides, surfaces tactiles et douceur atmosphérique."],pt:["Orgânico / Atelier","Formas fluidas, superfícies táteis e suavidade atmosférica."],de:["Organisch / Atelier","Fließende Formen, fühlbare Oberflächen und sanfte Atmosphäre."]},
    editorial:{it:["Editoriale / Rivista d’arte","Una pubblicazione d’arte raffinata con gerarchia tipografica."],fr:["Éditorial / Revue d’art","Une publication artistique raffinée avec une hiérarchie typographique."],pt:["Editorial / Revista de arte","Uma publicação de arte refinada com hierarquia tipográfica."],de:["Editorial / Kunstjournal","Eine anspruchsvolle Kunstpublikation mit typografischer Hierarchie."]},
    mist:{it:["Cianotipia"],fr:["Cyanotype"],pt:["Cianotipia"],de:["Cyanotypie"]},
    glacier:{it:["Luce artica"],fr:["Lumière arctique"],pt:["Luz ártica"],de:["Polarlicht"]},
    atlantic:{it:["Ultramarino"],fr:["Outremer"],pt:["Ultramar"],de:["Ultramarin"]},
    periwinkle:{it:["Iris"],fr:["Iris"],pt:["Íris"],de:["Iris"]}
  };
  const save=()=>{try{localStorage.setItem("openPlayCultureExperience",JSON.stringify(prefs))}catch{}};
  const apply=()=>{root.dataset.opStyle=prefs.style;root.dataset.opPalette=prefs.palette};
  const renderChoices=(selector,items,key,isPalette=false)=>{
    const target=$(selector); target.replaceChildren();
    items.forEach(([value,en,es,swatch,descriptionEn,descriptionEs])=>{
      const button=document.createElement("button");button.type="button";button.className=isPalette?"op-palette":"op-chip";
      button.setAttribute("aria-pressed",String(prefs[key]===value));
      if(isPalette){const dot=document.createElement("span");dot.className="op-swatch";dot.style.setProperty("--swatch",swatch);dot.setAttribute("aria-hidden","true");button.append(dot)}
      const copyWrap=document.createElement("span");copyWrap.className="op-choice-copy";const label=document.createElement("strong");const locale=language(),localized=choiceWords[value]?.[locale];label.textContent=locale==="en"?en:locale==="es"?es:(localized?.[0]||es);copyWrap.append(label);if(!isPalette){const detail=document.createElement("small");detail.textContent=locale==="en"?descriptionEn:locale==="es"?descriptionEs:(localized?.[1]||descriptionEs);copyWrap.append(detail)}button.append(copyWrap);
      button.addEventListener("click",()=>{prefs[key]=value;apply();save();renderChoices(selector,items,key,isPalette)});
      target.append(button);
    });
  };
  const updatePlayer=()=>{play.disabled=isPlaying;pause.disabled=!isPlaying};
  const setStatus=value=>{status.textContent=value};
  const closePanel=()=>{panel.hidden=true;launch.setAttribute("aria-expanded","false")};
  const openPanel=()=>{panel.hidden=false;launch.setAttribute("aria-expanded","true");$(".op-close").focus()};
  launch.addEventListener("click",()=>panel.hidden?openPanel():closePanel());
  $(".op-close").addEventListener("click",()=>{closePanel();launch.focus()});
  document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!panel.hidden){closePanel();launch.focus()}});
  document.addEventListener("click",event=>{if(!panel.hidden&&!host.contains(event.target))closePanel()});
  mood.value=prefs.mood;volume.value=String(prefs.volume);
  const startMusic=async()=>{
    const track=tracks[prefs.mood],nextSrc=musicBase+track.file;
    if(activeTrack!==prefs.mood){audio.pause();audio.src=nextSrc;activeTrack=prefs.mood}
    audio.volume=prefs.volume;
    try{await audio.play();isPlaying=true;setStatus(copy("statusPlaying")+track.label)}
    catch{isPlaying=false;setStatus(copy("statusError"))}
    updatePlayer();
  };
  mood.addEventListener("change",async()=>{prefs.mood=mood.value;save();if(isPlaying)await startMusic()});
  play.addEventListener("click",startMusic);
  pause.addEventListener("click",()=>{audio.pause();isPlaying=false;setStatus(copy("statusPaused"));updatePlayer()});
  volume.addEventListener("input",()=>{prefs.volume=Number(volume.value);audio.volume=prefs.volume;save()});
  audio.addEventListener("ended",()=>{isPlaying=false;updatePlayer()});
  audio.addEventListener("pause",()=>{isPlaying=false;updatePlayer()});
  $("#op-reset").addEventListener("click",()=>{
    audio.pause();audio.removeAttribute("src");audio.load();activeTrack="";isPlaying=false;prefs={...defaults};
    mood.value=prefs.mood;volume.value=String(prefs.volume);audio.volume=prefs.volume;apply();save();
    renderChoices("#op-styles",styles,"style");renderChoices("#op-palettes",palettes,"palette",true);
    setStatus(copy("statusOff"));updatePlayer();
  });
  let renderedLanguage = "";
  const refreshLanguage=()=>{
    const nextLanguage = language();
    if (nextLanguage === renderedLanguage) return;
    renderedLanguage = nextLanguage;
    host.querySelectorAll("[data-copy]").forEach(node=>{const key=node.dataset.copy;if(key==="title")node.innerHTML=copy(key);else node.textContent=copy(key)});
    panel.setAttribute("aria-label",({es:"Tu experiencia en OPEN PLAY",en:"Your OPEN PLAY experience",it:"La tua esperienza OPEN PLAY",fr:"Votre expérience OPEN PLAY",pt:"Sua experiência OPEN PLAY",de:"Dein OPEN PLAY Erlebnis"})[language()]);
    $(".op-close").setAttribute("aria-label",copy("close"));
    const moodLabels={
      es:["Forest Mist Whispers · Calma","Latin Lovers · Ritmo","Smooth Like Jazz · Jazz","Spanish Heart · Guitarra"],
      en:["Forest Mist Whispers · Calm","Latin Lovers · Rhythm","Smooth Like Jazz · Jazz","Spanish Heart · Guitar"],
      it:["Forest Mist Whispers · Calma","Latin Lovers · Ritmo","Smooth Like Jazz · Jazz","Spanish Heart · Chitarra"],
      fr:["Forest Mist Whispers · Calme","Latin Lovers · Rythme","Smooth Like Jazz · Jazz","Spanish Heart · Guitare"],
      pt:["Forest Mist Whispers · Calma","Latin Lovers · Ritmo","Smooth Like Jazz · Jazz","Spanish Heart · Violão"],
      de:["Forest Mist Whispers · Ruhe","Latin Lovers · Rhythmus","Smooth Like Jazz · Jazz","Spanish Heart · Gitarre"]
    };
    moodLabels[language()].forEach((label,index)=>{mood.options[index].textContent=label;});
    renderChoices("#op-styles",styles,"style");renderChoices("#op-palettes",palettes,"palette",true);
  };
  new MutationObserver(refreshLanguage).observe(root,{attributes:true,attributeFilter:["lang"]});
  apply();refreshLanguage();updatePlayer();setStatus(copy("statusOff"));
  window.addEventListener("pagehide",()=>audio.pause());
})();

/* OPEN PLAY — stable desktop mega-menu: close only after leaving the whole header */
(()=>{
  const topbar=document.querySelector(".topbar");
  const nav=document.querySelector(".main-nav");
  if(!topbar||!nav)return;
  const groups=[...nav.querySelectorAll(".nav-group")];
  const desktopHover=()=>window.matchMedia("(min-width:701px) and (hover:hover) and (pointer:fine)").matches;
  const closeGroups=()=>groups.forEach(group=>{group.open=false});
  groups.forEach(group=>{
    group.addEventListener("pointerenter",()=>{
      if(!desktopHover())return;
      groups.forEach(other=>{if(other!==group)other.open=false});
      group.open=true;
    });
    group.addEventListener("focusin",()=>{
      groups.forEach(other=>{if(other!==group)other.open=false});
      group.open=true;
    });
    group.addEventListener("focusout",event=>{
      if(!topbar.contains(event.relatedTarget))closeGroups();
    });
  });
  topbar.addEventListener("pointerleave",()=>{
    if(desktopHover()&&!topbar.contains(document.activeElement))closeGroups();
  });
})();
