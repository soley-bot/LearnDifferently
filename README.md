# Learn Differently | រៀនបែបថ្មី

**Rethink how you learn.** The website for Learn Differently, a free, independent educational project for language learners in Cambodia.

It follows the student platform blueprint: a learner goes from an episode to its practice activity in one tap, compares their answer with an example, and finds their work again in My progress. No accounts: progress is saved in the visitor's browser (`localStorage`) only.

## Pages

| Page | File |
| --- | --- |
| Home and Discover | `index.html` |
| Episode 01, with English and Khmer transcripts | `episode-01.html` |
| Practice activities list | `practice-hub.html` |
| Practice (write → compare → finish) | `practice.html?a=<activity-id>` |
| My progress | `progress.html` |
| About, corrections and privacy | `about.html` |

## Editing

The pages at the repo root are generated. Edit the files in `src/`, then rebuild:

```bash
python3 build.py
```

- `src/partials/head.html` / `foot.html`: shared header, navigation and footer
- `src/pages/*.html`: the body of each page (the first two comment lines set its title and description)
- `assets/css/style.css`: brand colours and type (Editorial Red, Paper Ivory, Soft Blue, Ink Black; Plus Jakarta Sans and Kantumruy Pro)
- `assets/js/app.js`: activities (`ACTIVITIES`), practice flow, past-tense hints, progress

### Publishing the EP01 video

When EP01 is on YouTube, put its video ID in `src/pages/episode-01.html`:

```html
<div class="video-frame" data-youtube-id="VIDEO_ID">
```

then run `python3 build.py`. The video embeds with captions on.

### Adding an activity

Add an object to `ACTIVITIES` in `assets/js/app.js`. It appears on the Home page, the practice list and My progress automatically.

## Running locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploying

It's a plain static site with no build step on the server. Netlify deploys the `main` branch using `netlify.toml` (publish directory: the repository root). Run `python3 build.py` and commit the generated pages before pushing.
