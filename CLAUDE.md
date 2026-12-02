# TaguCampus website: guide for editors

Static marketing site for **TaguCampus** (a product of Baho Education Group LLC), served by **GitHub Pages** at **https://tagucampus.com** from the `main` branch. Every push to `main` deploys live within about a minute, so keep `main` working. There is no build server: the HTML files in this repo are the source of truth and are served as-is.

## Pages (6 static HTML files in the root)

| File | Purpose |
|---|---|
| `index.html` | Home |
| `platform.html` | Platform (`#overview`, `#security-compliance`) |
| `schools.html` | Schools (`#curriculums`, `#compliance`) |
| `ai-apps.html` | AI & Apps (`#ai-parent-agent`, `#white-label-apps`, `#languages`) |
| `pricing.html` | Pricing |
| `privacy.html` | Privacy Policy (legal wording supplied by the business; do not rewrite it) |

Page URLs are live and indexed: never rename, move or delete these files.

## Folder structure

```
/                      HTML pages, CNAME (tagucampus.com), favicon.ico/.svg/.png,
                       apple-touch-icon.png, icon-192/512.png, og-preview.png,
                       site.webmanifest, robots.txt, sitemap.xml, .nojekyll, CLAUDE.md
.well-known/           security.txt (contact for security reports; renew "Expires" before 2027-12-01)
assets/css/styles.css  Shared styles + theme tokens (font, colours). Edit this by hand.
assets/css/site.css    Compiled Tailwind CSS. Generated: never edit by hand.
assets/fonts/          Self-hosted fonts (woff2) + fonts.css (@font-face rules)
assets/js/site.js      Shared behaviour: mobile menu + "Log in" coming-soon modal
assets/logos/          School logos for the homepage trust bar (SVG)
assets/images/         Homepage photos: hero-campus.jpg (1600×1100), apps-background.jpg (1600×900),
                       languages-banner.jpg (1400×400). Replace with same name + size.
tools/                 Tailwind config + input file used to build site.css
```

Keep `CNAME` and `.nojekyll` in the root: removing `CNAME` takes the custom domain offline; removing `.nojekyll` stops `.well-known/` from being published.

## Design & typography

- Light-mode minimalist look: page background `#F7F7F5`, white `#FFFFFF` cards with `28px` rounded corners and a subtle border, `#14151A` for headings and primary (pill-shaped) buttons.
- Font: **Plus Jakarta Sans**, set once in `assets/css/styles.css`:
  ```css
  --font-sans: 'Plus Jakarta Sans', sans-serif;
  ```
  Changing this one line changes the font everywhere (Tailwind's font utilities also read this variable). A *new web font* also needs its `.woff2` files and `@font-face` rules added to `assets/fonts/fonts.css`.
- Other tokens in `:root`: `--font-mono`, `--bg-page`, `--bg-card`, `--text-primary`, `--radius-card`. Tailwind classes `bg-page`, `bg-card`, `text-ink` map to them.
- Icons use the self-hosted **Material Symbols Outlined** font: `<span class="material-symbols-outlined">icon_name</span>`.

## Styling with Tailwind (compiled, not CDN)

Pages use Tailwind v3 utility classes, compiled into `assets/css/site.css`. **After adding a Tailwind class that is not already used somewhere on the site, rebuild the CSS**, or the class will have no effect:

```bash
npx tailwindcss@3.4.17 -c tools/tailwind.config.js -i tools/tailwind.input.css -o assets/css/site.css --minify
```

Never add the Tailwind CDN script (`cdn.tailwindcss.com`) or Google Fonts links: both were removed for security and privacy (GDPR).

## Shared components: keep identical on all 6 pages

These blocks are duplicated in every HTML file. When you change one, apply the same change to all six:

1. **`<head>`** in this order: `<meta charset>` → Content-Security-Policy meta → referrer meta → viewport → `assets/fonts/fonts.css` → `assets/css/site.css` → `assets/css/styles.css` → title, description, canonical, icons, Open Graph / Twitter tags. Each page has its own title, description and URLs.
2. **Header**: desktop nav (Platform, Schools, AI & Apps, Pricing) + mobile menu (`#mobile-menu`, toggled by `[data-menu-toggle]`). The current page's nav link gets `aria-current="page"` and the highlighted pill classes.
3. **"Login Portal Launching Soon" modal** (`#login-modal`, opened by any `[data-login-open]` button).
4. **4-column footer** (brand, Product, Resources, Direct Contact) (Direct Contact column: hello@tagucampus.com + Book a Demo) with the bottom bar:
   `© 2026 TaguCampus. All rights reserved. TaguCampus is a product of Baho Education Group LLC.` on the left and a **Privacy Policy** link to `privacy.html` on the right.
5. `<script src="assets/js/site.js" defer></script>` just before `</body>`.

## Rules

- **Paths:** always relative, never a leading slash: `assets/css/styles.css`, `pricing.html`, `schools.html#compliance`.
- **CTAs:** every "Book a Demo" and plan button (Get Started, Start Free, Choose Growth, Choose Complete, Contact Sales) links to
  `mailto:hello@tagucampus.com?subject=TaguCampus%20Demo%20Request`. The Pricing "Email us for a custom quote" button uses `subject=TaguCampus%20Custom%20Quote%20Request`. Plain contact links use `mailto:hello@tagucampus.com`.
- **Email is the only contact method:** demos are arranged by replying to that email. **Never** add call/meeting buttons, phone numbers, WhatsApp, booking calendars, chat widgets, or contact/demo forms or pages, and avoid wording that promises a call ("talk to", "book a call", "20-min call").
- **Security (CSP):** the Content-Security-Policy meta tag only allows the site's own scripts, styles, fonts and images. Never hotlink images from other sites (temporary links expire and break): add them to `assets/images/`. Adding any external resource (script, font, image host, embed, analytics) needs a CSP update. Analytics or cookies also need a consent banner and a privacy-policy update.
- **SEO:** each page needs a unique `<title>` (50–60 characters) and `<meta name="description">` (140–158 characters), plus matching canonical, `og:url`, `og:title` and `og:description`. Canonical and Open Graph URLs are absolute (`https://tagucampus.com/...`). The homepage carries Organization/WebSite JSON-LD.
- **New page checklist:** copy `privacy.html` as a starting point, update its head tags, add it to `sitemap.xml`, and link it from the nav or footer on all pages.
- **School logos:** SVG in `assets/logos/`, colour `#14151A`; single-line logos render with `h-7`, two-line (stacked) logos with `h-14`.

## Checking changes locally

```bash
python3 -m http.server 8000
```

Open http://localhost:8000/ and check every page you touched at desktop and phone widths. The browser console must show no errors or CSP violations, fonts and icons must render, and links, the mobile menu and the Log in modal must work.
