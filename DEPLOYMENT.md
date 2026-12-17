# Deployment

1. Store a short-lived, read-only SQL download URL in the protected GitHub Actions secret `MIGRATION_SQL_URL`.
2. Enable GitHub Pages with “GitHub Actions” as the source.
3. Run the Quality workflow and review Lighthouse/link artifacts.
4. Manually run Deploy only after review; inspect the Pages URL before enabling the custom domain.
5. Load reviewed 301 mappings into Cloudflare and validate them before DNS cutover.

Production DNS and the WordPress origin are explicitly out of scope until approved. Retain the old origin and backups through the rollback window.
