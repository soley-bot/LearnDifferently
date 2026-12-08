#!/usr/bin/env node
// Renders the hand-drawn article illustrations (SVG) to WebP for the site: <name>.webp (800x600) and <name>-480.webp.
//   NODE_PATH=$(npm root -g) node tools/article-art/render.mjs     (needs Playwright and Python Pillow; not part of the build)
import { createRequire } from "node:module";
import { readdirSync, readFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
const { chromium } = createRequire(import.meta.url)("playwright");
const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "../../assets/images/articles");
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
for (const f of readdirSync(here).filter((f) => f.endsWith(".svg"))) {
  const name = f.replace(/\.svg$/, "");
  await page.setContent(`<style>body{margin:0}svg{display:block;width:1200px;height:900px}</style>${readFileSync(join(here, f), "utf8")}`);
  const png = `/tmp/${name}.png`;
  await page.screenshot({ path: png });
  execFileSync("python3", ["-I", "-c", `
import sys
from PIL import Image
im = Image.open(sys.argv[1]).convert("RGB")
im.resize((800, 600), Image.LANCZOS).save(sys.argv[2] + ".webp", "WEBP", quality=82, method=6)
im.resize((480, 360), Image.LANCZOS).save(sys.argv[2] + "-480.webp", "WEBP", quality=80, method=6)
`, png, join(out, name)]);
  console.log("Wrote assets/images/articles/" + name + ".webp");
}
await browser.close();
