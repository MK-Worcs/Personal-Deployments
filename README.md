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

## Deploying
Cloudflare Workers Builds is connected to this repo: every push to the `main-website` branch is built and deployed automatically (`npx wrangler deploy`). Build history: Cloudflare dashboard → Workers & Pages → matthewkenny-site → Deployments.

Admin password: Cloudflare dashboard → Workers & Pages → matthewkenny-site → Settings → Variables and Secrets → secret `ADMIN_PASSWORD`. Deploys never overwrite it.

Site text and photos are edited at `/admin` and stored in Cloudflare KV, so they are not affected by deploys.
