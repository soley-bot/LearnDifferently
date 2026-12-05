# How to update the Learn Differently website

All the words on the website live in **one file: `content/site.js`**. You never need to touch the other files to add an episode, an article or a team member.

Every piece of text has two versions:

```js
title: { km: "ខ្មែរ", en: "English" }
```

- `km` is Khmer, which is what visitors see first.
- `en` is English, under `/en/`.
- If one is empty (`""`), the site shows the other one with a small "English only" or "Khmer only" label. So you can publish in one language first.

Lists of paragraphs use square brackets, one paragraph per line, each in quotes and followed by a comma:

```js
body: {
  km: ["កថាខណ្ឌទី១", "កថាខណ្ឌទី២"],
  en: ["First paragraph.", "Second paragraph."]
}
```

## Editing on GitHub (no installs needed)

1. Open `content/site.js` on GitHub and press the pencil icon (Edit).
2. Make your change.
3. Press **Commit changes**. Write a short note, such as "Add EP02".
4. The site rebuilds by itself within a couple of minutes.

If the build fails, the old site stays online. Look for a missing comma or quote mark near the place you edited.

## Add a new episode

1. Make the thumbnail image: 16:9 (for example 1280 × 720), saved as **WebP**, ideally under 120 KB. Name it like `ep02-thumbnail.webp` and upload it to `assets/images/`.
   - Optional: also upload a 480-pixel-wide copy named `ep02-thumbnail-480.webp`. Phones on mobile data will use the smaller one.
2. In `content/site.js`, find `episodes: [`. Copy the whole EP01 block, from its `{` to its `},`, and paste it just below.
3. Change the copy:
   - `id`: `"ep02"` (small letters, numbers and dashes only; it becomes the page address `/videos/ep02/`).
   - `number`: `2`
   - `status`: `"coming-soon"` until the video is on YouTube, then `"published"`.
   - `releaseMonth`: year and month, like `"2027-02"`.
   - `youtubeId`: the code after `v=` in the YouTube link. For `https://www.youtube.com/watch?v=abc123XYZ`, it is `"abc123XYZ"`. Leave it `""` until the video is public.
   - `lengthMinutes`: for example `7`.
   - `thumbnail`: `"assets/images/ep02-thumbnail.webp"`
   - `title`, `summary`, `keyIdea` (2 to 4 short paragraphs), `transcript` (leave a blank line between paragraphs: write `\n\n`).
   - `credits`: one line per person, for example
     `{ role: { km: "អត្ថបទ", en: "Script" }, name: "Dara" },`
   - Delete `needsReview: true` once the team has checked the text.
4. Commit. The new episode appears on the Home page, the Videos page, and in the "Previous / Next" links on the other episodes.

## Add an article

1. Optional: upload an image (4:3 works best, WebP, under 120 KB) to `assets/images/`.
2. In `content/site.js`, find `articles: [`, copy one article block and paste it below.
3. Change:
   - `slug`: the page address, small letters and dashes, like `"why-mistakes-help"`.
   - `category`: `"mindset"`, `"study-habits"` or `"reflection"`.
   - `date`: `"2027-01-20"` (year-month-day). Newest articles appear first.
   - `author`: your name, or `""`.
   - `image`: `"assets/images/your-image.webp"`, or `""` for none.
   - `title`, `summary` (one line), `body` (paragraphs).
4. Commit. An article with no body text yet is not shown.

## Add a resource

Copy a block in `resources: [` and fill in `title`, `description`, `type` (`"pdf"`, `"google-doc"`, `"worksheet"` or `"link"`) and `url` (the full link, starting with `https://`). Until `url` is filled in, the resource is listed with no button.

## Add or change a team member

In `team: [`, fill in the `name`. Members with an empty name are not shown, so nobody is listed until they agree to be named.

- `role`: `"coordinator"`, `"writer"`, `"researcher"`, `"creative"`, `"community"` or `"mentor"`.
- `photo`: optional. Upload a square WebP (for example 200 × 200) to `assets/images/` and write its path, like `"assets/images/team-dara.webp"`. Without a photo, the site shows the person's initials.

## Social links and email

In `site:`, fill in `social` (full links to the YouTube, Facebook and TikTok pages) and `contactEmail`. Empty ones are hidden.

## Words on buttons and menus

These are in `ui:` at the bottom of the file. Most of the Khmer there comes from the prototype; a few labels were added by the developer and should be checked by the team.

## Going live for real

While the team is reviewing, `preview: true` shows the "Leave feedback" button and hides the site from Google. When you are ready to launch:

1. Set `preview: false`.
2. Set `url` to the site's address, like `"https://learndifferently.org"` (no slash at the end).

## Preview on your own computer (optional)

You need [Node.js](https://nodejs.org) 18 or newer. Nothing else to install.

```bash
node build.mjs --serve
```

Then open <http://localhost:8080>. Run it again after each change to `content/site.js`. The build also tells you about mistakes, such as two episodes with the same id or an image that can't be found.
