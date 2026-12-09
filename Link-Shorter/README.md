# Link Shorter

A public link shortener and dashboard on Cloudflare Workers and D1.

## Connected short link domains

- [links.matthewkenny.co.uk](https://links.matthewkenny.co.uk)
- [links.dcwwg.org.uk](https://links.dcwwg.org.uk)
- [links.saltwaydigital.co.uk](https://links.saltwaydigital.co.uk)

Choose the domain to use in the dashboard when creating each link. All domains share the same link library and redirects.

## Add another domain

1. In Cloudflare, open **Workers & Pages → link-shorter → Settings → Domains & Routes → Add → Custom domain** and add a hostname in an active zone.
2. Add that hostname to `CUSTOM_DOMAINS` in `src/index.js`, then redeploy the Worker.

The dashboard's domain selector is populated from this list. Each custom hostname routes to the same link library.

## Features

- Anyone can create a short link with an optional custom ending or generated 7-character code.
- Short links redirect publicly on any connected domain.
- Link listing is public; deleting links requires the Cloudflare `ADMIN_TOKEN` secret.
- D1 stores destinations and click counts.

## Deploy

```sh
wrangler d1 migrations apply link-shorter --remote
wrangler secret put ADMIN_TOKEN
wrangler deploy
```
