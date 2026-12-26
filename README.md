# Ahmad Zohaib — Portfolio
Static HTML, CSS and JavaScript. No build dependencies.

## Deploy on Vercel
1. Push these files to GitHub (index.html at repository root).
2. Import the repository into Vercel, select Other framework preset, leave build command empty and use the repository root as output directory.
3. Production SEO is configured for https://ahmadzohaib.vercel.app/. If the domain changes, rerun `python configure-site.py https://your-domain.com` and update the profile JSON-LD URLs.
4. Verify the homepage, /robots.txt and /sitemap.xml on the production domain. Add the site to Google Search Console and submit the sitemap. Redirect or retire the old GitHub Pages copy to avoid duplicate indexing.

## Maintenance
Project cards are pre-rendered in index.html; modal details are in main.js. Keep both synchronized when updating projects. Contact uses an email link rather than an unconnected form. The JPEG social preview is intentional for sharing compatibility; site images are WebP. Test mobile layouts, keyboard navigation, and Lighthouse after deployment.
