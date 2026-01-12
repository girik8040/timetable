# Timetable Now

Small phone-friendly timetable page that shows what I have **right now** (subject + room), what’s **next**, and a simple list of today’s periods. Glassy iOS-style UI + some GSAP animations because I wanted it to feel less boring.

---
<img width="1918" height="908" alt="image" src="https://github.com/user-attachments/assets/17ed73a9-3130-403a-89c1-b47cfbf27d48" />


## Why I made this

My timetable/seating plan is annoying to check every time, especially on my phone.  
So I made a page I can open fast and instantly see where I’m supposed to be.

---

## What it uses

- HTML + CSS + JavaScript (ES modules)
- **GSAP** (loaded via CDN) for transitions/animations

---

## Files (quick)

- `index.html` — the page layout + loads CSS/JS
- `css/styles.css` — all the glass / UI styling
- `js/main.js` — starts the app
- `js/app.js` — main logic (figures out Now/Next + renders UI)
- `js/data.js` — **edit this** for your timetable (times, subjects, rooms)
- `js/animations.js` — GSAP animation stuff
- `js/utils.js` — small helper functions
- `assets/` — empty for now (icons/images later)

---

## Run it

Because it uses JS modules, don’t just double click the file. Run a local server:

```bash
cd timetable-now
python -m http.server 5500
