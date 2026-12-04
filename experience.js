/* OPEN PLAY — YOUR DOF EXPERIENCE */
(() => {
  const root = document.getElementById("user-experience");
  if (!root) return;
  const toggle = document.getElementById("experience-toggle");
  const panel = document.getElementById("experience-panel");
  const close = document.getElementById("experience-close");
  const audio = document.getElementById("experience-audio");
  const play = document.getElementById("experience-play");
  const pause = document.getElementById("experience-pause");
  const volume = document.getElementById("experience-volume");
  const status = document.getElementById("experience-status");
  const trackButtons = [...root.querySelectorAll("[data-track]")];
  const styleButtons = [...root.querySelectorAll("[data-style]")];
  const colorButtons = [...root.querySelectorAll("[data-color]")];
  const defaults = {track:"",volume:0.35,style:"modern",color:"original"};
  const tracks = {
    "forest-mist":{src:"./public/music/mixkit-forest-mist-whispers-148.mp3",name:"Forest Mist Whispers"},
    "latin-lovers":{src:"./public/music/mixkit-latin-lovers-39.mp3",name:"Latin Lovers"},
    "smooth-jazz":{src:"./public/music/mixkit-smooth-like-jazz-24.mp3",name:"Smooth Like Jazz"},
    "spanish-heart":{src:"./public/music/mixkit-spanish-heart-974.mp3",name:"Spanish Heart"}
  };
  const messages = {
    es:{choose:"Selecciona una pista y pulsa Reproducir cuando quieras escucharla.",selected:"Pista seleccionada: ",playing:"Reproduciendo: ",paused:"Música pausada.",ended:"La pista ha terminado.",error:"No se pudo cargar esta pista. Comprueba tu conexión e inténtalo de nuevo.",noTrack:"Primero selecciona una pista.",play:"Reproducir",pause:"Pausar",volume:"Volumen",closed:"Menú de experiencia cerrado."},
    en:{choose:"Choose a track, then press Play whenever you want to listen.",selected:"Selected track: ",playing:"Now playing: ",paused:"Music paused.",ended:"Track finished.",error:"This track could not be loaded. Check your connection and try again.",noTrack:"Choose a track first.",play:"Play",pause:"Pause",volume:"Volume",closed:"Experience menu closed."}
  };
  const lang = () => document.documentElement.lang === "en" ? "en" : "es";
  const say = key => messages[lang()][key];
  const readSettings = () => {
    try {
      const saved = JSON.parse(localStorage.getItem("openPlayExperience") || "{}");
      return {...defaults,...saved,track:tracks[saved.track] ? saved.track : "",volume:Number.isFinite(Number(saved.volume)) ? Math.min(1,Math.max(0,Number(saved.volume))) : defaults.volume,style:["modern","antique","surrealist","impressionist"].includes(saved.style) ? saved.style : "modern",color:["original","ocean","amber","violet"].includes(saved.color) ? saved.color : "original"};
    } catch { return {...defaults}; }
  };
  let settings = readSettings();
  let activeTrack = "";
  const save = () => { try { localStorage.setItem("openPlayExperience",JSON.stringify(settings)); } catch {} };
  const applyAppearance = () => {
    document.documentElement.dataset.experienceStyle = settings.style;
    document.documentElement.dataset.experienceColor = settings.color;
    styleButtons.forEach(button => button.setAttribute("aria-pressed",String(button.dataset.style === settings.style)));
    colorButtons.forEach(button => button.setAttribute("aria-pressed",String(button.dataset.color === settings.color)));
  };
  const updateTracks = () => trackButtons.forEach(button => button.setAttribute("aria-pressed",String(button.dataset.track === settings.track)));
  const updatePlayer = () => {
    play.disabled = !settings.track || !audio.paused;
    pause.disabled = !settings.track || audio.paused;
  };
  const setStatus = text => { status.textContent = text; };
  const selectTrack = key => {
    if (!tracks[key]) return;
    const wasPlaying = !audio.paused;
    audio.pause();
    settings.track = key;
    audio.src = tracks[key].src;
    audio.load();
    activeTrack = key;
    save();
    updateTracks();
    updatePlayer();
    setStatus(say("selected") + tracks[key].name);
    if (wasPlaying) startPlayback();
  };
  const startPlayback = async () => {
    if (!settings.track || !tracks[settings.track]) { setStatus(say("noTrack")); return; }
    if (activeTrack !== settings.track || audio.src !== new URL(tracks[settings.track].src,location.href).href) {
      audio.src = tracks[settings.track].src;
      activeTrack = settings.track;
    }
    try {
      await audio.play();
      setStatus(say("playing") + tracks[settings.track].name);
      updatePlayer();
    } catch {
      setStatus(say("error"));
      updatePlayer();
    }
  };
  const openPanel = () => {
    panel.hidden = false;
    toggle.setAttribute("aria-expanded","true");
    close.focus();
  };
  const closePanel = () => {
    panel.hidden = true;
    toggle.setAttribute("aria-expanded","false");
    toggle.focus();
  };
  toggle.addEventListener("click",() => panel.hidden ? openPanel() : closePanel());
  close.addEventListener("click",closePanel);
  document.addEventListener("keydown",event => { if (event.key === "Escape" && !panel.hidden) closePanel(); });
  document.addEventListener("click",event => { if (!panel.hidden && !root.contains(event.target)) { panel.hidden = true; toggle.setAttribute("aria-expanded","false"); } });
  trackButtons.forEach(button => button.addEventListener("click",() => selectTrack(button.dataset.track)));
  styleButtons.forEach(button => button.addEventListener("click",() => {settings.style=button.dataset.style;applyAppearance();save();}));
  colorButtons.forEach(button => button.addEventListener("click",() => {settings.color=button.dataset.color;applyAppearance();save();}));
  play.addEventListener("click",startPlayback);
  pause.addEventListener("click",() => {audio.pause();setStatus(say("paused"));updatePlayer();});
  volume.value = String(settings.volume);
  audio.volume = settings.volume;
  volume.addEventListener("input",() => {settings.volume=Number(volume.value);audio.volume=settings.volume;save();});
  audio.addEventListener("play",updatePlayer);
  audio.addEventListener("pause",updatePlayer);
  audio.addEventListener("ended",() => {setStatus(say("ended"));updatePlayer();});
  audio.addEventListener("error",() => {if (settings.track) setStatus(say("error"));updatePlayer();});
  document.getElementById("experience-reset").addEventListener("click",() => {
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    settings={...defaults};
    volume.value=String(settings.volume);
    audio.volume=settings.volume;
    applyAppearance();
    updateTracks();
    updatePlayer();
    save();
    setStatus(say("choose"));
  });
  applyAppearance();
  updateTracks();
  if (settings.track) {
    audio.src=tracks[settings.track].src;
    activeTrack=settings.track;
  }
  updatePlayer();
  setStatus(say("choose"));
  window.addEventListener("pagehide",() => audio.pause());
  document.addEventListener("openplay:languagechange",() => {
    play.textContent=say("play");
    pause.textContent=say("pause");
    const volumeLabel=root.querySelector('label[for="experience-volume"]');
    if (volumeLabel) volumeLabel.textContent=say("volume");
  });
})();
