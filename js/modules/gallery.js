// Style-selection gallery with live mini previews (12:34:56)
function buildStyleGallery(onPick){
 const host=$("styleGallery");if(!host)return;
 STYLES.forEach(([id,label])=>{
   const card=document.createElement("button");
   card.className="style-card";card.dataset.style=id;
   card.setAttribute("aria-label","Timer style "+label);
   const prev=document.createElement("span");
   prev.className="prev style-"+id;prev.setAttribute("aria-hidden","true");
   ["12","34","56"].forEach((v,i)=>{
     if(i>0){const c=document.createElement("span");c.className="colon";c.textContent=":";prev.appendChild(c);}
     const u=document.createElement("span");u.className="unit";
     const d=document.createElement("span");d.className="digits";
     [...v].forEach(ch=>{const b=document.createElement("span");b.className="digit";b.dataset.old=ch;
       const s=document.createElement("span");s.textContent=ch;b.appendChild(s);d.appendChild(b);});
     const l=document.createElement("span");l.className="ulabel";u.append(d,l);prev.appendChild(u);
   });
   const nm=document.createElement("span");nm.className="nm";nm.textContent=label;
   card.append(prev,nm);
   card.onclick=()=>onPick(id);
   host.appendChild(card);
 });
}
function markStyleGallery(name){
 document.querySelectorAll("#styleGallery .style-card").forEach(b=>{
   b.classList.toggle("on",b.dataset.style===name);
   b.setAttribute("aria-pressed",b.dataset.style===name);
 });
}
