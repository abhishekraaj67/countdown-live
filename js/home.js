// Home page cards + routing
// HOME PAGE: bina ?event= ke home khulega, direct link seedha countdown
const HOME_CARDS=[
 ["bigg-boss","🏆","Bigg Boss Finale","Grand Finale countdown, Top 5 photo aur badhte voting numbers"],
 ["new-year","🎆","New Year","31 December raat 12 baje tak ka countdown"],
 ["pomodoro","📚","Pomodoro Study","25 minute focus, 5 minute break — padhai ke liye"],
 ["timer","⏱️","Timer","Jitne minute set karo, utna countdown"],
 ["white-noise","🌧️","White Noise","Sukoon wali ambience sound, timer screen ke saath"]];
if(!hasEvent||q.get("home")==="1"){
  document.body.classList.add("home");
  HOME_CARDS.forEach(([id,ic,t,d])=>{
    const b=document.createElement("button");b.className="home-card";
    b.innerHTML=`<span class="ic">${ic}</span><span><span class="t">${t}</span><span class="d">${d}</span><span class="go">Chalao →</span></span>`;
    b.onclick=()=>{const u=new URL(location.href);u.search="";
      if(id==="white-noise"){u.searchParams.set("event","timer");u.searchParams.set("noise","1");}
      else u.searchParams.set("event",id);
      location.href=u;};
    document.getElementById("homeGrid").appendChild(b);
  });
}
