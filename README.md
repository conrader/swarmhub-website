# SwarmHub website

Static landing page for swarmhub.org. Serve `dist/` with any static host. The browser uses the unchanged Scrollcraft runtime and page-specific assembly choreography; there is no build step.

The homepage presents the product, its open-source status, a scroll assembly, and an explicitly illustrative interactive workspace. Technical requirements, server connection, build commands, compatibility, and known limitations live at `/setup/`. The actual prototype screenshot is available in a dialog.

Product claims come from https://github.com/conrader/swarmhub. Copy was revised with Humanizer. Scrollcraft planning and verification notes are in `scrollcraft/builds/swarmhub/`. OpenSEO was installed separately; its live audit requires an authenticated MCP connection.

## Mac download

The site checks published GitHub releases for the newest uploaded `.dmg`. If no DMG is available, it shows an honest release-page fallback and source-build instructions. To pin an installer, set `dmg_url`, `version`, and `size_bytes` in `dist/release.json`. Only HTTPS installer URLs are accepted.

## Preview

Run `python3 -m http.server 4173 --directory dist` from this directory.

## Hosting

Sites hosting configuration is in `.openai/hosting.json`. Public access is enabled. The registered custom domain needs its hosting validation and routing DNS records before it can serve this site. The Cloudflare mutation is queued in SB as approval request `a03a7dfb5`.

Canonical URLs, social metadata, structured data, `robots.txt`, and `sitemap.xml` use `https://swarmhub.org/` as the intended public origin. The sitemap contains the homepage and Setup page.
