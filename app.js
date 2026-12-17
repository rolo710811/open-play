(() => {
  const normalize = value => (value || "").toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const search = document.getElementById("search");
  const mainContent = document.querySelector("main");
  const isHomePage = !!document.querySelector(".home-areas");
  const trackSearchInterest = queryText => {
    try {
      const consent = JSON.parse(localStorage.getItem("op_privacy_consent_v1") || "null");
      if (consent?.analytics !== true || !queryText) return;
      const query = normalize(queryText);
      const groups = {
        art: /arte|artista|pintura|escultura|museo|galeria/,
        photography: /foto|fotografia|fotografo|camara|imagen/,
        cinema: /cine|pelicula|director|actor|film|serie/,
        music: /musica|cancion|album|banda|compositor|genero musical/,
        design: /diseno|arquitectura|interior|grafico|ilustracion|ux|ui/,
        history: /historia|historico|civilizacion|guerra|imperio/,
        literature: /literatura|libro|novela|poesia|escritor|autor/,
        science: /ciencia|biologia|fisica|quimica|astronomia|investigacion/,
        technology: /tecnologia|computador|internet|inteligencia artificial|software/,
        sports: /deporte|futbol|baloncesto|tenis|olimpiada|formula 1/
      };
      const topic = Object.entries(groups).find(([, pattern]) => pattern.test(query))?.[0] || "general";
      const config = window.OPEN_PLAY_SUPABASE || {
        url: "https://esjupxwmlfybezyeocnr.supabase.co",
        publishableKey: "sb_publishable_yTlxopFbN_Ti9vtC4WsWnA_kCeSYm7g"
      };
      fetch(config.url + "/rest/v1/search_topic_events", {
        method: "POST",
        headers: {
          apikey: config.publishableKey,
          "Content-Type": "application/json",
          Prefer: "return=minimal"
        },
        body: JSON.stringify({ topic_key: topic }),
        keepalive: true
      }).catch(error => console.warn("OPEN PLAY search analytics could not be sent:", error));
    } catch (error) {
      console.warn("OPEN PLAY search analytics skipped:", error);
    }
  };
  const applySearch = () => {
    if (!search) return;
    const q = normalize(search.value.trim());
    document.querySelectorAll("[data-search], .catalog-item").forEach(card => {
      const text = normalize((card.dataset.search || "") + " " + (card.innerText || ""));
      card.hidden = q.length > 0 && !text.includes(q);
    });
    document.querySelectorAll("main > .section").forEach(section => {
      const items = [...section.querySelectorAll("[data-search], .catalog-item")];
      section.hidden = q.length > 0 && (items.length ? items.every(item => item.hidden) : !normalize(section.innerText || "").includes(q));
    });
    document.querySelectorAll(".quick-links > a").forEach(link => link.hidden = q.length > 0 && !normalize(link.innerText).includes(q));
  };
  if (search) {
    search.addEventListener("input", applySearch);
    search.addEventListener("keydown", event => {
      if (event.key !== "Enter" || !search.value.trim()) return;
      trackSearchInterest(search.value.trim());
      if (isHomePage) location.href = "explorar.html?search=" + encodeURIComponent(search.value.trim());
    });
    const initialQuery = new URLSearchParams(location.search).get("search");
    if (initialQuery) {
      search.value = initialQuery;
      applySearch();
    }
    if (mainContent && "MutationObserver" in window) {
      new MutationObserver(() => { if (search.value.trim()) applySearch(); }).observe(mainContent, { childList: true, subtree: true });
    }
  }


  // Menú principal: solo un grupo abierto; cerrar al elegir, tocar fuera o pulsar Escape.
  const nav = document.querySelector(".main-nav");
  if (nav) {
    const groups = [...nav.querySelectorAll("details.nav-group")];
    const closeGroups = (except = null) => groups.forEach(group => {
      if (group !== except) group.open = false;
    });
    groups.forEach(group => {
      const summary = group.querySelector("summary");
      summary.addEventListener("click", () => {
        // El navegador alterna el grupo después del evento click.
        closeGroups(group);
      });
      group.querySelectorAll(".nav-menu a").forEach(link => {
        link.addEventListener("click", () => closeGroups());
      });
    });
    document.addEventListener("click", event => {
      if (!nav.contains(event.target)) closeGroups();
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && groups.some(group => group.open)) {
        const opened = groups.find(group => group.open);
        closeGroups();
        opened?.querySelector("summary")?.focus();
      }
    });
  }

  const panel = document.getElementById("accessibility-panel");
  const toggle = document.getElementById("accessibility-toggle");
  if (!panel || !toggle) return;
  const controls = {
    font: document.getElementById("font-size-setting"),
    contrast: document.getElementById("contrast-setting"),
    spacing: document.getElementById("spacing-setting"),
    light: document.getElementById("light-setting"),
    underline: document.getElementById("underline-setting"),
    motion: document.getElementById("motion-setting")
  };
  const defaults = {font:"normal",contrast:false,spacing:false,light:false,underline:false,motion:false};
  const read = () => {
    try {
      const saved = JSON.parse(localStorage.getItem("openPlayAccessibility") || "{}");
      return {...defaults,...saved,font:["normal","large","xlarge"].includes(saved.font) ? saved.font : "normal"};
    } catch { return {...defaults}; }
  };
  const apply = value => {
    document.documentElement.dataset.textSize = value.font;
    document.documentElement.classList.toggle("high-contrast",!!value.contrast);
    document.documentElement.classList.toggle("wide-reading",!!value.spacing);
    document.documentElement.classList.toggle("light-mode",!!value.light);
    document.documentElement.classList.toggle("underline-links",!!value.underline);
    document.documentElement.classList.toggle("reduce-motion",!!value.motion);
    Object.entries(controls).forEach(([key,control]) => {
      if (!control) return;
      if (key === "font") control.value = value.font;
      else control.checked = !!value[key];
    });
  };
  let settings = read();
  apply(settings);
  const save = () => {
    settings = {font:controls.font.value,contrast:controls.contrast.checked,spacing:controls.spacing.checked,light:controls.light.checked,underline:controls.underline.checked,motion:controls.motion.checked};
    apply(settings);
    try { localStorage.setItem("openPlayAccessibility",JSON.stringify(settings)); } catch {}
  };
  const closePanel = () => { panel.hidden = true; toggle.setAttribute("aria-expanded","false"); toggle.focus(); };
  toggle.addEventListener("click",() => {
    const opening = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded",String(opening));
    panel.hidden = !opening;
    if (opening) panel.querySelector("select")?.focus();
  });
  Object.values(controls).forEach(control => control?.addEventListener("change",save));
  document.getElementById("reset-accessibility")?.addEventListener("click",() => {
    settings = {...defaults}; apply(settings);
    try { localStorage.removeItem("openPlayAccessibility"); } catch {}
    controls.font.focus();
  });
  document.addEventListener("keydown",event => { if (event.key === "Escape" && !panel.hidden) closePanel(); });
  document.addEventListener("click",event => {
    if (!panel.hidden && !panel.contains(event.target) && !toggle.contains(event.target)) {
      panel.hidden = true; toggle.setAttribute("aria-expanded","false");
    }
  });

  // Lectura en voz alta con las voces disponibles en el navegador.
  const readButton = document.getElementById("read-aloud-start");
  const pauseButton = document.getElementById("read-aloud-pause");
  const stopButton = document.getElementById("read-aloud-stop");
  const rateControl = document.getElementById("speech-rate");
  const speechStatus = document.getElementById("speech-status");
  const speechSupported = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  const languageMessage = (es,en) => document.documentElement.lang === "en" ? en : es;
  const setSpeechStatus = message => { if (speechStatus) speechStatus.textContent = message; };
  if (!speechSupported) {
    [readButton,pauseButton,stopButton,rateControl].forEach(control => { if (control) control.disabled = true; });
    setSpeechStatus(languageMessage("La lectura en voz alta no está disponible en este navegador. Puedes usar el lector de pantalla de tu dispositivo.","Read-aloud is not available in this browser. You can use your device screen reader."));
  } else {
    readButton?.addEventListener("click",() => {
      const selected = window.getSelection()?.toString().trim();
      const main = document.querySelector("main");
      const content = selected || (main?.innerText || "").trim();
      if (!content) { setSpeechStatus(languageMessage("No se encontró texto para leer.","No text was found to read.")); return; }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(content.slice(0,18000));
      utterance.lang = document.documentElement.lang === "en" ? "en-CA" : "es-ES";
      utterance.rate = Number(rateControl?.value || 1);
      utterance.onstart = () => setSpeechStatus(languageMessage("Lectura en curso.","Reading in progress."));
      utterance.onend = () => setSpeechStatus(languageMessage("Lectura finalizada.","Reading finished."));
      utterance.onerror = () => setSpeechStatus(languageMessage("No fue posible completar la lectura. Prueba otra voz del dispositivo.","Reading could not be completed. Try another voice on your device."));
      window.speechSynthesis.speak(utterance);
      if (content.length > 18000) setSpeechStatus(languageMessage("Se leerán los primeros 18.000 caracteres. Selecciona un fragmento para escuchar una parte concreta.","The first 18,000 characters will be read. Select a passage to listen to a specific section."));
    });
    pauseButton?.addEventListener("click",() => {
      if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
        window.speechSynthesis.pause(); setSpeechStatus(languageMessage("Lectura pausada.","Reading paused."));
      } else if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume(); setSpeechStatus(languageMessage("Lectura reanudada.","Reading resumed."));
      } else setSpeechStatus(languageMessage("Primero inicia la lectura.","Start reading first."));
    });
    stopButton?.addEventListener("click",() => { window.speechSynthesis.cancel(); setSpeechStatus(languageMessage("Lectura detenida.","Reading stopped.")); });
    rateControl?.addEventListener("change",() => {
      if (window.speechSynthesis.speaking) setSpeechStatus(languageMessage("La velocidad se aplicará a la próxima lectura.","The new speed will apply to the next reading."));
    });
    window.addEventListener("pagehide",() => window.speechSynthesis.cancel());
  }})();

/* Instalación PWA de OPEN PLAY */
(() => {
  const languageMessage = (es,en) => document.documentElement.lang === "en" ? en : es;
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./service-worker.js", { updateViaCache: "none" }).then(registration => registration.update()).catch(error => {
        console.error("OPEN PLAY: no se pudo registrar el modo de aplicación.", error);
      });
    });
  }

  const installButton = document.getElementById("install-app");
  if (!installButton) return;

  let installPrompt = null;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  const isStandalone = window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  if (isStandalone) {
    installButton.hidden = true;
    return;
  }

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    installPrompt = event;
    installButton.hidden = false;
  });

  installButton.addEventListener("click", async () => {
    if (installPrompt) {
      installPrompt.prompt();
      await installPrompt.userChoice;
      installPrompt = null;
      installButton.hidden = true;
      return;
    }

    if (isIOS) {
      alert(languageMessage("Para instalar OPEN PLAY en tu iPhone o iPad: pulsa Compartir en Safari y selecciona «Añadir a pantalla de inicio».","To install OPEN PLAY on your iPhone or iPad: tap Share in Safari and choose “Add to Home Screen”."));
    } else {
      alert(languageMessage("Para instalar OPEN PLAY, abre el menú de tu navegador (Chrome o Edge) y selecciona «Instalar OPEN PLAY» o «Agregar a pantalla principal».","To install OPEN PLAY, open your browser menu (Chrome or Edge) and select “Install OPEN PLAY” or “Add to Home screen”."));
    }
  });
})();
