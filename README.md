# Hanse – website

Static page for the Hanse addons (no build step): `index.html` (English), `de/index.html` (German),
`style.css`, `assets/`. Both pages have the same sections; change them together.

## Preview

```bash
python3 -m http.server 8765 --directory site
```

## Publish on GitHub Pages

Recommended: a repository named `Hanse-Forever.github.io` in the `Hanse-Forever` organisation.
Its page is served at `https://hanse-forever.github.io/`.

1. Create the repository on GitHub, then push this folder:
   `git remote add origin git@github.com:Hanse-Forever/Hanse-Forever.github.io.git && git push -u origin main`
2. Repository › Settings › Pages › Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.

Any other repository name works too; the page is then at `https://hanse-forever.github.io/<name>/`
(all paths here are relative).

## Updating

- After changing `style.css` or `assets/gallery.js`, raise the `?v=` number where both pages load
  them. GitHub Pages lets browsers cache files for 10 minutes, so without it visitors get the new
  page with the old script or styles.
- Family mark: `assets/hanse.svg` (source). `hanse.png` (400 px, link previews), `favicon.png`
  (64 px) and `apple-touch-icon.png` (180 px, navy background) are rendered from it with `magick`.
- Addon logos are copies: `Kogge/docs/logo.svg`, `<Addon>/Media/<Addon>.svg` (Herold: `Media/Herold.png`
  with the background made transparent).
- Screenshots: `assets/shots/<addon>-<view>.webp`, made from the originals in `~/Bilder/Bildschirmfotos`
  (the same files as the CurseForge galleries) with
  `magick X.png -strip -quality 88 -define webp:method=6 assets/shots/<name>.webp` – original size, no
  upscaling. Each addon has a tab and a `.shot-panel` with a `.gallery` in the "In the game" section of both pages: the first `.thumb` is the
  stage image; each thumb needs `data-src`, `data-w`, `data-h` and `data-caption`.
  `assets/gallery.js` swaps the stage and opens the lightbox. `kai-bar.webp` is the 2556 px bar
  cut down to its left part, the clock and the right part.
- Links to CurseForge use `https://www.curseforge.com/projects/<project id>`, which redirects to the addon page.
