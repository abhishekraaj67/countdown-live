# Countdown Live

Reusable premium countdown dashboard for live streams. Live: https://countdown-live.bholu12.workers.dev/

## Architecture

```
index.html            Sirf structure (markup) — style/script alag files me
css/
  countdown.css       Base + stage, Top 5 cards, menu, ticker
  home.css            Home page (mobile vertical, PC wide grid)
  timer-styles.css    Clock + 6 classic styles (flip/neon/minimal/gold/ring/led)
  styles/*.css        12 naye styles, har ek alag file (split-flap, slot-machine,
                      airport-board, glass-3d, matrix, retro-lcd, liquid, orbit,
                      particle, mechanical, cyberpunk, minimal-pro)
  dashboard.css       Style gallery, settings panel, OBS/live mode
js/
  config.js           Presets/config — naya event yahan badlo
  home.js             Home page cards + routing
  countdown.js        Clock build + tick + finale-live elapsed fix
  votes.js            Top 5 cards + live badhte votes (unofficial trend)
  menu.js             Style switcher + hamburger menu + fullscreen/live mode
  sound.js            BGM + ambience + white noise + volume/mute + tick/chime
  modules/
    styles-registry.js  18 styles ki list (naya style yahan jodo)
    settings.js         localStorage persistent settings
    effects.js          Matrix/Particle canvas effects
    gallery.js          Style gallery live previews
    obs.js              OBS/live presentation mode
assets/
  logo.svg            Logo/favicon
  manifest.json       PWA manifest (fullscreen landscape)
```

Scripts classic (module nahi) hain, load order index.html me hai:
config → styles-registry → settings → home → countdown → votes →
effects → gallery → obs → menu → sound. Shared state
(PRESETS, q, eventName, P, $) global hai — naya module jodo to order dhyaan rakho.

## Use

- Home: `/` — event choose karo
- Bigg Boss Finale: `/?event=bigg-boss` (votes unofficial trend, official result nahi)
- New Year: `/?event=new-year`
- Pomodoro: `/?event=pomodoro` (`&focus=50&break=10&long=20`)
- Timer: `/?event=timer&minutes=10`
- Timer: `&minutes=10&seconds=30` (ya menu me h/m/s custom duration)
- Timer style (18): `&style=flip|neon|minimal|gold|ring|led|split-flap|slot-machine|airport-board|glass-3d|matrix|retro-lcd|liquid|orbit|particle|mechanical|cyberpunk|minimal-pro`
- Live stream saaf screen: `&live=1` (controls hide, H key toggle)
- OBS mode (sirf timer): `&obs=1&transparent=1&size=1.4&x=50&y=50&color=%23ffcc00`
  — menu ke Live/OBS panel se size/position/colour set karke "Copy OBS Link" bhi milta hai
- Style/volume/mute/OBS settings localStorage me save rehti hain

Countdown zero ke baad clock elapsed "Finale Live" timer ban jata hai,
votes freeze ho jate hain.
