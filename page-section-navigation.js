/* OPEN PLAY — section-by-section navigation for public pages. */
(() => {
  "use strict";
  const path = location.pathname.split("/").pop() || "index.html";
  if (["index.html","cinema.html","literature.html","admin-community.html","sports.html","soccer.html","american-football.html","college-football.html","basketball.html","college-basketball.html","baseball.html","tennis.html","formula-1.html","ufc.html","boxing.html"].includes(path)) return;
  const main = document.querySelector("main");
  if (!main) return;
  const clean = value => String(value || "").replace(/\s+/g, " ").trim();
  const slug = value => clean(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section";
  const isEnglish = () => (document.documentElement.lang || "es").toLowerCase().startsWith("en");
  const headingFor = section => section.querySelector(":scope > .section-head h2, :scope > .sports-hub-heading h2, :scope > h2, :scope > h3, h2, h3");
  const excluded = section => section.matches(".op-section-index,.op-community,.community-section,.page-discovery-cards,[data-nav-ignore]") || /(hero|footer|community)/i.test(section.className || "");
  const ensureId = (node, title) => {
    if (node.id) return node.id;
    const base = slug(title);
    let id = base, n = 2;
    while (document.getElementById(id)) id = base + "-" + n++;
    node.id = id;
    return id;
  };
  const makeLink = (node, title, index, es, en) => {
    const a = document.createElement("a");
    a.className = "op-section-index-link";
    a.href = "#" + ensureId(node, title);
    a.dataset.es = es || title;
    a.dataset.en = en || title;
    const number = document.createElement("span");
    number.className = "op-section-index-number";
    number.textContent = String(index).padStart(2, "0");
    const label = document.createElement("span");
    label.className = "op-section-index-label";
    label.textContent = isEnglish() ? a.dataset.en : a.dataset.es;
    a.append(number, label);
    return a;
  };
  const build = () => {
    const previous = main.querySelector(":scope > .op-section-index");
    if (previous) previous.remove();
    const sections = [...main.querySelectorAll("section")].filter(section => {
      if (excluded(section)) return false;
      if (section.parentElement && section.parentElement.closest("section")) return false;
      return Boolean(headingFor(section));
    });
    const items = [];
    if (path === "sports.html") {
      main.querySelectorAll(".sports-hub-grid .sports-hub-card,.sports-hub-featured a").forEach(card => {
        const title = clean(card.querySelector("h3")?.textContent || card.textContent);
        if (title && card.getAttribute("href")) { const heading = card.querySelector("h3"); items.push({node: card, title, href: card.getAttribute("href"), es: heading?.dataset.es || title, en: heading?.dataset.en || title}); }
      });
    } else {
      sections.forEach(section => {
        const heading = headingFor(section);
        const title = clean(heading?.textContent);
        if (!title) return;
        const esHeading = section.querySelector('[data-panel="es"] h2,[data-panel="es"] h3');
        const enHeading = section.querySelector('[data-panel="en"] h2,[data-panel="en"] h3');
        const esTitle = clean(esHeading?.textContent || heading.dataset.es || title);
        const enTitle = clean(enHeading?.textContent || heading.dataset.en || title);
        const id = ensureId(section, title);
        items.push({node: section, title, es: esTitle, en: enTitle, id});
      });
      if (path === "sports-archive.html") {
        main.querySelectorAll(".archive-grid .archive-card").forEach(card => {
          const title = clean(card.querySelector("h2,h3,h4")?.textContent || card.textContent);
          const href = card.getAttribute("href");
          if (title && href) items.push({node: card, title, href});
        });
      }
    }
    if (items.length < 2) return;
    const section = document.createElement("nav");
    section.className = "op-section-index" + (path === "soccer.html" ? " op-section-index-soccer" : "");
    section.setAttribute("aria-label", isEnglish() ? "On this page" : "En esta página");
    section.innerHTML = '<div class="op-section-index-inner"><div class="op-section-index-heading"><p class="op-section-index-kicker">OPEN PLAY · GUIDE</p><h2 data-es="Explora esta página" data-en="Explore this page">Explora esta página</h2><p data-es="Accede directamente a sus secciones y contenidos." data-en="Jump directly to its sections and content.">Accede directamente a sus secciones y contenidos.</p></div><div class="op-section-index-grid"></div></div>';
    const grid = section.querySelector(".op-section-index-grid");
    items.forEach((item, index) => {
      if (item.href) {
        const a = document.createElement("a");
        a.className = "op-section-index-link";
        a.href = item.href;
        const number = document.createElement("span");
        number.className = "op-section-index-number";
        number.textContent = String(index + 1).padStart(2, "0");
        const label = document.createElement("span");
        label.className = "op-section-index-label";
        label.dataset.es = item.es || item.title;
        label.dataset.en = item.en || item.title;
        label.textContent = isEnglish() ? label.dataset.en : label.dataset.es;
        a.append(number, label);
        grid.append(a);
      } else grid.append(makeLink(item.node, item.title, index + 1, item.es, item.en));
    });
    const hero = main.querySelector(":scope > .thematic-page-intro, :scope > section[class*='hero'], :scope > .sports-hub-hero, :scope > .archive-hero, :scope > .sports-challenge-hero");
    if (path === "cinema.html") {
      const discoveryCards = main.querySelector(":scope > .page-discovery-cards");
      if (discoveryCards) discoveryCards.insertAdjacentElement("afterend", section);
      else if (hero) hero.insertAdjacentElement("afterend", section);
      else main.insertBefore(section, main.firstChild);
    } else if (hero) hero.insertAdjacentElement("afterend", section);
    else main.insertBefore(section, main.firstChild);
    const applyLanguage = () => {
      const en = isEnglish();
      section.querySelectorAll("[data-es][data-en]").forEach(el => {
        el.textContent = en ? el.dataset.en : el.dataset.es;
      });
      section.setAttribute("aria-label", en ? "On this page" : "En esta página");
    };
    applyLanguage();
    section.addEventListener("click", event => {
      const link = event.target.closest("a[href^='#']");
      if (!link) return;
      const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
      if (target) {
        event.preventDefault();
        target.setAttribute("tabindex", "-1");
        target.scrollIntoView({behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start"});
        target.focus({preventScroll: true});
        if (history.replaceState) history.replaceState(null, "", "#" + target.id);
      }
    });
    window.addEventListener("op-language-changed", applyLanguage);
    if (!window.__opSectionIndexLanguageObserver) {
      window.__opSectionIndexLanguageObserver = new MutationObserver(applyLanguage);
      window.__opSectionIndexLanguageObserver.observe(document.documentElement, {attributes:true, attributeFilter:["lang"]});
    }
  };
  let queued = false;
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; build(); });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", schedule, {once:true});
  else schedule();
  const observer = new MutationObserver(records => {
    if (records.some(record => [...record.addedNodes].some(node => node.nodeType === 1 && !node.matches(".op-section-index") && !node.closest?.(".op-section-index")))) schedule();
  });
  observer.observe(main, {childList:true, subtree:true});
  window.addEventListener("load", schedule, {once:true});
})();