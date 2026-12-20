// BGM + ambience + white noise (SFX nahi)
let AC=null,bgmNodes=null,noiseNodes=null,masterGain=null;
function outGain(){const ac=ctx();if(!masterGain){masterGain=ac.createGain();masterGain.connect(ac.destination);}
 masterGain.gain.value=Settings.data.muted?0:(Settings.data.volume??.8);return masterGain;}
function ctx(){if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();return AC;}
function makeNoise(ac){const len=ac.sampleRate*2,buf=ac.createBuffer(1,len,ac.sampleRate),d=buf.getChannelData(0);
  let last=0;for(let i=0;i<len;i++){const w=Math.random()*2-1;last=(last+.02*w)/1.02;d[i]=last*3.2;}
  const src=ac.createBufferSource();src.buffer=buf;src.loop=true;return src;}
$("soundBtn").onclick=e=>{
  const ac=ctx();
  if(bgmNodes){bgmNodes.forEach(n=>{try{n.stop()}catch(_){}});bgmNodes=null;e.target.classList.remove("on");return;}
  const master=ac.createGain();master.gain.value=.16;master.connect(outGain());
  const nodes=[master];
  // Dheere badalte hue pad chords = BGM
  [[130.81,196,261.63],[110,164.81,220],[87.31,130.81,174.61],[98,146.83,196]].forEach((chord,ci)=>{
    chord.forEach(f=>{const o=ac.createOscillator(),g=ac.createGain();
      o.type="sine";o.frequency.value=f;g.gain.value=0;o.connect(g);g.connect(master);
      const t=ac.currentTime+ci*8;g.gain.setValueAtTime(0,t);
      g.gain.linearRampToValueAtTime(.05,t+3);g.gain.linearRampToValueAtTime(0,t+8);
      o.start(t);o.stop(t+8.2);nodes.push(o);});
  });
  // Loop ke liye har 32s dobara schedule
  const timer=setInterval(()=>{if(!bgmNodes){clearInterval(timer);return;}$("soundBtn").click();$("soundBtn").click();},32000);
  nodes.push({stop:()=>clearInterval(timer)});
  // Halki crowd/room ambience
  const amb=makeNoise(ac),af=ac.createBiquadFilter(),ag=ac.createGain();
  af.type="lowpass";af.frequency.value=420;ag.gain.value=.05;
  amb.connect(af);af.connect(ag);ag.connect(outGain());amb.start();nodes.push(amb);
  bgmNodes=nodes;e.target.classList.add("on");
};
$("noiseBtn").onclick=e=>{
  const ac=ctx();
  if(noiseNodes){noiseNodes.forEach(n=>{try{n.stop()}catch(_){}});noiseNodes=null;e.target.classList.remove("on");return;}
  const src=makeNoise(ac),f=ac.createBiquadFilter(),g=ac.createGain();
  f.type="lowpass";f.frequency.value=900;g.gain.value=.12;
  src.connect(f);f.connect(g);g.connect(outGain());src.start();
  noiseNodes=[src];e.target.classList.add("on");
};
if(q.get("noise")==="1")setTimeout(()=>$("noiseBtn").click(),600);

// Volume + mute (persistent) aur halka tick / finish chime
(function(){
 const vol=$("volRange"),mute=$("muteBtn");
 vol.value=Math.round((Settings.data.volume??.8)*100);
 const syncMute=()=>{mute.classList.toggle("on",!!Settings.data.muted);
   mute.textContent=Settings.data.muted?"Unmute":"Mute";
   mute.setAttribute("aria-pressed",!!Settings.data.muted);
   if(masterGain)masterGain.gain.value=Settings.data.muted?0:Settings.data.volume;};
 vol.addEventListener("input",()=>{Settings.set("volume",vol.value/100);
   if(masterGain&&!Settings.data.muted)masterGain.gain.value=Settings.data.volume;});
 mute.onclick=()=>{Settings.set("muted",!Settings.data.muted);syncMute();};syncMute();
 function blip(freq,dur,vol2){if(Settings.data.muted||!AC)return;const ac=AC;
   const o=ac.createOscillator(),g=ac.createGain();o.type="sine";o.frequency.value=freq;
   g.gain.setValueAtTime(vol2,ac.currentTime);
   g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+dur);
   o.connect(g);g.connect(outGain());o.start();o.stop(ac.currentTime+dur);}
 let lastTick=0;
 window.__tickSfx=()=>{const now=Date.now();if(now-lastTick<900)return;lastTick=now;blip(880,.07,.015);};
 window.__finishSfx=()=>{[660,880,1320].forEach((f,i)=>setTimeout(()=>blip(f,.5,.06),i*180));};
})();
