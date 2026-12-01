(() => {
  const search = document.getElementById("search");
  if (!search) return;
  const normalize = value => (value || "").toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  search.addEventListener("input", () => {
    const q = normalize(search.value.trim());
    const searchable = [...document.querySelectorAll("[data-search], .catalog-item")];
    searchable.forEach(card => {
      const text = normalize((card.dataset.search || "") + " " + (card.innerText || ""));
      card.hidden = q.length > 0 && !text.includes(q);
    });
    document.querySelectorAll("main > .section").forEach(section => {
      const items = [...section.querySelectorAll("[data-search], .catalog-item")];
      if (items.length) section.hidden = q.length > 0 && items.every(item => item.hidden);
      else section.hidden = q.length > 0 && !normalize(section.innerText || "").includes(q);
    });
    document.querySelectorAll(".quick-links > a").forEach(link => {
      link.hidden = q.length > 0 && !normalize(link.innerText).includes(q);
    });
  });
})();
