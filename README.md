# Main Website — matthewkenny.site

Matthew Kenny's personal site: a Cloudflare Worker that renders the page server-side from content stored in KV, with a built-in admin panel.

- **Site:** `/`
- **Admin panel:** `/admin` (edit all text, slideshow photos, FAQ, SEO settings, site icon, backups)
- **SEO / AEO / GEO:** server-rendered HTML, JSON-LD (Person, ProfilePage, WebSite, FAQPage, news ItemList), Open Graph and Twitter cards, geo meta tags, `/sitemap.xml`, `/robots.txt` (AI crawlers allowed), `/llms.txt`

## Files
- `src/worker.js` — routing, page rendering, admin API, auth
- `src/admin.html` — admin panel UI
- `src/icons.js` — default favicon (generated from `assets/`)
- `wrangler.toml` — Worker config (KV binding `SITE`)

## Setup
Set the admin password as a Worker secret named `ADMIN_PASSWORD` (Cloudflare dashboard → Workers → matthewkenny-site → Settings → Variables and Secrets). Deploy with `npx wrangler deploy`.
