(()=>{"use strict";
const copy={
es:{label:"Conoce OPEN PLAY",title:"¡Hola! Soy tu guía de OPEN PLAY",intro:"Te mostraré de forma sencilla qué puedes encontrar aquí y cómo explorar la plataforma.",chapters:[
["¿Qué es OPEN PLAY?","OPEN PLAY es un espacio independiente de cultura, conocimiento y aprendizaje. Reúne rutas para descubrir arte, ideas, historias y conocimientos. No es solo entretenimiento: busca despertar la curiosidad, conectar perspectivas y acercarte a fuentes y creadores."],
["Explora las áreas","En Arte y medios encontrarás arte, fotografía, cine, música y literatura. En Diseño e innovación descubrirás diseño, arquitectura y tecnología. En Historia y conocimiento podrás explorar historia, ciencia y deportes. Cada tarjeta te lleva a una sección especializada."],
["Usa el menú y el buscador","El menú superior organiza las rutas principales. Abre Explorar para ver el catálogo, descubrir temas y acceder a los desafíos. Usa el buscador para localizar contenidos por palabra o tema. Selecciona una tarjeta para entrar y sigue sus enlaces para profundizar."],
["Aprende y participa","En Trivias y juegos puedes poner a prueba lo que sabes y avanzar por desafíos. En El Hilo Rojo encontrarás artículos y conversaciones editoriales. En Comunidad puedes compartir opiniones, sugerencias y recursos; los comentarios se revisan antes de publicarse."],
["Tu idioma y tu experiencia","Usa los botones de idioma del encabezado para cambiar entre español, inglés, italiano, francés, portugués de Brasil y alemán. También puedes ajustar la accesibilidad y el tamaño de lectura desde las herramientas disponibles en la página."],
["¡Comienza a descubrir!","No necesitas conocerlo todo para empezar. Elige un tema, explora sus tarjetas, sigue una pregunta y descubre nuevas conexiones. En OPEN PLAY, la curiosidad es el mejor punto de partida. ¡Bienvenido!"]]},
en:{label:"Explore OPEN PLAY",title:"Hello! I’m your OPEN PLAY guide",intro:"I’ll show you what you can find here and how to explore the platform.",chapters:[
["What is OPEN PLAY?","OPEN PLAY is an independent space for culture, knowledge and learning. It brings together paths to discover art, ideas, history and knowledge. It is more than entertainment: it encourages curiosity, connects perspectives and points you toward sources and creators."],
["Explore the sections","Under Art & Media you’ll find art, photography, film, music and literature. Design & Innovation covers design, architecture and technology. History & Knowledge opens paths into history, science and sports. Each card takes you to a dedicated section."],
["Use the menu and search","The top menu organizes the main paths. Open Explore to browse the catalogue, discover topics and find challenges. Use search to find content by keyword or subject. Select a card to enter a section and follow its links to learn more."],
["Learn and take part","Quizzes & Games let you test what you know and progress through challenges. El Hilo Rojo features editorial articles and conversations. In Community, you can share opinions, suggestions and resources; comments are reviewed before publication."],
["Language and accessibility","Use the language buttons in the header to switch between Spanish, English, Italian, French, Brazilian Portuguese and German. You can also adjust accessibility and reading size using the tools available on the page."],
["Start discovering!","You don’t need to know everything to begin. Choose a subject, explore its cards, follow a question and find new connections. At OPEN PLAY, curiosity is the best starting point. Welcome!"]]},
it:{label:"Scopri OPEN PLAY",title:"Ciao! Sono la guida di OPEN PLAY",intro:"Ti mostrerò cosa puoi trovare qui e come esplorare la piattaforma.",chapters:[
["Che cos’è OPEN PLAY?","OPEN PLAY è uno spazio indipendente dedicato a cultura, conoscenza e apprendimento. Riunisce percorsi per scoprire arte, idee, storia e saperi. Non è solo intrattenimento: stimola la curiosità, mette in relazione prospettive e ti avvicina a fonti e creatori."],
["Esplora le sezioni","In Arte e media trovi arte, fotografia, cinema, musica e letteratura. Design e innovazione comprende design, architettura e tecnologia. Storia e conoscenza apre percorsi nella storia, nella scienza e nello sport. Ogni scheda conduce a una sezione dedicata."],
["Usa il menu e la ricerca","Il menu in alto organizza i percorsi principali. Apri Esplora per consultare il catalogo, scoprire argomenti e trovare le sfide. Usa la ricerca per trovare contenuti tramite parole o temi. Seleziona una scheda e segui i collegamenti per approfondire."],
["Impara e partecipa","Quiz e giochi ti permettono di mettere alla prova ciò che sai e avanzare nelle sfide. El Hilo Rojo propone articoli e conversazioni editoriali. Nella Comunità puoi condividere opinioni, suggerimenti e risorse; i commenti vengono moderati prima della pubblicazione."],
["Lingua e accessibilità","Usa i pulsanti della lingua nell’intestazione per passare tra spagnolo, inglese, italiano, francese, portoghese brasiliano e tedesco. Puoi anche regolare l’accessibilità e la dimensione del testo con gli strumenti disponibili."],
["Inizia a scoprire!","Non devi sapere tutto per iniziare. Scegli un argomento, esplora le schede, segui una domanda e trova nuove connessioni. In OPEN PLAY la curiosità è il miglior punto di partenza. Benvenuto!"]]},
fr:{label:"Découvrir OPEN PLAY",title:"Bonjour ! Je suis le guide OPEN PLAY",intro:"Je vais vous montrer ce que vous pouvez découvrir ici et comment explorer la plateforme.",chapters:[
["Qu’est-ce que OPEN PLAY ?","OPEN PLAY est un espace indépendant consacré à la culture, au savoir et à l’apprentissage. Il propose des parcours pour découvrir l’art, les idées, l’histoire et les connaissances. Plus qu’un divertissement, il stimule la curiosité, relie les perspectives et vous rapproche des sources et des créateurs."],
["Explorez les rubriques","Dans Arts et médias, découvrez l’art, la photographie, le cinéma, la musique et la littérature. Design et innovation présente le design, l’architecture et la technologie. Histoire et connaissance ouvre des parcours vers l’histoire, les sciences et le sport. Chaque carte mène à une rubrique spécialisée."],
["Utilisez le menu et la recherche","Le menu supérieur organise les principaux parcours. Ouvrez Explorer pour consulter le catalogue, découvrir des thèmes et accéder aux défis. Utilisez la recherche par mot-clé ou sujet. Sélectionnez une carte puis suivez ses liens pour approfondir."],
["Apprendre et participer","Les quiz et jeux vous permettent de tester vos connaissances et de progresser. El Hilo Rojo propose des articles et des échanges éditoriaux. Dans la Communauté, partagez vos avis, suggestions et ressources ; les commentaires sont modérés avant publication."],
["Langue et accessibilité","Les boutons de langue en haut de page permettent de choisir l’espagnol, l’anglais, l’italien, le français, le portugais brésilien ou l’allemand. Vous pouvez aussi régler l’accessibilité et la taille du texte avec les outils disponibles."],
["À vous de découvrir !","Inutile de tout savoir pour commencer. Choisissez un sujet, explorez les cartes, suivez une question et découvrez de nouveaux liens. Sur OPEN PLAY, la curiosité est le meilleur point de départ. Bienvenue !"]]},
"pt-BR":{label:"Conheça a OPEN PLAY",title:"Olá! Sou o guia da OPEN PLAY",intro:"Vou mostrar o que você pode encontrar aqui e como explorar a plataforma.",chapters:[
["O que é a OPEN PLAY?","A OPEN PLAY é um espaço independente de cultura, conhecimento e aprendizagem. Reúne caminhos para descobrir arte, ideias, história e saberes. É mais do que entretenimento: estimula a curiosidade, conecta perspectivas e aproxima você de fontes e criadores."],
["Explore as seções","Em Arte e mídia, você encontra arte, fotografia, cinema, música e literatura. Design e inovação reúne design, arquitetura e tecnologia. História e conhecimento apresenta caminhos pela história, ciência e esportes. Cada cartão leva a uma seção especializada."],
["Use o menu e a busca","O menu superior organiza os principais caminhos. Abra Explorar para consultar o catálogo, descobrir temas e acessar os desafios. Use a busca para localizar conteúdos por palavra ou assunto. Selecione um cartão e siga os links para saber mais."],
["Aprenda e participe","Em Quizzes e jogos, você pode testar seus conhecimentos e avançar pelos desafios. El Hilo Rojo reúne artigos e conversas editoriais. Na Comunidade, compartilhe opiniões, sugestões e recursos; os comentários são revisados antes da publicação."],
["Idioma e acessibilidade","Use os botões de idioma no cabeçalho para alternar entre espanhol, inglês, italiano, francês, português do Brasil e alemão. Você também pode ajustar a acessibilidade e o tamanho da leitura com as ferramentas disponíveis."],
["Comece a descobrir!","Você não precisa saber tudo para começar. Escolha um tema, explore os cartões, siga uma pergunta e descubra novas conexões. Na OPEN PLAY, a curiosidade é o melhor ponto de partida. Boas-vindas!"]]},
de:{label:"OPEN PLAY entdecken",title:"Hallo! Ich bin dein OPEN-PLAY-Guide",intro:"Ich zeige dir, was du hier entdecken kannst und wie du die Plattform nutzt.",chapters:[
["Was ist OPEN PLAY?","OPEN PLAY ist ein unabhängiger Ort für Kultur, Wissen und Lernen. Die Plattform bietet Wege, Kunst, Ideen, Geschichte und Wissen zu entdecken. Sie ist mehr als Unterhaltung: Sie weckt Neugier, verbindet Perspektiven und führt zu Quellen und Kulturschaffenden."],
["Entdecke die Bereiche","Unter Kunst und Medien findest du Kunst, Fotografie, Film, Musik und Literatur. Design und Innovation umfasst Design, Architektur und Technologie. Geschichte und Wissen führt zu Geschichte, Wissenschaft und Sport. Jede Karte öffnet einen eigenen Themenbereich."],
["Menü und Suche verwenden","Das Menü oben ordnet die wichtigsten Bereiche. Öffne Entdecken, um den Katalog zu durchsuchen, Themen zu finden und Herausforderungen aufzurufen. Mit der Suche findest du Inhalte nach Stichwort oder Thema. Wähle eine Karte und folge den Links, um mehr zu erfahren."],
["Lernen und mitmachen","Bei Quiz und Spielen kannst du dein Wissen testen und Herausforderungen meistern. El Hilo Rojo bietet redaktionelle Beiträge und Gespräche. In der Community kannst du Meinungen, Vorschläge und Ressourcen teilen; Kommentare werden vor der Veröffentlichung geprüft."],
["Sprache und Barrierefreiheit","Mit den Sprachschaltflächen oben wechselst du zwischen Spanisch, Englisch, Italienisch, Französisch, brasilianischem Portugiesisch und Deutsch. Außerdem kannst du die Barrierefreiheit und die Schriftgröße mit den verfügbaren Werkzeugen anpassen."],
["Entdecke jetzt!","Du musst nicht alles wissen, um anzufangen. Wähle ein Thema, erkunde die Karten, folge einer Frage und entdecke neue Verbindungen. Bei OPEN PLAY ist Neugier der beste Anfang. Willkommen!"]]}
};
function pageContext(){
 const path=location.pathname.split("/").pop()||"index.html";
 if(path==="index.html"||path==="")return null;
 if(/^(admin-|analytics-admin|backups)/i.test(path))return null;
 const heading=document.querySelector("main h1:not([hidden]),h1:not([hidden])");
 const title=(heading?.textContent||document.title.split("|")[0]).replace(/\\s+/g," ").trim();
 const description=(document.querySelector('meta[name="description"]')?.content||"").trim();
 const t={
 es:["Explora esta sección: ","Aquí encontrarás contenidos relacionados con "+title+". "+description+" Recorre las tarjetas y apartados, abre los enlaces para profundizar y utiliza el menú para descubrir temas relacionados."],
 en:["Explore this section: ","This area brings together content about "+title+". "+description+" Browse the cards and sections, follow links to learn more, and use the menu to discover related topics."],
 it:["Esplora questa sezione: ","Qui trovi contenuti dedicati a "+title+". "+description+" Esplora le schede e le sezioni, segui i link per approfondire e usa il menu per scoprire argomenti correlati."],
 fr:["Explorez cette rubrique : ","Vous trouverez ici des contenus consacrés à "+title+". "+description+" Parcourez les cartes et les rubriques, suivez les liens pour approfondir et utilisez le menu pour découvrir des sujets connexes."],
 "pt-BR":["Explore esta seção: ","Aqui você encontra conteúdos sobre "+title+". "+description+" Explore os cartões e as áreas, siga os links para saber mais e use o menu para descobrir assuntos relacionados."],
 de:["Entdecke diesen Bereich: ","Hier findest du Inhalte zu "+title+". "+description+" Sieh dir die Karten und Abschnitte an, folge den Links für weitere Informationen und entdecke über das Menü verwandte Themen."]
 };
 const pair=t[lang]||t.es;
 return pair;
}
function getChapters(){const base=(copy[lang]||copy.es).chapters.slice();const context=pageContext();if(context)base.push(context);return base;}
let lang="es",step=0,synth=window.speechSynthesis,utter=null;
const $=id=>document.getElementById(id);
function render(){const d=copy[lang]||copy.es,chapters=getChapters(),c=chapters[step],ui=({es:{prev:"Anterior",listen:"▶ Escuchar",stop:"■ Detener",close:"Cerrar"},en:{prev:"Previous",listen:"▶ Listen",stop:"■ Stop",close:"Close"},it:{prev:"Indietro",listen:"▶ Ascolta",stop:"■ Ferma",close:"Chiudi"},fr:{prev:"Précédent",listen:"▶ Écouter",stop:"■ Arrêter",close:"Fermer"},"pt-BR":{prev:"Anterior",listen:"▶ Ouvir",stop:"■ Parar",close:"Fechar"},de:{prev:"Zurück",listen:"▶ Anhören",stop:"■ Stoppen",close:"Schließen"}}[lang]);$("op-owl-prev").textContent=ui.prev;$("op-owl-speak").textContent=ui.listen;$("op-owl-stop").textContent=ui.stop;$("op-owl-close").setAttribute("aria-label",ui.close);$("op-owl-title").textContent=d.title;$("op-owl-intro").textContent=d.intro;$("op-owl-chapter").textContent=(step+1)+" / "+chapters.length+" · "+c[0];$("op-owl-copy").textContent=c[1];$("op-owl-progress-fill").style.width=((step+1)/chapters.length*100)+"%";$("op-owl-prev").disabled=step===0;$("op-owl-next").textContent=step===chapters.length-1?({es:"Repetir",en:"Replay",it:"Ripeti",fr:"Recommencer","pt-BR":"Repetir",de:"Wiederholen"}[lang]):({es:"Siguiente",en:"Next",it:"Avanti",fr:"Suivant","pt-BR":"Próximo",de:"Weiter"}[lang]);$("op-owl-launch-label").textContent=d.label}
function setLang(value){lang=copy[value]?value:"es";step=0;stop();render()}
function stop(){if(synth)synth.cancel();$("op-owl-guide").classList.remove("is-speaking");$("op-owl-status").textContent="";utter=null}
function chooseNarratorVoice(locale){
if(!synth)return null;
const voices=synth.getVoices()||[];
const prefix=locale.toLowerCase().split("-")[0];
const matching=voices.filter(v=>(v.lang||"").toLowerCase().startsWith(prefix));
if(!matching.length)return null;
const preferred=matching.filter(v=>/natural|neural|premium|enhanced|google|microsoft/i.test(v.name||""));
const pool=preferred.length?preferred:matching;
return pool.find(v=>(v.lang||"").toLowerCase()===locale.toLowerCase())||pool[0];
}
function speak(){
if(!synth||!("SpeechSynthesisUtterance"in window)){
$("op-owl-status").textContent=({es:"La voz no está disponible en este navegador.",en:"Speech is not available in this browser.",it:"La voce non è disponibile in questo browser.",fr:"La voix n’est pas disponible dans ce navigateur.","pt-BR":"A voz não está disponível neste navegador.",de:"Sprachausgabe ist in diesem Browser nicht verfügbar."}[lang]);return}
stop();
const c=getChapters()[step],locale=({es:"es-ES",en:"en-CA",it:"it-IT",fr:"fr-FR","pt-BR":"pt-BR",de:"de-DE"}[lang]);
utter=new SpeechSynthesisUtterance(c[0]+". "+c[1]);
utter.lang=locale;
utter.rate=.91;
utter.pitch=.96;
utter.volume=1;
const voice=chooseNarratorVoice(locale);
if(voice)utter.voice=voice;
utter.onstart=()=>{
$("op-owl-guide").classList.add("is-speaking");
$("op-owl-status").textContent=({es:"O+P está compartiendo esta idea…",en:"O+P is sharing this idea…",it:"O+P sta condividendo questa idea…",fr:"O+P partage cette idée…","pt-BR":"O+P está compartilhando esta ideia…",de:"O+P teilt diesen Gedanken…"}[lang]);
};
utter.onend=()=>{$("op-owl-guide").classList.remove("is-speaking");$("op-owl-status").textContent=""};
utter.onerror=()=>{$("op-owl-guide").classList.remove("is-speaking");$("op-owl-status").textContent=({es:"No se pudo reproducir la voz. Comprueba las voces disponibles en tu navegador.",en:"The voice could not be played. Check the voices available in your browser.",it:"Impossibile riprodurre la voce. Controlla le voci disponibili nel browser.",fr:"La voix n’a pas pu être lue. Vérifiez les voix disponibles dans votre navigateur.","pt-BR":"Não foi possível reproduzir a voz. Confira as vozes disponíveis no navegador.",de:"Die Stimme konnte nicht wiedergegeben werden. Prüfe die verfügbaren Browser-Stimmen."}[lang])};
synth.speak(utter);
}
function gesture(name){const mascot=$("op-owl-mascot");if(!mascot)return;mascot.classList.remove("gesture-"+name);void mascot.offsetWidth;mascot.classList.add("gesture-"+name);mascot.addEventListener("animationend",()=>mascot.classList.remove("gesture-"+name),{once:true})}
function open(){ $("op-owl-panel").hidden=false;$("op-owl-launch").setAttribute("aria-expanded","true");render();gesture("greet")}
function close(){stop();$("op-owl-panel").hidden=true;$("op-owl-launch").setAttribute("aria-expanded","false")}
const init=()=>{
const host=document.createElement("div");host.id="op-owl-guide";host.innerHTML='<button id="op-owl-launch" type="button" aria-expanded="false" aria-controls="op-owl-panel"><img src="images/openplay/owl-op-guide-animated.svg?v=20261223-layered1" alt=""><span id="op-owl-launch-label">Conoce OPEN PLAY</span></button><section id="op-owl-panel" role="dialog" aria-modal="false" aria-labelledby="op-owl-title" hidden><div class="op-owl-head"><img id="op-owl-mascot" src="images/openplay/owl-op-guide-animated.svg?v=20261223-layered1" alt="Búho guía O + P"><div><h2 id="op-owl-title"></h2><p id="op-owl-intro"></p></div><button id="op-owl-close" type="button" aria-label="Close">×</button></div><p id="op-owl-chapter"></p><p id="op-owl-copy" aria-live="polite"></p><div class="op-owl-controls"><button id="op-owl-prev" type="button">Anterior</button><button id="op-owl-next" class="primary" type="button">Siguiente</button><button id="op-owl-speak" type="button">▶ Escuchar</button><button id="op-owl-stop" type="button">■ Detener</button></div><div id="op-owl-progress"><span id="op-owl-progress-fill"></span></div><p id="op-owl-status" role="status" aria-live="polite"></p></section>';
document.body.append(host);render();
$("op-owl-launch").addEventListener("click",()=> $("op-owl-panel").hidden?open():close());$("op-owl-close").addEventListener("click",close);
$("op-owl-prev").addEventListener("click",()=>{stop();step=Math.max(0,step-1);render();gesture("explain")});
$("op-owl-next").addEventListener("click",()=>{stop();step=step===getChapters().length-1?0:step+1;render();gesture("explain")});
$("op-owl-speak").addEventListener("click",speak);$("op-owl-stop").addEventListener("click",stop);
document.querySelectorAll(".language-option[data-language]").forEach(b=>b.addEventListener("click",()=>setLang(b.dataset.language)));try{setLang(localStorage.getItem("openPlayLanguage")||"es")}catch{setLang("es")}
};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();