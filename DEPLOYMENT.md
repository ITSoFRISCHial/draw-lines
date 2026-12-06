# Deployment

Draw Lines is a Next.js static export (`out/`) served by Cloudflare Workers static assets. There is no server code, API route, middleware or runtime secret.

- Production: https://draw.jeremyfrisch.org
- Worker: `draw-lines` (tag `176596174bb941028a0494d221f24c3b`)
- Repository: `ITSoFRISCHial/draw-lines`, production branch `main`
- Builds: native Cloudflare Workers Builds (build token UUID `06093cf8-d9b2-40cb-ae4f-716f436d99c8`), `npm run build`
- Config: `wrangler.jsonc`, `.cloudflare-deploy.json`, `scripts/write-deployment.mjs`

## Cutover record (2026-12-05)

- PR [#4](https://github.com/ITSoFRISCHial/draw-lines/pull/4), reviewed head `d0ebda6f04630ec3819f3211c1f3aba3f9dd7b5b`, merge commit `80e3c6abb0e356c14b9c0b7f9b776b8819d0dbc1`
- Replaced DNS record: `A draw.jeremyfrisch.org 76.76.21.21` (DNS only, TTL 600, id `0cc24378b299b6db133a74720c9e903c`)
- Now a Workers Custom Domain on `draw-lines` (Cloudflare-managed proxied `AAAA 100::`)
- Verified live at the merge commit with `server: cloudflare`, drawing, saving, museum and reload persistence at desktop and phone viewports

## How a change ships

1. Push a branch and open a PR. Cloudflare builds an isolated preview.
2. `~/.local/bin/deploy-cloudflare wait --sha <head> --wait-seconds 50`, then check the preview URL.
3. Merge. Cloudflare builds and deploys `main`.
4. `~/.local/bin/deploy-cloudflare wait --production --sha <merge> --wait-seconds 50`.

`https://draw.jeremyfrisch.org/deployment.json` reports the live commit.

The lockfile must work with the builder's npm: change dependencies with `npx -y npm@10.9.2 install`, and check with `deploy-cloudflare preflight`.

To serve the production build locally: `npm run build && npx wrangler dev`.

## Saved drawings

Drawings are in each browser's IndexedDB (`DrawLinesDB`), and the player name and room state are in localStorage. Both belong to the origin. Keep the hostname `draw.jeremyfrisch.org`, and do not rename the database or change its schema without a migration. Data saved under `draw-lines.vercel.app` is a different origin and does not appear on `draw.jeremyfrisch.org`.

## Vercel (previous host)

The site moved from the Vercel project `draw-lines` in December 2026. That project has not been removed, paused or disconnected from the repository; teardown is the owner's decision. While it stays connected it posts a failing `Vercel` status ("Account is blocked") on commits and PRs. That status is not a Cloudflare failure.
