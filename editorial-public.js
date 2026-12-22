(() => {
"use strict";
const config=window.OPEN_PLAY_SUPABASE,blog=location.pathname.includes("rincon-de-pepe")?"rincon-de-pepe-buenahora":"el-hilo-rojo";
const languages=["es","en","it","fr","pt-BR","de"];
const copy={
es:{back:"← Volver a OPEN PLAY",hiloEyebrow:"OPEN PLAY · BLOG DE IDEAS Y CONEXIONES",hiloTitle:"El Hilo Rojo",hiloTag:"Donde las ideas se encuentran.",hiloSub:"Un espacio dedicado a descubrir las conexiones invisibles entre el arte, la historia, la ciencia y la cultura. Porque ninguna idea nace aislada, aquí tiramos del hilo para entender el panorama completo.",intro:"PRESENTACIÓN",introTitle:"Bienvenido a El Hilo Rojo",opening:"Cuenta una antigua leyenda que existe un hilo rojo invisible que conecta a aquellas personas destinadas a encontrarse, sin importar el tiempo, el lugar o las circunstancias. En este espacio, creemos que con el conocimiento ocurre exactamente lo mismo.",p2:"A menudo aprendemos el mundo en fragmentos: la historia por un lado, la ciencia por otro, el arte en una estantería aparte. El Hilo Rojo nace para demostrar que todo está conectado. Aquí exploramos las tramas ocultas entre disciplinas, épocas y culturas; seguimos el rastro de una idea desde la antigua Grecia hasta el cine moderno, o descubrimos cómo un hallazgo científico inspiró una obra maestra de la literatura.",p3:"Si tienes una mente curiosa y disfrutas uniendo los puntos que otros pasan por alto, toma un extremo del hilo y acompáñanos a tirar de él.",pepeEyebrow:"OPEN PLAY · ESPACIO DE AUTOR",pepeTitle:"El Rincón de Pepe Buenahora",pepeTag:"Un espacio para la escritura y las ideas.",pepeSub:"Un blog de Pepe Buenahora, escritor y editor colombiano. Muy pronto compartiremos aquí su presentación y los textos que darán vida a este espacio.",coming:"PRÓXIMAMENTE",author:"Autor",role:"Escritor y editor colombiano",byline:"La presentación editorial y los primeros contenidos se incorporarán cuando estén disponibles.",posts:"Últimos artículos",loading:"Cargando artículos…",empty:"Todavía no hay artículos publicados.",fallback:"Versión original",read:"Leer artículo"},
en:{back:"← Back to OPEN PLAY",hiloEyebrow:"OPEN PLAY · IDEAS & CONNECTIONS BLOG",hiloTitle:"The Red Thread",hiloTag:"Where ideas meet.",hiloSub:"A space dedicated to discovering the invisible connections between art, history, science and culture. No idea exists in isolation; here, we follow the thread to understand the bigger picture.",intro:"INTRODUCTION",introTitle:"Welcome to The Red Thread",opening:"An ancient legend tells of an invisible red thread connecting people destined to meet, regardless of time, place or circumstance. In this space, we believe knowledge works in much the same way.",p2:"We often learn about the world in fragments: history on one side, science on another, art on a separate shelf. The Red Thread exists to show that everything is connected. Here we explore hidden patterns across disciplines, eras and cultures; trace an idea from ancient Greece to modern cinema, or discover how a scientific breakthrough inspired a literary masterpiece.",p3:"If you have a curious mind and enjoy connecting the dots others overlook, take one end of the thread and follow it with us.",pepeEyebrow:"OPEN PLAY · AUTHOR SPACE",pepeTitle:"Pepe Buenahora's Corner",pepeTag:"A space for writing and ideas.",pepeSub:"A blog by Pepe Buenahora, Colombian writer and editor. His introduction and the texts that will bring this space to life will be shared here soon.",coming:"COMING SOON",author:"Author",role:"Colombian writer and editor",byline:"The editorial introduction and first contributions will be added when available.",posts:"Latest articles",loading:"Loading articles…",empty:"There are no published articles yet.",fallback:"Original version",read:"Read article"},
it:{back:"← Torna a OPEN PLAY",hiloEyebrow:"OPEN PLAY · BLOG DI IDEE E CONNESSIONI",hiloTitle:"Il Filo Rosso",hiloTag:"Dove le idee si incontrano.",hiloSub:"Uno spazio dedicato alla scoperta dei legami invisibili tra arte, storia, scienza e cultura. Nessuna idea nasce isolata: qui seguiamo il filo per comprendere il quadro completo.",intro:"PRESENTAZIONE",introTitle:"Benvenuti a Il Filo Rosso",opening:"Un'antica leggenda racconta di un filo rosso invisibile che unisce le persone destinate a incontrarsi, indipendentemente dal tempo, dal luogo o dalle circostanze. In questo spazio crediamo che lo stesso accada con la conoscenza.",p2:"Spesso impariamo il mondo a frammenti: la storia da una parte, la scienza dall'altra, l'arte su uno scaffale separato. Il Filo Rosso nasce per dimostrare che tutto è connesso. Esploriamo trame nascoste tra discipline, epoche e culture; seguiamo un'idea dall'antica Grecia al cinema moderno o scopriamo come una scoperta scientifica abbia ispirato un capolavoro letterario.",p3:"Se hai una mente curiosa e ami collegare i punti che altri non notano, prendi un capo del filo e seguici.",pepeEyebrow:"OPEN PLAY · SPAZIO D'AUTORE",pepeTitle:"L'Angolo di Pepe Buenahora",pepeTag:"Uno spazio dedicato alla scrittura e alle idee.",pepeSub:"Un blog di Pepe Buenahora, scrittore ed editore colombiano. Presto condivideremo qui la sua presentazione e i testi che daranno vita a questo spazio.",coming:"PROSSIMAMENTE",author:"Autore",role:"Scrittore ed editore colombiano",byline:"La presentazione editoriale e i primi contenuti saranno aggiunti appena disponibili.",posts:"Ultimi articoli",loading:"Caricamento articoli…",empty:"Non ci sono ancora articoli pubblicati.",fallback:"Versione originale",read:"Leggi l'articolo"},
fr:{back:"← Retour à OPEN PLAY",hiloEyebrow:"OPEN PLAY · BLOG D'IDÉES ET DE CONNEXIONS",hiloTitle:"Le Fil Rouge",hiloTag:"Là où les idées se rencontrent.",hiloSub:"Un espace consacré à la découverte des liens invisibles entre l'art, l'histoire, la science et la culture. Aucune idée n'existe isolément : suivons le fil pour comprendre l'ensemble.",intro:"PRÉSENTATION",introTitle:"Bienvenue au Fil Rouge",opening:"Une ancienne légende raconte qu'un fil rouge invisible relie les personnes destinées à se rencontrer, quels que soient le temps, le lieu ou les circonstances. Dans cet espace, nous pensons qu'il en va de même pour la connaissance.",p2:"Nous apprenons souvent le monde par fragments : l'histoire d'un côté, la science de l'autre, l'art sur une étagère à part. Le Fil Rouge est né pour montrer que tout est lié. Nous explorons les liens cachés entre disciplines, époques et cultures ; suivons une idée de la Grèce antique au cinéma moderne, ou découvrons comment une découverte scientifique a inspiré un chef-d'œuvre littéraire.",p3:"Si vous avez l'esprit curieux et aimez relier les points que d'autres ne voient pas, prenez un bout du fil et suivez-le avec nous.",pepeEyebrow:"OPEN PLAY · ESPACE D'AUTEUR",pepeTitle:"Le Coin de Pepe Buenahora",pepeTag:"Un espace consacré à l'écriture et aux idées.",pepeSub:"Un blog de Pepe Buenahora, écrivain et éditeur colombien. Sa présentation et les textes qui donneront vie à cet espace seront bientôt disponibles ici.",coming:"BIENTÔT",author:"Auteur",role:"Écrivain et éditeur colombien",byline:"La présentation éditoriale et les premiers contenus seront ajoutés dès qu'ils seront disponibles.",posts:"Derniers articles",loading:"Chargement des articles…",empty:"Aucun article n'a encore été publié.",fallback:"Version originale",read:"Lire l'article"},
"pt-BR":{back:"← Voltar para OPEN PLAY",hiloEyebrow:"OPEN PLAY · BLOG DE IDEIAS E CONEXÕES",hiloTitle:"O Fio Vermelho",hiloTag:"Onde as ideias se encontram.",hiloSub:"Um espaço dedicado a descobrir as conexões invisíveis entre arte, história, ciência e cultura. Nenhuma ideia nasce isolada: aqui seguimos o fio para compreender o panorama completo.",intro:"APRESENTAÇÃO",introTitle:"Bem-vindo ao Fio Vermelho",opening:"Uma antiga lenda conta que existe um fio vermelho invisível que conecta pessoas destinadas a se encontrar, independentemente do tempo, do lugar ou das circunstâncias. Neste espaço, acreditamos que com o conhecimento acontece exatamente o mesmo.",p2:"Muitas vezes aprendemos o mundo em fragmentos: a história de um lado, a ciência de outro, a arte em uma prateleira separada. O Fio Vermelho nasceu para mostrar que tudo está conectado. Exploramos as tramas ocultas entre disciplinas, épocas e culturas; seguimos o percurso de uma ideia da Grécia Antiga ao cinema moderno, ou descobrimos como uma descoberta científica inspirou uma obra-prima da literatura.",p3:"Se você tem uma mente curiosa e gosta de conectar pontos que passam despercebidos por outras pessoas, pegue uma ponta do fio e venha acompanhá-lo conosco.",pepeEyebrow:"OPEN PLAY · ESPAÇO DE AUTOR",pepeTitle:"O Cantinho de Pepe Buenahora",pepeTag:"Um espaço para a escrita e as ideias.",pepeSub:"Um blog de Pepe Buenahora, escritor e editor colombiano. Em breve, compartilharemos aqui sua apresentação e os textos que darão vida a este espaço.",coming:"EM BREVE",author:"Autor",role:"Escritor e editor colombiano",byline:"A apresentação editorial e os primeiros conteúdos serão adicionados quando estiverem disponíveis.",posts:"Artigos recentes",loading:"Carregando artigos…",empty:"Ainda não há artigos publicados.",fallback:"Versão original",read:"Ler artigo"},
de:{back:"← Zurück zu OPEN PLAY",hiloEyebrow:"OPEN PLAY · BLOG FÜR IDEEN UND VERBINDUNGEN",hiloTitle:"Der Rote Faden",hiloTag:"Wo Ideen zusammenfinden.",hiloSub:"Ein Ort, an dem die unsichtbaren Verbindungen zwischen Kunst, Geschichte, Wissenschaft und Kultur entdeckt werden. Keine Idee entsteht isoliert: Wir folgen dem roten Faden, um das Ganze zu verstehen.",intro:"VORSTELLUNG",introTitle:"Willkommen beim Roten Faden",opening:"Eine alte Legende erzählt von einem unsichtbaren roten Faden, der Menschen verbindet, die füreinander bestimmt sind – unabhängig von Zeit, Ort oder Umständen. Wir glauben, dass es mit Wissen ganz ähnlich ist.",p2:"Oft lernen wir die Welt in einzelnen Fragmenten kennen: Geschichte hier, Wissenschaft dort und Kunst in einem eigenen Regal. Der Rote Faden zeigt, dass alles miteinander verbunden ist. Wir erkunden verborgene Beziehungen zwischen Disziplinen, Epochen und Kulturen, verfolgen eine Idee vom antiken Griechenland bis zum modernen Kino oder entdecken, wie eine wissenschaftliche Erkenntnis ein Meisterwerk der Literatur inspirierte.",p3:"Wenn du neugierig bist und gerne Zusammenhänge erkennst, die anderen entgehen, nimm ein Ende des Fadens und folge ihm gemeinsam mit uns.",pepeEyebrow:"OPEN PLAY · AUTORENRAUM",pepeTitle:"Pepe Buenahoras Ecke",pepeTag:"Ein Ort für Schreiben und Ideen.",pepeSub:"Ein Blog von Pepe Buenahora, kolumbianischer Schriftsteller und Lektor. Seine Vorstellung und die ersten Texte werden hier in Kürze veröffentlicht.",coming:"DEMNÄCHST",author:"Autor",role:"Kolumbianischer Schriftsteller und Lektor",byline:"Die redaktionelle Vorstellung und die ersten Beiträge werden ergänzt, sobald sie vorliegen.",posts:"Neueste Artikel",loading:"Artikel werden geladen…",empty:"Es wurden noch keine Artikel veröffentlicht.",fallback:"Originalfassung",read:"Artikel lesen"}
};
let current="es";
const setText=(id,text)=>{const el=document.getElementById(id);if(el)el.textContent=text;};
function applyLanguage(lang){
 current=languages.includes(lang)?lang:"es";const t=copy[current];document.documentElement.lang=current;
 const sel=document.getElementById("blog-language");if(sel)sel.value=current;
 setText("blog-back",t.back);setText("blog-back-banner",t.back);setText("blog-language-label",({es:"Leer en otro idioma",en:"Read in another language",it:"Leggi in un\u2019altra lingua",fr:"Lire dans une autre langue","pt-BR":"Ler em outro idioma",de:"In einer anderen Sprache lesen"})[current]);setText("posts-heading",t.posts);
 if(blog==="el-hilo-rojo"){setText("blog-eyebrow",t.hiloEyebrow);setText("blog-title",t.hiloTitle);setText("blog-tagline",t.hiloTag);setText("blog-subtitle",t.hiloSub);setText("intro-kicker",t.intro);setText("intro-title",t.introTitle);setText("intro-opening",t.opening);setText("intro-p2",t.p2);setText("intro-p3",t.p3);}
 else{setText("blog-eyebrow",t.pepeEyebrow);setText("blog-title",t.pepeTitle);setText("blog-tagline",t.pepeTag);setText("blog-subtitle",t.pepeSub);setText("coming-label",t.coming);setText("author-label",t.author);setText("author-role",t.role);setText("byline-note",t.byline);}
 const posts=document.getElementById("published-posts");if(posts){const p=posts.querySelector(".muted");if(p)p.textContent=t.loading;}
 loadPosts();
}
function cleanRichHtml(value){
 const parsed=new DOMParser().parseFromString(String(value||""),"text/html");
 const allowed=new Set(["P","BR","H2","H3","STRONG","B","EM","I","UL","OL","LI","BLOCKQUOTE","A","DIV","FIGURE","FIGCAPTION","IMG"]);
 const cleanNode=node=>{
  if(node.nodeType===Node.TEXT_NODE)return document.createTextNode(node.textContent||"");
  if(node.nodeType!==Node.ELEMENT_NODE)return document.createDocumentFragment();
  if(!allowed.has(node.tagName)){const fragment=document.createDocumentFragment();[...node.childNodes].forEach(child=>fragment.append(cleanNode(child)));return fragment;}
  const el=document.createElement(node.tagName.toLowerCase());
  if(node.tagName==="A"){const href=node.getAttribute("href")||"";if(/^https?:\/\//i.test(href)){el.href=href;el.rel="noopener noreferrer";el.target="_blank";}}
  if(node.tagName==="DIV" && node.classList.contains("op-artwork-gallery")){
   el.className="op-artwork-gallery";
   el.style.display="grid";el.style.gridTemplateColumns="repeat(auto-fit,minmax(190px,1fr))";el.style.gap="14px";el.style.margin="24px 0 30px";
  }
  if(node.tagName==="FIGURE"){el.style.margin="0";}
  if(node.tagName==="FIGCAPTION"){el.style.fontSize="0.88em";el.style.marginTop="7px";}
  if(node.tagName==="IMG"){
   const src=node.getAttribute("src")||"";
   if(/^https:\/\/openplayculture\.com\//i.test(src)){
    el.src=src;el.alt=node.getAttribute("alt")||"";el.loading="lazy";
    el.style.display="block";el.style.width="100%";el.style.height="auto";el.style.borderRadius="10px";
   }
   return el;
  }
  [...node.childNodes].forEach(child=>el.append(cleanNode(child)));
  return el;
 };
 const fragment=document.createDocumentFragment();[...parsed.body.childNodes].forEach(node=>fragment.append(cleanNode(node)));return fragment;
}
function addPost(post,translation){
 const t=copy[current],title=translation?.title||post.title,excerpt=translation?.excerpt||post.excerpt,body=translation?.body||post.body;
 const format=translation?.body_format||post.body_format||"plain";
 const article=document.createElement("article");article.className="op-published-post";
 if(post.cover_image_url){const img=document.createElement("img");img.src=post.cover_image_url;img.alt=post.cover_image_alt||"";img.loading="lazy";article.append(img);}
 const kicker=document.createElement("p");kicker.className="op-blog-eyebrow";kicker.textContent=post.category||"OPEN PLAY";article.append(kicker);
 const h=document.createElement("h3");h.textContent=title;article.append(h);
 if(excerpt){const ex=document.createElement("p");ex.className="post-excerpt";ex.textContent=excerpt;article.append(ex);}
 const text=document.createElement("div");text.className="post-body";
 if(format==="html"){text.append(cleanRichHtml(body));}
 else{
  const sectionHeadings=[
   "Lucía Fernández: Oasis, cuando la realidad se convierte en espejismo",
   "Estey Ducuara: Train to Timbali, la memoria que viaja sobre el carbón",
   "Dos instalaciones, una conversación sobre nuestra existencia"
  ];
  String(body||"").split(/\n{2,}/).filter(Boolean).forEach(part=>{
   const clean=part.trim().replace(/[.!?]+$/,"");
   const heading=sectionHeadings.find(item=>item===clean);
   const el=document.createElement(heading?"h2":"p");el.textContent=part.trim();text.append(el);
  });
 }
 article.append(text);
 if(!translation||translation.language!==current){const note=document.createElement("small");note.className="post-language-note";note.textContent=t.fallback+": "+(post.source_language==="es"?"Español":"English");article.append(note);}
 document.getElementById("published-posts").append(article);
 addPostComments(post,article);
}

const commentCopy={
es:{heading:"Conversación",intro:"¿Qué te ha parecido este artículo? Comparte tu reflexión.",name:"Tu nombre",comment:"Tu comentario",send:"Enviar comentario",privacy:"Tu comentario quedará pendiente de revisión y solo será visible después de su aprobación.",success:"Gracias por participar. Tu comentario fue enviado y está pendiente de aprobación.",error:"No se pudo enviar el comentario. Inténtalo de nuevo.",empty:"Todavía no hay comentarios aprobados. ¡Puedes iniciar la conversación!",required:"Completa tu nombre y escribe un comentario."},
en:{heading:"Join the conversation",intro:"What did you think of this article? Share your thoughts.",name:"Your name",comment:"Your comment",send:"Submit comment",privacy:"Your comment will appear only after approval.",success:"Thank you. Your comment was submitted for review.",error:"Your comment could not be submitted. Please try again.",empty:"No approved comments yet. You can start the conversation!",required:"Please enter your name and a comment."},
it:{heading:"La conversazione",intro:"Cosa ne pensi di questo articolo? Condividi la tua riflessione.",name:"Il tuo nome",comment:"Il tuo commento",send:"Invia commento",privacy:"Il commento sarà visibile solo dopo l'approvazione.",success:"Grazie. Il commento è stato inviato per la revisione.",error:"Impossibile inviare il commento. Riprova.",empty:"Nessun commento approvato. Puoi iniziare tu!",required:"Inserisci il tuo nome e un commento."},
fr:{heading:"La conversation",intro:"Que pensez-vous de cet article ? Partagez votre réflexion.",name:"Votre nom",comment:"Votre commentaire",send:"Envoyer le commentaire",privacy:"Votre commentaire sera publié uniquement après approbation.",success:"Merci. Votre commentaire a été envoyé pour modération.",error:"Impossible d'envoyer le commentaire. Réessayez.",empty:"Aucun commentaire approuvé pour le moment. Lancez la conversation !",required:"Veuillez saisir votre nom et un commentaire."},
"pt-BR":{heading:"Vamos conversar",intro:"O que você achou deste artigo? Compartilhe sua reflexão.",name:"Seu nome",comment:"Seu comentário",send:"Enviar comentário",privacy:"Seu comentário ficará visível somente após aprovação.",success:"Obrigado. Seu comentário foi enviado para moderação.",error:"Não foi possível enviar o comentário. Tente novamente.",empty:"Ainda não há comentários aprovados. Você pode começar!",required:"Informe seu nome e escreva um comentário."},
de:{heading:"Im Gespräch",intro:"Was halten Sie von diesem Artikel? Teilen Sie Ihre Gedanken.",name:"Ihr Name",comment:"Ihr Kommentar",send:"Kommentar senden",privacy:"Ihr Kommentar erscheint erst nach der Freigabe.",success:"Vielen Dank. Ihr Kommentar wurde zur Prüfung eingereicht.",error:"Der Kommentar konnte nicht gesendet werden. Bitte versuchen Sie es erneut.",empty:"Noch keine freigegebenen Kommentare. Beginnen Sie das Gespräch!",required:"Bitte geben Sie Ihren Namen und einen Kommentar ein."}
};
async function addPostComments(post,article){
 const t=commentCopy[current]||commentCopy.es,box=document.createElement("section");box.className="op-post-comments";
 const heading=document.createElement("h4");heading.textContent=t.heading;box.append(heading);
 const intro=document.createElement("p");intro.className="op-comments-intro";intro.textContent=t.intro;box.append(intro);
 const list=document.createElement("div");list.className="op-comments-list";list.setAttribute("aria-live","polite");box.append(list);
 const form=document.createElement("form");form.className="op-comment-form";
 const name=document.createElement("input");name.type="text";name.name="display_name";name.maxLength=80;name.required=true;name.autocomplete="name";name.placeholder=t.name;name.setAttribute("aria-label",t.name);
 const comment=document.createElement("textarea");comment.name="comment_text";comment.maxLength=3000;comment.minLength=5;comment.required=true;comment.rows=4;comment.placeholder=t.comment;comment.setAttribute("aria-label",t.comment);
 const trap=document.createElement("input");trap.type="text";trap.name="website";trap.tabIndex=-1;trap.autocomplete="off";trap.setAttribute("aria-hidden","true");trap.className="op-comment-honeypot";
 const submit=document.createElement("button");submit.type="submit";submit.textContent=t.send;
 const note=document.createElement("small");note.className="op-comment-privacy";note.textContent=t.privacy;
 const status=document.createElement("p");status.className="op-comment-status";status.setAttribute("role","status");
 form.append(name,comment,trap,submit,note,status);box.append(form);article.append(box);
 const db=window.supabase.createClient(config.url,config.publishableKey);
 const {data,error}=await db.from("editorial_post_comments").select("display_name,comment_text,created_at").eq("post_id",post.id).eq("status","approved").order("created_at",{ascending:true}).limit(100);
 if(error){list.textContent="";return;}
 if(!data?.length){const empty=document.createElement("p");empty.className="op-comments-empty";empty.textContent=t.empty;list.append(empty);}
 else data.forEach(row=>{const item=document.createElement("article");item.className="op-comment";const author=document.createElement("strong");author.textContent=row.display_name;const body=document.createElement("p");body.textContent=row.comment_text;const date=document.createElement("time");date.dateTime=row.created_at;date.textContent=new Date(row.created_at).toLocaleDateString(current==="pt-BR"?"pt-BR":current);item.append(author,date,body);list.append(item);});
 form.addEventListener("submit",async event=>{
  event.preventDefault();status.textContent="";
  if(trap.value)return;
  const display_name=name.value.trim(),comment_text=comment.value.trim();
  if(display_name.length<2||comment_text.length<5){status.textContent=t.required;return;}
  submit.disabled=true;
  const result=await db.from("editorial_post_comments").insert({post_id:post.id,display_name,comment_text,status:"pending"});
  submit.disabled=false;
  if(result.error){status.textContent=t.error;return;}
  form.reset();status.textContent=t.success;
 });
}

async function loadPosts(){
 const host=document.getElementById("published-posts");if(!host||!config||!window.supabase?.createClient)return;
 const t=copy[current];host.querySelectorAll(".op-published-post,.muted").forEach(x=>x.remove());
 const db=window.supabase.createClient(config.url,config.publishableKey);
 const {data:posts,error}=await db.from("editorial_posts").select("id,slug,title,excerpt,body,body_format,category,cover_image_url,cover_image_alt,published_at,source_language").eq("blog_slug",blog).eq("status","published").order("published_at",{ascending:false}).limit(30);
 if(error){const p=document.createElement("p");p.className="muted";p.textContent=t.empty;host.append(p);return;}
 if(!posts?.length){const p=document.createElement("p");p.className="muted";p.textContent=t.empty;host.append(p);return;}
 const ids=posts.map(x=>x.id);
 const {data:translations}=await db.from("editorial_translations").select("post_id,language,title,excerpt,body,body_format").in("post_id",ids).eq("language",current).eq("status","approved");
 const map=new Map((translations||[]).map(x=>[x.post_id,x]));
 posts.forEach(post=>addPost(post,map.get(post.id)||null));
}
document.getElementById("blog-language")?.addEventListener("change",e=>applyLanguage(e.target.value));
applyLanguage("es");
})();