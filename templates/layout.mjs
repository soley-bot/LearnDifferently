// The frame around every page: <head>, header, footer and feedback dialog.
import { other } from "./helpers.mjs";

const NAV = ["home", "videos", "articles", "resources", "about"];
const NAV_PATH = { home: "/", videos: "/videos/", articles: "/articles/", resources: "/resources/", about: "/about/" };
const SOCIAL = [["youtube", "YouTube"], ["facebook", "Facebook"], ["tiktok", "TikTok"]];

export function socialLinks(ctx) {
  const s = ctx.content.site.social || {};
  return SOCIAL.filter(([k]) => s[k]).map(([k, name]) => `<li><a href="${ctx.esc(s[k])}" target="_blank" rel="noopener">${name}</a></li>`);
}

// The Red sun mark (assets/brand/mark.svg), inlined so it needs no extra request.
const MARK = `<svg class="mark" width="44" height="44" viewBox="0 0 512 512" aria-hidden="true" focusable="false"><circle cx="256" cy="256" r="256" fill="#c72522"/><path fill="#faf7f1" d="M115.87 347.2V146.05H157.72V310.75H242.77V347.2ZM316.48 350.44Q294.88 350.44 277.87 340.18Q260.86 329.92 251 312.37Q241.15 294.82 241.15 273.49Q241.15 251.89 251.14 234.47Q261.13 217.06 278.14 206.8Q295.15 196.54 316.21 196.54Q332.41 196.54 344.96 202.61Q357.52 208.69 364.81 219.76L358.6 227.86V142.81H399.1V347.2H361.3V320.2L365.08 328.57Q357.52 339.37 344.56 344.9Q331.6 350.44 316.48 350.44ZM321.34 313.99Q332.41 313.99 340.78 308.86Q349.15 303.73 353.88 294.55Q358.6 285.37 358.6 273.49Q358.6 261.61 353.88 252.43Q349.15 243.25 340.78 238.12Q332.41 232.99 321.34 232.99Q310.27 232.99 301.5 238.25Q292.72 243.52 287.86 252.56Q283 261.61 283 273.49Q283 285.37 287.86 294.55Q292.72 303.73 301.5 308.86Q310.27 313.99 321.34 313.99Z"/></svg>`;

// Runs before the stylesheet so a saved theme applies without a flash.
// html[data-theme] is set only when the visitor picked a theme; html[data-dark] mirrors what is shown.
const THEME_BOOT = `(function(){var r=document.documentElement,t=null;try{t=localStorage.getItem("ld.theme")}catch(e){}if(t==="light"||t==="dark")r.setAttribute("data-theme",t);var d=t?t==="dark":!!(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches);if(d)r.setAttribute("data-dark","")})()`;
const SUN = `<svg class="sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 1.5v2.5M12 20v2.5M1.5 12H4M20 12h2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8"/></svg>`;
const MOON = `<svg class="moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"/></svg>`;

export function layout(ctx, page) {
  const { esc, u, url, asset, abs, content } = ctx;
  const { lang, path, section, title, description, body, ogImage, ogImageAlt, ogType = "website", home = false } = page;
  const site = content.site;
  const alt = other(lang);
  const fullTitle = title ? `${title} · ${site.name}` : site.name;
  const canonical = abs(url(lang, path));
  const ogImg = ctx.socialImageOrigin + asset(ogImage || "assets/images/og-default.jpg");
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
<meta property="og:image" content="${esc(ogImg)}">${ogImage && ogImageAlt ? `\n<meta property="og:image:alt" content="${esc(ogImageAlt)}">` : ""}
<meta property="og:locale" content="${lang === "km" ? "km_KH" : "en_US"}">
<meta property="og:locale:alternate" content="${alt === "km" ? "km_KH" : "en_US"}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title || site.name)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${esc(ogImg)}">${ogImage && ogImageAlt ? `\n<meta name="twitter:image:alt" content="${esc(ogImageAlt)}">` : ""}
<meta name="theme-color" content="#faf7f1" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#1b1917" media="(prefers-color-scheme: dark)">
<link rel="icon" href="${asset("assets/icons/favicon.ico")}" sizes="48x48">
<link rel="icon" href="${asset("assets/icons/favicon.svg")}" type="image/svg+xml">
<link rel="apple-touch-icon" href="${asset("assets/icons/apple-touch-icon.png")}">
<link rel="manifest" href="${asset("site.webmanifest")}">
<link rel="preload" href="${asset("assets/fonts/" + font)}" as="font" type="font/woff2" crossorigin>
<script>${THEME_BOOT}</script>
<link rel="stylesheet" href="${asset("assets/css/site.css")}?v=${ctx.assetVersion}">
<script src="${asset("assets/js/site.js")}?v=${ctx.assetVersion}" defer></script>
</head>
<body>
<a class="skip" href="#content">${esc(u("skip", lang))}</a>
<header class="site-header">
  <div class="wrap bar">
    <a class="brand" href="${url(lang, "/")}" lang="en">${MARK}<span class="word">Learn<br>Differently<span class="dot">.</span></span></a>
    <nav class="nav" aria-label="${esc(u("mainNav", lang))}">
      ${nav}
    </nav>
    <div class="tools">
      <button class="theme" id="theme" type="button" aria-pressed="false" aria-label="${esc(u("darkMode", lang))}" title="${esc(u("darkMode", lang))}" hidden>${SUN}${MOON}</button>
      <div class="lang">${langLink("km")}${langLink("en")}</div>
    </div>
  </div>
</header>
<main id="content" tabindex="-1">
${body}
</main>
<footer class="site-footer">
  <div class="wrap foot">
    <div><span class="brand" lang="en">${MARK}<span class="word">Learn Differently<span class="dot">.</span></span></span> <span>${new Date().getFullYear()}</span></div>
    ${social.length ? `<ul class="links">${social.join("")}</ul>` : ""}
    ${feedback}
  </div>
</footer>${dialog}
</body>
</html>
`;
}
