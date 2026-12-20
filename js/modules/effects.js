// Canvas effects for Matrix (falling numbers) + Particle styles.
// Ek hi canvas, style badalne par mode badalta hai; baaki styles me band.
const Fx=(()=>{
 const canvas=document.getElementById("fxCanvas");
 const ctx=canvas?canvas.getContext("2d"):null;
 let mode=null,raf=null,cols=[],parts=[];
 const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 function resize(){
   if(!canvas)return;
   const r=canvas.parentElement.getBoundingClientRect();
   const dpr=Math.min(1.5,devicePixelRatio||1);
   canvas.width=Math.max(320,r.width*dpr);canvas.height=Math.max(180,r.height*dpr);
   cols=Array.from({length:Math.floor(canvas.width/26)},()=>Math.random()*canvas.height);
   parts=Array.from({length:110},()=>({x:Math.random()*canvas.width,y:Math.random()*canvas.height,
     vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5,r:1+Math.random()*2.4,
     hue:250+Math.random()*60}));
 }
 function drawMatrix(){
   ctx.fillStyle="rgba(0,8,3,.16)";ctx.fillRect(0,0,canvas.width,canvas.height);
   ctx.font="20px 'Courier New',monospace";ctx.fillStyle="rgba(60,255,140,.75)";
   cols.forEach((y,i)=>{ctx.fillText(String(Math.floor(Math.random()*10)),i*26,y);
     cols[i]=y>canvas.height&&Math.random()>.976?0:y+22;});
 }
 function drawParticles(){
   ctx.clearRect(0,0,canvas.width,canvas.height);
   const cx=canvas.width/2,cy=canvas.height*.42;
   parts.forEach(p=>{
     // Halki si kheench clock ki taraf — particles digit ke aas-paas ikatthe hote hain
     p.vx+=(cx-p.x)*.000012;p.vy+=(cy-p.y)*.000012;
     p.vx*=.985;p.vy*=.985;p.x+=p.vx;p.y+=p.vy;
     if(p.x<0||p.x>canvas.width)p.vx*=-1;
     if(p.y<0||p.y>canvas.height)p.vy*=-1;
     ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);
     ctx.fillStyle=`hsla(${p.hue},95%,78%,.85)`;ctx.fill();
   });
 }
 function loop(){
   if(!mode)return;
   if(mode==="matrix")drawMatrix();else drawParticles();
   raf=requestAnimationFrame(loop);
 }
 return{
  set(next){
    if(!canvas||!ctx)return;
    mode=reduced?null:next;this._m=next;
    canvas.classList.toggle("on",!!mode);
    cancelAnimationFrame(raf);raf=null;
    if(mode){resize();ctx.clearRect(0,0,canvas.width,canvas.height);loop();}
  }
 };
})();
addEventListener("resize",()=>{if(document.getElementById("fxCanvas")?.classList.contains("on"))Fx.set(Fx._m);});
