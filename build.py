#!/usr/bin/env python3
"""Assemble the static pages: src/pages/*.html + shared header/footer -> *.html at the repo root.

Each page starts with two comment lines:
    <!-- title: Page title -->
    <!-- description: One-line description -->
Run:  python3 build.py
"""
import pathlib, re

ROOT = pathlib.Path(__file__).parent
head = (ROOT / "src/partials/head.html").read_text(encoding="utf-8")
foot = (ROOT / "src/partials/foot.html").read_text(encoding="utf-8")

for page in sorted((ROOT / "src/pages").glob("*.html")):
    body = page.read_text(encoding="utf-8")
    title = re.search(r"<!--\s*title:\s*(.*?)\s*-->", body).group(1)
    desc = re.search(r"<!--\s*description:\s*(.*?)\s*-->", body).group(1)
    body = re.sub(r"<!--\s*(title|description):.*?-->\n?", "", body)
    html = head.replace("{{TITLE}}", title).replace("{{DESC}}", desc) + body + foot
    (ROOT / page.name).write_text(html, encoding="utf-8")
    print("built", page.name)
