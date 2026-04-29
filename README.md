# Tie To Wealth — One-page Website

**Live site:** [martinaboshraworld-blip.github.io/tie-to-wealth](https://martinaboshraworld-blip.github.io/tie-to-wealth/)
**Repo:** [github.com/martinaboshraworld-blip/tie-to-wealth](https://github.com/martinaboshraworld-blip/tie-to-wealth)
**YouTube channel:** [@TieToWealth](https://www.youtube.com/@TieToWealth)

Static one-page site for the **Tie To Wealth** YouTube channel. Pure HTML / CSS / vanilla JS — no build step, no dependencies. Hosted free on **GitHub Pages**.

---

## Files

```
website/
├── index.html          ← main page
├── 404.html            ← brand-matched not-found page
├── styles.css          ← all styling (brand palette + responsive)
├── script.js           ← nav, scroll reveals, video modal, form handler
├── .nojekyll           ← tells GitHub Pages to skip Jekyll
├── README.md           ← this file
└── assets/
    ├── favicon.svg     ← browser tab icon
    ├── logo-mark.svg   ← square logo (icon only)
    ├── logo-full.svg   ← horizontal lockup (icon + wordmark)
    ├── character.png   ← ⚠️ YOU ADD THIS — see below
    └── README.md       ← asset folder notes
```

---

## What's already wired up

- **Formspree email form** &mdash; endpoint `https://formspree.io/f/mqewrngw` is live in the form action. Submissions arrive via AJAX with success / error states inline.
- **Two real videos** &mdash; `fkGdYvRA60E` (Solomon) and `nrRyBrevRv8` (Joseph). Click a card &rarr; opens a styled lightbox with autoplay. Press `Esc` or click outside to close.
- **YouTube thumbnails** &mdash; pulled directly from `img.youtube.com` so the cards always show your real branded thumbnail without you having to upload anything.
- **404 page** &mdash; same brand, same nav, on-brand "that blueprint isn't here" message.
- **Logo system** &mdash; SVG logo mark, full lockup, and dark-stamp favicon, all in `assets/`.

---

## One thing left to add — the character image

Save the chalk-style character figure (white head, royal blue tie, white pinstripe shirt, small cross at the collar) to:

```
website/assets/character.png
```

The hero section will pick it up automatically. Until the file is there, the page falls back to an inline SVG version so nothing looks broken.

A transparent PNG looks cleanest, but the black-background version also works since the hero is already black. Recommended size: 800&times;800px or larger.

---

## Adding more videos later

In `index.html`, find the `<div class="video-grid video-grid--two">`. Each `<article class="video-card">` has a `data-video-id="..."` attribute &mdash; that's the YouTube ID (the part after `v=` in the URL). To add a third video, copy a card, paste in the new ID, update the title / verse, and change `video-grid--two` to `video-grid` to switch back to the 3-column layout.

---

## Test locally

Just double-click `index.html`. Or run a local server (recommended for the YouTube embeds to load smoothly):

```bash
# from the website/ folder
python -m http.server 8080
# then open http://localhost:8080
```

---

## Deploy to GitHub Pages (free)

### Quickest path — web UI only

1. Go to [github.com/new](https://github.com/new) and create a new **public** repo. Suggested name: `tie-to-wealth`.
2. On the empty repo page, click **uploading an existing file**.
3. Drag every file (and the `assets/` folder) from this `website/` directory into the upload box. Commit.
4. Go to **Settings &rarr; Pages** (left sidebar).
5. Under **Source**, pick **Deploy from a branch**. Choose `main` + `/ (root)` folder. Save.
6. Wait ~60 seconds. Your site is live at:
   `https://YOUR-USERNAME.github.io/tie-to-wealth/`

### From the command line

```bash
# From inside the website/ folder
git init
git add .
git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/tie-to-wealth.git
git push -u origin main
```

Then enable Pages in the repo settings as in step 4&ndash;5 above.

### Custom domain (optional)

If you own a domain (e.g. `tietowealth.com`):
1. Add a file named `CNAME` (no extension) inside `website/`, containing just your domain &mdash; e.g. `tietowealth.com`
2. At your domain registrar, point the domain to GitHub:
   - Apex (`tietowealth.com`) &rarr; A records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www.tietowealth.com` &rarr; CNAME to `YOUR-USERNAME.github.io`
3. In **Settings &rarr; Pages**, enter the custom domain. Tick **Enforce HTTPS** once available (~15 min after DNS propagates).

GitHub Pages serves `404.html` automatically when a path doesn't exist &mdash; no extra config needed.

---

## Brand reference

| Element | Value |
|---|---|
| Background | `#0A0A0A` (pure black) / `#0D1B2A` (deep navy) |
| Royal blue (tie) | `#1A56DB` |
| Royal blue shadow | `#1245A8` |
| Amber orange (accent) | `#F5820A` |
| Off-white text | `#F5F5F2` |
| Display font | Anton (bold condensed sans) |
| Body font | Inter |
| Verse / serif accent | Playfair Display Italic |
| Tagline | *The biblical blueprint nobody gave you at the office.* |
