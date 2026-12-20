// Presets/config: naya event yahan badlo
// ===== Presets: naya event yahan badlo =====
const PRESETS={
 "bigg-boss":{kicker:"Countdown Live",title:"Bigg Boss 20 Grand Finale",sub:"Aaj raat 9:00 PM IST · JioHotstar",
  targetIST:"2026-12-20T21:00:00+05:30",
  note:"UNOFFICIAL TREND — official result nahi · Unofficial poll hai, official voting band ho chuki hai",
  small:"Voting trend: News18, 20 Dec subah 6 baje ki reported unofficial figures",
  items:[
   {name:"Qazi Touqeer",votes:392240000,img:"https://assets.telegraphindia.com/abp/2023/Mar/1679797557_17.jpg"},
   {name:"ScoutOP",votes:374815000,img:"https://akm-img-a-in.tosshub.com/aajtak/images/photo_gallery/202609/bigg_boss_21_0.jpg"},
   {name:"Yung DSA",votes:369168000,img:"https://www.contestants.in/wp-content/uploads/2026/11/yung-dsa-sony-music-2025.jpg"},
   {name:"Gullu",votes:179415000,img:"https://mystarsbio.com/wp-content/uploads/2026/12/Kushal-Tanwar-Gullu.webp"},
   {name:"Arishfa Khan",votes:80908000,img:"https://tob.news/wp-content/uploads/2026/09/Arishfa-Khan.jpg"}]},
 "new-year":{kicker:"Countdown Live",title:"New Year 2027",sub:"31 December raat 12:00 baje IST",
  targetIST:"2027-01-01T00:00:00+05:30",note:"Naya saal, nayi shuruaat",small:"",items:[]},
 "pomodoro":{kicker:"Countdown Live · Study",title:"Pomodoro Study",sub:"25 minute focus · 5 minute break · 4 cycle baad 15 minute long break",
  note:"Phone side me rakho, sirf padhai",small:"",items:[]},
 "timer":{kicker:"Countdown Live",title:"Timer",sub:"",note:"",small:"",items:[]}
};
const q=new URLSearchParams(location.search);
const hasEvent=!!PRESETS[q.get("event")];
const eventName=hasEvent?q.get("event"):"bigg-boss";
