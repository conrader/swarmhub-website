# SwarmHub website (`swarmhub.org`)

Static product site for [swarmhub.org](https://swarmhub.org). `dist/` is deployed directly to **GitHub Pages** on every push to `main` via `.github/workflows/pages.yml`. No build step is required.

## Mac download

All download buttons default to GitHub’s `releases/latest` page and automatically resolve the latest stable Universal Mac installer from `https://api.github.com/repos/conrader/swarmhub/releases/latest` at runtime (`dist/app.js`). Publishing a new release of `conrader/swarmhub` updates the download button, version badge, size, and JSON-LD metadata automatically.

## Local preview

```sh
python3 -m http.server 4173 --directory dist
```

## Hosting & DNS

- **Hosting:** GitHub Pages (`dist/` deployed via GitHub Actions, custom domain `swarmhub.org` in `dist/CNAME`).
- **DNS (Cloudflare):**
  - `@` (`swarmhub.org`) `A` records → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
  - `www` (`www.swarmhub.org`) `CNAME` → `conrader.github.io`
