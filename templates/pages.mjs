// The body of each page. Every visible line comes from the files in content/.

export const epLabel = (ep) => "EP" + String(ep.number).padStart(2, "0");
export const episodesNewestFirst = (c) => [...c.episodes].sort((a, b) => b.number - a.number);
export const articlesNewestFirst = (c) => [...c.articles].sort((a, b) => String(b.date).localeCompare(String(a.date)));
export const publishedArticles = (ctx) => articlesNewestFirst(ctx.content).filter((a) => ctx.has(a.title) && ctx.has(a.body));
export const visibleTeam = (c) => c.team.filter((m) => String(m.name || "").trim());

export function latestEpisode(c) {
  const list = episodesNewestFirst(c);
  return list.find((e) => e.status === "published" && e.youtubeId) || list[0];
}

export function episodeTitle(ctx, ep, lang) {
  return ctx.has(ep.title) ? ctx.plain(ep.title, lang) : epLabel(ep);
}

function readingMinutes(ctx, article, lang) {
  const p = ctx.pick(article.body, lang);
  const words = [].concat(p.value).join(" ");
  const n = p.lang === "km" ? words.replace(/\s/g, "").length / 600 : words.split(/\s+/).filter(Boolean).length / 200;
  return Math.max(1, Math.round(n));
}

const num = (n, lang) => new Intl.NumberFormat(lang === "km" ? "km" : "en").format(n);

// ---------- Cards ----------

function episodeCard(ctx, ep, lang, { lazy = true } = {}) {
  const { esc, u, url, img, text, has, fmtMonth } = ctx;
  const soon = ep.status !== "published" || !ep.youtubeId;
  const title = has(ep.title) ? text(ep.title, lang, { label: true }) : esc(epLabel(ep));
  const pic = img(ep.thumbnail, { alt: "", lazy, sizes: "(max-width: 760px) 100vw, 400px" }) || `<div class="thumb-empty"></div>`;
  const meta = [fmtMonth(ep.releaseMonth, lang), ep.lengthMinutes ? `${num(ep.lengthMinutes, lang)} ${esc(u("minutes", lang))}` : ""].filter(Boolean);
  return `<article class="card">
  ${pic}
  <div class="body">
    <div class="tag-line"><span class="tag" lang="en">${epLabel(ep)}</span>${soon ? `<span class="tag">${esc(u("comingSoon", lang))}</span>` : ""}</div>
    <h3><a href="${url(lang, `/videos/${ep.id}/`)}">${title}</a></h3>
    ${meta.length ? `<div class="meta">${meta.map((m) => `<span>${m}</span>`).join("")}</div>` : ""}
    ${has(ep.summary) ? `<p>${text(ep.summary, lang)}</p>` : ""}
  </div>
</article>`;
}

function articleCard(ctx, a, lang) {
  const { esc, u, url, img, text, has } = ctx;
  return `<article class="card">
  ${img(a.image, { alt: ctx.plain(a.imageAlt, lang), cls: "article-image", sizes: "(max-width: 760px) 100vw, 400px" })}
  <div class="body">
    <small>${esc(u("categories." + a.category, lang))}</small>
    <h3><a href="${url(lang, `/articles/${a.slug}/`)}">${text(a.title, lang, { label: true })}</a></h3>
    ${has(a.summary) ? `<p>${text(a.summary, lang)}</p>` : ""}
    <div class="meta"><span>${num(readingMinutes(ctx, a, lang), lang)} ${esc(u("minRead", lang))}</span></div>
  </div>
</article>`;
}

// A video that is not out yet: a quiet text panel, so the home page does not repeat the hero image.
function upNext(ctx, ep, lang) {
  const { esc, u, url, text, has, fmtMonth } = ctx;
  const month = fmtMonth(ep.releaseMonth, lang);
  return `<div class="upnext">
    <div class="tag-line"><span class="tag" lang="en">${epLabel(ep)}</span><span class="pill">${esc(u("comingSoon", lang))}</span></div>
    <h3><a href="${url(lang, `/videos/${ep.id}/`)}">${has(ep.title) ? text(ep.title, lang, { label: true }) : esc(u("comingSoon", lang))}</a></h3>
    ${month ? `<p class="note">${month}</p>` : ""}
  </div>`;
}

// ---------- Pages ----------

export function homePage(ctx, lang) {
  const { content, esc, u, url, img, text, has } = ctx;
  const site = content.site;
  const ep = latestEpisode(content);
  const arts = publishedArticles(ctx).slice(0, 3);
  const res = content.resources.find((r) => has(r.title));
  const social = ctx.socialLinks;
  // Until a video is out, the hero points to one "start here" article (settings.startHere, or the newest one).
  const epLive = ep && ep.status === "published" && ep.youtubeId;
  const allArts = publishedArticles(ctx);
  const start = epLive ? null : allArts.find((a) => a.slug === site.startHere) || allArts[0];
  const cta = start
    ? `<a class="cta" href="${url(lang, `/articles/${start.slug}/`)}">${esc(u("startHere", lang))}</a>`
    : ep ? `<a class="cta" href="${url(lang, `/videos/${ep.id}/`)}">${esc(u("watchLatest", lang))}</a>` : "";

  const app = site.appUrl ? `<a class="ghost" href="${esc(site.appUrl)}">${esc(u("openApp", lang))}</a>` : "";

  let html = `<section class="wrap hero">
  <div>
    <h1>${has(site.headline) ? text(site.headline, lang, { label: true }) : esc(site.name)}</h1>
    ${has(site.tagline) ? `<p class="lead">${text(site.tagline, lang)}</p>` : ""}
    ${cta || app ? `<div class="actions">${cta}${app}</div>` : ""}
  </div>
  <div>${img("assets/images/ld-hero.webp", { alt: "", lazy: false, priority: true })}</div>
</section>`;

  const videoBand = ep
    ? `
<section class="band"><div class="wrap">
  <h2 class="eyebrow">${esc(u(epLive ? "latestVideo" : "nextVideo", lang))}</h2>
  ${epLive ? `<div class="cards">${episodeCard(ctx, ep, lang)}</div>` : upNext(ctx, ep, lang)}
</div></section>`
    : "";
  // Articles come first while the first video is still coming soon.
  const articleBand = arts.length
    ? `
<section class="band"><div class="wrap">
  <h2 class="eyebrow">${esc(u(start ? "startReading" : "latestArticles", lang))}</h2>
  <div class="cards">${(start ? [start, ...arts.filter((a) => a !== start)].slice(0, 3) : arts).map((a) => articleCard(ctx, a, lang)).join("\n")}</div>
  <p><a class="back" href="${url(lang, "/articles/")}">${esc(u("allArticles", lang))} →</a></p>
</div></section>`
    : "";
  html += start ? articleBand + videoBand : videoBand + articleBand;
  if (res) {
    html += `
<section class="band"><div class="wrap split">
  <div>
    <h2 class="eyebrow">${esc(u("freeResource", lang))}</h2>
    <h3 style="font-size:clamp(1.5rem,2.6vw,2.1rem)">${text(res.title, lang, { label: true })}</h3>
    ${has(res.description) ? `<p>${text(res.description, lang)}</p>` : ""}
    <a class="cta" href="${url(lang, "/resources/")}">${esc(u("nav.resources", lang))}</a>
  </div>
  ${img("assets/images/ld-map.webp", { alt: "", cls: "art" })}
</div></section>`;
  }
  if (social.length) {
    html += `
<section class="band"><div class="wrap">
  <h2 class="eyebrow">${esc(u("followUs", lang))}</h2>
  <ul class="links">${social.map((l) => l.replace("<a ", '<a class="ghost" ')).join("")}</ul>
</div></section>`;
  }
  return html;
}

export function videosPage(ctx, lang) {
  const { esc, u, content } = ctx;
  return `<section class="wrap page">
  <h1>${esc(u("nav.videos", lang))}</h1>
  <div class="cards">${episodesNewestFirst(content).map((ep, i) => episodeCard(ctx, ep, lang, { lazy: i > 2 })).join("\n")}</div>
</section>`;
}

export function episodePage(ctx, ep, lang) {
  const { content, esc, u, url, img, text, paras, has, plain, fmtMonth } = ctx;
  const byNumber = [...content.episodes].sort((a, b) => a.number - b.number);
  const i = byNumber.indexOf(ep);
  const prev = byNumber[i - 1];
  const next = byNumber[i + 1];
  const live = ep.status === "published" && ep.youtubeId;
  const label = epLabel(ep);
  const thumb = img(ep.thumbnail, { alt: "", lazy: false, sizes: "(max-width: 760px) 100vw, 760px" });

  let video;
  if (live) {
    const playName = `${u("play", lang)} ${label}: ${episodeTitle(ctx, ep, lang)}`;
    video = `<div class="video"><a class="video-play" href="https://www.youtube.com/watch?v=${esc(ep.youtubeId)}" data-yt="${esc(ep.youtubeId)}" aria-label="${esc(playName)}">${thumb}<span class="play-icon" aria-hidden="true"></span></a></div>`;
  } else {
    video = `<div class="video soon">${thumb}<span class="soon-label">${esc(u("comingSoon", lang))}</span></div>`;
  }

  const transcript = has(ep.transcript)
    ? `<details class="transcript"><summary>${esc(u("transcript", lang))}</summary>${paras({ km: String(ep.transcript.km || "").split(/\n\s*\n/), en: String(ep.transcript.en || "").split(/\n\s*\n/) }, lang)}</details>`
    : "";

  const pager = prev || next
    ? `<nav class="pager" aria-label="${esc(u("nav.videos", lang))}">
    ${prev ? `<a class="prev" href="${url(lang, `/videos/${prev.id}/`)}"><span>← ${esc(u("previous", lang))}</span>${epLabel(prev)}: ${esc(episodeTitle(ctx, prev, lang))}</a>` : ""}
    ${next ? `<a class="next" href="${url(lang, `/videos/${next.id}/`)}"><span>${esc(u("next", lang))} →</span>${epLabel(next)}: ${esc(episodeTitle(ctx, next, lang))}</a>` : ""}
  </nav>`
    : "";

  const credits = (ep.credits || []).filter((c) => String(c.name || "").trim());
  const creditsHtml = credits.length
    ? `<h2>${esc(u("credits", lang))}</h2><ul class="credits">${credits.map((c) => `<li>${text(c.role, lang)}: ${esc(c.name)}</li>`).join("")}</ul>`
    : "";

  return `<article class="paper wrap">
  <a class="back" href="${url(lang, "/videos/")}">← ${esc(u("allVideos", lang))}</a>
  <p class="eyebrow" lang="en">${label}</p>
  <h1>${has(ep.title) ? text(ep.title, lang, { label: true }) : label}</h1>
  ${ep.releaseMonth ? `<p class="meta">${fmtMonth(ep.releaseMonth, lang)}${ep.lengthMinutes ? ` · ${num(ep.lengthMinutes, lang)} ${esc(u("minutes", lang))}` : ""}</p>` : ""}
  ${video}
  ${has(ep.keyIdea) ? `<h2>${esc(u("keyIdea", lang))}</h2>${paras(ep.keyIdea, lang)}` : ""}
  ${transcript}
  ${pager}
  ${creditsHtml}
</article>`;
}

export function articlesPage(ctx, lang) {
  const { esc, u } = ctx;
  return `<section class="wrap page">
  <h1>${esc(u("nav.articles", lang))}</h1>
  <div class="cards">${publishedArticles(ctx).map((a) => articleCard(ctx, a, lang)).join("\n")}</div>
</section>`;
}

export function articlePage(ctx, a, lang) {
  const { esc, u, url, img, text, paras, has, fmtDate } = ctx;
  const meta = [a.author ? `${esc(u("by", lang))} ${esc(a.author)}` : "", fmtDate(a.date, lang), `${num(readingMinutes(ctx, a, lang), lang)} ${esc(u("minRead", lang))}`].filter(Boolean);
  return `<article class="paper wrap">
  <a class="back" href="${url(lang, "/articles/")}">← ${esc(u("allArticles", lang))}</a>
  <p class="eyebrow">${esc(u("categories." + a.category, lang))}</p>
  <h1>${text(a.title, lang, { label: true })}</h1>
  <p class="meta">${meta.map((m) => `<span>${m}</span>`).join("")}</p>
  ${has(a.summary) ? `<p class="lead">${text(a.summary, lang)}</p>` : ""}
  ${img(a.image, { alt: ctx.plain(a.imageAlt, lang), cls: "art", lazy: false, sizes: "(max-width: 760px) 100vw, 760px" })}
  ${paras(a.body, lang)}
</article>`;
}

export function resourcesPage(ctx, lang) {
  const { content, esc, u, text, has } = ctx;
  const rows = content.resources.filter((r) => has(r.title)).map((r) => `<div class="row">
    <div>
      <h2>${text(r.title, lang, { label: true })}</h2>
      ${has(r.description) ? `<p class="note">${text(r.description, lang)}</p>` : ""}
      <span class="tag">${esc(u("resourceTypes." + r.type, lang) || r.type)}</span>
    </div>
    ${r.url ? `<a class="cta" href="${esc(r.url)}" target="_blank" rel="noopener" aria-label="${esc(u("open", lang) + ": " + ctx.plain(r.title, lang))}">${esc(u("open", lang))}</a>` : ""}
  </div>`);
  return `<section class="paper wrap">
  <h1>${esc(u("nav.resources", lang))}</h1>
  ${rows.join("\n")}
</section>`;
}

const initials = (name) => name.trim().split(/\s+/).map((w) => [...w][0]).slice(0, 2).join("").toUpperCase();

export function aboutPage(ctx, lang) {
  const { content, esc, u, img, text, paras, has } = ctx;
  const site = content.site;
  const steps = ["why", "what", "how", "application"].filter((k) => has(site.approach?.[k]));
  const team = visibleTeam(content);
  const social = ctx.socialLinks;

  let html = `<section class="wrap page">
  <div class="split">
    <div>
      <h1>${esc(u("nav.about", lang))}</h1>
      ${has(site.mission) ? `<h2 class="eyebrow">${esc(u("mission", lang))}</h2>${paras(site.mission, lang).replace(/<p(?=[ >])/g, '<p class="lead"')}` : ""}
    </div>
    ${img("assets/images/ld-map.webp", { alt: "", cls: "art", lazy: false })}
  </div>`;
  if (steps.length) {
    html += `
  <div class="band" style="margin-top:28px">
    <h2 class="eyebrow">${esc(u("approach", lang))}</h2>
    <ol class="steps">${steps.map((k) => `<li><b>${esc(u("approachSteps." + k, lang))}</b>${text(site.approach[k], lang)}</li>`).join("")}</ol>
  </div>`;
  }
  if (team.length) {
    html += `
  <div class="band">
    <h2 class="eyebrow">${esc(u("team", lang))}</h2>
    <div class="team">${team
      .map((m) => {
        const photo = m.photo ? img(m.photo, { alt: "" }) : "";
        return `<div class="member">${photo || `<div class="av" aria-hidden="true">${esc(initials(m.name))}</div>`}<div><b>${esc(m.name)}</b><span class="note">${esc(u("roles." + m.role, lang))}</span></div></div>`;
      })
      .join("")}</div>
  </div>`;
  }
  if (site.contactEmail || social.length) {
    html += `
  <div class="band">
    <h2 class="eyebrow">${esc(u("contact", lang))}</h2>
    <ul class="links">${site.contactEmail ? `<li><a class="ghost" href="mailto:${esc(site.contactEmail)}">${esc(site.contactEmail)}</a></li>` : ""}${social.map((l) => l.replace("<a ", '<a class="ghost" ')).join("")}</ul>
  </div>`;
  }
  if (has(site.studentLed)) html += `\n  <p class="note">${text(site.studentLed, lang)}</p>`;
  return html + "\n</section>";
}

export function notFoundBody(ctx) {
  const { esc, u, url } = ctx;
  return ["km", "en"]
    .map((l) => `<section class="paper wrap" lang="${l}"><h${l === "km" ? 1 : 2}>${esc(u("notFound", l))}</h${l === "km" ? 1 : 2}><p><a class="cta" href="${url(l, "/")}">${esc(u("backHome", l))}</a></p></section>`)
    .join("\n");
}
