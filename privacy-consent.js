/* OPEN PLAY privacy-first analytics consent. Google tags load only after analytics consent. */
(() => {
  "use strict";
  const GTM_ID = "GTM-5L73W97Z";
  const GA4_ID = "G-Q4X6SD9MKG";
  const STORAGE_KEY = "op_privacy_consent_v1";
  const lang = () => { const value=(document.documentElement.lang||"es").toLowerCase(); return value.startsWith("en")?"en":value.startsWith("it")?"it":value.startsWith("fr")?"fr":value.startsWith("pt")?"pt":value.startsWith("de")?"de":"es"; };
  const copy = {
    es: {
      title: "Tu privacidad importa",
      body: "OPEN PLAY utiliza medición opcional para comprender cómo se utiliza el sitio y mejorar sus contenidos. Google Analytics y Google Tag Manager solo se activarán si lo autorizas. Puedes rechazar o cambiar tu decisión cuando quieras.",
      accept: "Aceptar medición",
      reject: "Rechazar",
      settings: "Configurar",
      save: "Guardar preferencias",
      back: "Volver",
      analytics: "Medición y analítica",
      analyticsHelp: "Permite recopilar estadísticas de uso, como páginas visitadas e interacciones generales. No utilizamos el campo de búsqueda, nombres ni correos electrónicos como datos analíticos.",
      privacy: "Política de privacidad",
      manage: "Privacidad",
      saved: "Preferencias guardadas."
    },
    en: {
      title: "Your privacy matters",
      body: "OPEN PLAY uses optional measurement to understand how the site is used and improve its content. Google Analytics and Google Tag Manager will only be enabled if you allow them. You can reject or change your choice at any time.",
      accept: "Accept analytics", reject: "Reject", settings: "Settings", save: "Save preferences", back: "Back",
      analytics: "Measurement and analytics", analyticsHelp: "Allows collection of usage statistics such as visited pages and general interactions. We do not use search-box contents, names or email addresses as analytics data.",
      privacy: "Privacy policy", manage: "Privacy", saved: "Preferences saved."
    },
    it: {
      title:"La tua privacy è importante",body:"OPEN PLAY utilizza misurazioni facoltative per capire come viene usato il sito e migliorare i contenuti. Google Analytics e Google Tag Manager si attivano solo con il tuo consenso. Puoi rifiutare o modificare la scelta in qualsiasi momento.",
      accept:"Accetta le analisi",reject:"Rifiuta",settings:"Impostazioni",save:"Salva preferenze",back:"Indietro",analytics:"Misurazione e analisi",analyticsHelp:"Consente di raccogliere statistiche d’uso, come le pagine visitate e le interazioni generali. Non utilizziamo i contenuti delle ricerche, nomi o indirizzi email come dati analitici.",privacy:"Informativa sulla privacy",manage:"Privacy",saved:"Preferenze salvate."
    },
    fr: {
      title:"Votre vie privée compte",body:"OPEN PLAY utilise des mesures facultatives pour comprendre l’utilisation du site et améliorer ses contenus. Google Analytics et Google Tag Manager ne sont activés qu’avec votre accord. Vous pouvez refuser ou modifier votre choix à tout moment.",
      accept:"Accepter les statistiques",reject:"Refuser",settings:"Paramètres",save:"Enregistrer les préférences",back:"Retour",analytics:"Mesure et statistiques",analyticsHelp:"Permet de recueillir des statistiques d’utilisation, comme les pages consultées et les interactions générales. Le contenu des recherches, les noms et les adresses e-mail ne sont pas utilisés comme données analytiques.",privacy:"Politique de confidentialité",manage:"Confidentialité",saved:"Préférences enregistrées."
    },
    pt: {
      title:"Sua privacidade é importante",body:"A OPEN PLAY usa métricas opcionais para entender como o site é utilizado e melhorar seu conteúdo. O Google Analytics e o Google Tag Manager só serão ativados com sua autorização. Você pode recusar ou alterar sua escolha a qualquer momento.",
      accept:"Aceitar métricas",reject:"Rejeitar",settings:"Configurações",save:"Salvar preferências",back:"Voltar",analytics:"Medição e análise",analyticsHelp:"Permite coletar estatísticas de uso, como páginas visitadas e interações gerais. Não usamos o conteúdo das buscas, nomes ou endereços de e-mail como dados analíticos.",privacy:"Política de privacidade",manage:"Privacidade",saved:"Preferências salvas."
    },
    de: {
      title:"Deine Privatsphäre ist wichtig",body:"OPEN PLAY verwendet optionale Messungen, um die Nutzung der Website zu verstehen und Inhalte zu verbessern. Google Analytics und Google Tag Manager werden nur mit deiner Zustimmung aktiviert. Du kannst deine Entscheidung jederzeit ablehnen oder ändern.",
      accept:"Analyse erlauben",reject:"Ablehnen",settings:"Einstellungen",save:"Einstellungen speichern",back:"Zurück",analytics:"Messung und Analyse",analyticsHelp:"Erlaubt die Erfassung von Nutzungsstatistiken wie besuchten Seiten und allgemeinen Interaktionen. Suchinhalte, Namen und E-Mail-Adressen werden nicht als Analysedaten verwendet.",privacy:"Datenschutzerklärung",manage:"Datenschutz",saved:"Einstellungen gespeichert."
    }
  };
  const strings = () => copy[lang()];
  const readChoice = () => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null"); } catch (_) { return null; }
  };
  const ensureDataLayer = () => {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
    if (window.__opConsentDefaultsSet) return;
    window.__opConsentDefaultsSet = true;
    window.gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      functionality_storage: "granted",
      security_storage: "granted"
    });
  };
  const loadGoogleTags = () => {
    if (window.__opGoogleTagsLoaded) return;
    window.__opGoogleTagsLoaded = true;
    ensureDataLayer();
    window.gtag("consent", "update", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
    window.gtag("js", new Date());
    window.gtag("config", GA4_ID, { send_page_view: true });
    const ga = document.createElement("script");
    ga.async = true;
    ga.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA4_ID);
    ga.id = "op-ga4-script";
    document.head.appendChild(ga);
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const gtm = document.createElement("script");
    gtm.async = true;
    gtm.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(GTM_ID);
    gtm.id = "op-gtm-script";
    document.head.appendChild(gtm);
  };
  const updateGoogleConsent = (granted) => {
    ensureDataLayer();
    window.gtag("consent", "update", {
      analytics_storage: granted ? "granted" : "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
  };
  const saveChoice = (analytics) => {
    const choice = { analytics: !!analytics, updatedAt: new Date().toISOString(), version: 1 };
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(choice)); } catch (_) {}
    updateGoogleConsent(!!analytics);
    if (analytics) loadGoogleTags();
    render();
  };
  const trackChallenge = (payload) => {
    if (!readChoice()?.analytics || !payload || !payload.session_id) return;
    const allowed = {
      session_id: payload.session_id,
      challenge_name: payload.challenge_name,
      event_type: payload.event_type,
      mode: payload.mode || null,
      level: payload.level || null,
      category: payload.category || null,
      question_index: Number.isInteger(payload.question_index) ? payload.question_index : null,
      is_correct: typeof payload.is_correct === "boolean" ? payload.is_correct : null,
      score: Number.isInteger(payload.score) ? payload.score : null,
      total_questions: Number.isInteger(payload.total_questions) ? payload.total_questions : null,
      correct_answers: Number.isInteger(payload.correct_answers) ? payload.correct_answers : null,
      passed: typeof payload.passed === "boolean" ? payload.passed : null
    };
    const eventName = "op_" + allowed.challenge_name + "_" + allowed.event_type;
    ensureDataLayer();
    window.gtag("event", eventName, {
      challenge_name: allowed.challenge_name,
      challenge_action: allowed.event_type,
      challenge_mode: allowed.mode || "unknown",
      challenge_level: allowed.level || "unknown",
      challenge_category: allowed.category || "all",
      ...(allowed.is_correct === null ? {} : { is_correct: allowed.is_correct ? 1 : 0 }),
      ...(allowed.score === null ? {} : { score: allowed.score }),
      ...(allowed.total_questions === null ? {} : { total_questions: allowed.total_questions }),
      ...(allowed.correct_answers === null ? {} : { correct_answers: allowed.correct_answers }),
      ...(allowed.passed === null ? {} : { passed: allowed.passed ? 1 : 0 })
    });
    const config = window.OPEN_PLAY_SUPABASE || {
      url: "https://esjupxwmlfybezyeocnr.supabase.co",
      publishableKey: "sb_publishable_yTlxopFbN_Ti9vtC4WsWnA_kCeSYm7g"
    };
    fetch(config.url + "/rest/v1/challenge_events", {
      method: "POST",
      headers: {
        apikey: config.publishableKey,
        "Content-Type": "application/json",
        Prefer: "return=minimal"
      },
      body: JSON.stringify(allowed),
      keepalive: true
    }).catch(() => {});
  };
  const trackSearch = (payload) => {
    if (!readChoice()?.analytics || !payload || typeof payload.query !== "string") return;
    const query = payload.query.toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const groups = {
      art: /arte|artista|pintura|escultura|museo|galeria/,
      photography: /foto|fotografia|fotografo|camara|imagen/,
      cinema: /cine|pelicula|director|actor|film|serie/,
      music: /musica|cancion|album|banda|compositor|genero musical/,
      design: /diseno|arquitectura|interior|grafico|ilustracion|ux|ui/,
      history: /historia|historico|civilizacion|guerra|imperio/,
      literature: /literatura|libro|novela|poesia|escritor|autor/,
      science: /ciencia|biologia|fisica|quimica|astronomia|investigacion/,
      technology: /tecnologia|computador|internet|inteligencia artificial|software/,
      sports: /deporte|futbol|baloncesto|tenis|olimpiada|formula 1/
    };
    const topic = Object.entries(groups).find(([,pattern]) => pattern.test(query))?.[0] || "general";
    const config = window.OPEN_PLAY_SUPABASE || {
      url: "https://esjupxwmlfybezyeocnr.supabase.co",
      publishableKey: "sb_publishable_yTlxopFbN_Ti9vtC4WsWnA_kCeSYm7g"
    };
    fetch(config.url + "/rest/v1/search_topic_events", {
      method: "POST",
      headers: { apikey: config.publishableKey, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ topic_key: topic }),
      keepalive: true
    }).catch(() => {});
  };
    const trackCommunity = (eventName, sectionKey) => {
    if (!readChoice()?.analytics) return;
    const allowedEvents = new Set([
      "community_comment_submit",
      "community_review_submit",
      "community_like",
      "community_share"
    ]);
    if (!allowedEvents.has(eventName)) return;
    ensureDataLayer();
    const safeSection = typeof sectionKey === "string" && /^[a-z0-9_-]{1,40}$/i.test(sectionKey)
      ? sectionKey
      : "general";
    window.gtag("event", eventName, {
      community_section: safeSection,
      event_category: "community"
    });
  };
  window.OPENPLAY_ANALYTICS = Object.freeze({ trackChallenge, trackSearch, trackCommunity });
  const render = () => {
    const t = strings();
    let root = document.getElementById("op-privacy-consent");
    if (!root) {
      root = document.createElement("div");
      root.id = "op-privacy-consent";
      document.body.appendChild(root);
    }
    const existing = readChoice();
    root.innerHTML = "";
    const manage = document.createElement("button");
    manage.type = "button";
    manage.className = "op-privacy-manage";
    manage.textContent = t.manage;
    manage.setAttribute("aria-label", ({es:"Cambiar preferencias de privacidad",en:"Change privacy preferences",it:"Modifica le preferenze sulla privacy",fr:"Modifier les préférences de confidentialité",pt:"Alterar preferências de privacidade",de:"Datenschutzeinstellungen ändern"})[lang()]);
    manage.addEventListener("click", () => showPanel(true));
    root.appendChild(manage);
    if (!existing || root.dataset.forceOpen === "true") showPanel(false);
  };
  const showPanel = (settingsMode) => {
    const t = strings();
    const root = document.getElementById("op-privacy-consent");
    if (!root) return;
    root.dataset.forceOpen = "true";
    const panel = document.createElement("section");
    panel.className = "op-privacy-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "false");
    panel.setAttribute("aria-labelledby", "op-privacy-title");
    panel.innerHTML = `
      <div class="op-privacy-top"><p class="op-privacy-kicker">OPEN PLAY · ${({es:"PRIVACIDAD",en:"PRIVACY",it:"PRIVACY",fr:"CONFIDENTIALITÉ",pt:"PRIVACIDADE",de:"DATENSCHUTZ"})[lang()]}</p><button type="button" class="op-privacy-close" aria-label="${({es:"Cerrar",en:"Close",it:"Chiudi",fr:"Fermer",pt:"Fechar",de:"Schließen"})[lang()]}">×</button></div>
      <h2 id="op-privacy-title">${t.title}</h2>
      <p class="op-privacy-description">${t.body}</p>
      <p class="op-privacy-link"><a href="legal.html#privacidad">${t.privacy}</a></p>
      <div class="op-privacy-options" ${settingsMode ? "" : "hidden"}>
        <label class="op-privacy-option"><input id="op-analytics-choice" type="checkbox" ${readChoice()?.analytics ? "checked" : ""}><span><strong>${t.analytics}</strong><small>${t.analyticsHelp}</small></span></label>
      </div>
      <div class="op-privacy-actions">
        <button type="button" class="op-privacy-accept">${t.accept}</button>
        <button type="button" class="op-privacy-reject">${t.reject}</button>
        <button type="button" class="op-privacy-settings">${settingsMode ? t.save : t.settings}</button>
      </div>`;
    root.querySelector(".op-privacy-panel")?.remove();
    root.appendChild(panel);
    panel.querySelector(".op-privacy-close").addEventListener("click", () => { root.dataset.forceOpen = "false"; panel.remove(); });
    panel.querySelector(".op-privacy-accept").addEventListener("click", () => { root.dataset.forceOpen = "false"; saveChoice(true); });
    panel.querySelector(".op-privacy-reject").addEventListener("click", () => { root.dataset.forceOpen = "false"; saveChoice(false); });
    panel.querySelector(".op-privacy-settings").addEventListener("click", () => {
      if (!settingsMode) { showPanel(true); return; }
      const enabled = !!panel.querySelector("#op-analytics-choice")?.checked;
      root.dataset.forceOpen = "false";
      saveChoice(enabled);
    });
  };
  const start = () => {
    ensureDataLayer();
    const choice = readChoice();
    if (choice?.analytics === true) {
      updateGoogleConsent(true);
      loadGoogleTags();
    } else if (choice?.analytics === false) {
      updateGoogleConsent(false);
    }
    render();
    const observer = new MutationObserver(() => {
      const root = document.getElementById("op-privacy-consent");
      if (!root) return;
      const panelOpen = !!root.querySelector(".op-privacy-panel");
      if (panelOpen) {
        const settingsMode = !!root.querySelector(".op-privacy-options:not([hidden])");
        showPanel(settingsMode);
      } else {
        render();
      }
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();