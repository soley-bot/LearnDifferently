// The frame around every page: <head>, header, footer and feedback dialog.
import { other } from "./helpers.mjs";

const NAV = ["home", "videos", "articles", "resources", "about"];
const NAV_PATH = { home: "/", videos: "/videos/", articles: "/articles/", resources: "/resources/", about: "/about/" };
const SOCIAL = [["youtube", "YouTube"], ["facebook", "Facebook"], ["tiktok", "TikTok"]];

export function socialLinks(ctx) {
  const s = ctx.content.site.social || {};
  return SOCIAL.filter(([k]) => s[k]).map(([k, name]) => `<li><a href="${ctx.esc(s[k])}" target="_blank" rel="noopener">${name}</a></li>`);
}

export function layout(ctx, page) {
  const { esc, u, url, asset, abs, content } = ctx;
  const { lang, path, section, title, description, body, ogImage, ogType = "website", home = false } = page;
  const site = content.site;
  const alt = other(lang);
  const fullTitle = title ? `${title} · ${site.name}` : site.name;
  const canonical = abs(url(lang, path));
  const ogImg = ogImage ? abs(asset(ogImage)) : abs(asset("assets/images/og-default.jpg"));
  const font = lang === "km" ? "kantumruy-pro-khmer-400-normal.woff2" : "plus-jakarta-sans-latin-400-normal.woff2";

  const nav = NAV.map((k) => `<a href="${url(lang, NAV_PATH[k])}"${section === k ? ' aria-current="page"' : ""}>${esc(u("nav." + k, lang))}</a>`).join("\n      ");
  const langLink = (l) =>
    `<a href="${url(l, path)}" lang="${l}" hreflang="${l}" data-lang="${l}"${l === lang ? ' aria-current="true"' : ""} aria-label="${esc(u("switchTo", l))}">${esc(u("langName", l))}</a>`;
  const social = socialLinks(ctx);

  const feedback = site.preview
    ? `<button class="ghost" id="fb-open" type="button" hidden>${esc(u("feedback.button", lang))}</button>`
    : "";
  const dialog = site.preview
    ? `
<dialog id="fb" aria-labelledby="fb-title" data-copied="${esc(u("feedback.copied", lang))}" data-copy-failed="${esc(u("feedback.copyFailed", lang))}">
  <h2 id="fb-title">${esc(u("feedback.title", lang))}</h2>
  <p>${esc(u("feedback.intro", lang))}</p>
  <label for="fb-text"><b>${esc(u("feedback.label", lang))}</b></label>
  <textarea id="fb-text"></textarea>
  <div class="actions" style="margin-top:0">
    <button class="cta" type="button" data-fb="copy">${esc(u("feedback.copy", lang))}</button>
    <button class="ghost" type="button" data-fb="download">${esc(u("feedback.download", lang))}</button>
    <button class="ghost" type="button" data-fb="close">${esc(u("feedback.close", lang))}</button>
  </div>
  <p class="note" role="status"></p>
</dialog>`
    : "";

  return `<!doctype html>
<html lang="${lang}" data-base="${esc(ctx.base)}"${home ? " data-home" : ""}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
${site.preview ? '<meta name="robots" content="noindex">\n' : ""}<link rel="canonical" href="${esc(canonical)}">
<link rel="alternate" hreflang="km" href="${esc(abs(url("km", path)))}">
<link rel="alternate" hreflang="en" href="${esc(abs(url("en", path)))}">
<link rel="alternate" hreflang="x-default" href="${esc(abs(url("km", path)))}">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title || site.name)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="${ogType}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${esc(ogImg)}">
<meta property="og:locale" content="${lang === "km" ? "km_KH" : "en_US"}">
<meta property="og:locale:alternate" content="${alt === "km" ? "km_KH" : "en_US"}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title || site.name)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${esc(ogImg)}">
<meta name="theme-color" content="#faf7f1" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#1b1917" media="(prefers-color-scheme: dark)">
<link rel="icon" href="${asset("assets/icons/favicon.ico")}" sizes="48x48">
<link rel="icon" href="${asset("assets/icons/favicon.svg")}" type="image/svg+xml">
<link rel="apple-touch-icon" href="${asset("assets/icons/apple-touch-icon.png")}">
<link rel="manifest" href="${asset("site.webmanifest")}">
<link rel="preload" href="${asset("assets/fonts/" + font)}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${asset("assets/css/site.css")}">
<script src="${asset("assets/js/site.js")}" defer></script>
</head>
<body>
<a class="skip" href="#content">${esc(u("skip", lang))}</a>
<header class="site-header">
  <div class="wrap bar">
    <a class="brand" href="${url(lang, "/")}" lang="en">Learn<br>Differently.</a>
    <nav class="nav" aria-label="${esc(u("mainNav", lang))}">
      ${nav}
    </nav>
    <div class="lang">${langLink("km")}${langLink("en")}</div>
  </div>
</header>
<main id="content" tabindex="-1">
${body}
</main>
<footer class="site-footer">
  <div class="wrap foot">
    <div><span class="brand" lang="en">Learn Differently.</span> <span>${new Date().getFullYear()}</span></div>
    ${social.length ? `<ul class="links">${social.join("")}</ul>` : ""}
    ${feedback}
  </div>
</footer>${dialog}
</body>
</html>
`;
}
