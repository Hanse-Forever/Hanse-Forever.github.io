# Hanse – website

Static page for the Hanse addons (no build step): `index.html`, `style.css`, `assets/`.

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

- Logos are copies: `Kogge/docs/logo.svg`, `<Addon>/Media/<Addon>.svg` (Herold: `Media/Herold.png`
  with the background made transparent), Stapel: `Media/Design/CardBack.svg`.
- Once Stapel is released or Logbuch has a GitHub repository, add the CurseForge/Source links on its card.
- Links to CurseForge use `https://www.curseforge.com/projects/<project id>`, which redirects to the addon page.
