(() => {
  const translations = {
    intro: {
      es: "Leo Matiz no fue solamente un fotógrafo que estuvo presente en los grandes acontecimientos del siglo XX: fue un observador que supo encontrar historia en la vida cotidiana. Desde Aracataca recorrió Colombia, México y otros países, registrando trabajadores, paisajes, personajes y transformaciones sociales con una mirada que cruzó periodismo, arte y sensibilidad documental.",
      en: "Leo Matiz was more than a photographer who witnessed the great events of the twentieth century: he was an observer who found history in everyday life. From Aracataca, he travelled through Colombia, Mexico and other countries, documenting workers, landscapes, people and social change with a perspective that bridged journalism, art and documentary sensibility.",
      it: "Leo Matiz non fu soltanto un fotografo presente nei grandi eventi del XX secolo: fu un osservatore capace di trovare la storia nella vita quotidiana. Da Aracataca attraversò la Colombia, il Messico e altri paesi, documentando lavoratori, paesaggi, persone e trasformazioni sociali con uno sguardo che univa giornalismo, arte e sensibilità documentaria.",
      fr: "Leo Matiz ne fut pas seulement un photographe présent lors des grands événements du XXe siècle : il était un observateur capable de découvrir l’histoire dans la vie quotidienne. Depuis Aracataca, il parcourut la Colombie, le Mexique et d’autres pays, photographiant travailleurs, paysages, personnalités et mutations sociales avec un regard mêlant journalisme, art et sensibilité documentaire.",
      pt: "Leo Matiz não foi apenas um fotógrafo presente nos grandes acontecimentos do século XX: foi um observador capaz de encontrar história na vida cotidiana. Partindo de Aracataca, percorreu a Colômbia, o México e outros países, registrando trabalhadores, paisagens, personagens e transformações sociais com um olhar que unia jornalismo, arte e sensibilidade documental.",
      de: "Leo Matiz war nicht nur ein Fotograf, der die großen Ereignisse des 20. Jahrhunderts miterlebte: Er war ein Beobachter, der Geschichte im Alltag entdeckte. Von Aracataca aus bereiste er Kolumbien, Mexiko und andere Länder und dokumentierte Arbeiter, Landschaften, Menschen und gesellschaftliche Veränderungen mit einem Blick, der Journalismus, Kunst und dokumentarisches Gespür verband."
    },
    career: {
      es: "Su trayectoria también habla de autoría, de los riesgos del oficio, de la circulación internacional de las imágenes y de su compromiso con la vida cultural. Esta lectura propone acercarse a Matiz no como una lista de fechas, sino como una voz fundamental de la memoria visual latinoamericana.",
      en: "His career also raises questions of authorship, the risks of the profession, the international circulation of images and his commitment to cultural life. This profile approaches Matiz not as a list of dates, but as an essential voice in Latin America's visual memory.",
      it: "La sua carriera racconta anche il tema della paternità delle opere, i rischi del mestiere, la circolazione internazionale delle immagini e il suo impegno nella vita culturale. Questo profilo invita ad avvicinarsi a Matiz non come a un semplice elenco di date, ma come a una voce fondamentale della memoria visiva latinoamericana.",
      fr: "Son parcours évoque également la question de l’auteur, les risques du métier, la circulation internationale des images et son engagement dans la vie culturelle. Ce portrait propose de découvrir Matiz non comme une simple succession de dates, mais comme une voix essentielle de la mémoire visuelle latino-américaine.",
      pt: "Sua trajetória também aborda a autoria, os riscos da profissão, a circulação internacional das imagens e seu compromisso com a vida cultural. Este perfil propõe conhecer Matiz não como uma simples lista de datas, mas como uma voz fundamental da memória visual latino-americana.",
      de: "Sein Lebensweg erzählt auch von Urheberschaft, den Risiken des Berufs, der internationalen Verbreitung von Bildern und seinem Engagement für das kulturelle Leben. Dieses Porträt nähert sich Matiz nicht als einer bloßen Abfolge von Daten, sondern als einer bedeutenden Stimme des visuellen Gedächtnisses Lateinamerikas."
    }
  };
  const apply = () => {
    let lang = (document.documentElement.lang || "es").toLowerCase();
    if (lang === "pt-br") lang = "pt";
    if (!translations.intro[lang]) lang = "es";
    document.querySelectorAll("[data-leo-note]").forEach(node => {
      const key = node.dataset.leoNote;
      const value = translations[key]?.[lang];
      if (value && node.textContent !== value) node.textContent = value;
    });
  };
  apply();
  new MutationObserver(apply).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
