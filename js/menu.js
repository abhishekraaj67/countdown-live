// Timer style switcher + hamburger menu + fullscreen/live mode
let curStyle=STYLES.some(s=>s[0]===q.get("style"))?q.get("style")
  :(STYLES.some(s=>s[0]===Settings.data.style)?Settings.data.style:"flip");
function applyStyle(name){
  curStyle=name;
  clockEl.className="style-"+name;
  markStyleGallery(name);Fx.set(FX_STYLES[name]||null);Settings.set("style",name);
  const u=new URL(location.href);u.searchParams.set("style",name);history.replaceState(null,"",u);
}
buildStyleGallery(applyStyle);
applyStyle(curStyle);
applyObsFromParams();
// Settings panel wiring (persistent)
(function(){
 const s=Settings.data;
 const bind=(id,key,fmt)=>{const el=$(id);if(!el)return;
   el.addEventListener("input",()=>{Settings.set(key,fmt(el.value));applyObsFromParams();});};
 $("obsSize").value=Math.round((s.obsScale||1)*100);
 $("obsX").value=s.obsX??50;$("obsY").value=s.obsY??50;$("obsColor").value=s.obsColor||"#f6e27a";
 bind("obsSize","obsScale",v=>v/100);bind("obsX","obsX",Number);bind("obsY","obsY",Number);
 $("obsColor").addEventListener("input",e=>{Settings.set("obsColor",e.target.value);
   document.body.classList.add("obs-color");applyObsFromParams();});
 $("obsFont").addEventListener("change",e=>{clockEl.style.fontFamily=e.target.value;
   clockEl.querySelectorAll(".digit span").forEach(sp=>sp.style.fontFamily=e.target.value);});
 const tb=$("transparentBtn");
 const syncT=()=>{tb.classList.toggle("on",!!Settings.data.transparent);
   tb.setAttribute("aria-pressed",!!Settings.data.transparent);
   document.body.classList.toggle("transparent",!!Settings.data.transparent);};
 tb.onclick=()=>{Settings.set("transparent",!Settings.data.transparent);syncT();};syncT();
 $("obsBtn").onclick=()=>{document.body.classList.add("live","obs-only");setMenu(false);};
 $("copyObsBtn").onclick=async e=>{try{await navigator.clipboard.writeText(obsUrl());
   e.target.textContent="Link Copied ✓";}catch(_){e.target.textContent=obsUrl();}
   setTimeout(()=>e.target.textContent="Copy OBS Link",2200);};
})();
// ===== Hamburger menu: saare controls yahi, screen saaf =====
const menuBtn=$("menuBtn"),menuPanel=$("menuPanel");
function setMenu(open){menuPanel.classList.toggle("open",open);menuBtn.classList.toggle("open",open);menuBtn.setAttribute("aria-expanded",open);}
if(q.get("menu")==="1")setMenu(true);
menuBtn.onclick=e=>{e.stopPropagation();setMenu(!menuPanel.classList.contains("open"));};
menuPanel.addEventListener("click",e=>e.stopPropagation());
document.addEventListener("click",()=>setMenu(false));
addEventListener("keydown",e=>{if(e.key==="Escape")setMenu(false);});
[["home","🏠 Home"],["bigg-boss","Bigg Boss Finale"],["new-year","New Year"],["pomodoro","Pomodoro Study"],["timer","Timer"]].forEach(([id,label])=>{
  const b=document.createElement("button");b.textContent=label;
  if(id===eventName)b.classList.add("on");
  b.onclick=()=>{const u=new URL(location.href);u.search="";if(id!=="home"){u.searchParams.set("event",id);u.searchParams.set("style",curStyle);}location.href=u;};
  $("eventBar").appendChild(b);
});
if(mode==="pomodoro"||mode==="timer")$("timerHead").classList.remove("hidden");
// Fullscreen + landscape lock (Android); iOS par fullscreen/hint fallback
async function goLandscape(){
  try{const el=document.documentElement;
    if(!document.fullscreenElement&&el.requestFullscreen)await el.requestFullscreen();
    else if(document.fullscreenElement&&document.exitFullscreen&&arguments[0]==="toggle"){await document.exitFullscreen();return;}
  }catch(_){}
  try{if(screen.orientation&&screen.orientation.lock)await screen.orientation.lock("landscape");}catch(_){}
}
$("fsBtn").onclick=()=>goLandscape("toggle");
$("rotateFsBtn").onclick=()=>goLandscape();
// Live mode: ?live=1 par buttons hide, H key se toggle (live stream ke liye saaf screen)
if(q.get("live")==="1")document.body.classList.add("live");
addEventListener("keydown",e=>{if(e.key.toLowerCase()==="h"&&e.target.tagName!=="INPUT")document.body.classList.toggle("live");});

// Sound: BGM (soft ambient pad) + ambience, SFX bilkul nahi. White noise alag button.
