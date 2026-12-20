# Countdown Live

Reusable premium countdown dashboard for landscape (16:9) live streams.
Stage is locked to 16:9 — perfect for 1920x1080 fullscreen, no vertical/Shorts crop.
Flip-card clock by default, minimal black-gold design, BGM + ambience only (no SFX).

## Timer styles (6)

Switch on the page or with `?style=`: `flip` (default), `neon`, `minimal`, `gold`, `ring`, `led`.

Live: https://countdown-live.bholu12.workers.dev/

## Presets

- `?event=bigg-boss` (default) — Grand Finale countdown with Top 5 photo + name + voting trend numbers.
  Figures are unofficial reported trends, labelled on screen; official voting is closed.
- `?event=new-year` — New Year 2027 countdown.
- `?event=pomodoro` — Pomodoro study timer, 25/5, long break after 4 cycles.
  Custom: `&focus=50&break=10&long=20`
- `?event=timer&minutes=10` — normal countdown timer.
- White Noise button on every preset; Sound button plays BGM + ambience.

## New event

Edit `PRESETS` at the top of the script in `index.html`: title, targetIST, items.
