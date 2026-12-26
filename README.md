# Ahmad Zohaib — Portfolio
Static HTML, CSS and JavaScript. No build dependencies.

## Deploy on Vercel
1. Push these files to GitHub (index.html at repository root).
2. Import the repository into Vercel, select Other framework preset, leave build command empty and use the repository root as output directory.
3. Production SEO is configured for https://ahmadzohaib.vercel.app/. If the domain changes, rerun `python configure-site.py https://your-domain.com` and update the profile JSON-LD URLs.
4. Verify the homepage, /robots.txt and /sitemap.xml on the production domain. Add the site to Google Search Console and submit the sitemap. Redirect or retire the old GitHub Pages copy to avoid duplicate indexing.

## Maintenance
Project cards are pre-rendered in index.html; modal details are in main.js. Keep both synchronized when updating projects. Contact uses a serverless email form with an email-app fallback. The JPEG social preview is intentional for sharing compatibility; site images are WebP. Test mobile layouts, keyboard navigation, and Lighthouse after deployment.

## Contact form setup (Vercel)
The form uses the native Vercel function at `/api/contact`, with no frontend dependencies.
To enable direct delivery to imahmadzohaib@gmail.com:
1. Create a Resend account and add/verify a sending domain, or use the testing sender within Resend's permitted test-recipient restrictions.
2. In Vercel Project Settings → Environment Variables, set `RESEND_API_KEY` to a sending key and `CONTACT_FROM_EMAIL` to a permitted sender (for example, Portfolio <contact@your-verified-domain.com>).
3. Redeploy and submit a test message. The recipient is fixed on the server; replies go to the visitor's email.
Never commit real API credentials. Until setup is complete, the form displays an error and offers a prefilled email-app fallback. For production, configure rate limiting or a bot challenge at the hosting layer; the function already validates inputs and includes a honeypot, but this is not comprehensive spam protection.

References: https://vercel.com/docs/functions/runtimes/node-js and https://resend.com/docs/api-reference/emails/send-email

## Cache-safe deployment (Version 4.1)
Replace the repository contents with this package, preserving your Git repository.
The design, HTML content, and UI logic are unchanged from Version 4, but the stylesheet and script have unique content-based filenames. The HTML revalidates; only fingerprinted files have immutable cache headers.
- CSS: `src/assets/style.df28226b359c.css`
- JS: `main.f65b1a35105e.js`
After editing either file, run `python refresh-assets.py` before committing. This changes the filename to match the updated content and synchronizes the references and cache headers. Commit all files, including deletions/renames. Do not upload only index.html.
After Vercel finishes redeploying, hard refresh once or check an incognito window.

## Version 4.2 — original visual identity
Restores the original gray gradient, violet accents, circular portrait, black social icons and gray/lavender section backgrounds, while retaining the responsive layout, contact form and SEO. Navigation uses dark text for contrast against the lighter hero.

## Version 4.3 — smoother motion
Hover transforms use CSS ease-out, with 1 second for buttons/icons/menu, 1.1 seconds for cards/education icons, and 1.2 seconds for the portrait. Reduced-motion support is unchanged.

## Version 4.4 — visible hover states
Unconditional hover selectors avoid suppression by a preview that reports a non-fine pointer. Cards lift 10px, the portrait scales to 1.06, and buttons/icons have clearer hover transformations. Keyboard focus and press styles are included. Reduced-motion preferences still disable animation.

## Version 4.5 — original portrait hover
Uses the user-tested 1.1 scale with the shorthand transition .8s ease-out. Responsive portrait dimensions and all other content and layout stay unchanged.

## Version 4.6 — apply hover durations
Removed the broad reduced-motion override that disabled all transitions. Interactive hover transforms continue with ease-out; reduced-motion preferences still disable smooth scrolling, menu transitions, and modal entrance animation. This intentionally keeps hover motion active per the requested design.

## Version 4.7 — uniform hover motion
All hover transforms and accompanying color/shadow transitions use the tested 0.8s ease-out timing. The global reduced-motion rule no longer shuts off hover transitions; non-hover menu/entrance behavior still respects the preference.
