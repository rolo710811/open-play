(() => {
  const sections = [...document.querySelectorAll("[data-leo-language]")];
  const buttons = [...document.querySelectorAll(".language-option[data-language]")];
  const show = lang => sections.forEach(section => { section.hidden = section.dataset.leoLanguage !== lang; });
  buttons.forEach(button => button.addEventListener("click", () => show(button.dataset.language)));
  let saved = "es";
  try { saved = localStorage.getItem("openPlayLanguage") || "es"; } catch {}
  show(saved === "en" ? "en" : "es");
})();