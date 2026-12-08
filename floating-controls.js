/* OPEN PLAY — floating accessibility controls for pages without the homepage shell. */
(()=>{
  if(document.querySelector(".accessibility-tools"))return;
  const host=document.createElement("div");
  host.className="accessibility-tools";
  host.innerHTML=`
    <button id="accessibility-toggle" class="accessibility-toggle" type="button" aria-expanded="false" aria-controls="accessibility-panel"><span aria-hidden="true">◉</span> <span data-en="Accessibility">Accesibilidad</span></button>
    <section id="accessibility-panel" class="accessibility-panel" aria-label="Preferencias de accesibilidad" aria-labelledby="accessibility-heading" hidden>
      <h2 id="accessibility-heading" data-en="Customize your experience">Personaliza tu experiencia</h2>
      <label for="font-size-setting" data-en="Text size">Tamaño del texto</label>
      <select id="font-size-setting"><option value="normal" data-en="Normal">Normal</option><option value="large" data-en="Large">Grande</option><option value="xlarge" data-en="Extra large">Muy grande</option></select>
      <label class="setting-check"><input id="contrast-setting" type="checkbox"> <span data-en="High contrast">Alto contraste</span></label>
      <label class="setting-check"><input id="spacing-setting" type="checkbox"> <span data-en="Increased reading spacing">Mayor espaciado de lectura</span></label>
      <label class="setting-check"><input id="light-setting" type="checkbox"> <span data-en="Light mode">Modo claro</span></label>
      <label class="setting-check"><input id="underline-setting" type="checkbox"> <span data-en="Underline links">Subrayar enlaces</span></label>
      <label class="setting-check"><input id="motion-setting" type="checkbox"> <span data-en="Reduce motion">Reducir movimiento</span></label>
      <div class="reading-tools" aria-labelledby="reading-tools-heading">
        <h3 id="reading-tools-heading" data-en="Read aloud">Lectura en voz alta</h3>
        <div class="reading-buttons"><button id="read-aloud-start" type="button" data-en="Read">Leer</button><button id="read-aloud-pause" type="button" data-en="Pause">Pausar</button><button id="read-aloud-stop" type="button" data-en="Stop">Detener</button></div>
        <label for="speech-rate" data-en="Reading speed">Velocidad de lectura</label>
        <select id="speech-rate"><option value="0.8" data-en="Slow">Lenta</option><option value="1" selected data-en="Normal">Normal</option><option value="1.2" data-en="Fast">Rápida</option></select>
        <p id="speech-status" class="accessibility-note" role="status" aria-live="polite">Selecciona un texto o inicia la lectura del contenido.</p>
      </div>
      <button id="reset-accessibility" type="button" class="reset-accessibility" data-en="Reset preferences">Restablecer preferencias</button>
      <p class="accessibility-note" data-en="Your preferences are saved on this device. Read aloud depends on the voices available in your browser.">Tus preferencias se guardan en este dispositivo. La lectura en voz alta depende de las voces disponibles en tu navegador.</p>
    </section>`;
  document.body.insertBefore(host,document.body.firstChild);
  const panel=host.querySelector("#accessibility-panel");
  const toggle=host.querySelector("#accessibility-toggle");
  const controls={
    font:host.querySelector("#font-size-setting"),
    contrast:host.querySelector("#contrast-setting"),
    spacing:host.querySelector("#spacing-setting"),
    light:host.querySelector("#light-setting"),
    underline:host.querySelector("#underline-setting"),
    motion:host.querySelector("#motion-setting")
  };
  const defaults={font:"normal",contrast:false,spacing:false,light:false,underline:false,motion:false};
  const language=()=>document.documentElement.lang==="en"?"en":"es";
  const message=(es,en)=>language()==="en"?en:es;
  const read=()=>{try{const saved=JSON.parse(localStorage.getItem("openPlayAccessibility")||"{}");return {...defaults,...saved,font:["normal","large","xlarge"].includes(saved.font)?saved.font:"normal"};}catch{return {...defaults};}};
  const apply=value=>{
    document.documentElement.dataset.textSize=value.font;
    document.documentElement.classList.toggle("high-contrast",!!value.contrast);
    document.documentElement.classList.toggle("wide-reading",!!value.spacing);
    document.documentElement.classList.toggle("light-mode",!!value.light);
    document.documentElement.classList.toggle("underline-links",!!value.underline);
    document.documentElement.classList.toggle("reduce-motion",!!value.motion);
    Object.entries(controls).forEach(([key,control])=>{if(key==="font")control.value=value.font;else control.checked=!!value[key];});
  };
  let settings=read();apply(settings);
  const save=()=>{settings={font:controls.font.value,contrast:controls.contrast.checked,spacing:controls.spacing.checked,light:controls.light.checked,underline:controls.underline.checked,motion:controls.motion.checked};apply(settings);try{localStorage.setItem("openPlayAccessibility",JSON.stringify(settings));}catch{}};
  const close=()=>{panel.hidden=true;toggle.setAttribute("aria-expanded","false");toggle.focus();};
  toggle.addEventListener("click",()=>{const opening=toggle.getAttribute("aria-expanded")!=="true";toggle.setAttribute("aria-expanded",String(opening));panel.hidden=!opening;if(opening)panel.querySelector("select")?.focus();});
  Object.values(controls).forEach(control=>control.addEventListener("change",save));
  host.querySelector("#reset-accessibility").addEventListener("click",()=>{settings={...defaults};apply(settings);try{localStorage.removeItem("openPlayAccessibility");}catch{}controls.font.focus();});
  document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!panel.hidden)close();});
  document.addEventListener("click",event=>{if(!panel.hidden&&!panel.contains(event.target)&&!toggle.contains(event.target)){panel.hidden=true;toggle.setAttribute("aria-expanded","false");}});
  const start=host.querySelector("#read-aloud-start"),pause=host.querySelector("#read-aloud-pause"),stop=host.querySelector("#read-aloud-stop"),rate=host.querySelector("#speech-rate"),status=host.querySelector("#speech-status");
  const supported="speechSynthesis" in window&&"SpeechSynthesisUtterance" in window;
  const setStatus=(es,en)=>{status.textContent=message(es,en);};
  if(!supported){[start,pause,stop,rate].forEach(el=>el.disabled=true);setStatus("La lectura en voz alta no está disponible en este navegador.","Read-aloud is not available in this browser.");}
  else{
    start.addEventListener("click",()=>{
      const selected=window.getSelection()?.toString().trim(),main=document.querySelector("main"),content=selected||(main?.innerText||"").trim();
      if(!content){setStatus("No se encontró texto para leer.","No text was found to read.");return;}
      window.speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(content.slice(0,18000));
      utterance.lang=language()==="en"?"en-CA":"es-ES";utterance.rate=Number(rate.value||1);
      utterance.onstart=()=>setStatus("Lectura en curso.","Reading in progress.");utterance.onend=()=>setStatus("Lectura finalizada.","Reading finished.");
      utterance.onerror=()=>setStatus("No fue posible completar la lectura.","Reading could not be completed.");
      window.speechSynthesis.speak(utterance);
    });
    pause.addEventListener("click",()=>{if(window.speechSynthesis.speaking&&!window.speechSynthesis.paused){window.speechSynthesis.pause();setStatus("Lectura pausada.","Reading paused.");}else if(window.speechSynthesis.paused){window.speechSynthesis.resume();setStatus("Lectura reanudada.","Reading resumed.");}else setStatus("Primero inicia la lectura.","Start reading first.");});
    stop.addEventListener("click",()=>{window.speechSynthesis.cancel();setStatus("Lectura detenida.","Reading stopped.");});
    window.addEventListener("pagehide",()=>window.speechSynthesis.cancel());
  }
  const translate=()=>{const en=language()==="en";host.querySelectorAll("[data-en]").forEach(el=>{if(el.tagName==="OPTION")el.textContent=el.dataset.en;else if(el.childElementCount===0)el.textContent=en?el.dataset.en:el.textContent;});};
  // Preserve the Spanish labels as the default; the site language switch can update the English labels.
  const spanish=new Map([...host.querySelectorAll("[data-en]")].map(el=>[el,el.textContent]));
  const refresh=()=>{const en=language()==="en";spanish.forEach((es,el)=>{if(el.tagName==="OPTION"||el.childElementCount===0)el.textContent=en?el.dataset.en:es;});};
  new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  refresh();
})();