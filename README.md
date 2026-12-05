# Learn Differently | រៀនបែបថ្មី

The website for Learn Differently, a free, Khmer-led English-learning project. A team of university students makes one video a month, plus short articles and free resources.

Khmer is the default (`/`); English is under `/en/`.

**To add an episode, article or team member, see [`content/README.md`](content/README.md).** All content is in `content/site.js`.

## Build

Needs Node.js 18 or newer. There are no dependencies to install.

```bash
node build.mjs            # or: npm run build   -> writes the site to dist/
node build.mjs --serve    # or: npm start       -> build, then preview at http://localhost:8080
```

Optional environment variables:

| Variable | Use |
| --- | --- |
| `SITE_URL` | The live address, e.g. `https://example.org`. Used for share previews, `hreflang` and `sitemap.xml`. Falls back to `site.url` in the content file, then to Netlify's `URL`. |
| `BASE_PATH` | A sub-folder, e.g. `/LearnDifferently` for a GitHub Pages project site. |

## Files

```
content/site.js          all text, episodes, articles, resources, team and UI labels
content/README.md        step-by-step guide for the student team
templates/               page templates used by build.mjs (layout, pages, helpers)
assets/css/site.css      all styles
assets/js/site.js        language preference, lite YouTube embed, feedback dialog
assets/images/           images (WebP); a "-480" copy is used as a small variant when present
assets/fonts/            self-hosted Kantumruy Pro (Khmer) and Plus Jakarta Sans (Latin), woff2
build.mjs                the build script
archive/                 the original prototype, unchanged
```

Pages are plain HTML and work without JavaScript. The only `localStorage` key is `ld.lang` (the chosen language). The feedback dialog keeps notes in `sessionStorage` for the current tab, and only appears while `site.preview` is `true`.

## Deploy

**Netlify (current):** `netlify.toml` runs `node build.mjs` and publishes `dist/`. Every push to `main` deploys.

**GitHub Pages (optional):** `.github/workflows/deploy.yml` builds on every push and pull request. To deploy to Pages instead of Netlify, turn on Pages (Settings → Pages → Source: GitHub Actions) and add the repository variables `DEPLOY_TO_PAGES=true`, plus `SITE_URL` and `BASE_PATH` if needed.
