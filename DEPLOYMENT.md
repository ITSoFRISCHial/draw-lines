# Deployment

Draw Lines is a Next.js static export (`out/`) served by Cloudflare Workers static assets. There is no server code, API route, middleware or runtime secret.

- Production: https://draw.jeremyfrisch.org
- Worker: `draw-lines` (tag `176596174bb941028a0494d221f24c3b`)
- Repository: `ITSoFRISCHial/draw-lines`, production branch `main`
- Builds: native Cloudflare Workers Builds (build token UUID `06093cf8-d9b2-40cb-ae4f-716f436d99c8`), `npm run build`
- Config: `wrangler.jsonc`, `.cloudflare-deploy.json`, `scripts/write-deployment.mjs`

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

The site moved from the Vercel project `draw-lines` in December 2026. That project has not been removed, paused or disconnected from the repository; teardown is the owner's decision.
