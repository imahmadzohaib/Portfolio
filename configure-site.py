"""Run once with the final production HTTPS origin, then commit generated files."""
import sys,re
from pathlib import Path
from urllib.parse import urlsplit
from xml.sax.saxutils import escape
if len(sys.argv)!=2: raise SystemExit('Usage: python configure-site.py https://your-domain.com')
u=sys.argv[1].rstrip('/'); p=urlsplit(u)
if p.scheme!='https' or not p.hostname or p.path or p.query or p.fragment or p.username or not re.fullmatch(r'https://[A-Za-z0-9.-]+',u): raise SystemExit('Provide an HTTPS origin without a path.')
f=Path('index.html'); s=f.read_text(); s=re.sub(r'<!-- production SEO start -->.*?<!-- production SEO end -->','',s,flags=re.S); s=s.replace('</head>',f'<!-- production SEO start -->\n<link rel="canonical" href="{u}/">\n<meta property="og:url" content="{u}/">\n<meta property="og:image" content="{u}/src/social-preview.jpg">\n<meta name="twitter:image" content="{u}/src/social-preview.jpg">\n<!-- production SEO end -->\n</head>'); f.write_text(s)
Path('robots.txt').write_text(f'User-agent: *\nAllow: /\nSitemap: {u}/sitemap.xml\n'); Path('sitemap.xml').write_text(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>{escape(u)}/</loc></url></urlset>\n')
