# Final verification

## Experience

The Gather and inspect grammar keeps a normal-flow opening and exactly one pinned assembly. The latest screenshot-preview run measured approximately 6.3 viewport heights on desktop, 6.1 on a phone, and 4.1 with reduced motion. Reduced motion resolves the assembly in document flow, without a pin.

The signature move remains four independent agents converging into a shared conversation dock. Page-local choreography reports the rounded positions that paint. The authored journey is Meet → Gather → See → Inspect → Download.

The hero agents now blink at staggered intervals and look toward the cursor. Cursor movement is bounded within each face. Pixel comparisons confirm both gaze movement and the closed-eye frame. The blink pauses outside the hero or while the tab is hidden; reduced motion disables blinking and gaze movement. Coarse pointers keep the eyes neutral.

## Actual app preview

The illustrative HTML workspace has been removed. Dark and light captures show the app's actual views, with isolated sample agents and conversations. Their file hashes match the app repository's captures. The images are 2880×1800 pixels; provenance and regeneration are documented in `docs/readme/SCREENSHOTS.md` in the app repository (capture source `a3d668d`). Appearance buttons update the image and enlargement dialog together. Captions explicitly identify sample content.

Observed feeling curve from the contact sheets: familiarity → anticipation/relief → inspection → trust → readiness. The assembly receives the longest scroll span. The settled dock gives a short reading pause before the actual app preview. The closing section holds a working download action and the Setup link.

## Browser evidence

- The full Scrollcraft harness passed desktop 1440×1000, phone 390×844, and reduced-motion runs. Contact sheets were inspected. One concurrent run crashed Chrome; sequential reruns completed successfully.
- No dead scroll was detected. Measured act-cue contrast clears 4.5:1 at the worst sampled frames.
- Homepage and Setup layouts passed at 360, 375, 390, 768, 1024, and 1440 pixels. Updated preview checks include compact 360×640 and show no horizontal overflow.
- Gaze pixel changes, closed-eye animation, offscreen pause, neutral reduced-motion eyes, theme switching, screenshot enlargement, and Escape closure passed.
- Download discovery, a configured HTTPS installer, API-failure fallback, and rejection of non-HTTPS configuration were checked. Static links remain usable without JavaScript or when GitHub's API is unavailable.
- JSON-LD parses on both pages; each page has one H1 and a canonical URL. The sitemap parses as XML. Technical API-key text stays on Setup.
- No JavaScript leaves essential copy, download/source links, and the actual screenshot visible, with the assembly already resolved.
- Interaction contexts use native pointer lock and pointer capture mocks. No custom pointer capture or pointer lock is required by the hero.
- Scrollcraft engine files are copied unchanged. No media generation, video, WebGL, or paid asset calls were used.

Detailed reports, screenshots, installer checks, and DNS backups are under `/home/ubuntu/torvli/website-qa/`, outside the deployed directory. Earlier checks caught hidden worldflight-only copy attributes and the compact-phone hero height; both were fixed before the completed runs.

## Installer and domain

The v0.4.2 Apple silicon DMG is published on the existing GitHub release. It contains the existing signed and notarized app plus an Applications shortcut. It was packaged from the published ZIP without rebuilding or changing the app. All 177 app entries match by file content, symlink target, and permissions. The mounted app passes strict signature verification, Gatekeeper assessment, and stapled-ticket validation. The disk image checksum passes `hdiutil verify`.

The app is notarized; the DMG container itself is unsigned. Its SHA-256 is `1cb536ab224d01753c6b1ad8d78232562fe02e71d3a5a5b39b5a23fc81e00fe3`. An independent download from the public release matches that checksum. The existing Sparkle ZIP and appcast were left intact.

The site is public. Cloudflare DNS was applied after SB approval `a03a7dfb5`. Sites reports the custom domain and SSL as active; `https://swarmhub.org/` returns HTTP 200 with successful TLS verification. The API token was used through the vault broker, never stored in website source.

## Limits

A real phone was not tested. No claim is made about device-specific Safari or touch behavior beyond headless browser checks. DMG mounting and the embedded app's signature were checked on the paired Mac; Finder drag-install was not manually tested.

OpenSEO is installed, but its MCP is not signed in. No live crawl, ranking, backlink, Search Console, search-volume, or OpenSEO audit verdict is claimed. Page-level SEO implementation was checked independently.

## Grok Bot story update, 2026-10-14

The normal-flow origin story, model-role definitions, and single-server agent copy were reviewed visually on desktop and mobile. Layout checks passed at 360×640, 390×844, 768×900, 1024×900, and 1440×1000, with no horizontal overflow. The story remains visible without JavaScript and with reduced motion; reduced motion keeps the assembly in flow. Setup includes model-role and agent-profile details. Browser console checks passed. The story adds normal reading space; the earlier whole-page height measurements above predate it and the mobile section.

The $200/month price links to Cursor's current official pricing; Grok Bot's official billing documentation explains the included usage allowance. Running through that allowance quickly is stated as the founder's experience supplied by the user, with no invented quota, duration, or benchmark. Conversation controls are available; coding controls are explicitly planned. Open source model access depends on the connected backend. SwarmHub imposes no fixed agent-count limit or per-agent subscription; Setup explains server capacity and provider constraints.

Visual evidence is in `/home/ubuntu/torvli/website-qa/story/`, outside the deployed source.
