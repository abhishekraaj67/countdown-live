// OBS / live-stream presentation mode.
// URL: ?live=1 (controls hide) &obs=1 (sirf timer) &transparent=1
//      &size=1.4 &x=50 &y=50 &color=%23ffcc00 &style=neon
function applyObsFromParams(){
 const s=Settings.data;
 const num=(k,fallback)=>{const v=parseFloat(q.get(k));return Number.isFinite(v)?v:fallback;};
 const scale=Math.min(3,Math.max(.3,num("size",s.obsScale||1)));
 const x=Math.min(100,Math.max(0,num("x",s.obsX??50)));
 const y=Math.min(100,Math.max(0,num("y",s.obsY??50)));
 const color=q.get("color")||s.obsColor||"#f6e27a";
 const stage=$("stage"),clock=$("clock");
 stage.style.setProperty("--obs-x",x+"%");
 stage.style.setProperty("--obs-y",y+"%");
 stage.style.setProperty("--obs-scale",scale);
 clock.style.setProperty("--obs-color",color);
 if(q.get("color"))document.body.classList.add("obs-color");
 if(q.get("transparent")==="1"||(q.get("obs")==="1"&&s.transparent))document.body.classList.add("transparent");
 if(q.get("obs")==="1"){document.body.classList.add("live","obs-only");}
 else if(q.get("live")==="1"){document.body.classList.add("live");}
 return{scale,x,y,color};
}
function obsUrl(){
 const s=Settings.data,u=new URL(location.href);
 u.searchParams.set("event",eventName);
 u.searchParams.set("style",curStyle);
 u.searchParams.set("obs","1");
 if(s.transparent)u.searchParams.set("transparent","1");else u.searchParams.delete("transparent");
 u.searchParams.set("size",s.obsScale);u.searchParams.set("x",s.obsX);u.searchParams.set("y",s.obsY);
 u.searchParams.set("color",s.obsColor);
 return u.toString();
}
