(() => {
  const params = new URLSearchParams(window.location.search);
  const key = params.get("tema") || "blues";
  const root = document.getElementById("lectura");
  const database = window.OPEN_PLAY_ARTICLES || {};
  const languageButtons = [...document.querySelectorAll("button[data-lang]")];

  if (!root || !database.es || !database.es[key]) {
    let preferred = "es";
    try { preferred = localStorage.getItem("openPlayLanguage") === "en" ? "en" : "es"; } catch {}
    if (root) root.innerHTML = preferred === "en" ? '<h1>Reading not found</h1><a href="index.html">Back to OPEN PLAY</a>' : '<h1>Lectura no encontrada</h1><a href="index.html">Volver a OPEN PLAY</a>';
    return;
  }

  let lang = "es";
  try { lang = localStorage.getItem("openPlayLanguage") === "en" ? "en" : "es"; } catch {}

  const render = () => {
    const item = (database[lang] && database[lang][key]) || database.es[key];
    if (!item) return;

    document.documentElement.lang = lang;
    document.title = item.title + " | OPEN PLAY";
    const canonicalUrl = "https://openplayculture.com/lecturas.html?tema=" + encodeURIComponent(key);
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.appendChild(canonical); }
    canonical.href = canonicalUrl;
    let description = document.querySelector('meta[name="description"]');
    if (!description) { description = document.createElement("meta"); description.name = "description"; document.head.appendChild(description); }
    description.content = item.dek;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = item.title + " | OPEN PLAY";
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.content = item.dek;
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = canonicalUrl;

    const back = lang === "es" ? "← Volver a OPEN PLAY" : "← Back to OPEN PLAY";
    const reading = lang === "es" ? "LECTURA EDITORIAL" : "EDITORIAL READING";
    const sources = lang === "es" ? "Referencias y fuentes de consulta" : "References and research sources";
    const note = lang === "es"
      ? "Este artículo es una elaboración editorial original basada en las fuentes que se indican al final. Se han resumido y contextualizado ideas; no se reproducen fragmentos extensos de obras protegidas. Consulta las fuentes para ampliar, verificar y conocer sus condiciones de uso."
      : "This is an original editorial article based on the sources listed below. Ideas have been summarized and contextualized; no extensive passages from copyrighted works are reproduced. Consult the sources to explore further, verify details, and review their terms of use.";

    const imageFigure = item.image ? '<figure class="editorial-hero-image"><img src="' + item.image.url + '" alt="' + item.image.alt + '" loading="lazy" decoding="async"><figcaption>' + item.image.credit + ' <a href="' + item.image.sourceUrl + '" target="_blank" rel="noopener noreferrer">' + (lang === "es" ? "Consultar fuente original" : "View original source") + ' ↗</a></figcaption></figure>' : '';
    // Keep the reading continuous: no more than three meaningful subheadings per article.
    const headingGroupSize = Math.max(1, Math.ceil(item.sections.length / 3));
    const paragraphs = item.sections.map((part, index) =>
      (index % headingGroupSize === 0 && part[0] ? '<h2>' + part[0] + '</h2>' : '') +
      '<p' + (index === 0 ? ' class="editorial-opening"' : '') + '>' + part[1] + '</p>'
    ).join("");
    root.innerHTML = '<article class="editorial-article" aria-labelledby="reading-title"><p class="eyebrow red">' + item.category + '</p><p class="editorial-kicker">' + reading + '</p><h1 id="reading-title">' + item.title + '</h1><p class="editorial-dek">' + item.dek + '</p>' + imageFigure + '<div class="editorial-rule"><span>OPEN PLAY</span><span>✦</span><span>' + (lang === "es" ? "IDEAS EN MOVIMIENTO" : "IDEAS IN MOTION") + '</span></div><div class="editorial-body">' + paragraphs + '</div><section class="editorial-sources" aria-labelledby="reading-sources-heading"><h2 id="reading-sources-heading">' + sources + '</h2><ol>' + item.refs.map(ref => '<li><a href="' + ref[1] + '" target="_blank" rel="noopener noreferrer">' + ref[0] + ' ↗</a></li>').join("") + '</ol><p>' + note + '</p></section><a class="editorial-back-bottom" href="index.html">' + back + '</a></article>';

    const backLink = document.querySelector(".editorial-back");
    if (backLink) backLink.textContent = back;
    const skipLink = document.querySelector(".skip-link");
    if (skipLink) skipLink.textContent = lang === "es" ? "Saltar al contenido" : "Skip to content";

    languageButtons.forEach(button => {
      const active = button.getAttribute("data-lang") === lang;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  };

  languageButtons.forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();
      const requestedLanguage = button.getAttribute("data-lang");
      if (requestedLanguage !== "es" && requestedLanguage !== "en") return;
      if (!database[requestedLanguage] || !database[requestedLanguage][key]) return;
      lang = requestedLanguage;
      render();
    });
  });

  render();
})();