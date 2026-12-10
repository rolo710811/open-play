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
  try { const saved=localStorage.getItem("openPlayLanguage")||"es"; lang=["es","en","it","fr","pt-BR","de"].includes(saved)?saved:"es"; } catch {}

  const render = () => {
    const sourceItem = database.es[key];
    const englishItem = (database.en && database.en[key]) || sourceItem;
    const translateField = (spanish, english) => {
      if (lang === "es") return spanish;
      if (lang === "en") return english || spanish;
      const translated = window.OPEN_PLAY_TRANSLATE ? window.OPEN_PLAY_TRANSLATE(spanish, lang) : spanish;
      return translated && translated !== spanish ? translated : (english || spanish);
    };
    const localeItem = database[lang] && database[lang][key];
    const item = lang === "es" ? sourceItem : lang === "en" ? englishItem : localeItem || {
      ...sourceItem,
      title: translateField(sourceItem.title, englishItem.title),
      dek: translateField(sourceItem.dek, englishItem.dek),
      category: translateField(sourceItem.category, englishItem.category),
      sections: sourceItem.sections.map((part, index) => [translateField(part[0], englishItem.sections[index]?.[0]), translateField(part[1], englishItem.sections[index]?.[1])]),
      image: sourceItem.image ? {...sourceItem.image, alt: translateField(sourceItem.image.alt, englishItem.image?.alt), credit: translateField(sourceItem.image.credit, englishItem.image?.credit)} : sourceItem.image
    };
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

    const copy = {"it":{"back":"← Torna a OPEN PLAY","reading":"LETTURA EDITORIALE","sources":"Riferimenti e fonti di consultazione","note":"Questo articolo è un’elaborazione editoriale originale basata sulle fonti indicate alla fine. Le idee sono state riassunte e contestualizzate; non vengono riprodotti ampi brani di opere protette da copyright. Consulta le fonti per approfondire, verificare i dettagli e conoscere le condizioni d’uso.","source":"Consulta la fonte originale","ideas":"IDEE IN MOVIMENTO","skip":"Vai al contenuto","notFound":"Lettura non trovata"},"fr":{"back":"← Retour à OPEN PLAY","reading":"LECTURE ÉDITORIALE","sources":"Références et sources documentaires","note":"Cet article est un travail éditorial original fondé sur les sources indiquées à la fin. Les idées ont été résumées et contextualisées ; aucun long extrait d’œuvre protégée par le droit d’auteur n’est reproduit. Consultez les sources pour approfondir, vérifier les informations et connaître les conditions d’utilisation.","source":"Consulter la source originale","ideas":"DES IDÉES EN MOUVEMENT","skip":"Aller au contenu","notFound":"Lecture introuvable"},"pt-BR":{"back":"← Voltar ao OPEN PLAY","reading":"LEITURA EDITORIAL","sources":"Referências e fontes de pesquisa","note":"Este artigo é uma elaboração editorial original baseada nas fontes indicadas ao final. As ideias foram resumidas e contextualizadas; não são reproduzidos trechos extensos de obras protegidas por direitos autorais. Consulte as fontes para aprofundar, verificar informações e conhecer as condições de uso.","source":"Consultar a fonte original","ideas":"IDEIAS EM MOVIMENTO","skip":"Ir para o conteúdo","notFound":"Leitura não encontrada"},"de":{"back":"← Zurück zu OPEN PLAY","reading":"REDAKTIONELLER BEITRAG","sources":"Referenzen und Recherchequellen","note":"Dieser Artikel ist ein eigenständiger redaktioneller Beitrag auf Grundlage der am Ende aufgeführten Quellen. Gedanken wurden zusammengefasst und eingeordnet; längere Passagen urheberrechtlich geschützter Werke werden nicht wiedergegeben. Nutze die Quellen zur Vertiefung, Überprüfung und Information über die Nutzungsbedingungen.","source":"Originalquelle ansehen","ideas":"IDEEN IN BEWEGUNG","skip":"Zum Inhalt springen","notFound":"Beitrag nicht gefunden"}};
    const labels = copy[lang] || {};
    const back = lang === "es" ? "← Volver a OPEN PLAY" : lang === "en" ? "← Back to OPEN PLAY" : labels.back;
    const reading = lang === "es" ? "LECTURA EDITORIAL" : lang === "en" ? "EDITORIAL READING" : labels.reading;
    const sources = lang === "es" ? "Referencias y fuentes de consulta" : lang === "en" ? "References and research sources" : labels.sources;
    const note = lang === "es" ? "Este artículo es una elaboración editorial original basada en las fuentes que se indican al final. Se han resumido y contextualizado ideas; no se reproducen fragmentos extensos de obras protegidas. Consulta las fuentes para ampliar, verificar y conocer sus condiciones de uso." : lang === "en" ? "This is an original editorial article based on the sources listed below. Ideas have been summarized and contextualized; no extensive passages from copyrighted works are reproduced. Consult the sources to explore further, verify details, and review their terms of use." : labels.note;

    const imageFigure = item.image ? '<figure class="editorial-hero-image"><img src="' + item.image.url + '" alt="' + item.image.alt + '" loading="lazy" decoding="async"><figcaption>' + item.image.credit + ' <a href="' + item.image.sourceUrl + '" target="_blank" rel="noopener noreferrer">' + (lang === "es" ? "Consultar fuente original" : lang === "en" ? "View original source" : labels.source) + ' ↗</a></figcaption></figure>' : '';
    // Keep the reading continuous: no more than three meaningful subheadings per article.
    const headingGroupSize = Math.max(1, Math.ceil(item.sections.length / 3));
    const paragraphs = item.sections.map((part, index) =>
      (index % headingGroupSize === 0 && part[0] ? '<h2>' + part[0] + '</h2>' : '') +
      '<p' + (index === 0 ? ' class="editorial-opening"' : '') + '>' + part[1] + '</p>'
    ).join("");
    root.innerHTML = '<article class="editorial-article" aria-labelledby="reading-title"><p class="eyebrow red">' + item.category + '</p><p class="editorial-kicker">' + reading + '</p><h1 id="reading-title">' + item.title + '</h1><p class="editorial-dek">' + item.dek + '</p>' + imageFigure + '<div class="editorial-rule"><span>OPEN PLAY</span><span>✦</span><span>' + (lang === "es" ? "IDEAS EN MOVIMIENTO" : lang === "en" ? "IDEAS IN MOTION" : labels.ideas) + '</span></div><div class="editorial-body">' + paragraphs + '</div><section class="editorial-sources" aria-labelledby="reading-sources-heading"><h2 id="reading-sources-heading">' + sources + '</h2><ol>' + item.refs.map(ref => '<li><a href="' + ref[1] + '" target="_blank" rel="noopener noreferrer">' + ref[0] + ' ↗</a></li>').join("") + '</ol><p>' + note + '</p></section><a class="editorial-back-bottom" href="index.html">' + back + '</a></article>';

    const backLink = document.querySelector(".editorial-back");
    if (backLink) backLink.textContent = back;
    const skipLink = document.querySelector(".skip-link");
    if (skipLink) skipLink.textContent = lang === "es" ? "Saltar al contenido" : lang === "en" ? "Skip to content" : labels.skip;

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
      if (!["es","en","it","fr","pt-BR","de"].includes(requestedLanguage)) return;
      if (!database[requestedLanguage] || !database[requestedLanguage][key]) return;
      lang = requestedLanguage;
      try { localStorage.setItem("openPlayLanguage",lang); } catch {}
      render();
    });
  });

  render();
})();