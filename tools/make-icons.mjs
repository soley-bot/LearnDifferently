// Makes the PNG and ICO icons from the square logo mark.
// Run once after changing the logo:  node tools/make-icons.mjs [path/to/mark.svg]
// Needs Playwright with Chromium (not a site dependency; the site build itself needs nothing).
// Writes into assets/icons/: favicon.ico (16+32+48), icon-192.png, icon-512.png,
// icon-maskable-512.png (logo inside the safe zone on the brand background) and apple-touch-icon.png (180).
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "assets/icons");
const src = process.argv[2] || join(out, "favicon.svg");
const svg = readFileSync(src, "utf8");
const BG = "#faf7f1"; // brand paper cream

const { chromium } = createRequire(import.meta.url)("playwright");
const browser = await chromium.launch();
const page = await browser.newPage();

// size: output px; pad: share of the canvas left as margin; bg: fill behind the logo (null = transparent)
async function render(size, pad = 0, bg = null) {
  const inner = Math.round(size * (1 - 2 * pad));
  const uri = "data:image/svg+xml;base64," + Buffer.from(svg).toString("base64");
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<html><body style="margin:0;width:${size}px;height:${size}px;display:grid;place-items:center;background:${bg || "transparent"}"><img src="${uri}" style="width:${inner}px;height:${inner}px;object-fit:contain"></body></html>`);
  await page.waitForFunction(() => document.images[0].complete);
  return page.screenshot({ omitBackground: !bg, type: "png" });
}

// ICO that holds PNG images (supported by every current browser).
function ico(pngs) {
  const head = Buffer.alloc(6 + 16 * pngs.length);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(pngs.length, 4);
  let offset = head.length;
  pngs.forEach(([size, buf], i) => {
    const e = 6 + 16 * i;
    head.writeUInt8(size >= 256 ? 0 : size, e); head.writeUInt8(size >= 256 ? 0 : size, e + 1);
    head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6);
    head.writeUInt32LE(buf.length, e + 8); head.writeUInt32LE(offset, e + 12);
    offset += buf.length;
  });
  return Buffer.concat([head, ...pngs.map(([, b]) => b)]);
}

const icoSizes = [16, 32, 48];
writeFileSync(join(out, "favicon.ico"), ico(await Promise.all(icoSizes.map(async (s) => [s, await render(s)]))));
writeFileSync(join(out, "icon-192.png"), await render(192));
writeFileSync(join(out, "icon-512.png"), await render(512));
writeFileSync(join(out, "icon-maskable-512.png"), await render(512, 0.14, BG));
writeFileSync(join(out, "apple-touch-icon.png"), await render(180, 0.08, BG)); // iOS shows transparency as black
await browser.close();
console.log("Icons written to assets/icons/ from " + src);
