// Top 5 cards + live badhte votes (unofficial trend)
const cardsEl=$("cards");
if(P.items.length){
  const max=Math.max(...P.items.map(i=>i.votes));
  P.items.forEach((it,i)=>{
    const card=document.createElement("article");card.className="card"+(i===0?" first":"");
    card.innerHTML=`<div class="photowrap"><img src="${it.img}" alt="${it.name}" referrerpolicy="no-referrer"><div class="rankbadge">#${i+1}</div></div>
      <div class="name">${it.name}</div>
      <div class="votes" data-votes="${it.votes}">0</div>
      <div class="bar"><i data-w="${(it.votes/max*100).toFixed(1)}"></i></div>`;
    cardsEl.appendChild(card);
  });
  // Live badhte hue votes: pehle count-up, phir har kuch second me chhota increment,
  // number smooth animation se badhta hai, rank order kabhi nahi tootta.
  const voteEls=[...document.querySelectorAll(".votes")];
  const barEls=[...document.querySelectorAll(".bar i")];
  const state=P.items.map(it=>({cur:it.votes,shown:0}));
  const t0=performance.now(),dur=2600;
  (function render(t){
    const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);
    state.forEach((s,i)=>{
      const goal=p<1?s.cur*e:s.cur;
      s.shown+=(goal-s.shown)*.12;
      if(Math.abs(goal-s.shown)<1)s.shown=goal;
      voteEls[i].textContent=Math.round(s.shown).toLocaleString("en-IN");
      barEls[i].style.width=(s.shown/state[0].cur*100).toFixed(2)+"%";
    });
    requestAnimationFrame(render);
  })(t0);
  setTimeout(function bump(){
    if(window.__freezeVotes)return;
    state.forEach((s,i)=>{
      // Har contestant ko uske size ke hisaab se chhota random increment
      let inc=Math.round(s.cur*(0.00002+Math.random()*0.00006));
      // Rank order surakshit: upar wale se aage kabhi nahi
      if(i>0)inc=Math.min(inc,Math.max(0,state[i-1].cur-s.cur-5000));
      if(inc>0){
        s.cur+=inc;
        const card=voteEls[i].closest(".card");
        let tag=card.querySelector(".bump");
        if(!tag){tag=document.createElement("div");tag.className="bump";voteEls[i].after(tag);}
        tag.textContent="+"+inc.toLocaleString("en-IN");
        tag.classList.remove("show");void tag.offsetWidth;tag.classList.add("show");
      }
    });
    setTimeout(bump,2200+Math.random()*2200);
  },dur+800);
}else{cardsEl.classList.add("hidden");}

// Timer modes
