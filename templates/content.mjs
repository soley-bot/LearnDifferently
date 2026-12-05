// Reads the content files into one object. Edited through the CMS at /admin/, or by hand.
//   content/settings.json      site settings, homepage and About text
//   content/ui.json            words on menus and buttons
//   content/episodes/*.json    one file per episode
//   content/articles/*.json    one file per article
//   content/resources/*.json   one file per resource
//   content/team/*.json        one file per team member
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

function readJson(file, problems) {
  try {
    return JSON.parse(readFileSync(file, "utf8"));
  } catch (e) {
    problems.push(`${file.replace(/^.*?content\//, "content/")} could not be read: ${e.message}`);
    return null;
  }
}

function readFolder(dir, problems) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .map((f) => readJson(join(dir, f), problems))
    .filter(Boolean);
}

const byOrder = (a, b) => (Number(a.order) || 0) - (Number(b.order) || 0);

export function loadContent(root) {
  const dir = join(root, "content");
  const problems = [];
  const content = {
    site: readJson(join(dir, "settings.json"), problems) || {},
    ui: readJson(join(dir, "ui.json"), problems) || {},
    episodes: readFolder(join(dir, "episodes"), problems),
    articles: readFolder(join(dir, "articles"), problems),
    resources: readFolder(join(dir, "resources"), problems).sort(byOrder),
    team: readFolder(join(dir, "team"), problems).sort(byOrder)
  };
  // The CMS can leave out empty fields or lists: fill in safe defaults.
  for (const ep of content.episodes) {
    ep.number = Number(ep.number);
    ep.credits = ep.credits || [];
    ep.keyIdea = ep.keyIdea || { km: [], en: [] };
  }
  for (const a of content.articles) a.body = a.body || { km: [], en: [] };
  content.site.social = content.site.social || {};
  return { content, problems };
}
