# SwarmHub website

Static product site for swarmhub.org. Serve `dist/` with any static host. The homepage, Features and Setup share `studio.css` and self-hosted fonts. No build step is required.

The homepage has a browser-only, scripted walkthrough of three agent workflows. It does not contact a model or run commands. The Mac interface images use sample data. The original hero illustration and the social preview live in `dist/assets/`. Feature descriptions and interface captures are based on the [tagged Mac release](https://github.com/conrader/swarmhub/tree/v0.8.16).

## Mac download

All download buttons and static download metadata point to GitHub’s version-independent `releases/latest` page. On each page load, the site requests `https://api.github.com/repos/conrader/swarmhub/releases/latest` without a browser cache and uses an uploaded Mac installer from that stable release. It prefers a SwarmHub DMG, then a SwarmHub ZIP, and excludes Windows, Linux, and Intel-only assets. The buttons, version, size, file type, installation instructions, release notes, and software metadata update together. Restoring a page with browser Back/Forward also refreshes the lookup.

If GitHub times out, rate-limits the request, returns invalid data, or has no compatible installer on the latest release, the buttons keep pointing to the latest-release page; they never fall back to an older installer. The same links work without JavaScript. Publish a stable GitHub release and mark it as latest, with its Mac `.dmg` or `.zip` uploaded, to update the website automatically. No website edit, version pin, or redeployment is needed for future releases.

## Preview

Run `python3 -m http.server 4173 --directory dist` from this directory.

## Hosting

Sites hosting configuration is in `.openai/hosting.json`. Public access is enabled. The custom domain `swarmhub.org` is active with HTTPS. Cloudflare DNS was applied after SB approval request `a03a7dfb5`; the API token was injected by the vault broker and never placed in this repository.

Canonical URLs, social metadata, structured data, `robots.txt`, and `sitemap.xml` use `https://swarmhub.org/` as the intended public origin. The sitemap contains the homepage, Features and Setup pages.

## Release content

The homepage, Features and Setup pages describe the public Herdr-based Mac release. When refreshing them, check the tagged release notes, model defaults and install requirements. The light and dark workspace images come from the release’s sample chat screenshots. Setup includes the first-launch migration for users coming from 0.6.x and the manual update path for development builds.

## Icon appearances

`dist/assets/icon-light.svg` and `icon-dark.svg` are separate drawings from the app’s `Resources/AppIcon/SwarmHub-logo-{light,dark}.svg`. The cream header and footer use the light drawing; the dark download panel uses `icon-dark.svg`. The favicon at `icon.svg` selects its drawing with `prefers-color-scheme`. The page retains its cream design in both browser appearances.

Export matching assets with `python3 scripts/render-app-icon.py --website /absolute/path/to/website` from the app checkout. Preserve the existing asset paths for older links.
