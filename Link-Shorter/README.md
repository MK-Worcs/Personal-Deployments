# Link Shorter

A public link shortener and management dashboard built on Cloudflare Workers and D1.

Live at [links.matthewkenny.co.uk](https://links.matthewkenny.co.uk).

## Features

- Anyone can create a short link with an optional custom ending or a generated 7-character code.
- Short links redirect publicly on the custom hostname.
- Link listing is public; deleting links requires the Cloudflare `ADMIN_TOKEN` secret.
- D1 stores destinations and click counts.
- Add additional custom hostnames through Cloudflare Workers → link-shorter → Settings → Domains & Routes.

## Run locally

1. Create the D1 database or use an existing one and update `database_id` in `wrangler.toml`.
2. Run `wrangler d1 migrations apply link-shorter --local`.
3. Set a local secret: `wrangler secret put ADMIN_TOKEN --local`.
4. Start the app: `wrangler dev`.

## Deploy

```sh
wrangler d1 migrations apply link-shorter --remote
wrangler secret put ADMIN_TOKEN
wrangler deploy
```

The delete action on the public dashboard prompts for the admin token. Keep it private. The `/api/links` endpoint accepts public `GET` and `POST` requests; deletion requires `Authorization: Bearer <token>`.
