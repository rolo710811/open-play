/* OPEN PLAY — Your Culture Experience */
(()=> {
 const root=document.documentElement;
 const musicBase=location.hostname.endsWith("github.io")?"/open-play/public/music/":"/public/music/";
 const tracks={
  calm:{label:"Forest Mist",file:"mixkit-forest-mist-whispers-148.mp3"},
  latin:{label:"Latin Lovers",file:"mixkit-latin-lovers-39.mp3"},
  jazz:{label:"Smooth Jazz",file:"mixkit-smooth-like-jazz-24.mp3"},
  spanish:{label:"Spanish Heart",file:"mixkit-spanish-heart-974.mp3"}
 };
 const styles=[["gallery","Gallery"],["cinematic","Cinematic"],["contemporary","Contemporary"],["organic","Organic"],["editorial","Editorial"]];
 const palettes=[["mist","Blue Mist"],["glacier","Glacier"],["atlantic","Atlantic"],["periwinkle","Periwinkle"]];
 let prefs={style:"gallery",palette:"mist",mood:"calm"};
 try{prefs={...prefs,...JSON.parse(localStorage.getItem("openPlayCultureExperience")||"{}")}}catch{}\n if(!palettes.some(([value])=>value===prefs.palette))prefs.palette="mist";
 const audio=new Audio();audio.loop=true;audio.preload="none";audio.volume=.35;
 const save=()=>{try{localStorage.setItem("openPlayCultureExperience",JSON.stringify(prefs))}catch{}};
 const apply=()=>{root.dataset.opStyle=prefs.style;root.dataset.opPalette=prefs.palette;};
 apply();
 const host=document.createElement("aside");host.id="op-experience";host.innerHTML=`
 <button class="op-launch" type="button" aria-expanded="false" aria-controls="op-culture-panel"><span class="op-launch-mark">✳</span><span>Your Culture Experience</span></button>
 <section class="op-panel" id="op-culture-panel" aria-label="Your Culture Experience" hidden>
 <div class="op-panel-head"><div><div class="op-kicker">OPEN PLAY / PERSONAL MODE</div><h2>Set your<br>cultural mood.</h2></div><button class="op-close" type="button" aria-label="Close">×</button></div>
 <p>Shape the atmosphere. Choose a visual language, a colour and a soundtrack for your visit.</p>
 <div class="op-group"><h3>01 / Visual worlds</h3><div class="op-chip-grid" id="op-styles"></div></div>
 <div class="op-group"><h3>02 / Colour energy</h3><div class="op-chip-grid" id="op-palettes"></div></div>
 <div class="op-group"><h3>03 / Soundtrack</h3><label class="op-kicker" for="op-mood">Choose your atmosphere</label><select class="op-select" id="op-mood"><option value="calm">Quiet / Contemplative</option><option value="latin">Rhythm / Latin energy</option><option value="jazz">Creative / Jazz mood</option><option value="spanish">Passion / Spanish guitar</option></select>
 <div class="op-actions" style="margin-top:10px"><button class="op-action" id="op-play" type="button">▶ Play ambience</button><button class="op-action secondary" id="op-stop" type="button">Ⅱ Pause</button></div>
 <label class="op-kicker" for="op-volume" style="display:block;margin-top:13px">Volume</label><input class="op-volume" id="op-volume" type="range" min="0" max="1" step=".05" value=".35"><p class="op-status" id="op-status" role="status" aria-live="polite">Sound is off until you press play.</p></div>
 <div class="op-group"><button class="op-action secondary" id="op-reset" type="button">Reset my experience</button></div>
 </section>`;
 document.body.appendChild(host);
 const launch=host.querySelector(".op-launch"),panel=host.querySelector(".op-panel");
 const close=()=>{panel.hidden=true;launch.setAttribute("aria-expanded","false");launch.focus()};
 launch.addEventListener("click",()=>{panel.hidden=!panel.hidden;launch.setAttribute("aria-expanded",String(!panel.hidden));if(!panel.hidden)panel.querySelector(".op-close").focus()});
 host.querySelector(".op-close").addEventListener("click",close);
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden)close()});
 const render=(id,items,key)=>{const el=host.querySelector("#"+id);el.innerHTML="";items.forEach(([value,label])=>{const b=document.createElement("button");b.type="button";b.className="op-chip";b.textContent=label;b.setAttribute("aria-pressed",String(prefs[key]===value));b.addEventListener("click",()=>{prefs[key]=value;save();apply();render(id,items,key)});el.appendChild(b)})};
 render("op-styles",styles,"style");render("op-palettes",palettes,"palette");
 const mood=host.querySelector("#op-mood"),status=host.querySelector("#op-status");mood.value=prefs.mood;
 mood.addEventListener("change",()=>{prefs.mood=mood.value;save()});
 host.querySelector("#op-play").addEventListener("click",async()=>{const track=tracks[prefs.mood]||tracks.calm;const src=musicBase+track.file;if(!audio.src.endsWith(track.file)){audio.src=src}try{await audio.play();status.textContent="Now playing: "+track.label}else{status.textContent="Choose play to start your soundtrack."}});
 host.querySelector("#op-stop").addEventListener("click",()=>{audio.pause();status.textContent="Sound paused."});
 host.querySelector("#op-volume").addEventListener("input",e=>audio.volume=Number(e.target.value));
 host.querySelector("#op-reset").addEventListener("click",()=>{prefs={style:"gallery",palette:"mist",mood:"calm"};save();apply();render("op-styles",styles,"style");render("op-palettes",palettes,"palette");mood.value="calm";audio.pause();audio.currentTime=0;status.textContent="Your experience has been reset."});
 window.addEventListener("pagehide",()=>audio.pause());
})();