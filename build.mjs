#!/usr/bin/env node
// Learn Differently: zero-dependency static site build.
// Reads the files in content/ and writes every page, in Khmer and English, to dist/.
// It also copies the CMS (admin/) so the team can edit content at /admin/.
//
//   node build.mjs              build the site into dist/
//   node build.mjs --serve      build, then preview at http://localhost:8080
//
// Optional settings (environment variables):
//   SITE_URL   the live address, e.g. https://example.org (overrides "url" in content/settings.json).
//              Netlify sets URL automatically, and it is used when SITE_URL is not set.
//   BASE_PATH  a sub-folder the site lives in, e.g. /LearnDifferently for a GitHub Pages project site.

import { mkdirSync, rmSync, writeFileSync, cpSync, existsSync, readFileSync, statSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "node:http";
import { createHash } from "node:crypto";
import { createContext, LANGS, plain, has } from "./templates/helpers.mjs";
import { layout, socialLinks } from "./templates/layout.mjs";
import * as P from "./templates/pages.mjs";
import { loadContent } from "./templates/content.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, "dist");
const loaded = loadContent(root);
const content = loaded.content;

const trim = (s) => String(s || "").replace(/\/+$/, "");
const base = trim(process.env.BASE_PATH);
// The site's origin, e.g. https://example.org. Page paths already include BASE_PATH.
const origin = trim(process.env.SITE_URL || content.site.url || process.env.URL);

// ---------- Check the content file ----------
const problems = [...loaded.problems];
if (problems.length) {
  console.error("The content files have problems:\n- " + problems.join("\n- "));
  process.exit(1);
}
const warnings = [];
const ids = new Set();
for (const ep of content.episodes) {
  if (!/^[a-z0-9-]+$/.test(ep.id || "")) problems.push(`Episode id "${ep.id}" must use only lowercase letters, numbers and dashes.`);
  if (ids.has(ep.id)) problems.push(`Two episodes have the id "${ep.id}".`);
  ids.add(ep.id);
  if (!Number.isInteger(ep.number)) problems.push(`Episode "${ep.id}" needs a whole number in "number".`);
  if (!["published", "coming-soon"].includes(ep.status)) problems.push(`Episode "${ep.id}": status must be "published" or "coming-soon".`);
  if (ep.status === "published" && !ep.youtubeId) warnings.push(`Episode "${ep.id}" is published but has no youtubeId, so it shows "Coming soon".`);
  if (ep.thumbnail && !existsSync(join(root, ep.thumbnail))) warnings.push(`Episode "${ep.id}": image not found: ${ep.thumbnail}`);
}
const slugs = new Set();
for (const a of content.articles) {
  if (!/^[a-z0-9-]+$/.test(a.slug || "")) problems.push(`Article slug "${a.slug}" must use only lowercase letters, numbers and dashes.`);
  if (slugs.has(a.slug)) problems.push(`Two articles have the slug "${a.slug}".`);
  slugs.add(a.slug);
  if (!content.ui.categories?.[a.category]) problems.push(`Article "${a.slug}": unknown category "${a.category}".`);
  if (!has(a.body)) warnings.push(`Article "${a.slug}" has no text yet, so it is not shown.`);
  if (a.image && !existsSync(join(root, a.image))) warnings.push(`Article "${a.slug}": image not found: ${a.image}`);
  if (a.socialImage && !existsSync(join(root, a.socialImage))) warnings.push(`Article "${a.slug}": social image not found: ${a.socialImage}`);
}
for (const m of content.team) {
  if (!content.ui.roles?.[m.role]) problems.push(`Team member "${m.name}": unknown role "${m.role}".`);
  if (m.photo && !existsSync(join(root, m.photo))) warnings.push(`Team member "${m.name}": photo not found: ${m.photo}`);
}
if (problems.length) {
  console.error("The content files have problems:\n- " + problems.join("\n- "));
  process.exit(1);
}

// ---------- Build ----------
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(root, "assets"), join(out, "assets"), { recursive: true });
cpSync(join(root, "admin"), join(out, "admin"), { recursive: true });
// Browsers and search engines ask for /favicon.ico even without a <link>.
cpSync(join(root, "assets/icons/favicon.ico"), join(out, "favicon.ico"));
// Web app manifest: name and icons for "Add to home screen".
writeFileSync(join(out, "site.webmanifest"), JSON.stringify({
  name: content.site.name,
  short_name: content.site.name,
  start_url: base + "/",
  scope: base + "/",
  display: "browser",
  background_color: "#faf7f1",
  theme_color: "#faf7f1",
  icons: [
    { src: base + "/assets/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    { src: base + "/assets/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    { src: base + "/assets/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
  ]
}, null, 2) + "\n");

const ctx = createContext({ content, root, base, siteUrl: origin });
// A PR's new share images are available on its preview before they exist on the live site.
ctx.socialImageOrigin = trim(process.env.CONTEXT === "deploy-preview" && process.env.DEPLOY_PRIME_URL) || origin;
ctx.socialLinks = socialLinks(ctx);
// Short content hash added to the CSS and JS links (?v=...), so a new deploy never pairs new HTML with a cached old stylesheet.
ctx.assetVersion = createHash("sha1").update(readFileSync(join(root, "assets/css/site.css"))).update(readFileSync(join(root, "assets/js/site.js"))).digest("hex").slice(0, 10);
const u = ctx.u;
const pages = [];

function write(lang, path, page) {
  const file = join(out, lang === "en" ? "en" : "", path, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, layout(ctx, { lang, path, ...page }));
  pages.push(ctx.url(lang, path));
}

const short = (s, n = 155) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s);
const listOf = (items) => items.filter(Boolean).join(" · ");

for (const lang of LANGS) {
  const tagline = plain(content.site.tagline, lang);

  write(lang, "/", { section: "home", home: true, title: "", description: tagline, body: P.homePage(ctx, lang) });

  const eps = P.episodesNewestFirst(content);
  write(lang, "/videos/", {
    section: "videos",
    title: u("nav.videos", lang),
    description: short(listOf(eps.map((e) => `${P.epLabel(e)}: ${P.episodeTitle(ctx, e, lang)}`))),
    body: P.videosPage(ctx, lang)
  });
  for (const ep of eps) {
    const t = `${P.epLabel(ep)}: ${P.episodeTitle(ctx, ep, lang)}`;
    write(lang, `/videos/${ep.id}/`, {
      section: "videos",
      title: t,
      description: short(plain(ep.summary, lang) || plain(ep.keyIdea, lang) || t),
      ogType: "video.other",
      ogImage: ep.thumbnail && ctx.exists(ep.thumbnail) ? ep.thumbnail : "",
      body: P.episodePage(ctx, ep, lang)
    });
  }

  const arts = P.publishedArticles(ctx);
  write(lang, "/articles/", {
    section: "articles",
    title: u("nav.articles", lang),
    description: short(listOf(arts.map((a) => plain(a.title, lang)))),
    body: P.articlesPage(ctx, lang)
  });
  for (const a of arts) {
    write(lang, `/articles/${a.slug}/`, {
      section: "articles",
      title: plain(a.title, lang),
      description: short(plain(a.summary, lang) || plain(a.body, lang)),
      ogType: "article",
      ogImage: ctx.exists(a.socialImage) ? a.socialImage : "",
      ogImageAlt: plain(a.imageAlt, lang),
      body: P.articlePage(ctx, a, lang)
    });
  }

  write(lang, "/resources/", {
    section: "resources",
    title: u("nav.resources", lang),
    description: short(listOf(content.resources.map((r) => plain(r.title, lang)))),
    body: P.resourcesPage(ctx, lang)
  });

  write(lang, "/about/", {
    section: "about",
    title: u("nav.about", lang),
    description: short(plain(content.site.mission, lang) || tagline),
    body: P.aboutPage(ctx, lang)
  });
}

// 404 page, in both languages. Netlify and GitHub Pages both serve /404.html.
writeFileSync(
  join(out, "404.html"),
  layout(ctx, { lang: "km", path: "/", section: "", title: u("notFound", "km"), description: u("notFound", "km"), body: P.notFoundBody(ctx) }).replace(
    /<link rel="canonical"[^>]*>\n(<link rel="alternate"[^>]*>\n){3}/,
    '<meta name="robots" content="noindex">\n'
  )
);

// robots.txt and sitemap.xml
if (content.site.preview) {
  writeFileSync(join(out, "robots.txt"), "User-agent: *\nDisallow: /\n");
} else {
  writeFileSync(join(out, "robots.txt"), `User-agent: *\nAllow: /\n${origin ? `\nSitemap: ${origin}${base}/sitemap.xml\n` : ""}`);
}
if (origin) {
  const urls = pages.filter((p) => !p.startsWith(base + "/en/")).map((p) => {
    const path = p.slice(base.length);
    const en = base + "/en" + path;
    return `  <url>
    <loc>${origin}${p}</loc>
    <xhtml:link rel="alternate" hreflang="km" href="${origin}${p}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${origin}${en}"/>
  </url>
  <url>
    <loc>${origin}${en}</loc>
    <xhtml:link rel="alternate" hreflang="km" href="${origin}${p}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${origin}${en}"/>
  </url>`;
  });
  writeFileSync(join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`);
} else {
  warnings.push("No site address set (url in content/settings.json, or SITE_URL), so sitemap.xml was not made and share links are relative.");
}

for (const w of warnings) console.warn("Note: " + w);
console.log(`Built ${pages.length} pages into dist/${content.site.preview ? " (preview mode: feedback button on, hidden from search engines)" : ""}.`);

// ---------- Preview server ----------
if (process.argv.includes("--serve")) {
  const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".webp": "image/webp", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon", ".webmanifest": "application/manifest+json", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain" };
  const port = Number(process.env.PORT) || 8080;
  createServer((req, res) => {
    let path = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (base && path.startsWith(base)) path = path.slice(base.length) || "/";
    let file = join(out, path);
    if (!file.startsWith(out)) file = join(out, "404.html");
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
    const ok = existsSync(file);
    if (!ok) file = join(out, "404.html");
    res.writeHead(ok ? 200 : 404, { "Content-Type": types[extname(file)] || "application/octet-stream" });
    res.end(readFileSync(file));
  }).listen(port, () => console.log(`Preview: http://localhost:${port}${base}/`));
}
