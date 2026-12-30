# Sanchaya ecosystem integration

The mother portal follows the Project Wall’s federated principle: each portal remains independently owned and deployed; the hub reads a versioned public manifest and provides shared discovery. It does not copy or proxy the portal’s collection.

## Shared registry

GitHub Actions generates:

- `/ecosystem/projects.json` — versioned machine-readable manifest
- `/ecosystem/projects.js` — cross-origin, classic-script representation for static portals
- `/ecosystem/nav.js` — accessible shared navigation web component

Every entry has a stable slug, Kannada name and description, category, canonical live URL, public explanation URL, screenshot, source record, licence note, and ownership classification.

## Add the network to any portal

```html
<script defer src="https://sanchaya.org/ecosystem/nav.js"></script>
<sanchaya-network current="pada-sanchaya-net"></sanchaya-network>
```

This adds a compact “ಸಂಚಯ ಜಾಲ · Network” control. It searches the shared registry and deep-links to the mother portal’s explanation pages. It uses no cookies, analytics, account, or runtime database.

## Incremental roadmap

1. Add the component to actively maintained portals.
2. Give every portal a canonical project ID matching the manifest slug.
3. Let portals optionally publish `/.well-known/sanchaya-project.json` with status, collection counts, languages, update date, licence and search capability.
4. Have Actions merge those portal-owned records into the hub, so updates flow automatically as in Project Wall.
5. Add cross-portal search adapters only where collections expose a stable public search API; never scrape private or rate-limited endpoints.

The shared component must preserve each portal’s branding, accessibility and independent deployment. External partner resources remain labelled as such.

## Opening a portal inside the wall

A portal that sends `X-Frame-Options` opens on the wall only if it also sends `Content-Security-Policy: frame-ancestors 'self' https://sanchaya.org`. Since 30 December 2026 one Cloudflare response header rule on the sanchaya.net zone, "Allow the Sanchaya wall to open these sites", adds this for twelve portals. Turning the rule off undoes it. The live audit logs every portal that still refuses.
