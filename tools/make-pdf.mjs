#!/usr/bin/env node
// Print an HTML file to an A4 PDF with Playwright (dev tool only; the site build never needs it).
//   node tools/make-pdf.mjs <in.html> <out.pdf>
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
import { resolve, dirname } from "node:path";
import { mkdirSync } from "node:fs";
const [src, dest] = process.argv.slice(2);
if (!src || !dest) { console.error("Usage: node tools/make-pdf.mjs <in.html> <out.pdf>"); process.exit(1); }
mkdirSync(dirname(resolve(dest)), { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto("file://" + resolve(src));
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: resolve(dest), format: "A4", printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
await browser.close();
console.log("Wrote " + dest);
