# SwarmHub website (`swarmhub.org`)

Static multi-page React 19 + TypeScript + Vite 6 + Tailwind CSS v4 site for [swarmhub.org](https://swarmhub.org). `.github/workflows/pages.yml` runs `npm ci && npm run build` and deploys `dist/` to **GitHub Pages** on every push to `main`.

## Development & build

```sh
npm ci
npm run dev      # local Vite dev server
npm run build    # tsc --noEmit && vite build -> dist/
npm run preview  # preview built dist/
```

## Mac download & analytics

- All download buttons default to GitHub’s `releases/latest` page and automatically resolve the latest stable Universal Mac installer from `https://api.github.com/repos/conrader/swarmhub/releases/latest` at runtime (`src/lib/releases.ts`). Publishing a new release of `conrader/swarmhub` updates the download button, version badge, size, and JSON-LD metadata automatically.
- Cookieless, zero-IP SwarmHub pageview/download counts (`src/lib/stats.ts`) post to `https://stats.swarmhub.org/v1/web-events` only on `https://swarmhub.org` when Do Not Track is off.

## Hosting & DNS

- **Hosting:** GitHub Pages (`dist/` built & deployed via GitHub Actions, custom domain `swarmhub.org` in `public/CNAME`).
- **DNS (Cloudflare):**
  - `@` (`swarmhub.org`) `A` records → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
  - `www` (`www.swarmhub.org`) `CNAME` → `conrader.github.io`
