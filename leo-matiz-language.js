(() => {
  const sections = [...document.querySelectorAll("[data-leo-language]")];
  const buttons = [...document.querySelectorAll(".language-option[data-language]")];
  const meta = selector => document.querySelector(selector);
  const applyLanguage = lang => {
    const english = lang === "en";
    sections.forEach(section => { section.hidden = section.dataset.leoLanguage !== lang; });
    document.documentElement.lang = lang;
    document.title = english
      ? "Leo Matiz: the world through a camera | OPEN PLAY"
      : "Leo Matiz: el mundo a través de una cámara | OPEN PLAY";
    const description = meta('meta[name="description"]');
    if (description) description.content = english
      ? "An editorial profile of Leo Matiz: photojournalism, social vision, travel, art and visual memory in Colombia and Latin America."
      : "Un perfil editorial de Leo Matiz: fotoperiodismo, mirada social, viajes, arte y memoria visual en Colombia y América Latina.";
    const ogTitle = meta('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = document.title.replace(" | OPEN PLAY","");
    const ogDescription = meta('meta[property="og:description"]');
    if (ogDescription) ogDescription.content = english
      ? "An editorial journey through the work, vision and cultural legacy of the Colombian photographer."
      : "Un recorrido editorial por la obra, la mirada y el legado cultural del fotógrafo colombiano.";
    buttons.forEach(button => {
      const active = button.dataset.language === lang;
      button.classList.toggle("is-active",active);
      button.setAttribute("aria-pressed",String(active));
    });
    try { localStorage.setItem("openPlayLanguage",lang); } catch {}
  };
  buttons.forEach(button => button.addEventListener("click", () => applyLanguage(button.dataset.language === "en" ? "en" : "es")));
  let saved = "es";
  try { saved = localStorage.getItem("openPlayLanguage") || "es"; } catch {}
  applyLanguage(saved === "en" ? "en" : "es");
})();