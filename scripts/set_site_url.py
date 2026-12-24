#!/usr/bin/env python3
"""Point every absolute URL at the real production domain.

Usage: python3 scripts/set_site_url.py https://your-domain.vercel.app
Run this once Vercel assigns the final domain, then commit and redeploy.
Canonical, Open Graph, JSON-LD, robots.txt and sitemap.xml must all match
the live domain, otherwise Google may index the wrong URL.
"""
import os
import re
import sys

if len(sys.argv) != 2 or not re.match(r"^https://[^/\s]+$", sys.argv[1]):
    sys.exit("Usage: python3 scripts/set_site_url.py https://your-domain.vercel.app")

new = sys.argv[1].rstrip("/")
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
files = ["index.html", "robots.txt", "sitemap.xml",
         os.path.join("assets", "js", "main.js"), "README.md"]

for rel in files:
    path = os.path.join(root, rel)
    text = open(path).read()
    updated, n = re.subn(r"https://ahmadzohaib\.vercel\.app", new, text)
    # also handle a second run with a different previous domain in the SEO files
    if rel in ("index.html", "robots.txt", "sitemap.xml"):
        updated, m = re.subn(r'(?<=content=")https://[^"/]+(?=/)', new, updated)
        n += m
    if n:
        open(path, "w").write(updated)
    print(f"{rel}: {n} URL(s) updated")

print(f"\nDone. Canonical domain is now {new}")
print("Next: commit, push, let Vercel redeploy, then submit "
      f"{new}/sitemap.xml in Google Search Console.")
