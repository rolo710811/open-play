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
    en:{launch:"Your experience",title:"Shape your<br>cultural mood.",intro:"Combine a visual atmosphere and a soundtrack to accompany your cultural journey.",stylesTitle:"01 / Visual styles",paletteTitle:"02 / Colour palette",musicTitle:"03 / Ambient music",musicHelp:"Choose a sound atmosphere",play:"▶ Play",pause:"Ⅱ Pause",volume:"Volume",statusOff:"Music is off. Press play whenever you want to listen.",statusPlaying:"Now playing: ",statusPaused:"Music paused.",statusError:"This track could not be played. Please try again.",reset:"Reset experience",close:"Close"}
  };
  const language=()=>root.lang&&root.lang.toLowerCase().startsWith("en")?"en":"es";
  const copy=key=>words[language()][key];
  const save=()=>{try{localStorage.setItem("openPlayCultureExperience",JSON.stringify(prefs))}catch{}};
  const experienceStyle=document.createElement("style");
  experienceStyle.id="op-live-experience-theme";
  document.head.appendChild(experienceStyle);
  const themes={
    gallery:{bg:"#f3f0e8",surface:"#fffdf8",surface2:"#e9e5da",ink:"#22231f",copy:"#55584f",muted:"#73766c",line:"#d8d4c9",head:"'Cormorant Garamond',Georgia,serif",body:"'Manrope',Arial,sans-serif",radius:"3px",shadow:"0 12px 34px rgba(30,28,22,.08)"},
    cinematic:{bg:"#090e16",surface:"#121d2b",surface2:"#18283a",ink:"#f3f6fa",copy:"#c7d2df",muted:"#9eafc1",line:"#34495e",head:"'Space Grotesk',Arial,sans-serif",body:"'DM Sans',Arial,sans-serif",radius:"5px",shadow:"0 16px 42px rgba(0,0,0,.3)"},
    contemporary:{bg:"#10131d",surface:"#1b2030",surface2:"#272e43",ink:"#f7f5ff",copy:"#d4d4e6",muted:"#a9abc3",line:"#515a78",head:"'Space Grotesk',Arial,sans-serif",body:"'Manrope',Arial,sans-serif",radius:"2px",shadow:"8px 8px 0 rgba(100,115,170,.13)"},
    organic:{bg:"#edf0e8",surface:"#f9fbf5",surface2:"#e0e8dc",ink:"#24352c",copy:"#4b6051",muted:"#718174",line:"#cbd8ca",head:"'Lora',Georgia,serif",body:"'Nunito Sans',Arial,sans-serif",radius:"16px",shadow:"0 12px 34px rgba(35,65,44,.09)"},
    editorial:{bg:"#eee9df",surface:"#faf7f0",surface2:"#e4ddd0",ink:"#29251f",copy:"#51483e",muted:"#796e60",line:"#d2c7b8",head:"'Playfair Display',Georgia,serif",body:"'Source Sans 3',Arial,sans-serif",radius:"1px",shadow:"0 10px 30px rgba(48,37,25,.08)"}
  };
  const accents={mist:"#3f86b5",glacier:"#327f97",atlantic:"#4169d8",periwinkle:"#665fb5"};
  const apply=()=>{
    root.dataset.opStyle=prefs.style;
    root.dataset.opPalette=prefs.palette;
    const t=themes[prefs.style]||themes.gallery,accent=accents[prefs.palette]||accents.mist;
    const dark=prefs.style==="cinematic"||prefs.style==="contemporary";
    const onAccent=dark?"#081321":"#ffffff";
    experienceStyle.textContent=`
      html[data-op-style] {--op-bg:${t.bg};--op-surface:${t.surface};--op-surface-2:${t.surface2};--op-ink:${t.ink};--op-copy:${t.copy};--op-muted:${t.muted};--op-line:${t.line};--op-accent-live:${accent};--op-head-font:${t.head};--op-body-font:${t.body};--op-card-radius:${t.radius};--op-card-shadow:${t.shadow};}
      html[data-op-style] body,html[data-op-style] body main {font-family:var(--op-body-font)!important;background:var(--op-bg)!important;color:var(--op-ink)!important}
      html[data-op-style] .topbar,html[data-op-style] header.topbar {background:var(--op-surface)!important;color:var(--op-ink)!important;border-color:var(--op-line)!important}
      html[data-op-style] .topbar a,html[data-op-style] .topbar summary,html[data-op-style] .topbar .brand {color:var(--op-ink)!important;font-family:var(--op-body-font)!important}
      html[data-op-style] .nav-menu,html[data-op-style] .nav-group[open]>.nav-menu {background:var(--op-surface)!important;border-color:var(--op-line)!important}
      html[data-op-style] .nav-menu a {color:var(--op-ink)!important}
      html[data-op-style] main,html[data-op-style] main>.section,html[data-op-style] main>.dark-section,html[data-op-style] main>section,html[data-op-style] .section,html[data-op-style] .quick-links {background-color:var(--op-bg)!important;color:var(--op-ink)!important;border-color:var(--op-line)!important}
      html[data-op-style] main>.dark-section,html[data-op-style] .quick-links {background:var(--op-surface-2)!important}
      html[data-op-style] h1,html[data-op-style] h2,html[data-op-style] h3,html[data-op-style] h4,html[data-op-style] h5,html[data-op-style] h6,html[data-op-style] .section-head h2,html[data-op-style] .section-head h3 {font-family:var(--op-head-font)!important;color:var(--op-ink)!important}
      html[data-op-style] main p:not(.eyebrow):not(.hero-note),html[data-op-style] main li,html[data-op-style] main blockquote,html[data-op-style] .section-sub,html[data-op-style] .service-card small,html[data-op-style] .featured-person-copy p,html[data-op-style] .discover-description {color:var(--op-copy)!important}
      html[data-op-style] main a:not(.btn):not(.nav-donate),html[data-op-style] footer a {color:var(--op-accent-live)!important}
      html[data-op-style] main a:hover,html[data-op-style] footer a:hover {color:var(--op-ink)!important}
      html[data-op-style] .service-card,html[data-op-style] .featured-person-card,html[data-op-style] .community-form-panel,html[data-op-style] .discover-card,html[data-op-style] .media-card,html[data-op-style] .art-resource-group,html[data-op-style] .sports-home-link,html[data-op-style] .sports-trivia,html[data-op-style] .sports-trivia-feature {background:var(--op-surface)!important;color:var(--op-ink)!important;border-color:var(--op-line)!important;border-radius:var(--op-card-radius)!important;box-shadow:var(--op-card-shadow)!important}
      html[data-op-style] .service-card strong,html[data-op-style] .featured-person-copy h3,html[data-op-style] .discover-card h3,html[data-op-style] .sports-home-link strong {color:var(--op-ink)!important;font-family:var(--op-head-font)!important}
      html[data-op-style] .service-card:hover,html[data-op-style] .discover-card:hover,html[data-op-style] .sports-home-link:hover {border-color:var(--op-accent-live)!important}
      html[data-op-style] .eyebrow,html[data-op-style] .section-head .eyebrow,html[data-op-style] .service-mark,html[data-op-style] .op-kicker {color:var(--op-accent-live)!important}
      html[data-op-style] .btn,html[data-op-style] .btn-red,html[data-op-style] .nav-donate,html[data-op-style] .section-explore-cta .btn {background:var(--op-accent-live)!important;border-color:var(--op-accent-live)!important;color:${onAccent}!important}
      html[data-op-style] .btn-ghost {background:transparent!important;color:var(--op-ink)!important;border-color:var(--op-accent-live)!important}
      html[data-op-style] input,html[data-op-style] select,html[data-op-style] textarea,html[data-op-style] .search-wrap {background:var(--op-surface)!important;color:var(--op-ink)!important;border-color:var(--op-line)!important}
      html[data-op-style] input::placeholder,html[data-op-style] textarea::placeholder {color:var(--op-muted)!important}
      html[data-op-style] footer,html[data-op-style] .site-footer {background:var(--op-surface-2)!important;color:var(--op-ink)!important;border-color:var(--op-line)!important}
      html[data-op-style] footer p,html[data-op-style] .site-footer p,html[data-op-style] footer small {color:var(--op-copy)!important}
      html[data-op-style] .hero {font-family:var(--op-body-font)!important}
      html[data-op-style] .hero h1 {font-family:var(--op-head-font)!important}
      html[data-op-style] .hero-copy {color:inherit!important}
      ${dark?"" : `html[data-op-style] .hero {background:linear-gradient(115deg,${t.ink},color-mix(in srgb,${accent} 38%,${t.ink}))!important;color:#fff!important}html[data-op-style] .hero h1,html[data-op-style] .hero .hero-copy,html[data-op-style] .hero .eyebrow {color:#fff!important}`}
      /* High-specificity layer wins over legacy page-level ID rules and !important declarations. */
      html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *){font-family:var(--op-body-font)!important}
      html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) h1,html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) h2,html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) h3,html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) h4,html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) h5,html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) h6{font-family:var(--op-head-font)!important;color:var(--op-ink)!important}
      html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) p,html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) li,html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) label,html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) small,html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) figcaption{color:var(--op-copy)!important}
      html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) a:not(.btn):not(.nav-donate){color:var(--op-accent-live)!important}
      html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) .section,html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) section:not(.op-panel),html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) main{background-color:var(--op-bg)!important;color:var(--op-ink)!important;border-color:var(--op-line)!important}
      html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) .service-card,html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) .discover-card,html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) .media-card,html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) .sports-home-link,html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) article,html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) .community-form-panel{background:var(--op-surface)!important;color:var(--op-ink)!important;border-color:var(--op-line)!important;border-radius:var(--op-card-radius)!important;box-shadow:var(--op-card-shadow)!important}
      html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) .service-card strong,html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) .discover-card h3,html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) .sports-home-link strong{color:var(--op-ink)!important}
      html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) .hero{background:linear-gradient(115deg,#101923,color-mix(in srgb,var(--op-accent-live) 38%,#101923))!important;color:#fff!important}
      html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) .hero h1,html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) .hero p,html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) .hero .eyebrow{color:#fff!important}
      html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) .btn,html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) .btn-red,html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) .nav-donate{background:var(--op-accent-live)!important;color:#fff!important;border-color:var(--op-accent-live)!important}
      html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) input,html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) select,html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) textarea{background:var(--op-surface)!important;color:var(--op-ink)!important;border-color:var(--op-line)!important}
      html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) footer,html[data-op-style] body > :not(#op-experience) :is(#op-theme-override, *) .site-footer{background:var(--op-surface-2)!important;color:var(--op-ink)!important;border-color:var(--op-line)!important}
      ${prefs.style==="editorial" ? `
        html[data-op-style="editorial"] body{background:#eee9df!important;color:#29251f!important}
        html[data-op-style="editorial"] body main,html[data-op-style="editorial"] body main>.section,html[data-op-style="editorial"] body main>.dark-section,html[data-op-style="editorial"] body .section,html[data-op-style="editorial"] body .quick-links{background:#eee9df!important;color:#29251f!important}
        html[data-op-style="editorial"] body main>.dark-section,html[data-op-style="editorial"] body .quick-links{background:#e4ddd0!important}
        html[data-op-style="editorial"] body .topbar{background:#faf7f0!important;color:#29251f!important;border-color:#d2c7b8!important}
        html[data-op-style="editorial"] body .topbar a,html[data-op-style="editorial"] body .topbar summary,html[data-op-style="editorial"] body .topbar .brand{color:#29251f!important}
        html[data-op-style="editorial"] body .nav-menu,html[data-op-style="editorial"] body .nav-group[open]>.nav-menu{background:#faf7f0!important;border-color:#d2c7b8!important}
        html[data-op-style="editorial"] body .nav-menu a{color:#29251f!important}
        html[data-op-style="editorial"] body .hero{background:linear-gradient(115deg,#29251f 0%,#493c31 58%,#8b6550 125%)!important;color:#fff!important}
        html[data-op-style="editorial"] body .hero h1,html[data-op-style="editorial"] body .hero p,html[data-op-style="editorial"] body .hero .eyebrow{color:#fff!important}
        html[data-op-style="editorial"] body .service-card,html[data-op-style="editorial"] body .discover-card,html[data-op-style="editorial"] body .media-card,html[data-op-style="editorial"] body .sports-home-link,html[data-op-style="editorial"] body .community-form-panel,html[data-op-style="editorial"] body article{background:#faf7f0!important;color:#29251f!important;border-color:#d2c7b8!important;box-shadow:0 10px 30px rgba(48,37,25,.08)!important}
        html[data-op-style="editorial"] body .service-card strong,html[data-op-style="editorial"] body .discover-card h3,html[data-op-style="editorial"] body .sports-home-link strong{color:#29251f!important}
        html[data-op-style="editorial"] body .service-card small,html[data-op-style="editorial"] body .discover-description{color:#51483e!important}
        html[data-op-style="editorial"] body .section-head h2,html[data-op-style="editorial"] body h1,html[data-op-style="editorial"] body h2,html[data-op-style="editorial"] body h3,html[data-op-style="editorial"] body h4{font-family:'Playfair Display',Georgia,serif!important;color:#29251f!important}
        html[data-op-style="editorial"] body p,html[data-op-style="editorial"] body li,html[data-op-style="editorial"] body blockquote,html[data-op-style="editorial"] body small{color:#51483e!important}
        html[data-op-style="editorial"] body main a:not(.btn):not(.nav-donate){color:#8b5944!important}
        html[data-op-style="editorial"] body .btn,html[data-op-style="editorial"] body .btn-red,html[data-op-style="editorial"] body .nav-donate{background:#8b5944!important;border-color:#8b5944!important;color:#fff!important}
        html[data-op-style="editorial"] body footer,html[data-op-style="editorial"] body .site-footer{background:#29251f!important;color:#faf7f0!important;border-color:#51483e!important}
        html[data-op-style="editorial"] body footer p,html[data-op-style="editorial"] body footer a,html[data-op-style="editorial"] body .site-footer p,html[data-op-style="editorial"] body .site-footer a{color:#e4ddd0!important}
      ` : ""}
      ${prefs.style==="gallery" ? `
        html[data-op-style="gallery"] body{background:#f3f0e8!important;color:#22231f!important}
        html[data-op-style="gallery"] body main,html[data-op-style="gallery"] body main>.section,html[data-op-style="gallery"] body main>.dark-section,html[data-op-style="gallery"] body .section,html[data-op-style="gallery"] body .quick-links{background:#f3f0e8!important;color:#22231f!important}
        html[data-op-style="gallery"] body main>.dark-section,html[data-op-style="gallery"] body .quick-links{background:#e9e5da!important}
        html[data-op-style="gallery"] body .topbar{background:#fffdf8!important;color:#22231f!important;border-color:#d8d4c9!important}
        html[data-op-style="gallery"] body .topbar a,html[data-op-style="gallery"] body .topbar summary,html[data-op-style="gallery"] body .topbar .brand{color:#22231f!important}
        html[data-op-style="gallery"] body .hero{background:linear-gradient(115deg,#292b27 0%,#343a35 58%,#3f86b5 130%)!important;color:#fff!important}
        html[data-op-style="gallery"] body .hero h1,html[data-op-style="gallery"] body .hero p,html[data-op-style="gallery"] body .hero .eyebrow{color:#fff!important}
        html[data-op-style="gallery"] body .service-card,html[data-op-style="gallery"] body .discover-card,html[data-op-style="gallery"] body .media-card,html[data-op-style="gallery"] body .sports-home-link,html[data-op-style="gallery"] body .community-form-panel,html[data-op-style="gallery"] body article{background:#fffdf8!important;color:#22231f!important;border-color:#d8d4c9!important;box-shadow:0 10px 28px rgba(30,28,22,.07)!important}
        html[data-op-style="gallery"] body .service-card strong,html[data-op-style="gallery"] body .discover-card h3,html[data-op-style="gallery"] body .sports-home-link strong{color:#22231f!important}
        html[data-op-style="gallery"] body .service-card small,html[data-op-style="gallery"] body .discover-description{color:#55584f!important}
        html[data-op-style="gallery"] body .card-info,html[data-op-style="gallery"] body .card-info h3,html[data-op-style="gallery"] body .card-info p,html[data-op-style="gallery"] body .card-info a,html[data-op-style="gallery"] body .wide-card strong,html[data-op-style="gallery"] body .poster strong{color:#fff!important;text-shadow:0 2px 9px rgba(0,0,0,.72)!important}
        html[data-op-style="gallery"] body .section-head h2,html[data-op-style="gallery"] body h1,html[data-op-style="gallery"] body h2,html[data-op-style="gallery"] body h3,html[data-op-style="gallery"] body h4{font-family:'Cormorant Garamond',Georgia,serif!important;color:#22231f!important}
        html[data-op-style="gallery"] body main a:not(.btn):not(.nav-donate){color:#326f8d!important}
        html[data-op-style="gallery"] body .btn,html[data-op-style="gallery"] body .btn-red,html[data-op-style="gallery"] body .nav-donate{background:#3f86b5!important;border-color:#3f86b5!important;color:#fff!important}
      ` : ""}
    `;
  };
  const renderChoices=(selector,items,key,isPalette=false)=>{
    const target=$(selector); target.replaceChildren();
    items.forEach(([value,en,es,swatch,descriptionEn,descriptionEs])=>{
      const button=document.createElement("button");button.type="button";button.className=isPalette?"op-palette":"op-chip";
      button.setAttribute("aria-pressed",String(prefs[key]===value));
      if(isPalette){const dot=document.createElement("span");dot.className="op-swatch";dot.style.setProperty("--swatch",swatch);dot.setAttribute("aria-hidden","true");button.append(dot)}
      const copyWrap=document.createElement("span");copyWrap.className="op-choice-copy";const label=document.createElement("strong");label.textContent=language()==="en"?en:es;copyWrap.append(label);if(!isPalette){const detail=document.createElement("small");detail.textContent=language()==="en"?descriptionEn:descriptionEs;copyWrap.append(detail)}button.append(copyWrap);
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
    $(".op-close").setAttribute("aria-label",copy("close"));
    mood.options[0].textContent=language()==="en"?"Forest Mist Whispers · Calm":"Forest Mist Whispers · Calma";
    mood.options[1].textContent=language()==="en"?"Latin Lovers · Rhythm":"Latin Lovers · Ritmo";
    mood.options[2].textContent="Smooth Like Jazz · Jazz";
    mood.options[3].textContent=language()==="en"?"Spanish Heart · Guitar":"Spanish Heart · Guitarra";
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
