# SwarmHub website

Static, dependency-free landing page for swarmhub.org. Serve `dist/` with any static host.

The site uses the product’s current features and status documented in https://github.com/conrader/swarmhub. The interactive workspace is explicitly illustrative. The actual prototype screenshot is available in a dialog.

## Mac download

The site checks published GitHub releases for the newest uploaded `.dmg`. If no DMG is available, it shows an honest release-page fallback and source-build instructions. To pin an installer, set `dmg_url`, `version`, and `size_bytes` in `dist/release.json`. Only HTTPS installer URLs are accepted.

## Preview

Run `python3 -m http.server 4173 --directory dist` from this directory.

## Hosting

Sites hosting configuration is in `.openai/hosting.json`. The custom domain needs its hosting validation and routing DNS records before it can serve this site.
