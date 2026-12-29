# Deployment
1. Open the milestone integration pull request and review the Quality preview artifact.
2. Run the manual live-audit workflow to refresh the source catalogue and capture browser views.
3. Configure the protected short-lived read-only MIGRATION_SQL_URL; compare the full public extraction with the sitemap snapshot and preserve media.
4. Review audit artifacts, translated copy, project ownership, media and redirect mapping. Configure Cloudflare server-side 301s including query URLs and paths colliding with new content.
5. Only after explicit approval run the production workflow and perform DNS cutover. Preview mode creates an artifact and cannot overwrite GitHub Pages.
6. Retain the old WordPress origin, DNS rollback values and a complete secure backup until acceptance.
