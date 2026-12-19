(() => {
  const page = (location.pathname.split("/").pop() || "").toLowerCase();
  if (page !== "media.html" && page !== "cinema.html") return;
  const placeNote = () => {
    const main = document.querySelector("main");
    if (!main) return;
    const note = main.querySelector(".oscars-feature-card");
    const discovery = main.querySelector(":scope > .page-discovery-cards");
    if (!note || !discovery) return;
    let anchor = discovery;
    if (page === "media.html") {
      const comic = main.querySelector(".featured-person-card.editorial-feature-card:not(.oscars-feature-card)");
      if (comic && comic !== note) anchor = comic;
    }
    if (anchor.nextElementSibling !== note) anchor.insertAdjacentElement("afterend", note);
  };
  placeNote();
  const main = document.querySelector("main");
  if (main) {
    let queued = false;
    new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; placeNote(); });
    }).observe(main, { childList: true, subtree: true });
  }
})();