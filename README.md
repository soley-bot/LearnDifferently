# Learn Differently | រៀនបែបថ្មី

The website for Learn Differently, a free, Khmer-led English-learning project. A team of university students makes one video a month, plus short articles and free resources.

Khmer is the default (`/`); English is under `/en/`.

**The team edits content at `/admin/`** (Decap CMS, GitHub login). Step-by-step guide: [`content/README.md`](content/README.md).

## Build

Needs Node.js 18 or newer. There are no dependencies to install.

```bash
node build.mjs            # or: npm run build   -> writes the site to dist/
node build.mjs --serve    # or: npm start       -> build, then preview at http://localhost:8080
```

Optional environment variables:

| Variable | Use |
| --- | --- |
| `SITE_URL` | The live address, e.g. `https://example.org`. Used for share previews, `hreflang` and `sitemap.xml`. Falls back to `url` in `content/settings.json`, then to Netlify's `URL`. |
| `BASE_PATH` | A sub-folder, e.g. `/LearnDifferently` for a GitHub Pages project site. |

## Files

```
content/                 all text as JSON: settings, ui labels, and one file per episode, article, resource and team member
admin/                   Decap CMS (index.html loads it; config.yml defines the forms)
content/README.md        step-by-step guide for the student team
templates/               page templates used by build.mjs (layout, pages, helpers)
assets/css/site.css      all styles
assets/js/site.js        language preference, lite YouTube embed, feedback dialog
assets/images/           images (WebP); a "-480" copy is used as a small variant when present
assets/brand/            the Red sun logo: logo.svg, logo-dark.svg (for dark backgrounds), mark.svg (square/round mark)
assets/icons/            favicon (SVG + ICO), app and home-screen icons; regenerate with `node tools/make-icons.mjs <mark.svg>`
tools/make-icons.mjs     makes the PNG/ICO icons from the square logo mark (needs Playwright; not part of the build)
tools/make-pdf.mjs       prints an HTML file to an A4 PDF, e.g. the Seven-Day Experiment from tools/seven-day-experiment.html (needs Playwright)
assets/fonts/            self-hosted Kantumruy Pro (Khmer) and Plus Jakarta Sans (Latin), woff2
build.mjs                the build script
archive/                 the original prototype, unchanged
```

Pages are plain HTML and work without JavaScript. `localStorage` holds only display preferences: `ld.lang` (the chosen language) and `ld.theme` (light or dark, set by the header switch; without it the device setting is used). The feedback dialog keeps notes in `sessionStorage` for the current tab, and only appears while `site.preview` is `true`.

## Content manager (one-time setup)

`/admin/` runs [Decap CMS](https://decapcms.org) with the GitHub backend. Each editor signs in with their own GitHub account and needs write access to this repository. Netlify's free OAuth service handles the login:

1. GitHub → Settings → Developer settings → OAuth Apps → New OAuth App. Homepage URL: the site address. Authorization callback URL: `https://api.netlify.com/auth/done`. Create a client secret.
2. Netlify → the site → Project configuration (older accounts: Site configuration) → Access & security → OAuth → Install provider → GitHub, and paste the Client ID and secret.
3. Invite each student: repository → Settings → Collaborators → Add people (role: Write).

Publishing in the CMS commits to `main`, which triggers a Netlify build.

## Deploy

**Netlify (current):** `netlify.toml` runs `node build.mjs` and publishes `dist/`. Every push to `main` deploys.

**GitHub Pages (optional):** `.github/workflows/deploy.yml` builds on every push and pull request. To deploy to Pages instead of Netlify, turn on Pages (Settings → Pages → Source: GitHub Actions) and add the repository variables `DEPLOY_TO_PAGES=true`, plus `SITE_URL` and `BASE_PATH` if needed.
