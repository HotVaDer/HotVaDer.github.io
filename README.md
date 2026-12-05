# HotVaDer.github.io

My personal portfolio, live at **https://stylianoskyriakou.com**.

Plain HTML, CSS and JS. There's no build step. The centrepiece is a GT2 RS-themed notebook on a desk: click it open and flip through the pages.

## Structure

```
index.html        start-lights hero, the notebook on the grid, paddock pass, footer
css/style.css     all styles (colour tokens at the top)
js/data.js        ← edit this: bio, about-me list, projects, contact links, notes
js/art.js         hand-drawn SVG art: the car, stickers, stopwatch, key fob, skid marks
js/notebook.js    builds the notebook pages and runs the 3D page flips
js/main.js        shared helpers, lap timer, paddock pass, footer
js/lights.js      reaction game on the hero start lights (best time saved in the browser)
assets/img/       favicon, social preview, project screenshots
assets/fonts/     self-hosted fonts (css/fonts.css)
404.html          not-found page
```

## Run locally

```bash
npx serve .
# or
python3 -m http.server 8000
```

Or use the VS Code **Live Server** extension (recommended in `.vscode/`).

## Deploy

Cloudflare Workers serves the site on stylianoskyriakou.com. Workers Builds is connected to this repo and runs `npx wrangler deploy` on every push to `main`, so publishing is just:

```bash
git push
```

The live site updates a minute or so later.

- `wrangler.jsonc` sets up the site: this folder as static files, `404.html` for missing pages, and the custom domain.
- `.assetsignore` lists repo files that are not part of the website (README, editor settings and so on), so they are never served.
- GitHub Pages is still switched on only so that `hotvader.github.io` permanently redirects to the new domain (that's what the `CNAME` file is for). Don't remove it, or old links break.

## Customize

- Everything in the notebook comes from `js/data.js`. Each project gets its own page.
- `index.html` also keeps a plain-text copy of the bio, projects and contact details (`#nb-static`) so search engines can read them without running JavaScript. When you change those in `data.js`, update that copy too.
- Contact links (`email`, `phone`, `linkedin`) live in `data.js`; any left empty stay hidden.
- Add screenshots (16:9) to `assets/img/` and set each project's `image`.
- The photo on the about page is `assets/img/me.jpg` (`photo` in `data.js`); the paddock pass uses a tight 160px crop of it, `assets/img/me-pass.jpg` (`passPhoto`). The GitHub avatar (`avatar`) is only a fallback.
- `hiddenRepos` in `data.js` keeps repos out of "more in the garage".
- The hero text lives in `index.html`.
