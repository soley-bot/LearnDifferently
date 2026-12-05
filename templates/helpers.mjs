// Shared helpers for the page templates. No dependencies.
import { readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

export const LANGS = ["km", "en"];
export const other = (lang) => (lang === "km" ? "en" : "km");

export function esc(v) {
  return String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

const filled = (v) => (Array.isArray(v) ? v.some((x) => String(x ?? "").trim()) : String(v ?? "").trim() !== "");
export const has = (field) => !!field && (filled(field.km) || filled(field.en));

// Pick the text for a language. Falls back to the other language and says which one was used.
export function pick(field, lang) {
  if (!field) return { value: "", lang, fallback: false };
  if (filled(field[lang])) return { value: field[lang], lang, fallback: false };
  const o = other(lang);
  if (filled(field[o])) return { value: field[o], lang: o, fallback: true };
  return { value: Array.isArray(field[lang]) ? [] : "", lang, fallback: false };
}

// Plain text, for attributes and <title>.
export function plain(field, lang) {
  const p = pick(field, lang);
  return Array.isArray(p.value) ? p.value.filter(filled).join(" ") : p.value;
}

export function createContext({ content, root, base, siteUrl }) {
  const ui = content.ui;
  const u = (key, lang) => {
    const f = key.split(".").reduce((o, k) => (o ? o[k] : undefined), ui);
    return plain(f, lang);
  };

  // Inline text, wrapped with its language when it falls back, plus an optional "English only" label.
  function text(field, lang, { label = false } = {}) {
    const p = pick(field, lang);
    const v = Array.isArray(p.value) ? p.value.join(" ") : p.value;
    if (!p.fallback) return esc(v);
    const badge = label ? onlyLabel(p.lang, lang) : "";
    return `<span lang="${p.lang}">${esc(v)}</span>${badge}`;
  }

  function onlyLabel(shownLang, pageLang) {
    return `<span class="only">${esc(u(shownLang === "en" ? "englishOnly" : "khmerOnly", pageLang))}</span>`;
  }

  // Paragraphs, with one label above them when they fall back.
  function paras(field, lang) {
    const p = pick(field, lang);
    const list = (Array.isArray(p.value) ? p.value : [p.value]).filter(filled);
    if (!list.length) return "";
    const attr = p.fallback ? ` lang="${p.lang}"` : "";
    const badge = p.fallback ? `<p>${onlyLabel(p.lang, lang)}</p>` : "";
    return badge + list.map((x) => `<p${attr}>${esc(x)}</p>`).join("\n");
  }

  // Site-relative URL for a page in a language.
  const url = (lang, path = "/") => base + (lang === "en" ? "/en" : "") + path;
  const asset = (path) => base + "/" + String(path).replace(/^\/+/, "");
  const abs = (path) => (siteUrl ? siteUrl + path : path);

  const dimsCache = new Map();
  function dims(path) {
    if (!dimsCache.has(path)) dimsCache.set(path, imageSize(join(root, path)));
    return dimsCache.get(path);
  }
  const exists = (path) => !!path && existsSync(join(root, path));

  // <img> with width/height, and a small variant in srcset when "<name>-480.<ext>" exists.
  function img(path, { alt = "", lazy = true, sizes = "(max-width: 760px) 100vw, 600px", cls = "", priority = false } = {}) {
    if (!exists(path)) return "";
    const d = dims(path);
    const ext = extname(path);
    const small = path.slice(0, -ext.length) + "-480" + ext;
    let srcset = "";
    if (exists(small) && d && d.width > 480) srcset = ` srcset="${asset(small)} 480w, ${asset(path)} ${d.width}w" sizes="${sizes}"`;
    const wh = d ? ` width="${d.width}" height="${d.height}"` : "";
    const load = lazy ? ` loading="lazy" decoding="async"` : priority ? ` fetchpriority="high"` : "";
    return `<img${cls ? ` class="${cls}"` : ""} src="${asset(path)}"${srcset}${wh} alt="${esc(alt)}"${load}>`;
  }

  const fmtMonth = (ym, lang) => {
    if (!ym) return "";
    const [y, m] = String(ym).split("-").map(Number);
    return new Intl.DateTimeFormat(lang === "km" ? "km" : "en-GB", { month: "long", year: "numeric", timeZone: "UTC" }).format(Date.UTC(y, (m || 1) - 1, 1));
  };
  const fmtDate = (d, lang) => {
    if (!d) return "";
    const [y, m, day] = String(d).split("-").map(Number);
    return new Intl.DateTimeFormat(lang === "km" ? "km" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(Date.UTC(y, (m || 1) - 1, day || 1));
  };

  return { base, content, ui, u, text, paras, pick, plain, has, url, asset, abs, img, exists, dims, fmtMonth, fmtDate, esc, onlyLabel };
}

// Width and height of a WebP, PNG or JPEG file, read from its header.
export function imageSize(file) {
  let b;
  try { b = readFileSync(file); } catch { return null; }
  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
    const chunk = b.toString("ascii", 12, 16);
    if (chunk === "VP8 ") return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
    if (chunk === "VP8L") {
      const bits = b.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
    if (chunk === "VP8X") return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
  }
  if (b.readUInt32BE(0) === 0x89504e47) return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i < b.length) {
      if (b[i] !== 0xff) { i++; continue; }
      const marker = b[i + 1];
      const len = b.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { width: b.readUInt16BE(i + 7), height: b.readUInt16BE(i + 5) };
      }
      i += 2 + len;
    }
  }
  return null;
}
