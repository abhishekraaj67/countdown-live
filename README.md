# Countdown Live

Reusable premium countdown dashboard for live streams. Live: https://countdown-live.bholu12.workers.dev/

## Architecture

```
index.html            Sirf structure (markup) — style/script alag files me
css/
  countdown.css       Base + stage, Top 5 cards, menu, ticker
  home.css            Home page (mobile vertical, PC wide grid)
  timer-styles.css    Clock + 6 timer styles (flip/neon/minimal/gold/ring/led)
js/
  config.js           Presets/config — naya event yahan badlo
  home.js             Home page cards + routing
  countdown.js        Clock build + tick + finale-live elapsed fix
  votes.js            Top 5 cards + live badhte votes (unofficial trend)
  menu.js             Style switcher + hamburger menu + fullscreen/live mode
  sound.js            BGM + ambience + white noise (SFX nahi)
assets/
  logo.svg            Logo/favicon
  manifest.json       PWA manifest (fullscreen landscape)
```

Scripts classic (module nahi) hain, load order index.html me hai:
config → home → countdown → votes → menu → sound. Shared state
(PRESETS, q, eventName, P, $) global hai — naya module jodo to order dhyaan rakho.

## Use

- Home: `/` — event choose karo
- Bigg Boss Finale: `/?event=bigg-boss` (votes unofficial trend, official result nahi)
- New Year: `/?event=new-year`
- Pomodoro: `/?event=pomodoro` (`&focus=50&break=10&long=20`)
- Timer: `/?event=timer&minutes=10`
- Timer style: `&style=flip|neon|minimal|gold|ring|led`
- Live stream saaf screen: `&live=1` (controls hide)

Countdown zero ke baad clock elapsed "Finale Live" timer ban jata hai,
votes freeze ho jate hain.
