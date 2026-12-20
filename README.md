# Countdown Live

Reusable minimal premium countdown site for live streams.
Live: https://abhishekraaj67.github.io/countdown-live/

## Presets
- `?event=bigg-boss` — Grand Finale countdown (default), Top 5 photo + unofficial voting trend
- `?event=new-year` — New Year 2027 countdown
- `?event=pomodoro` — Pomodoro study timer: 25 min focus / 5 min break,
  4 cycles ke baad 15 min long break. Badalna ho to
  `?event=pomodoro&focus=50&break=10&long=20`
- `?event=timer&minutes=10` — normal countdown timer, minutes set ho sakte hain
  (page par Minutes box se bhi)

Har preset me Start/Pause/Reset (timer modes), Fullscreen,
BGM + ambience aur **White Noise** (browser me generated soft noise,
koi SFX file nahi) button hai. Browser rule ki wajah se sound
button dabane par chalta hai.

## Naya event banana
`index.html` ke upar `PRESETS` config me naya preset jodo: title, sub,
`targetIST` ("YYYY-MM-DDTHH:MM:SS", India time), items (photo/name/number).
Phir `?event=<naam>` kholo.

## Sound
BGM (motivational-corporate, CC0, Asset Library) + crowd ambience loop,
SFX nahi. White noise WebAudio se generated hai.

## Notes
- Unofficial trend numbers: News18, 20 Dec 2026, 6 AM. Official result nahi.
- Official voting band ho chuki thi. Paid voting/boost nahi hai.
- Contestant photo sources: see bigg-boss-finale-countdown README / report.
