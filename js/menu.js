// Timer style switcher + hamburger menu + fullscreen/live mode
const STYLES=[["flip","Flip Card"],["neon","Neon Ring"],["minimal","Minimal"],["gold","Gold Box"],["ring","Progress Ring"],["led","Digital LED"]];
let curStyle=STYLES.some(s=>s[0]===q.get("style"))?q.get("style"):"flip";
function applyStyle(name){
  curStyle=name;
  clockEl.className="style-"+name;
  document.querySelectorAll("#styleBar button").forEach(b=>b.classList.toggle("on",b.dataset.style===name));
  const u=new URL(location.href);u.searchParams.set("style",name);history.replaceState(null,"",u);
}
STYLES.forEach(([id,label])=>{
  const b=document.createElement("button");b.textContent=label;b.dataset.style=id;
  b.onclick=()=>applyStyle(id);$("styleBar").appendChild(b);
});
applyStyle(curStyle);
// ===== Hamburger menu: saare controls yahi, screen saaf =====
const menuBtn=$("menuBtn"),menuPanel=$("menuPanel");
function setMenu(open){menuPanel.classList.toggle("open",open);menuBtn.classList.toggle("open",open);menuBtn.setAttribute("aria-expanded",open);}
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
