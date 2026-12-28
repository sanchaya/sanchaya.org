# Decisions

## ADR-001 — Static Astro

Astro static output removes the PHP/database attack surface and is maintainable on GitHub Pages.

## ADR-002 — Kannada first

Kannada leads interface hierarchy and storytelling. English remains present in navigation, project naming and metadata, with an extensible language attribute architecture.

## ADR-003 — Curated ownership

Only projects verified by canonical Sanchaya domains and historical records are published. Ambiguous work stays in a review queue.

## ADR-004 — Ephemeral migration

Heavy extraction and indexing run in GitHub Actions. Backups never enter Git. Only an allowlisted public representation survives into `dist`.

## ADR-005 — Honest metrics

Joint 2022–25 report figures are labelled as ecosystem/joint-report figures, not silently attributed to Sanchaya alone.

## ADR-006 — Source inventory and snapshots
Evaluate all Classical Kannada entries but keep external domains out of the public mother-portal directory pending explicit ownership approval. Preserve existing slug URLs as aliases. Store current domain-scoped catalogue snapshot, source previews, and compressed public WordPress snapshot for reproducible local builds. Source previews are not necessarily fresh screenshots; direct browser captures belong in review artifacts.

## ADR-007 — Preview is not production
Preview runs yield downloadable site artifacts, not an overwrite of GitHub Pages. Production remains an explicit dispatch requiring protected migration input and editorial approval. No production domain changes are automated.
