# How to update the Learn Differently website

The easiest way is the **content manager** at **`/admin/`** on the website (for example `https://<your-site>/admin/`). It shows simple forms, so you never need to touch code.

## First time: get access

1. Make a free account at [github.com](https://github.com/signup) if you don't have one.
2. Send your GitHub username to Soley. Soley adds you to the project.
3. Accept the invitation email from GitHub.
4. Open `/admin/` on the website and press **Login with GitHub**.

## How it works

- Every text has two boxes: **ខ្មែរ (Khmer)** and **English**. Khmer is what visitors see first. If you leave one empty, the site shows the other with a small "English only" or "Khmer only" label, so you can publish in one language first.
- Lists of paragraphs (an article's text, an episode's key idea) have an **Add** button: one box per paragraph.
- Press **Publish** (top of the page) to save. The website updates by itself in a minute or two.
- If something you published doesn't appear after a few minutes, tell Soley: the site only updates when everything is filled in correctly, and the old version stays online until then.

## Add a new episode

1. Make the thumbnail image: 16:9 (for example 1280 × 720), saved as **WebP**, under 120 KB.
2. In the content manager, open **Episodes** and press **New Episode**.
3. Fill in:
   - **Episode id**: `ep02`, `ep03`… It becomes the page address `/videos/ep02/`.
   - **Episode number**: `2`.
   - **Status**: *Coming soon* until the video is public on YouTube, then *Published*.
   - **Release month**: year and month, like `2027-02`.
   - **YouTube video id**: the code after `v=` in the YouTube link. For `https://www.youtube.com/watch?v=abc123XYZ`, write `abc123XYZ`. Leave empty until the video is public.
   - **Length**, **Thumbnail** (press *Choose an image* and upload it), **Title**, **One-line summary**, **Key idea** (2 to 4 short paragraphs), **Transcript** (optional).
   - **Credits**: press *Add credits* once per person, with their role and name.
   - Untick **Needs review** once the team has checked the text.
4. Press **Publish**. The new episode appears on the Home page, the Videos page, and in the "Previous / Next" links of the other episodes.

## Add an article

1. Open **Articles** and press **New Article**.
2. Fill in the **page address** (small letters and dashes, like `why-mistakes-help`), **category**, **date**, **author**, **title**, **summary** and **text**. For an illustrated article, choose the 1600 × 900 WebP header and its 1200 × 630 JPEG social crop from `assets/images/articles/<page-address>/`. Each file should be under 250 KB. Add a description in both languages and leave **Needs review** checked until Soley has checked the Khmer.
3. Press **Publish**. Newest articles appear first. An article with no text yet is not shown.

## Add a resource

Open **Resources** → **New Resource**. Fill in the title, description, type and the full link (starting with `https://`). Until the link is filled in, the resource is listed with no button. **Position in the list** sets the order (1 = first).

## Add or change a team member

Open **Team**. Fill in the **first name**, **role** and an optional square **photo**. Members with no name are not shown, so only add a name once the person agrees to be named. Without a photo, the site shows their initials.

## Home page, About page and links

Open **Site settings**. Here you can change the headline and tagline, the mission and "Our approach" lines, the social media links and the contact email. Empty links are hidden. You can also pick the **Start here** article: until the first video is out, the home page button and the first article card point to it.

## Going live for real

While the team is reviewing, **Preview mode** is on: it shows the "Leave feedback" button and hides the site from Google. When you are ready to launch, open **Site settings**, turn **Preview mode** off and fill in the **Site address**.

---

## For developers

The content manager is [Decap CMS](https://decapcms.org). Its settings are in `admin/config.yml`. It saves plain JSON files:

```
content/settings.json      site settings, Home and About text
content/ui.json            words on menus and buttons (edit by hand; not in the content manager)
content/episodes/*.json    one file per episode
content/articles/*.json    one file per article
content/resources/*.json   one file per resource
content/team/*.json        one file per team member
```

Every text field is `{ "km": "…", "en": "…" }`; paragraph lists are `{ "km": ["…"], "en": ["…"] }`. Images go in `assets/images/`; if you also add a 480-pixel-wide copy named `<name>-480.webp`, phones will use it.

Preview on your own computer (Node.js 18 or newer, nothing to install):

```bash
node build.mjs --serve
```

Then open <http://localhost:8080>. The build reports mistakes, such as two episodes with the same id or an image that can't be found.

To try the content manager locally without GitHub, run `npx decap-server` in the repository in a second terminal, then open <http://localhost:8080/admin/>. It edits the files on your computer.
