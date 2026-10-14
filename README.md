# SwarmHub website

Static landing page for swarmhub.org. Serve `dist/` with any static host. The browser uses the unchanged Scrollcraft runtime and page-specific assembly choreography; there is no build step.

The homepage presents the project’s Grok Bot origin story, model choice and cost/accuracy tradeoffs, a multi-agent scroll assembly, its open-source status, and actual SwarmHub app captures with dark/light switching and an enlargement dialog. Screenshot conversations are sample content. The hero uses the complete SwarmHub logo. The scroll assembly presents individual agents joining a workspace, with a static state for reduced motion. Technical requirements, server connection, build commands, compatibility, and known limitations live at `/setup/`.

Product claims come from https://github.com/conrader/swarmhub. Copy was revised with Humanizer. Scrollcraft planning and verification notes are in `scrollcraft/builds/swarmhub/`. OpenSEO was installed separately; its live audit requires an authenticated MCP connection.

## Mac download

All download buttons and static download metadata point to GitHub’s version-independent `releases/latest` page. On each page load, the site requests `https://api.github.com/repos/conrader/swarmhub/releases/latest` without a browser cache and uses an uploaded Mac installer from that stable release. It prefers a SwarmHub DMG, then a SwarmHub ZIP, and excludes Windows, Linux, and Intel-only assets. The buttons, version, size, file type, installation instructions, release notes, and software metadata update together. Restoring a page with browser Back/Forward also refreshes the lookup.

If GitHub times out, rate-limits the request, returns invalid data, or has no compatible installer on the latest release, the buttons keep pointing to the latest-release page; they never fall back to an older installer. The same links work without JavaScript. Publish a stable GitHub release and mark it as latest, with its Mac `.dmg` or `.zip` uploaded, to update the website automatically. No website edit, version pin, or redeployment is needed for future releases.

## Preview

Run `python3 -m http.server 4173 --directory dist` from this directory.

## Hosting

Sites hosting configuration is in `.openai/hosting.json`. Public access is enabled. The custom domain `swarmhub.org` is active with HTTPS. Cloudflare DNS was applied after SB approval request `a03a7dfb5`; the API token was injected by the vault broker and never placed in this repository.

Canonical URLs, social metadata, structured data, `robots.txt`, and `sitemap.xml` use `https://swarmhub.org/` as the intended public origin. The sitemap contains the homepage and Setup page.

## App capture provenance

The dark and light images are copied from `docs/readme/swarmhub-{dark,light}.png` in the app checkout, captured from the app’s actual views with isolated sample content. They are 2880×1800 pixels; the capture source is documented in https://github.com/conrader/swarmhub/blob/main/docs/readme/SCREENSHOTS.md. No HTML app mock is presented as the product.

The mobile section uses eight native iOS simulator captures from `docs/ios/screenshots/` in the same app repository: Chats, Conversation, Approvals and Settings, each in dark and light appearances. They are 1206×2622 pixels, captured on an iPhone 16 Pro simulator running iOS 18.3 on 14 October 2026. The capture mode uses only synthetic, in-memory sample content. See https://github.com/conrader/swarmhub/blob/main/docs/ios/screenshots/SCREENSHOTS.md for reproduction. Android is at the planning stage; all mobile images shown are iOS captures.

## Story and model scope

The Grok Bot usage story comes from the founder’s account supplied in this conversation. The $200/month plan price is linked to current Cursor pricing; included usage and extra usage are linked to Grok Bot’s official billing documentation. It states the experience without inventing a time-to-limit measurement. Conversation-model selection is available; separate coding-model controls are labelled planned. Open source models are included through the connected backend’s supported providers. One Hermes server can host agents with different instructions; SwarmHub imposes no per-agent subscription or fixed count limit. Setup explains capacity, provider costs, capabilities, and model-role limitations.

## Icon appearances

`dist/assets/icon-light.svg` and `icon-dark.svg` are separate drawings from the app’s `Resources/AppIcon/SwarmHub-logo-{light,dark}.svg`. The cream header and footer use the light drawing; the dark download panel uses `app-icon-dark.png`; the Setup connection card uses `app-icon-light.png`. The favicon at `icon.svg` selects its drawing with `prefers-color-scheme`. The page retains its cream design in both browser appearances.

Export matching assets with `python3 scripts/render-app-icon.py --website /absolute/path/to/website` from the app checkout. Preserve the existing asset paths for older links.
