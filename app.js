(() => {
  const normalize = value => (value || "").toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const search = document.getElementById("search");
  if (search) search.addEventListener("input", () => {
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
  });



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
    light: document.getElementById("light-setting")
  };
  const defaults = {font:"normal",contrast:false,spacing:false,light:false};
  const read = () => { try { return {...defaults,...JSON.parse(localStorage.getItem("openPlayAccessibility") || "{}")}; } catch { return defaults; } };
  const apply = settings => {
    document.documentElement.dataset.textSize = settings.font;
    document.documentElement.classList.toggle("high-contrast", !!settings.contrast);
    document.documentElement.classList.toggle("wide-reading", !!settings.spacing);
    document.documentElement.classList.toggle("light-mode", !!settings.light);
    controls.font.value = settings.font;
    controls.contrast.checked = !!settings.contrast;
    controls.spacing.checked = !!settings.spacing;
    controls.light.checked = !!settings.light;
  };
  let settings = read();
  apply(settings);
  const save = () => { settings = {font:controls.font.value,contrast:controls.contrast.checked,spacing:controls.spacing.checked,light:controls.light.checked}; apply(settings); try { localStorage.setItem("openPlayAccessibility",JSON.stringify(settings)); } catch {} };
  toggle.addEventListener("click", () => { const open = toggle.getAttribute("aria-expanded") !== "true"; toggle.setAttribute("aria-expanded",String(open)); panel.hidden = !open; if(open) panel.querySelector("select").focus(); });
  Object.values(controls).forEach(control => control.addEventListener("change",save));
  document.getElementById("reset-accessibility").addEventListener("click",() => { settings = {...defaults}; apply(settings); try { localStorage.removeItem("openPlayAccessibility"); } catch {} controls.font.focus(); });
  document.addEventListener("keydown",event => { if(event.key === "Escape" && !panel.hidden){ panel.hidden = true; toggle.setAttribute("aria-expanded","false"); toggle.focus(); } });
})();

/* Instalación PWA de OPEN PLAY */
(() => {
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./service-worker.js").catch(error => {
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
      alert("Para instalar OPEN PLAY en tu iPhone o iPad: pulsa Compartir en Safari y selecciona «Añadir a pantalla de inicio».");
    } else {
      alert("Para instalar OPEN PLAY, abre el menú de tu navegador (Chrome o Edge) y selecciona «Instalar OPEN PLAY» o «Agregar a pantalla principal».");
    }
  });
})();
