(() => {
  const search = document.getElementById("search");
  if (!search) return;
  const cards = [...document.querySelectorAll("[data-search]")];
  const sections = [...document.querySelectorAll(".section")];
  search.addEventListener("input", () => {
    const q = search.value.trim().toLocaleLowerCase("es");
    cards.forEach(card => {
      const text = (card.dataset.search + " " + card.innerText).toLocaleLowerCase("es");
      card.hidden = q.length > 0 && !text.includes(q);
    });
    sections.forEach(section => {
      const searchable = section.querySelectorAll("[data-search]");
      if (searchable.length) section.hidden = q.length > 0 && [...searchable].every(card => card.hidden);
    });
  });
})();