// Persistent settings (localStorage) — style, volume, mute, OBS size/pos/colour
const SETTINGS_KEY="countdown-live-settings-v1";
const Settings={
 data:{style:"",volume:.8,muted:false,obsScale:1,obsX:50,obsY:50,obsColor:"#f6e27a",transparent:false},
 load(){try{Object.assign(this.data,JSON.parse(localStorage.getItem(SETTINGS_KEY)||"{}"));}catch(_){}return this.data;},
 save(){try{localStorage.setItem(SETTINGS_KEY,JSON.stringify(this.data));}catch(_){}},
 set(k,v){this.data[k]=v;this.save();}
};
Settings.load();
