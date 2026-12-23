/* OPEN PLAY — shared responsive navigation, consistent headers and return-to-top control */
(()=>{
 const commonGroups=`
  <a class="nav-home" href="index.html" data-en="Home">Inicio</a>
  <details class="nav-group nav-group-explore"><summary data-en="Explore">Explorar</summary><div class="nav-menu">
   <a href="explorar.html" data-en="Explore catalogue">Explorar catálogo</a>
   <a href="descubrir.html" data-en="Discover by topic">Descubrir por temas</a>
   <a href="culture-challenge.html" data-en="Knowledge challenge">Pon a prueba tu conocimiento</a>
   <a href="index.html#personaje-destacado" data-en="Featured">Destacado</a>
  </div></details>
  <details class="nav-group nav-group-arts"><summary data-en="Art & media">Arte y medios</summary><div class="nav-menu">
   <a href="art.html" data-en="Art & culture">Arte y cultura</a><a href="photography.html" data-en="Photography">Fotografía</a>
   <a href="cinema.html" data-en="Film & video">Cine y audiovisual</a><a href="music.html" data-en="Music">Música</a>
   <a href="literature.html" data-en="Literature">Literatura</a><a href="media.html#anime" data-en="Comics & anime">Cómic y anime</a>
  </div></details>
  <details class="nav-group nav-group-design"><summary data-en="Design & innovation">Diseño e innovación</summary><div class="nav-menu">
   <a href="design.html" data-en="Design">Diseño general</a><a href="design.html#diseno-grafico" data-en="Graphic design">Diseño gráfico</a>
   <a href="design.html#diseno-ambientes" data-en="Interiors">Interiores y ambientes</a><a href="design.html#arquitectura" data-en="Architecture">Arquitectura</a>
   <a href="science.html" data-en="Technology & science">Tecnología y ciencia</a><a href="technology.html" data-en="Technology & digital history">Tecnología e historia digital</a>
  </div></details>
  <details class="nav-group nav-group-ideas"><summary data-en="History & knowledge">Historia y conocimiento</summary><div class="nav-menu">
   <a href="history.html" data-en="World history">Historia universal</a><a href="literature.html" data-en="Literature">Literatura</a>
   <a href="science.html" data-en="Science & learning">Ciencia y aprendizaje</a><a href="technology.html" data-en="Digital era & technology history">Era digital e historia tecnológica</a><a href="sports.html" data-en="Sports">Deportes</a>
  </div></details>
  <a href="index.html#comunidad" data-en="Community">Comunidad</a>
  <a class="nav-donate" href="https://paypal.me/OpenPlayCulture" target="_blank" rel="noopener noreferrer" data-en="Support OPEN PLAY">Apoya a OPEN PLAY ↗</a>`;
 const style=document.createElement("style");
 style.id="op-shared-header-runtime";
 style.textContent=`
  header.op-injected-nav{display:flex!important;flex-flow:row wrap!important;align-items:center!important;align-content:center!important;gap:10px 16px!important;height:auto!important;min-height:76px!important;padding:12px clamp(16px,4vw,64px)!important;box-sizing:border-box!important;overflow:visible!important;position:sticky!important;top:0!important;z-index:10010!important;background:#0b1522f5!important;border-bottom:1px solid #355675!important;backdrop-filter:none!important}
  header.op-injected-nav>.language-switch,header.op-injected-nav>.sports-hub-lang,header.op-injected-nav>.sports-challenge-lang,header.op-injected-nav>.challenge-lang{order:5!important;justify-self:end!important}
  header.op-injected-nav>.brand{order:1!important;display:inline-flex!important;flex:0 0 auto!important;white-space:nowrap!important;margin:0!important;font:700 25px 'Space Grotesk',sans-serif!important}
  header.op-injected-nav>.mobile-nav-toggle{order:2!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;min-height:44px!important;padding:9px 13px!important;border:1px solid #456987!important;border-radius:7px!important;background:#172c42!important;color:#f1f6fc!important;font:700 12px Manrope,sans-serif!important;cursor:pointer}
  header.op-injected-nav>.main-nav{order:6!important;display:flex!important;flex:1 0 100%!important;flex-flow:row wrap!important;align-items:center!important;gap:5px clamp(12px,1.5vw,22px)!important;width:100%!important;min-width:0!important;margin:0!important;padding:6px 0 0!important;overflow:visible!important}
  header.op-injected-nav .main-nav>a,header.op-injected-nav .main-nav>.nav-group>summary{display:flex!important;align-items:center!important;min-height:40px!important;padding:8px 0!important;color:#eaf3fb!important;font:600 12px Manrope,sans-serif!important;white-space:nowrap!important;background:transparent!important;border:0!important}
  header.op-injected-nav .main-nav>.nav-group{position:relative!important;display:block!important;flex:0 0 auto!important;width:auto!important;border:0!important;padding:0!important}
  header.op-injected-nav .main-nav .nav-group>summary{cursor:pointer!important}
  header.op-injected-nav .main-nav .nav-menu{display:none!important;position:absolute!important;top:100%!important;left:0!important;z-index:10030!important;flex-flow:row nowrap!important;gap:8px!important;width:max-content!important;max-width:min(90vw,1050px)!important;max-height:60vh!important;overflow-x:auto!important;overflow-y:hidden!important;padding:12px!important;background:#101d2a!important;border:1px solid #355675!important;border-radius:9px!important;box-shadow:0 16px 38px #000b!important}
  header.op-injected-nav .main-nav .nav-group[open]>.nav-menu{display:flex!important}
  header.op-injected-nav .main-nav .nav-menu>a{display:flex!important;flex:0 0 auto!important;width:auto!important;min-width:145px!important;max-width:240px!important;min-height:44px!important;align-items:center!important;padding:10px 13px!important;color:#eaf3fb!important;white-space:normal!important;border:1px solid #355675!important;border-radius:8px!important;background:#13263a!important}
  header.op-injected-nav .main-nav .nav-donate{padding:8px 13px!important;border-radius:5px!important;background:linear-gradient(135deg,#8fc5ed,#5f9bc7)!important;color:#102235!important;border:1px solid #b9dcf5!important;box-shadow:0 5px 16px #0003!important}
  @media(min-width:1001px){header.op-injected-nav>.mobile-nav-toggle{display:none!important}}
  @media(min-width:761px) and (max-width:1000px){
   header.op-injected-nav{display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;grid-template-rows:auto auto!important;gap:9px 14px!important}
   header.op-injected-nav>.brand{grid-column:1!important;grid-row:1!important}
   header.op-injected-nav>.mobile-nav-toggle{grid-column:2!important;grid-row:1!important}
   header.op-injected-nav>.main-nav{grid-column:1/-1!important;grid-row:2!important;display:none!important;flex-flow:column nowrap!important;align-items:stretch!important;gap:5px!important;max-height:min(68svh,560px)!important;overflow-y:auto!important;overflow-x:hidden!important;padding:8px!important;border:1px solid #355675!important;border-radius:10px!important;background:#0d1d2e!important}
   header.op-injected-nav>.main-nav.is-mobile-open{display:flex!important}
   header.op-injected-nav .main-nav>.nav-group{width:100%!important;border-top:1px solid #355675!important;padding-top:5px!important}
   header.op-injected-nav .main-nav>.nav-group>summary,header.op-injected-nav .main-nav>a{width:100%!important;min-height:44px!important;padding:11px 12px!important;border-radius:7px!important;background:#172c42!important}
   header.op-injected-nav .main-nav .nav-menu,header.op-injected-nav .main-nav .nav-group[open]>.nav-menu{position:static!important;display:none!important;flex-flow:column nowrap!important;align-items:stretch!important;width:100%!important;max-width:100%!important;min-width:0!important;max-height:42svh!important;overflow-x:hidden!important;overflow-y:auto!important;margin:6px 0 8px!important;padding:8px!important;grid-template-columns:1fr!important;box-shadow:none!important}
   header.op-injected-nav .main-nav .nav-group[open]>.nav-menu{display:flex!important}
   header.op-injected-nav .main-nav .nav-menu>a{flex:1 1 auto!important;width:100%!important;min-width:0!important;max-width:100%!important;white-space:normal!important;overflow-wrap:anywhere!important}
  }
  @media(max-width:760px){
   header.op-injected-nav{gap:9px!important;padding:12px 16px!important}
   header.op-injected-nav>.brand{font-size:22px!important}
   header.op-injected-nav>.main-nav{display:none!important;flex:0 0 100%!important;flex-flow:column nowrap!important;align-items:stretch!important;max-height:min(68svh,560px)!important;overflow-y:auto!important;padding:8px!important;border:1px solid #355675!important;border-radius:10px!important;background:#0d1d2e!important}
   header.op-injected-nav>.main-nav.is-mobile-open{display:flex!important}
   header.op-injected-nav .main-nav>.nav-group{width:100%!important;border-top:1px solid #355675!important;padding-top:5px!important}
   header.op-injected-nav .main-nav>.nav-group>summary,header.op-injected-nav .main-nav>a{width:100%!important;min-height:44px!important;padding:11px 12px!important;border-radius:7px!important;background:#172c42!important}
   header.op-injected-nav .main-nav .nav-menu,header.op-injected-nav .main-nav .nav-group[open]>.nav-menu{position:static!important;display:none!important;flex-flow:column nowrap!important;width:100%!important;max-width:100%!important;max-height:44svh!important;overflow:auto!important;margin:5px 0!important;padding:6px!important;grid-template-columns:1fr!important;box-shadow:none!important}
   header.op-injected-nav .main-nav .nav-group[open]>.nav-menu{display:flex!important}
   header.op-injected-nav .main-nav .nav-menu{box-sizing:border-box!important;width:100%!important;min-width:0!important;max-width:100%!important;align-items:stretch!important;overflow-x:hidden!important;overflow-y:auto!important}
   header.op-injected-nav .main-nav .nav-menu>a{box-sizing:border-box!important;display:flex!important;flex:1 1 auto!important;width:100%!important;min-width:0!important;max-width:100%!important;white-space:normal!important;overflow-wrap:anywhere!important;word-break:normal!important;justify-content:flex-start!important}
  }
  @media(min-width:1001px){
   header.topbar .main-nav .nav-group[open]>.nav-menu,header.editorial-top .main-nav .nav-group[open]>.nav-menu{display:flex!important;flex-flow:row nowrap!important;align-items:stretch!important;gap:8px!important;overflow-x:auto!important;overflow-y:hidden!important;grid-template-columns:none!important}
   header.topbar .main-nav .nav-group[open]>.nav-menu>a,header.editorial-top .main-nav .nav-group[open]>.nav-menu>a{display:flex!important;flex:0 0 auto!important;width:auto!important;min-width:145px!important;max-width:240px!important;min-height:44px!important;align-items:center!important;white-space:normal!important}
  }
   @media(min-width:1001px){
    header.op-injected-nav .main-nav>.nav-group{position:relative!important;overflow:visible!important}
    header.op-injected-nav .main-nav .nav-group>.nav-menu{
     position:absolute!important;top:calc(100% + 2px)!important;left:0!important;right:auto!important;
     display:none!important;flex-flow:column nowrap!important;align-items:stretch!important;
     width:max-content!important;min-width:230px!important;max-width:min(90vw,1050px)!important;
     max-height:70vh!important;overflow-x:hidden!important;overflow-y:auto!important;
     margin:0!important;padding:8px!important;gap:3px!important;white-space:normal!important;
     box-sizing:border-box!important;z-index:10040!important;border-radius:0 0 10px 10px!important;
     background:#101d2a!important;border:1px solid #355675!important;
     box-shadow:0 16px 30px #0008!important;
    }
    header.op-injected-nav .main-nav .nav-group[open]>.nav-menu{display:flex!important}
    header.op-injected-nav .main-nav .nav-group>.nav-menu>a{
     display:flex!important;flex:0 0 auto!important;width:auto!important;min-width:210px!important;max-width:100%!important;
     min-height:44px!important;align-items:center!important;white-space:normal!important;padding:10px 13px!important;
     color:#eaf3fb!important;border:1px solid #355675!important;border-radius:8px!important;background:#13263a!important;
     text-decoration:none!important;font:600 12px Manrope,Arial,sans-serif!important;
    }
   }
  .op-back-to-top{position:fixed!important;left:22px!important;right:auto!important;bottom:22px!important;top:auto!important;z-index:10020!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;min-height:46px!important;padding:0 17px!important;border:1px solid #8fc5ed!important;border-radius:999px!important;background:linear-gradient(135deg,#1b4565,#102b43)!important;color:#f4f9ff!important;box-shadow:0 8px 26px #0008!important;font:700 12px/1 Manrope,Arial,sans-serif!important;cursor:pointer!important}
  .op-back-to-top[hidden]{display:none!important}
  @media(max-width:760px){.op-back-to-top{left:12px!important;right:auto!important;bottom:12px!important;min-height:44px!important;padding:0 14px!important;font-size:11px!important}}

  /* Unified editorial banners: bring thematic and discovery pages in line with Literature. */
  main>.thematic-page-intro,
  main>.explore-directory-intro,
  main>.sports-hub-hero,
  main>.challenge-hero{
   position:relative!important;isolation:isolate!important;display:grid!important;
   grid-template-columns:minmax(0,1.05fr) minmax(260px,.95fr)!important;
   align-items:center!important;min-height:570px!important;
   padding:70px clamp(22px,8vw,130px)!important;overflow:hidden!important;
   background:radial-gradient(ellipse at 78% 48%,rgba(85,133,169,.34),transparent 43%),linear-gradient(130deg,#0d1b2b,#142c42 70%,#0b1929)!important;
   border-bottom:1px solid #355675!important;box-sizing:border-box!important;
  }
  main>.thematic-page-intro:after,
  main>.explore-directory-intro:after,
  main>.sports-hub-hero:after,
  main>.challenge-hero:after{
   content:""!important;position:absolute!important;z-index:0!important;pointer-events:none!important;
   right:2%!important;top:4%!important;width:min(48%,700px)!important;height:92%!important;
   opacity:.62!important;
   background:linear-gradient(90deg,#0d1b2b 0%,rgba(13,27,43,.12) 42%,rgba(13,27,43,0) 100%),url("images/openplay/hero-culture-blue.svg") center right/contain no-repeat!important;
  }
  main>.thematic-page-intro>.thematic-page-intro-inner,
  main>.explore-directory-intro>div,
  main>.sports-hub-hero>.sports-hub-hero-inner,
  main>.challenge-hero>*:not(.op-banner-emblem){
   position:relative!important;z-index:2!important;width:100%!important;max-width:760px!important;
   margin:0!important;min-width:0!important;
  }
  main>.challenge-hero>*{grid-column:1!important;}
  /* Give the knowledge challenge the same full-width editorial canvas as the other hero banners. */
  main>.challenge-hero{width:100vw!important;max-width:none!important;margin-left:calc(50% - 50vw)!important;margin-right:calc(50% - 50vw)!important;margin-bottom:36px!important;}
  main>.challenge-hero{min-height:570px!important;}
  main>.challenge-hero:after{right:2%!important;width:min(48%,700px)!important;}
  @media(max-width:760px){main>.challenge-hero{min-height:500px!important;margin-bottom:30px!important;}}
  main>.thematic-page-intro .explore-back-link,
  main>.explore-directory-intro .explore-back-link{
   display:inline-flex!important;margin:0 0 22px!important;color:#cbd8e4!important;
  }
  main>.thematic-page-intro .eyebrow,
  main>.explore-directory-intro .eyebrow,
  main>.sports-hub-hero .sports-hub-kicker,
  main>.challenge-hero .challenge-kicker{
   color:#8fc5ed!important;font:600 10px/1.5 "Space Grotesk",sans-serif!important;
   letter-spacing:.2em!important;
  }
  main>.thematic-page-intro h1,
  main>.explore-directory-intro h1,
  main>.sports-hub-hero h1,
  main>.challenge-hero h1{
   max-width:850px!important;margin:18px 0 20px!important;
   color:#f2f7fc!important;font:700 clamp(48px,6.4vw,82px)/.96 "Space Grotesk",sans-serif!important;
   letter-spacing:-.065em!important;
  }
  main>.thematic-page-intro p:last-child,
  main>.explore-directory-intro>div>p:last-child,
  main>.sports-hub-hero .sports-hub-hero-inner>p:not(.sports-hub-kicker),
  main>.challenge-hero>p:last-child{
   max-width:640px!important;color:#c8d8e5!important;font-size:15px!important;line-height:1.9!important;
  }
  @media(max-width:760px){
   main>.thematic-page-intro,main>.explore-directory-intro,
   main>.sports-hub-hero,main>.challenge-hero{
    grid-template-columns:minmax(0,1fr)!important;min-height:500px!important;
    padding:48px 22px 190px!important;
   }
   main>.thematic-page-intro:after,main>.explore-directory-intro:after,
   main>.sports-hub-hero:after,main>.challenge-hero:after{
    top:auto!important;bottom:-8%!important;right:-9%!important;width:92%!important;height:235px!important;
    opacity:.34!important;background-position:center right!important;
   }
   main>.thematic-page-intro h1,main>.explore-directory-intro h1,
   main>.sports-hub-hero h1,main>.challenge-hero h1{
    font-size:clamp(42px,11vw,62px)!important;letter-spacing:-.055em!important;
   }
   main>.thematic-page-intro p:last-child,
   main>.explore-directory-intro>div>p:last-child,
   main>.sports-hub-hero .sports-hub-hero-inner>p:not(.sports-hub-kicker),
   main>.challenge-hero>p:last-child{font-size:14px!important;line-height:1.75!important}
  }
  @media(prefers-reduced-motion:reduce){
   main>.thematic-page-intro,main>.explore-directory-intro{scroll-behavior:auto!important}
  }
   /* Category-specific editorial emblems for banners without their own artwork. */
  .op-banner-with-emblem{position:relative!important;isolation:isolate!important}
  .op-banner-emblem{position:absolute!important;z-index:1!important;right:6%!important;top:50%!important;transform:translateY(-50%)!important;
   width:min(36%,420px)!important;min-width:220px!important;aspect-ratio:1!important;display:grid!important;place-items:center!important;
   pointer-events:none!important;opacity:.96!important}
  .op-banner-emblem:before{content:""!important;position:absolute!important;inset:7%!important;border:1px solid rgba(160,205,235,.34)!important;border-radius:50%!important;
   box-shadow:0 0 0 22px rgba(143,197,237,.035),0 0 70px rgba(143,197,237,.16)!important}
  .op-banner-emblem:after{content:""!important;position:absolute!important;inset:0!important;border:1px solid rgba(160,205,235,.14)!important;
   border-radius:50%!important;transform:rotate(-24deg) scale(.82,1.08)!important}
  .op-banner-emblem-core{position:relative!important;width:70%!important;aspect-ratio:1!important;display:grid!important;place-items:center!important;
   border:1px solid rgba(178,216,241,.38)!important;border-radius:28%!important;
   background:radial-gradient(circle at 35% 28%,rgba(113,164,198,.36),rgba(16,39,59,.88) 68%)!important;
   box-shadow:0 24px 55px rgba(0,0,0,.28),inset 0 0 36px rgba(143,197,237,.12)!important;transform:rotate(-7deg)!important}
  .op-banner-emblem svg{width:58%!important;height:58%!important;overflow:visible!important;fill:none!important;stroke:#b9d9ee!important;
   stroke-width:4!important;stroke-linecap:round!important;stroke-linejoin:round!important;filter:drop-shadow(0 5px 12px rgba(0,0,0,.35))!important}
  .op-banner-emblem .op-emblem-detail{stroke:#79b8df!important;stroke-width:3!important}
  main>.sports-challenge-hero,main>.archive-hero{position:relative!important;isolation:isolate!important;overflow:hidden!important}
  main>.sports-challenge-hero>*:not(.op-banner-emblem),main>.archive-hero .archive-panel,main>.archive-hero .sports-language-tools{position:relative!important;z-index:2!important}
  @media(max-width:760px){
   .op-banner-emblem{top:auto!important;right:2%!important;bottom:0!important;transform:none!important;width:48%!important;min-width:155px!important;max-width:260px!important;opacity:.58!important}
   .op-banner-emblem-core{width:66%!important}
  }
`;
 document.head.appendChild(style);

 /* OPEN PLAY navigation correction: dropdowns follow the Sports reference consistently. */
 const navFix=document.createElement("style");
 navFix.id="op-navigation-dropdown-fix";
 navFix.textContent=`
  header.op-injected-nav,header.op-injected-nav .main-nav{overflow:visible!important}
  header.op-injected-nav .main-nav>.nav-group{position:relative!important;overflow:visible!important}
  header.op-injected-nav .main-nav>.nav-group>summary{list-style:none!important;cursor:pointer!important}
  header.op-injected-nav .main-nav>.nav-group>summary::-webkit-details-marker{display:none!important}
  header.op-injected-nav .main-nav>.nav-group>summary:after{content:"⌄";margin-left:7px;font-size:11px;opacity:.8}
  @media(min-width:1001px){
   header.op-injected-nav .main-nav>.nav-group>.nav-menu{
    position:absolute!important;top:100%!important;left:0!important;right:auto!important;
    display:none!important;flex-direction:column!important;align-items:stretch!important;
    width:max-content!important;min-width:245px!important;max-width:min(340px,90vw)!important;
    max-height:min(65vh,520px)!important;overflow-x:hidden!important;overflow-y:auto!important;
    gap:4px!important;margin:0!important;padding:9px!important;box-sizing:border-box!important;
    background:#101d2a!important;border:1px solid #456987!important;border-radius:0 0 10px 10px!important;
    box-shadow:0 16px 34px #000b!important;z-index:10050!important
   }
   header.op-injected-nav .main-nav>.nav-group[open]>.nav-menu{display:flex!important}
   header.op-injected-nav .main-nav>.nav-group>.nav-menu>a{
    display:flex!important;flex:0 0 auto!important;width:100%!important;min-width:0!important;max-width:none!important;
    min-height:42px!important;padding:10px 13px!important;box-sizing:border-box!important;
    white-space:normal!important;overflow-wrap:anywhere!important;background:#13263a!important;
    border:1px solid #355675!important;border-radius:7px!important;color:#eaf3fb!important
   }
  }
  @media(max-width:1000px){
   header.op-injected-nav .main-nav>.nav-group>.nav-menu,
   header.op-injected-nav .main-nav>.nav-group[open]>.nav-menu{
    position:static!important;display:none!important;flex-direction:column!important;align-items:stretch!important;
    width:100%!important;min-width:0!important;max-width:100%!important;max-height:min(44svh,360px)!important;
    overflow-x:hidden!important;overflow-y:auto!important;box-sizing:border-box!important;
    margin:5px 0 8px!important;padding:7px!important;gap:4px!important;
    background:#10243a!important;border:1px solid #456987!important;border-radius:8px!important;
    box-shadow:none!important
   }
   header.op-injected-nav .main-nav>.nav-group[open]>.nav-menu{display:flex!important}
   header.op-injected-nav .main-nav>.nav-group>.nav-menu>a{
    display:flex!important;flex:0 0 auto!important;width:100%!important;min-width:0!important;max-width:100%!important;
    min-height:42px!important;padding:10px 12px!important;box-sizing:border-box!important;
    white-space:normal!important;overflow-wrap:anywhere!important;background:#13263a!important;
    border:1px solid #355675!important;border-radius:7px!important;color:#eaf3fb!important
   }
  }
 `;
 navFix.textContent += `
  /* Highest-priority dropdown rules: override legacy horizontal/full-width menu rules. */
  @media(min-width:761px){
   html body header.op-injected-nav.topbar .main-nav>details.nav-group{
    position:relative!important;overflow:visible!important
   }
   html body header.op-injected-nav.topbar .main-nav>details.nav-group>div.nav-menu{
    position:absolute!important;top:100%!important;left:0!important;right:auto!important;
    display:none!important;flex-direction:column!important;flex-wrap:nowrap!important;
    align-items:stretch!important;justify-content:flex-start!important;
    width:max-content!important;min-width:230px!important;max-width:min(340px,90vw)!important;
    max-height:min(65vh,520px)!important;overflow-x:hidden!important;overflow-y:auto!important;
    white-space:normal!important;gap:4px!important;margin:0!important;padding:9px!important;
    box-sizing:border-box!important;background:#101d2a!important;
    border:1px solid #456987!important;border-radius:0 0 10px 10px!important;
    box-shadow:0 16px 34px #000b!important;z-index:10060!important
   }
   html body header.op-injected-nav.topbar .main-nav>details.nav-group[open]>div.nav-menu{
    display:flex!important;visibility:visible!important;opacity:1!important;pointer-events:auto!important
   }
   html body header.op-injected-nav.topbar .main-nav>details.nav-group>div.nav-menu>a{
    display:flex!important;flex:0 0 auto!important;width:100%!important;min-width:0!important;
    max-width:none!important;min-height:42px!important;padding:10px 13px!important;
    box-sizing:border-box!important;white-space:normal!important;overflow-wrap:anywhere!important;
    color:#eaf3fb!important;background:#13263a!important;border:1px solid #355675!important;
    border-radius:7px!important
   }
  }
 `;
 document.head.appendChild(navFix);


 // Add one distinctive, decorative subject emblem to every editorial banner
 // that does not already contain its own custom illustration (e.g. Literature).
 const emblemArt={
  camera:'<rect x="34" y="62" width="152" height="104" rx="13"/><path d="M68 62l12-20h60l12 20"/><circle cx="110" cy="114" r="31"/><circle class="op-emblem-detail" cx="110" cy="114" r="17"/><path class="op-emblem-detail" d="M158 83h12"/>',
  palette:'<path d="M110 34c-43 0-77 31-77 70 0 39 31 70 70 70h13c12 0 20-9 20-20 0-7-4-13-9-17-5-4-8-9-8-15 0-10 8-18 18-18h18c24 0 42-18 42-41 0-17-12-32-29-40-19-9-40-13-58-13z"/><circle class="op-emblem-detail" cx="72" cy="91" r="7"/><circle class="op-emblem-detail" cx="98" cy="68" r="7"/><circle class="op-emblem-detail" cx="132" cy="68" r="7"/><circle class="op-emblem-detail" cx="158" cy="91" r="7"/>',
  film:'<path d="M38 55h144v111H38z"/><path d="M38 55l18-25h144l-18 25M38 55l18 30h144l-18-30"/><path class="op-emblem-detail" d="M72 30l17 25M119 30l17 25M166 30l17 25M72 85v81M148 85v81"/>',
  music:'<path d="M93 145V54l78-17v91"/><path d="M93 145c0 13-12 23-27 23s-25-7-25-18 11-20 25-23 27-1 27 7z"/><path d="M171 128c0 13-12 23-27 23s-25-7-25-18 11-20 25-23 27-1 27 7z"/><path class="op-emblem-detail" d="M93 72l78-17"/>',
  design:'<path d="M50 164L147 37l37 37-127 97z"/><path d="M50 164l-8 22 22-8"/><path class="op-emblem-detail" d="M147 37l37 37M67 147l37 17M83 126l37 17M99 105l37 17"/>',
  atom:'<circle cx="110" cy="110" r="9"/><ellipse cx="110" cy="110" rx="77" ry="29"/><ellipse cx="110" cy="110" rx="77" ry="29" transform="rotate(60 110 110)"/><ellipse cx="110" cy="110" rx="77" ry="29" transform="rotate(120 110 110)"/><circle class="op-emblem-detail" cx="184" cy="110" r="6"/>',
  history:'<path d="M36 78l74-42 74 42z"/><path d="M46 88h128M52 159h116M42 178h136"/><path d="M60 91v66M93 91v66M127 91v66M160 91v66"/><path class="op-emblem-detail" d="M110 36v-16M99 20h22"/>',
  ball:'<circle cx="110" cy="110" r="76"/><path d="M110 75l31 22-12 37H91l-12-37z"/><path class="op-emblem-detail" d="M110 34v41M178 82l-37 15M151 174l-22-40M69 174l22-40M42 82l37 15M34 110h45M141 97l37-15M91 134l-22 40"/>',
  bulb:'<path d="M74 100c0-22 16-40 36-40s36 18 36 40c0 15-8 24-17 35-5 6-7 12-7 19H98c0-7-2-13-7-19-9-11-17-20-17-35z"/><path d="M96 166h28M100 180h20"/><path class="op-emblem-detail" d="M110 22v18M45 49l14 14M175 49l-14 14M28 108h20M172 108h20"/>',
  speech:'<path d="M38 53h112v77H91l-30 24v-24H38z"/><path d="M101 94h81v56h-19v20l-25-20h-37"/><path class="op-emblem-detail" d="M60 80h67M60 101h49M121 116h42M121 135h25"/>',
  compass:'<circle cx="110" cy="110" r="76"/><circle class="op-emblem-detail" cx="110" cy="110" r="57"/><path d="M139 79l-18 49-49 18 18-49z"/><path class="op-emblem-detail" d="M110 22v17M110 181v17M22 110h17M181 110h17"/>'
 };
 const emblemRules=[
  [/photograph|camera|foto|c[aá]mara/,"camera"],
  [/cinema|film|cine|audiovisual/,"film"],
  [/music|m[uú]sica/,"music"],
  [/art\.html|arte|art and culture/,"palette"],
  [/design|dise[nñ]o|arquitectura|interior/,"design"],
  [/science|ciencia|technology|tecnolog[ií]a/,"atom"],
  [/history|historia|archive|archivo/,"history"],
  [/sport|deport|soccer|basket|football|tennis|boxing|formula|ufc/,"ball"],
  [/challenge|knowledge|conocimiento|reto|trivia/,"bulb"],
  [/media|comic|c[oó]mic|anime/,"speech"],
  [/explor|discover|descubr|catalog|cat[aá]logo/,"compass"]
 ];
 const bannerSelector="main>.thematic-page-intro,main>.explore-directory-intro,main>.sports-hub-hero,main>.challenge-hero,main>.sports-challenge-hero,main>.archive-hero,main>.soccer-hero:not(.lit-hero)";
 document.querySelectorAll(bannerSelector).forEach(hero=>{
  if(hero.querySelector(".op-banner-emblem,.lit-hero-art,.soccer-hero-art,.sports-hero-art,.cinema-hero-art,.archive-hero-art"))return;
  const heading=hero.querySelector("h1");
  const context=(location.pathname+" "+(heading?heading.textContent:"")+" "+(hero.querySelector(".eyebrow,.soccer-kicker,.sports-hub-kicker,.challenge-kicker,.sports-challenge-kicker")?.textContent||"")).toLowerCase();
  const match=emblemRules.find(([pattern])=>pattern.test(context));
  const icon=match?match[1]:"compass";
  const emblem=document.createElement("div");
  emblem.className="op-banner-emblem";
  emblem.setAttribute("aria-hidden","true");
  emblem.innerHTML='<div class="op-banner-emblem-core"><svg viewBox="0 0 220 220" focusable="false">'+emblemArt[icon]+'</svg></div>';
  hero.classList.add("op-banner-with-emblem");
  hero.appendChild(emblem);
 });
 const headers=[...document.querySelectorAll("header.topbar,header.editorial-top,header.soccer-header,header.sports-hub-header,header.sports-challenge-header,header.challenge-header")];
 headers.forEach((header,index)=>{
  let nav=header.querySelector(".main-nav");
  const brand=header.querySelector(".brand,.soccer-brand,.sports-hub-brand,.sports-challenge-brand,.challenge-brand");
  if(brand)brand.classList.add("brand");
  // On every internal page, the OPEN PLAY wordmark is a reliable route back to the homepage.
  if(brand && !document.body.hasAttribute("data-op-home")) brand.setAttribute("href","index.html");
  if(!nav){
   nav=header.querySelector("nav");
   if(nav){nav.classList.add("main-nav");nav.classList.add("op-generated-nav");}
   else{
    nav=document.createElement("nav");nav.className="main-nav op-generated-nav";nav.setAttribute("aria-label","Navegación principal");
    const back=header.querySelector(".soccer-return,.editorial-back,.sports-challenge-header>a:not(.brand):not(.sports-challenge-brand),.challenge-header>a:not(.brand):not(.challenge-brand)");
    if(back){back.classList.add("nav-home");nav.appendChild(back);}
    if(brand)brand.insertAdjacentElement("afterend",nav);else header.appendChild(nav);
   }
   nav.insertAdjacentHTML("beforeend",commonGroups);
  }
  // Mark every shared header, including pages that already contained a nav element.
  // The mobile submenu layout depends on this class being present on all pages.
  header.classList.add("op-injected-nav");
  nav.classList.add("main-nav","op-generated-nav");
  if(!nav.id)nav.id="op-main-nav-"+index;
  // Keep the exact same primary navigation on every page, including pages with legacy menus.
  nav.innerHTML=commonGroups;
  if(!header.querySelector(".mobile-nav-toggle")){
   const button=document.createElement("button");button.type="button";button.className="mobile-nav-toggle";
   button.setAttribute("aria-controls",nav.id);button.setAttribute("aria-expanded","false");
   button.innerHTML='<span class="menu-glyph" aria-hidden="true">☰</span><span>Menú</span>';
   if(brand)brand.insertAdjacentElement("afterend",button);else header.insertBefore(button,nav);
  }
  const button=header.querySelector(".mobile-nav-toggle");
  // Reliable delegated dropdown control: independent of the mobile toggle setup.
  if(!nav.dataset.opDropdownBound){
   nav.dataset.opDropdownBound="true";
   nav.addEventListener("click",event=>{
    const summary=event.target.closest("details.nav-group > summary");
    if(!summary || !nav.contains(summary))return;
    event.preventDefault();
    const group=summary.parentElement;
    const shouldOpen=!group.open;
    nav.querySelectorAll("details.nav-group").forEach(item=>{item.open=false;});
    group.open=shouldOpen;
   });
  }
  const close=()=>{nav.classList.remove("is-mobile-open");button.setAttribute("aria-expanded","false");const glyph=button.querySelector(".menu-glyph");if(glyph)glyph.textContent="☰";};
  if(!button.dataset.opBound){
   button.dataset.opBound="true";
   button.addEventListener("click",()=>{
    const open=button.getAttribute("aria-expanded")!=="true";
    nav.classList.toggle("is-mobile-open",open);button.setAttribute("aria-expanded",String(open));
    const glyph=button.querySelector(".menu-glyph");if(glyph)glyph.textContent=open?"×":"☰";
   });
   const updateSubmenu=group=>{
    const panel=group.__opMenuPanel || group.querySelector(":scope > .nav-menu");
    if(!panel)return;
    group.__opMenuPanel=panel;
    // Keep each submenu inside its own details group. Desktop CSS positions
    // it directly below the corresponding navigation label.
    panel.classList.remove("op-submenu-panel");
    panel.style.removeProperty("--op-submenu-top");
    panel.style.removeProperty("--op-submenu-left");
   };
    nav.querySelectorAll("details.nav-group").forEach(group=>group.addEventListener("toggle",()=>{
     if(group.open)nav.querySelectorAll("details.nav-group").forEach(other=>{if(other!==group)other.open=false;});
     updateSubmenu(group);
     if(group.open)nav.querySelectorAll("details.nav-group").forEach(other=>{if(other!==group)updateSubmenu(other);});
    }));
   nav.addEventListener("click",event=>{if(event.target.closest("a")&&window.matchMedia("(max-width:1000px)").matches)close();});
   document.addEventListener("keydown",event=>{if(event.key==="Escape"){close();nav.querySelectorAll("details[open]").forEach(d=>d.open=false);}});
   document.addEventListener("click",event=>{const openPanel=document.querySelector(".op-submenu-panel");if(!header.contains(event.target)&&!(openPanel&&openPanel.contains(event.target))){nav.querySelectorAll("details[open]").forEach(d=>d.open=false);}});
   window.addEventListener("resize",()=>{nav.querySelectorAll("details.nav-group").forEach(updateSubmenu);if(!window.matchMedia("(max-width:1000px)").matches)close();},{passive:true});
  }
 });

 // Move the existing accessibility and privacy controls into the shared main menu.
 // Their original handlers and preference panels remain intact.
 const attachMenuUtilities=()=>{
  const nav=document.querySelector("header.op-injected-nav .main-nav");
  if(!nav)return;
  const accessibility=document.querySelector(".accessibility-tools");
  if(accessibility && !accessibility.closest(".main-nav")){
   accessibility.classList.add("op-nav-accessibility");
   nav.appendChild(accessibility);
  }
  const privacy=document.querySelector(".op-privacy-manage");
  if(privacy && !privacy.closest(".main-nav")){
   privacy.classList.add("op-nav-privacy");
   nav.appendChild(privacy);
  }
 };
 attachMenuUtilities();
 const menuUtilityObserver=new MutationObserver(attachMenuUtilities);
 menuUtilityObserver.observe(document.body,{childList:true,subtree:true});



 // Floating return-to-top button, available on every page that loads this script.
 if(!document.getElementById("op-back-to-top")){
  const topButton=document.createElement("button");topButton.id="op-back-to-top";topButton.type="button";
  topButton.className="op-back-to-top";topButton.hidden=true;document.body.appendChild(topButton);
  const topLabels={
   es:["↑ Volver arriba","Volver al inicio de la página"],en:["↑ Go to top","Go to top of page"],
   it:["↑ Torna su","Torna all’inizio della pagina"],fr:["↑ Haut de page","Revenir en haut de la page"],
   pt:["↑ Voltar ao topo","Voltar ao início da página"],de:["↑ Nach oben","Zum Seitenanfang"]
  };
  const updateTopLanguage=()=>{const value=(document.documentElement.lang||"es").toLowerCase();const key=value.startsWith("en")?"en":value.startsWith("it")?"it":value.startsWith("fr")?"fr":value.startsWith("pt")?"pt":value.startsWith("de")?"de":"es";topButton.textContent=topLabels[key][0];topButton.setAttribute("aria-label",topLabels[key][1]);};
  updateTopLanguage();
  new MutationObserver(updateTopLanguage).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  const update=()=>{topButton.hidden=window.scrollY<360;};
  window.addEventListener("scroll",update,{passive:true});
  topButton.addEventListener("click",()=>{const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;window.scrollTo({top:0,behavior:reduced?"auto":"smooth"});});
  update();
 }
})();
/* Homepage brand navigation verified for internal-page headers. */


/* OPEN PLAY — shared floating tools on every page using the responsive shell. */
(()=>{
 const floatingStyle=document.createElement("style");
 floatingStyle.id="op-global-floating-style";
 floatingStyle.textContent=`
  /* Keep the two floating controls in a vertical stack, never overlapping. */
  .accessibility-tools{position:fixed!important;right:22px!important;left:auto!important;top:auto!important;bottom:82px!important;z-index:10016!important;max-width:calc(100vw - 24px)!important}
  .accessibility-toggle{display:flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;min-height:46px!important;padding:0 16px!important;border:1px solid #8fc5ed!important;border-radius:999px!important;background:linear-gradient(135deg,#1b4565,#102b43)!important;color:#f4f9ff!important;box-shadow:0 8px 26px #0008!important;font:700 12px Manrope,Arial,sans-serif!important;cursor:pointer!important}
  .accessibility-toggle:hover{background:linear-gradient(135deg,#2b638b,#173b59)!important;border-color:#d1e9fb!important}
  .accessibility-panel{bottom:calc(100% + 10px)!important;right:0!important;z-index:10017!important}
  #op-experience{position:fixed!important;right:22px!important;left:auto!important;top:auto!important;bottom:22px!important;z-index:10015!important;max-width:calc(100vw - 24px)!important;color:#f1f6fc!important;font-family:Manrope,Arial,sans-serif!important}
  #op-experience *{box-sizing:border-box}
  #op-experience .op-launch{display:flex!important;flex-direction:row!important;writing-mode:horizontal-tb!important;transform:none!important;align-items:center!important;justify-content:center!important;gap:9px!important;min-height:46px!important;padding:0 16px!important;border:1px solid #8fc5ed!important;border-radius:999px!important;background:linear-gradient(135deg,#1b4565,#102b43)!important;color:#f4f9ff!important;box-shadow:0 8px 26px #0008!important;font:700 12px Manrope,Arial,sans-serif!important;letter-spacing:.02em!important;cursor:pointer!important}
  #op-experience .op-launch:hover{background:linear-gradient(135deg,#2b638b,#173b59)!important;border-color:#d1e9fb!important}
  #op-experience .op-launch-mark{color:#a8d2f2!important;font-size:16px!important}
  #op-experience .op-panel{position:absolute!important;right:0!important;bottom:calc(100% + 10px)!important;width:min(350px,calc(100vw - 24px))!important;max-height:min(76svh,680px)!important;overflow:auto!important;padding:20px!important;background:#10243a!important;color:#f1f6fc!important;border:1px solid #456987!important;border-radius:14px!important;box-shadow:0 18px 48px #000b!important}
  #op-experience .op-panel[hidden]{display:none!important}
  #op-experience .op-panel-head{display:flex!important;justify-content:space-between!important;align-items:flex-start!important;gap:12px!important;margin-bottom:14px!important}
  #op-experience .op-panel h2{margin:7px 0 0!important;color:#f1f6fc!important;font:700 25px/1.08 'Space Grotesk',Manrope,sans-serif!important}
  #op-experience .op-panel p{color:#cbdbea!important;font-size:12px!important;line-height:1.65!important}
  #op-experience .op-kicker{color:#a8d2f2!important;font-size:9px!important;letter-spacing:.14em!important}
  #op-experience .op-group{padding:14px 0!important;border-top:1px solid #355675!important}
  #op-experience .op-group h3{margin:0 0 11px!important;color:#a8d2f2!important;font:700 11px Manrope,Arial,sans-serif!important;letter-spacing:.1em!important}
  #op-experience .op-chip-grid{display:grid!important;grid-template-columns:1fr 1fr!important;gap:8px!important}
  #op-experience .op-chip,#op-experience .op-action{min-height:40px!important;padding:9px 11px!important;background:#1b3852!important;color:#eaf4fc!important;border:1px solid #456987!important;border-radius:8px!important;font:600 11px Manrope,Arial,sans-serif!important;cursor:pointer!important}
  #op-experience .op-chip[aria-pressed=true],#op-experience .op-chip:hover,#op-experience .op-action:not(.secondary){background:#4f86b8!important;color:#fff!important;border-color:#8fc5ed!important}
  #op-experience .op-action.secondary{background:transparent!important;color:#eaf4fc!important}
  #op-experience .op-actions{display:flex!important;gap:8px!important;flex-wrap:wrap!important}
  #op-experience .op-select{width:100%!important;min-height:42px!important;padding:9px 11px!important;background:#172c42!important;color:#fff!important;border:1px solid #456987!important;border-radius:7px!important}
  #op-experience .op-volume{width:100%!important;accent-color:#8fc5ed!important}
  #op-experience .op-status{color:#a8d2f2!important;min-height:18px!important}
  #op-experience .op-close{min-width:36px!important;min-height:36px!important;background:#172c42!important;color:#fff!important;border:1px solid #456987!important;border-radius:8px!important}
  @media(max-width:760px){.accessibility-tools{right:10px!important;bottom:max(72px,calc(env(safe-area-inset-bottom) + 68px))!important}.accessibility-panel{width:min(360px,calc(100vw - 20px))!important}.accessibility-toggle{min-height:44px!important;padding:0 13px!important;font-size:11px!important}#op-experience{right:10px!important;bottom:max(10px,env(safe-area-inset-bottom))!important}#op-experience .op-launch{min-height:44px!important;padding:0 13px!important;font-size:11px!important}#op-experience .op-panel{max-height:min(72svh,620px)!important}}
  @media(prefers-reduced-motion:reduce){#op-experience *{transition:none!important}}
  /* Utility controls live inside the main navigation, not in the crowded mobile corners. */
  header.op-injected-nav .main-nav>.op-nav-accessibility{position:relative!important;display:inline-flex!important;flex:0 0 auto!important;align-items:center!important;margin:0!important;right:auto!important;left:auto!important;top:auto!important;bottom:auto!important;max-width:100%!important}
  header.op-injected-nav .main-nav>.op-nav-accessibility>.accessibility-toggle{position:static!important;min-height:40px!important;padding:8px 12px!important;border:1px solid #456987!important;border-radius:7px!important;background:#172c42!important;color:#eaf3fb!important;box-shadow:none!important;font:600 12px Manrope,Arial,sans-serif!important;white-space:nowrap!important}
  header.op-injected-nav .main-nav>.op-nav-accessibility>.accessibility-panel{position:absolute!important;top:calc(100% + 8px)!important;right:0!important;left:auto!important;bottom:auto!important;width:min(360px,calc(100vw - 28px))!important;z-index:10060!important}
  header.op-injected-nav .main-nav>.op-nav-privacy{position:static!important;display:inline-flex!important;flex:0 0 auto!important;align-items:center!important;min-height:40px!important;margin:0!important;padding:8px 12px!important;border:1px solid #456987!important;border-radius:7px!important;background:#172c42!important;color:#eaf3fb!important;box-shadow:none!important;font:600 12px Manrope,Arial,sans-serif!important;white-space:nowrap!important}
  header.op-injected-nav .main-nav>.op-nav-privacy:hover{background:#234461!important;filter:none!important}
  @media(max-width:1000px){
   header.op-injected-nav .main-nav>.op-nav-accessibility{display:flex!important;flex-direction:column!important;align-items:stretch!important;width:100%!important;padding-top:5px!important;border-top:1px solid #355675!important}
   header.op-injected-nav .main-nav>.op-nav-accessibility>.accessibility-toggle{width:100%!important;justify-content:flex-start!important;min-height:44px!important}
   header.op-injected-nav .main-nav>.op-nav-accessibility>.accessibility-panel{position:static!important;width:100%!important;max-width:100%!important;max-height:52svh!important;margin-top:7px!important}
   header.op-injected-nav .main-nav>.op-nav-privacy{width:100%!important;justify-content:flex-start!important;min-height:44px!important;margin-top:5px!important}
  }
 `;
 document.head.appendChild(floatingStyle);
 const loadShared=(file,version)=>{
  const found=[...document.scripts].some(script=>script.src && script.src.includes(file));
  if(found)return;
  const script=document.createElement("script");
  script.src=file+"?v="+version;
  script.async=false;
  document.body.appendChild(script);
 };
 const owlCss="op-owl-guide.css?v=20261223-owl-mobilevoice1";
 if(!document.querySelector('link[href*="op-owl-guide.css"]')){const link=document.createElement("link");link.rel="stylesheet";link.href=owlCss;document.head.appendChild(link);}
 loadShared("op-owl-guide.js","20261223-owl-mobilevoice1");
 loadShared("floating-controls.js","20261208-global1");
 loadShared("culture-experience.js","20261209-backup-themeengine1");

 const sharedNavTranslations={
  en:{"Accesibilidad":"Accessibility","Privacidad":"Privacy","Inicio":"Home","Explorar":"Explore","Explorar catálogo":"Explore catalogue","Descubrir por temas":"Discover by topic","Pon a prueba tu conocimiento":"Knowledge challenge","Destacado":"Featured","Arte y medios":"Art & media","Arte y cultura":"Art & culture","Fotografía":"Photography","Cine y audiovisual":"Film & video","Música":"Music","Literatura":"Literature","Cómic y anime":"Comics & anime","Diseño e innovación":"Design & innovation","Diseño general":"Design","Diseño gráfico":"Graphic design","Interiores y ambientes":"Interiors","Arquitectura":"Architecture","Tecnología y ciencia":"Technology & science","Tecnología e historia digital":"Technology & digital history","Historia y conocimiento":"History & knowledge","Historia universal":"World history","Ciencia y aprendizaje":"Science & learning","Era digital e historia tecnológica":"Digital era & technology history","Deportes":"Sports","Comunidad":"Community","Apoya a OPEN PLAY ↗":"Support OPEN PLAY ↗","Menú":"Menu"},
  it:{"Accesibilidad":"Accessibilità","Privacidad":"Privacy","Inicio":"Home","Explorar":"Esplora","Explorar catálogo":"Catalogo culturale","Descubrir por temas":"Scopri per argomento","Pon a prueba tu conocimiento":"Metti alla prova le tue conoscenze","Destacado":"In evidenza","Arte y medios":"Arte e media","Arte y cultura":"Arte e cultura","Fotografía":"Fotografia","Cine y audiovisual":"Cinema e audiovisivo","Música":"Musica","Literatura":"Letteratura","Cómic y anime":"Fumetti e anime","Diseño e innovación":"Design e innovazione","Diseño general":"Design generale","Diseño gráfico":"Graphic design","Interiores y ambientes":"Interni e ambienti","Arquitectura":"Architettura","Tecnología y ciencia":"Tecnologia e scienza","Tecnología e historia digital":"Tecnologia e storia digitale","Historia y conocimiento":"Storia e conoscenza","Historia universal":"Storia mondiale","Ciencia y aprendizaje":"Scienza e apprendimento","Era digital e historia tecnológica":"Era digitale e storia della tecnologia","Deportes":"Sport","Comunidad":"Comunità","Apoya a OPEN PLAY ↗":"Sostieni OPEN PLAY ↗","Menú":"Menu"},
  fr:{"Accesibilidad":"Accessibilité","Privacidad":"Confidentialité","Inicio":"Accueil","Explorar":"Explorer","Explorar catálogo":"Catalogue culturel","Descubrir por temas":"Découvrir par thème","Pon a prueba tu conocimiento":"Testez vos connaissances","Destacado":"À la une","Arte y medios":"Arts et médias","Arte y cultura":"Art et culture","Fotografía":"Photographie","Cine y audiovisual":"Cinéma et audiovisuel","Música":"Musique","Literatura":"Littérature","Cómic y anime":"Bandes dessinées et anime","Diseño e innovación":"Design et innovation","Diseño general":"Design général","Diseño gráfico":"Design graphique","Interiores y ambientes":"Intérieurs et espaces","Arquitectura":"Architecture","Tecnología y ciencia":"Technologie et sciences","Tecnología e historia digital":"Technologie et histoire numérique","Historia y conocimiento":"Histoire et savoir","Historia universal":"Histoire mondiale","Ciencia y aprendizaje":"Sciences et apprentissage","Era digital e historia tecnológica":"Ère numérique et histoire des technologies","Deportes":"Sports","Comunidad":"Communauté","Apoya a OPEN PLAY ↗":"Soutenir OPEN PLAY ↗","Menú":"Menu"},
  pt:{"Accesibilidad":"Acessibilidade","Privacidad":"Privacidade","Inicio":"Início","Explorar":"Explorar","Explorar catálogo":"Catálogo cultural","Descubrir por temas":"Descobrir por tema","Pon a prueba tu conocimiento":"Teste seus conhecimentos","Destacado":"Destaque","Arte y medios":"Arte e mídia","Arte y cultura":"Arte e cultura","Fotografía":"Fotografia","Cine y audiovisual":"Cinema e audiovisual","Música":"Música","Literatura":"Literatura","Cómic y anime":"Quadrinhos e anime","Diseño e innovación":"Design e inovação","Diseño general":"Design geral","Diseño gráfico":"Design gráfico","Interiores y ambientes":"Interiores e ambientes","Arquitectura":"Arquitetura","Tecnología y ciencia":"Tecnologia e ciência","Tecnología e historia digital":"Tecnologia e história digital","Historia y conocimiento":"História e conhecimento","Historia universal":"História mundial","Ciencia y aprendizaje":"Ciência e aprendizagem","Era digital e historia tecnológica":"Era digital e história da tecnologia","Deportes":"Esportes","Comunidad":"Comunidade","Apoya a OPEN PLAY ↗":"Apoie a OPEN PLAY ↗","Menú":"Menu"},
  de:{"Accesibilidad":"Barrierefreiheit","Privacidad":"Datenschutz","Inicio":"Startseite","Explorar":"Entdecken","Explorar catálogo":"Kulturkatalog","Descubrir por temas":"Nach Themen entdecken","Pon a prueba tu conocimiento":"Teste dein Wissen","Destacado":"Im Fokus","Arte y medios":"Kunst und Medien","Arte y cultura":"Kunst und Kultur","Fotografía":"Fotografie","Cine y audiovisual":"Film und audiovisuelle Medien","Música":"Musik","Literatura":"Literatur","Cómic y anime":"Comics und Anime","Diseño e innovación":"Design und Innovation","Diseño general":"Allgemeines Design","Diseño gráfico":"Grafikdesign","Interiores y ambientes":"Innenräume und Umgebungen","Arquitectura":"Architektur","Tecnología y ciencia":"Technologie und Wissenschaft","Tecnología e historia digital":"Technologie und digitale Geschichte","Historia y conocimiento":"Geschichte und Wissen","Historia universal":"Weltgeschichte","Ciencia y aprendizaje":"Wissenschaft und Lernen","Era digital e historia tecnológica":"Digitales Zeitalter und Technikgeschichte","Deportes":"Sport","Comunidad":"Gemeinschaft","Apoya a OPEN PLAY ↗":"OPEN PLAY unterstützen ↗","Menú":"Menü"}
 };
 const applySharedNavLanguage=()=>{
  let lang=(document.documentElement.lang||"es").toLowerCase();
  if(lang==="pt-br")lang="pt";
  const map=sharedNavTranslations[lang]||{};
  document.querySelectorAll("header.op-injected-nav .main-nav .nav-home,header.op-injected-nav .main-nav .nav-group>summary,header.op-injected-nav .main-nav .nav-menu>a,header.op-injected-nav .main-nav .op-nav-accessibility .accessibility-toggle span[data-en]").forEach(el=>{
   if(!el.dataset.opNavEs)el.dataset.opNavEs=el.textContent.trim();
   const original=el.dataset.opNavEs;
   const value=lang==="es"?original:lang==="en"?(el.dataset.en||map[original]||original):(map[original]||original);
   el.textContent=value;
  });
  document.querySelectorAll("header.op-injected-nav .mobile-nav-toggle").forEach(button=>{
   const label=button.querySelector("span:not(.menu-glyph)");
   if(!label)return;
   if(!label.dataset.opMenuEs)label.dataset.opMenuEs=label.textContent.trim();
   label.textContent=lang==="es"?label.dataset.opMenuEs:(map[label.dataset.opMenuEs]||label.dataset.opMenuEs);
  });
 };
 applySharedNavLanguage();
 new MutationObserver(records=>{
  if(records.some(record=>record.attributeName==="lang"))applySharedNavLanguage();
 }).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
