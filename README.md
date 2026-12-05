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
Every push to the `main-website` branch deploys automatically via GitHub Actions (`.github/workflows/deploy.yml`). You can also run it by hand from the **Actions** tab → *Deploy to Cloudflare* → *Run workflow*.

One-time setup:
1. **Cloudflare API token** — Cloudflare dashboard → My Profile → API Tokens → Create Token → use the **Edit Cloudflare Workers** template → limit it to your account → create, and copy the token.
2. **GitHub secret** — this repo → Settings → Secrets and variables → Actions → New repository secret → name `CLOUDFLARE_API_TOKEN`, paste the token.
3. **Admin password** — Cloudflare dashboard → Workers & Pages → matthewkenny-site → Settings → Variables and Secrets → add secret `ADMIN_PASSWORD`. Deploys never overwrite it.

Site text and photos are edited at `/admin` and stored in Cloudflare KV, so they are not affected by deploys.
