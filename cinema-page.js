(() => {
  const nav = [...document.querySelectorAll(".cinema-subnav a[data-en][data-es]")];
  const setPanelsForLanguage = (language) => {
    const contentLanguage = language === "es" ? "es" : "en";
    document.querySelectorAll("[data-panel]").forEach(panel => {
      panel.hidden = panel.dataset.panel !== contentLanguage;
    });
    nav.forEach(link => {
      link.setAttribute("href", link.getAttribute("data-" + contentLanguage));
      link.textContent = link.getAttribute("data-label-" + language) ||
        link.getAttribute("data-label-" + contentLanguage);
    });
    const footerLinks = document.querySelectorAll(".soccer-footer a");
    const footerText = {
      es: ["Volver a Video y Cine ↗", "Volver arriba ↑"],
      en: ["Return to Video & Cinema ↗", "Back to top ↑"],
      it: ["Torna a Video e Cinema ↗", "Torna all’inizio ↑"],
      fr: ["Retour à Vidéo et Cinéma ↗", "Retour en haut ↑"],
      pt: ["Voltar a Vídeo e Cinema ↗", "Voltar ao topo ↑"],
      de: ["Zurück zu Video und Kino ↗", "Zurück nach oben ↑"]
    }[language] || ["Return to Video & Cinema ↗", "Back to top ↑"];
    if (footerLinks[1]) footerLinks[1].textContent = footerText[0];
    if (footerLinks[2]) footerLinks[2].textContent = footerText[1];
  };

  let savedLanguage = "es";
  try { savedLanguage = localStorage.getItem("openPlayLanguage") || "es"; } catch {}
  setPanelsForLanguage(savedLanguage === "pt-BR" ? "pt" : savedLanguage);

  // The shared site-wide language selector is now the only language control.
  // Follow its language changes and keep the cinema's ES/EN content panels in sync.
  new MutationObserver(() => {
    const language = (document.documentElement.lang || "es").toLowerCase();
    setPanelsForLanguage(language === "pt-br" ? "pt" : language);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  document.querySelectorAll("[data-panel]").forEach(panel => {
    const input = panel.querySelector(".cinema-search");
    if (!input) return;
    const cards = [...panel.querySelectorAll(".cinema-card")];
    const count = panel.querySelector(".cinema-search-count");
    const update = () => {
      const query = input.value.trim().toLocaleLowerCase();
      let visible = 0;
      cards.forEach(card => {
        const haystack = (card.innerText + " " + (card.dataset.search || "")).toLocaleLowerCase();
        const show = !query || haystack.includes(query);
        card.classList.toggle("cinema-search-hidden", !show);
        if (show) visible++;
      });
      if (count) count.textContent = query
        ? visible + " " + (panel.lang === "es" ? "historias encontradas" : "stories found")
        : (panel.lang === "es" ? "Explora todas las historias" : "Explore all stories");
    };
    input.addEventListener("input", update);
    update();
  });
})();