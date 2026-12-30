# Anshu Agarwal — Portfolio

A creative, interactive portfolio: magazine-cover intro and hero, liquid cursor reveal, particle disintegration,
3D flythrough, physics toolbox, scroll-driven campaign build, 3D inspiration wall and a back-cover contact section.

Palette: black, Egyptian Blue `#03203D`, Stone Blue `#639CC5`, Scarlet Red `#EB2F33`.

## Structure

```
index.html        page markup
css/style.css     all styles
js/data.js        paths to photos, videos and images
js/main.js        all interactions and animations
assets/           photos, vision-board images, reels (mp4) and the cutout portrait
```

## Run locally

Use a local web server (the particle effect reads image pixels, which browsers block on `file://`):

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Publish on GitHub Pages

1. Create a new repository on GitHub (e.g. `portfolio`).
2. Upload everything in this folder to the repository root (keep the folder structure and the `.nojekyll` file).
3. Go to **Settings → Pages**, set **Source** to **Deploy from a branch**, branch **main**, folder **/ (root)**, and save.
4. After a minute your site is live at `https://<your-username>.github.io/<repo-name>/`.

## Things to edit

- **LinkedIn link:** in `js/main.js`, search for `https://www.linkedin.com/` and replace it with her profile URL.
- **Email / phone:** search for `anshuag5195@gmail.com` and `+447743035905` in `js/main.js`.
- **Photography quote:** search for `I chase golden hours` in `index.html`.
- **Page numbers in the hero ticker** (Reels p.12 and so on) are decorative: edit them in `js/main.js` (`cover` function).
