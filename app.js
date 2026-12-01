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