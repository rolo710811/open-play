(() => {
  const path = location.pathname.split("/").pop() || "";
  const supported = new Set(["soccer.html","american-football.html","college-football.html","basketball.html","college-basketball.html","tennis.html","baseball.html","formula-1.html","boxing.html","sports-archive.html","ufc.html"]);
  if (!supported.has(path)) return;
  const header = document.querySelector(".soccer-header");
  if (header && path === "sports-archive.html") {
    const existing = header.querySelector(".millonarios-language");
    if (existing) {
      existing.classList.add("language-switch");
      existing.querySelectorAll("[data-language]").forEach(button => button.classList.add("language-option"));
      ["it","fr","pt-BR","de"].forEach(code => {
        if (existing.querySelector('[data-language="' + code + '"]')) return;
        const button = document.createElement("button");
        button.type = "button";
        button.className = "language-option";
        button.dataset.language = code;
        button.dataset.opSportLanguage = code;
        button.setAttribute("aria-pressed", "false");
        button.textContent = code.toUpperCase();
        existing.appendChild(button);
      });
    }
  }
  if (header && path !== "sports-archive.html" && !header.querySelector(".op-sports-global-language")) {
    const tools = document.createElement("div");
    tools.className = "op-sports-global-language language-switch";
    tools.setAttribute("role", "group");
    tools.setAttribute("aria-label", "Language / Idioma");
    tools.innerHTML = '<button type="button" class="language-option" data-language="en" data-op-sport-language="en" aria-pressed="true">EN</button><button type="button" class="language-option" data-language="es" data-op-sport-language="es" aria-pressed="false">ES</button><button type="button" class="language-option" data-language="it" data-op-sport-language="it" aria-pressed="false">IT</button><button type="button" class="language-option" data-language="fr" data-op-sport-language="fr" aria-pressed="false">FR</button><button type="button" class="language-option" data-language="pt-BR" data-op-sport-language="pt-BR" aria-pressed="false">PT-BR</button><button type="button" class="language-option" data-language="de" data-op-sport-language="de" aria-pressed="false">DE</button>';
    header.appendChild(tools);
  }
  if (!document.getElementById("op-sports-language-style")) {
    const style = document.createElement("style");
    style.id = "op-sports-language-style";
    style.textContent = `.soccer-header{position:relative}.op-sports-global-language{display:flex;gap:5px;align-items:center;margin-left:auto;padding:4px;border:1px solid #466780;background:#0c1c2b;border-radius:24px;flex-shrink:0}.op-sports-global-language button{border:0;border-radius:20px;padding:8px 12px;background:transparent;color:#a9bfd2;font:700 10px 'Space Grotesk',sans-serif;letter-spacing:.1em;cursor:pointer}.op-sports-global-language button[aria-pressed="true"]{background:#8fc5ed;color:#0b1522}.op-sports-global-language button:focus-visible{outline:2px solid #fff;outline-offset:3px}@media(max-width:640px){.soccer-header{flex-wrap:wrap}.op-sports-global-language{margin-left:0}}`;
    document.head.appendChild(style);
  }
  const panels = [...document.querySelectorAll("[data-panel]")];
  const setLanguage = language => {
    language = ["es","en","it","fr","pt-BR","de"].includes(language) ? language : "en";
    const contentLanguage = language === "es" ? "es" : "en";
    try { localStorage.setItem("openPlayLanguage", language); } catch {}
    if (panels.length) panels.forEach(panel => { panel.hidden = panel.dataset.panel !== contentLanguage; });
    document.querySelectorAll("[data-language]").forEach(button => {
      const active = button.dataset.language === language;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll("[data-op-sport-language]").forEach(button => {
      const active = button.dataset.opSportLanguage === language;
      button.setAttribute("aria-pressed", String(active));
    });
    document.documentElement.lang = language;
  };
  document.querySelectorAll("[data-op-sport-language]").forEach(button => button.addEventListener("click", () => setLanguage(button.dataset.opSportLanguage)));
  document.querySelectorAll("[data-language]").forEach(button => button.addEventListener("click", () => setLanguage(button.dataset.language)));
  let savedLanguage = document.documentElement.lang === "es" ? "es" : "en";
  try { savedLanguage = localStorage.getItem("openPlayLanguage") || savedLanguage; } catch {}
  setLanguage(["es","en","it","fr","pt-BR","de"].includes(savedLanguage) ? savedLanguage : "en");
})();