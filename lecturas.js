(() => {
  const params = new URLSearchParams(window.location.search);
  const key = params.get("tema") || "blues";
  const root = document.getElementById("lectura");
  const database = window.OPEN_PLAY_ARTICLES || {};
  const supported = ["es","en","it","fr","pt","de"];
  const languageButtons = [...document.querySelectorAll("button[data-lang]")];
  const preferred = (() => { try { const value=localStorage.getItem("openPlayLanguage"); return value==="pt-BR"?"pt":value; } catch { return null; } })();

  if (!root || !database.es || !database.es[key]) {
    if (root) root.innerHTML = '<h1>Lectura no encontrada</h1><a href="index.html">Volver a OPEN PLAY</a>';
    return;
  }

  let lang = supported.includes(preferred) && database[preferred] && database[preferred][key]
    ? preferred
    : (database.en && database.en[key] ? "en" : "es");

  const ui = {
    es:{back:"← Volver a OPEN PLAY",reading:"LECTURA EDITORIAL",sources:"Referencias y fuentes de consulta",note:"Este artículo es una elaboración editorial original basada en las fuentes que se indican al final. Se han resumido y contextualizado ideas; no se reproducen fragmentos extensos de obras protegidas. Consulta las fuentes para ampliar, verificar y conocer sus condiciones de uso.",source:"Consultar fuente original",ideas:"IDEAS EN MOVIMIENTO",skip:"Saltar al contenido",footer:"OPEN PLAY · Cultura, pensamiento y creación",footerNote:"Textos editoriales originales. Las fuentes se citan para documentar ideas y orientar la investigación; los derechos de los materiales enlazados pertenecen a sus respectivos titulares.",policy:"Privacidad, derechos y políticas"},
    en:{back:"← Back to OPEN PLAY",reading:"EDITORIAL READING",sources:"References and research sources",note:"This is an original editorial article based on the sources listed below. Ideas have been summarized and contextualized; no extensive passages from copyrighted works are reproduced. Consult the sources to explore further, verify details, and review their terms of use.",source:"View original source",ideas:"IDEAS IN MOTION",skip:"Skip to content",footer:"OPEN PLAY · Culture, thought and creation",footerNote:"Original editorial texts. Sources are cited to document ideas and guide research; rights to linked materials belong to their respective holders.",policy:"Privacy, rights & policies"},
    it:{back:"← Torna a OPEN PLAY",reading:"LETTURA EDITORIALE",sources:"Riferimenti e fonti di ricerca",note:"Questo è un articolo editoriale originale basato sulle fonti elencate di seguito. Le idee sono state riassunte e contestualizzate; non vengono riprodotti lunghi brani di opere protette da copyright. Consulta le fonti per approfondire, verificare i dettagli e conoscere le condizioni d’uso.",source:"Consulta la fonte originale",ideas:"IDEE IN MOVIMENTO",skip:"Vai al contenuto",footer:"OPEN PLAY · Cultura, pensiero e creazione",footerNote:"Testi editoriali originali. Le fonti sono citate per documentare le idee e orientare la ricerca; i diritti dei materiali collegati appartengono ai rispettivi titolari.",policy:"Privacy, diritti e politiche"},
    fr:{back:"← Retour à OPEN PLAY",reading:"LECTURE ÉDITORIALE",sources:"Références et sources de recherche",note:"Cet article est une création éditoriale originale fondée sur les sources indiquées ci-dessous. Les idées ont été résumées et contextualisées ; aucun long extrait d’œuvre protégée n’est reproduit. Consultez les sources pour approfondir, vérifier les informations et connaître leurs conditions d’utilisation.",source:"Consulter la source originale",ideas:"LES IDÉES EN MOUVEMENT",skip:"Aller au contenu",footer:"OPEN PLAY · Culture, pensée et création",footerNote:"Textes éditoriaux originaux. Les sources sont citées pour documenter les idées et guider la recherche ; les droits des contenus liés appartiennent à leurs titulaires respectifs.",policy:"Confidentialité, droits et politiques"},
    pt:{back:"← Voltar à OPEN PLAY",reading:"LEITURA EDITORIAL",sources:"Referências e fontes de pesquisa",note:"Este é um artigo editorial original baseado nas fontes listadas abaixo. As ideias foram resumidas e contextualizadas; não são reproduzidos trechos extensos de obras protegidas por direitos autorais. Consulte as fontes para aprofundar, verificar informações e conhecer as condições de uso.",source:"Consultar a fonte original",ideas:"IDEIAS EM MOVIMENTO",skip:"Ir para o conteúdo",footer:"OPEN PLAY · Cultura, pensamento e criação",footerNote:"Textos editoriais originais. As fontes são citadas para documentar ideias e orientar a pesquisa; os direitos dos materiais vinculados pertencem aos respectivos titulares.",policy:"Privacidade, direitos e políticas"},
    de:{back:"← Zurück zu OPEN PLAY",reading:"REDAKTIONELLER BEITRAG",sources:"Quellen und weiterführende Literatur",note:"Dieser Beitrag ist ein eigenständiger redaktioneller Text auf Grundlage der unten aufgeführten Quellen. Gedanken wurden zusammengefasst und eingeordnet; längere Passagen urheberrechtlich geschützter Werke werden nicht wiedergegeben. Nutzen Sie die Quellen zur Vertiefung, Überprüfung und Information über die jeweiligen Nutzungsbedingungen.",source:"Originalquelle ansehen",ideas:"IDEEN IN BEWEGUNG",skip:"Zum Inhalt springen",footer:"OPEN PLAY · Kultur, Denken und Kreativität",footerNote:"Eigenständige redaktionelle Texte. Quellen werden zur Dokumentation und als Recherchehinweise genannt; die Rechte an verlinkten Materialien liegen bei den jeweiligen Rechteinhabern.",policy:"Datenschutz, Rechte und Richtlinien"}
  };

  const render = () => {
    const item = database[lang] && database[lang][key];
    if (!item) return;
    const copy = ui[lang] || ui.en;
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
    document.title = item.title + " | OPEN PLAY";
    const canonicalUrl = "https://openplayculture.com/lecturas.html?tema=" + encodeURIComponent(key);
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.appendChild(canonical); }
    canonical.href = canonicalUrl;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = item.dek;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = item.title + " | OPEN PLAY";
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.content = item.dek;
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = canonicalUrl;

    const imageFigure = item.image ? '<figure class="editorial-hero-image"><img src="' + item.image.url + '" alt="' + item.image.alt + '" loading="lazy" decoding="async"><figcaption>' + item.image.credit + ' <a href="' + item.image.sourceUrl + '" target="_blank" rel="noopener noreferrer">' + copy.source + ' ↗</a></figcaption></figure>' : '';
    const headingGroupSize = Math.max(1, Math.ceil(item.sections.length / 3));
    const paragraphs = item.sections.map((part, index) =>
      (index % headingGroupSize === 0 && part[0] ? '<h2>' + part[0] + '</h2>' : '') +
      '<p' + (index === 0 ? ' class="editorial-opening"' : '') + '>' + part[1] + '</p>'
    ).join("");
    root.innerHTML = '<article class="editorial-article" aria-labelledby="reading-title"><p class="eyebrow red">' + item.category + '</p><p class="editorial-kicker">' + copy.reading + '</p><h1 id="reading-title">' + item.title + '</h1><p class="editorial-dek">' + item.dek + '</p>' + imageFigure + '<div class="editorial-rule"><span>OPEN PLAY</span><span>✦</span><span>' + copy.ideas + '</span></div><div class="editorial-body">' + paragraphs + '</div><section class="editorial-sources" aria-labelledby="reading-sources-heading"><h2 id="reading-sources-heading">' + copy.sources + '</h2><ol>' + item.refs.map(ref => '<li><a href="' + ref[1] + '" target="_blank" rel="noopener noreferrer">' + ref[0] + ' ↗</a></li>').join("") + '</ol><p>' + copy.note + '</p></section><a class="editorial-back-bottom" href="index.html">' + copy.back + '</a></article>';

    const backLink = document.querySelector(".editorial-back");
    if (backLink) backLink.textContent = copy.back;
    const skipLink = document.querySelector(".skip-link");
    if (skipLink) skipLink.textContent = copy.skip;
    const footer = document.querySelector(".editorial-footer");
    if (footer) {
      const p = footer.querySelector("p"); if (p) p.textContent = copy.footer;
      const small = footer.querySelector("small"); if (small) small.textContent = copy.footerNote;
      const policy = footer.querySelector("a"); if (policy) policy.textContent = copy.policy;
    }
    const main = document.querySelector("#lectura");
    if (main) main.setAttribute("aria-label", ({es:"Contenido principal de la lectura",en:"Main reading content",it:"Contenuto principale della lettura",fr:"Contenu principal de la lecture",pt:"Conteúdo principal da leitura",de:"Hauptinhalt des Beitrags"})[lang]);

    languageButtons.forEach(button => {
      const requestedRaw = button.getAttribute("data-lang");
      const requested = requestedRaw === "pt-BR" ? "pt" : requestedRaw;
      const available = Boolean(database[requested] && database[requested][key]);
      button.disabled = !available;
      button.setAttribute("aria-disabled",String(!available));
      const active = requested === lang;
      button.classList.toggle("is-active",active);
      button.setAttribute("aria-pressed",String(active));
      button.title = available ? "" : ({es:"Traducción en preparación",en:"Translation in progress",it:"Traduzione in preparazione",fr:"Traduction en préparation",pt:"Tradução em preparação",de:"Übersetzung in Arbeit"})[lang];
    });
  };

  languageButtons.forEach(button => button.addEventListener("click", event => {
    event.preventDefault();
    const requestedRaw = button.getAttribute("data-lang");
    const requested = requestedRaw === "pt-BR" ? "pt" : requestedRaw;
    if (!supported.includes(requested) || !database[requested] || !database[requested][key]) return;
    lang = requested;
    try { localStorage.setItem("openPlayLanguage",lang); } catch {}
    render();
  }));

  render();
})();