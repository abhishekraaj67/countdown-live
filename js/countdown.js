// Clock build + tick + finale-live elapsed fix
const P=PRESETS[eventName];
const $=id=>document.getElementById(id);
$("kicker").textContent=P.kicker;$("kickerSub").textContent=P.kicker.replace("Countdown Live","").replace("·","").trim()||"Live Countdown";$("title").textContent=P.title;$("sub").textContent=P.sub;
$("note").textContent=P.note||"";
if(eventName==="bigg-boss")$("ticker").innerHTML="<span>Comment me apne favourite ka naam likho — Qazi · Scout · Yung · Gullu · Arishfa &nbsp;◆&nbsp; Grand Finale aaj raat 9:00 PM &nbsp;◆&nbsp; Comment me apne favourite ka naam likho</span>";$("small").textContent=P.small||"";

// Flip digit clock: HH : MM : SS (+ DD jab 24 ghante se zyada)
const clockEl=$("clock");let units=[];
function buildClock(withDays){
  clockEl.innerHTML="";units=[];
  const defs=withDays?[["DAYS",2],["HOURS",2],["MINUTES",2],["SECONDS",2]]:[["HOURS",2],["MINUTES",2],["SECONDS",2]];
  defs.forEach(([label,n],i)=>{
    if(i>0){const c=document.createElement("div");c.className="colon";c.textContent=":";clockEl.appendChild(c);}
    const u=document.createElement("div");u.className="unit";
    const d=document.createElement("div");d.className="digits";const spans=[];
    for(let k=0;k<n;k++){const box=document.createElement("div");box.className="digit";
      const s=document.createElement("span");s.textContent="0";box.appendChild(s);d.appendChild(box);spans.push(s);}
    const l=document.createElement("div");l.className="ulabel";l.textContent=label;
    u.append(d,l);clockEl.appendChild(u);units.push(spans);
  });
}
function setClock(totalSec){
  totalSec=Math.max(0,Math.floor(totalSec));
  const d=Math.floor(totalSec/86400),h=Math.floor(totalSec%86400/3600),
        m=Math.floor(totalSec%3600/60),s=totalSec%60;
  const vals=units.length===4?[d,h,m,s]:[h,m,s];
  const fracs=units.length===4?[d/30,h/24,m/60,s/60]:[h/24,m/60,s/60];
  document.querySelectorAll("#clock .unit").forEach((u,i)=>u.style.setProperty("--p",Math.min(1,fracs[i]||0)));
  vals.forEach((v,i)=>{const str=String(v).padStart(units[i].length,"0");
    units[i].forEach((span,k)=>{if(span.textContent!==str[k]){
      const box=span.parentElement;box.dataset.old=span.textContent;span.textContent=str[k];
      box.classList.remove("flip");void box.offsetWidth;box.classList.add("flip");
      if(i===vals.length-1&&k===units[i].length-1&&window.__tickSfx)window.__tickSfx();}});});
}

// Top 5 cards

let mode=eventName,deadline=null,remaining=0,running=false,rafId=null;
let pomo={phase:"focus",cycle:1,focus:+(q.get("focus")||25),brk:+(q.get("break")||5),long:+(q.get("long")||15)};
function phaseText(){
  if(mode==="pomodoro")$("phase").textContent=(pomo.phase==="focus"?"Focus":pomo.phase==="long"?"Long Break":"Break")+" · Cycle "+pomo.cycle+" / 4";
  else $("phase").textContent="";
}
function tick(){
  if(mode==="bigg-boss"||mode==="new-year"){
    const diff=(new Date(P.targetIST)-Date.now())/1000;
    if(diff>0){setClock(diff);}
    else{
      // Zero ke baad clock atke nahi: elapsed timer (kitni der ho gayi)
      setClock(-diff);
      if(!window.__liveSwitched){
        window.__liveSwitched=true;window.__freezeVotes=true;
        if(mode==="bigg-boss"){
          $("phase").textContent="🔴 Finale Live";
          $("sub").textContent="Grand Finale LIVE chal raha hai";
          $("ticker").innerHTML="<span>Grand Finale LIVE chal raha hai &nbsp;◆&nbsp; Winner kaun hoga? Comment me naam likho — Qazi · Scout · Yung · Gullu · Arishfa</span>";
        }else{
          $("phase").textContent="🎆 Happy New Year 2027";
          $("sub").textContent="Naya saal shuru ho gaya hai";
          $("ticker").innerHTML="<span>Happy New Year 2027 &nbsp;◆&nbsp; Naya saal, nayi shuruaat &nbsp;◆&nbsp; Happy New Year 2027</span>";
        }
      }
    }
  }else if(running){
    remaining=(deadline-Date.now())/1000;
    if(remaining<=0){
      if(mode==="pomodoro"){
        if(pomo.phase==="focus"){pomo.phase=pomo.cycle>=4?"long":"break";}
        else{if(pomo.phase==="long")pomo.cycle=1;else pomo.cycle++;pomo.phase="focus";}
        remaining=(pomo.phase==="focus"?pomo.focus:pomo.phase==="long"?pomo.long:pomo.brk)*60;
        deadline=Date.now()+remaining*1000;phaseText();
      }else{remaining=0;running=false;$("startBtn").textContent="Resume";if(window.__finishSfx)window.__finishSfx();}
    }
    setClock(remaining);
  }
  rafId=requestAnimationFrame(tick);
}
if(mode==="bigg-boss"||mode==="new-year"){
  buildClock((new Date(P.targetIST)-Date.now())>86400000);
}else{
  buildClock(false);
  $("startBtn").classList.remove("hidden");$("resetBtn").classList.remove("hidden");
  if(mode==="timer"){
    $("panel").style.display="flex";
    const totalMin=+(q.get("minutes")||10);
    $("durH").value=Math.floor(totalMin/60);$("durM").value=totalMin%60;$("durS").value=+(q.get("seconds")||0);
    const readDuration=()=>Math.max(1,(+$("durH").value||0)*3600+(+$("durM").value||0)*60+(+$("durS").value||0));
    window.__readDuration=readDuration;
    remaining=readDuration();
    ["durH","durM","durS"].forEach(id=>$(id).addEventListener("change",()=>{
      if(!running){remaining=readDuration();setClock(remaining);}}));
  }else{remaining=pomo.focus*60;phaseText();}
  setClock(remaining);
  $("startBtn").onclick=()=>{
    if(running){running=false;remaining=(deadline-Date.now())/1000;$("startBtn").textContent="Start";}
    else{running=true;deadline=Date.now()+remaining*1000; $("startBtn").textContent="Pause";}
  };
  $("resetBtn").onclick=()=>{
    running=false;$("startBtn").textContent="Start";
    if(mode==="pomodoro"){pomo.phase="focus";pomo.cycle=1;remaining=pomo.focus*60;phaseText();}
    else remaining=window.__readDuration?window.__readDuration():600;
    setClock(remaining);
  };
}
tick();


// ===== Timer style switcher: 6 styles, ?style=flip|neon|minimal|gold|ring|led =====
