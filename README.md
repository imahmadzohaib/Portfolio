# Ahmad Zohaib — Portfolio

Personal portfolio of **Ahmad Zohaib**, frontend developer (Vue.js & Nuxt) in
Lahore, Pakistan. Static HTML/CSS/JavaScript, no build step, deployed on Vercel.

Live: https://ahmadzohaib.vercel.app

## Structure

```
index.html                  Single page, one H1 (Ahmad Zohaib), static project cards
404.html                    noindex not-found page
robots.txt                  Allows all crawlers, points to the sitemap
sitemap.xml                 Homepage + image sitemap entries
vercel.json                 Clean URLs, cache + security headers
site.webmanifest            PWA manifest / icons
assets/css/style.css
assets/js/main.js           Menu, project filter + modal, contact form (mailto)
assets/images/              WebP images (hero, logo, social icons, projects)
scripts/set_site_url.py     Rewrites absolute URLs when the domain changes
```

## SEO notes

- Exactly one `<h1>`: "Ahmad Zohaib". Sections are `<h2>`, cards are `<h3>`.
- Title, meta description, canonical, Open Graph, Twitter card and
  `Person` + `ProfilePage` JSON-LD (with GitHub/LinkedIn/Facebook `sameAs`)
  are in the `<head>` of `index.html`.
- Project cards are static HTML so crawlers see them without running JS.
- All photos/screenshots are WebP, sized to their display size, with
  width/height set (no layout shift) and lazy loading below the fold.
  The hero image is preloaded with `fetchpriority="high"` (it is the LCP).
- The OG image is JPG on purpose: some social scrapers still skip WebP.
- Section URLs are clean paths (`/skills`, `/projects`, `/experience`,
  `/education`, `/contact`; home is `/`). JS smooth-scrolls and updates the
  address bar, `vercel.json` rewrites those paths to `index.html`, and the
  canonical tag keeps `/` as the only indexable URL.

## Deploy

1. Push to GitHub (`imahmadzohaib/AhmadZohaib`).
2. In Vercel: Add New Project → import the repo → Framework preset "Other",
   no build command, output directory = repo root. Deploy.
3. If Vercel assigns a domain other than `ahmadzohaib.vercel.app`, run
   `python3 scripts/set_site_url.py https://<assigned-domain>` and push again
   so canonical/OG/JSON-LD/robots/sitemap match the live domain.
4. Google Search Console: add the property, verify, submit `sitemap.xml`,
   then request indexing for the homepage.
5. Point the website link on GitHub and LinkedIn at the new domain.
