# Migration report

## Inputs received

- WordPress SQL dump: 53 MB (kept outside Git)
- Uploads archive: 303 MB (kept outside Git)
- Original raster logo master selected from the 2017 uploads

The dump contains WordPress posts, pages, projects, attachments, taxonomies and multilingual metadata, plus private/security/plugin tables. The migration script exports only published public content and public display names. Raw dumps and uploads are ignored by Git.

## Current extraction status

The extractor and URL registry generator are implemented but intentionally run in GitHub Actions, per project policy. Until the protected migration URL is configured, the static shell deploys with an empty historical archive. No claim of full content completion should be made before the workflow artifact is reviewed.

## Cutover blockers

- Review generated posts for shortcode residue, authorship, licences and sensitive content.
- Complete project ownership review and screenshot capture.
- Import the generated URL registry into Cloudflare Redirect Rules and test representative Unicode/query URLs.
- Compare the sitemap and media registry against production crawl data.
- Obtain editorial sign-off; do not change DNS or remove WordPress beforehand.

## Public recovery (2026-12-28)
REST endpoints redirect to the homepage, but WordPress public sitemap was accessible.
Inventory: 128 posts, 11 pages, 12 project pages (151 URLs); 149 recovered via public HTML, 2 empty-body entries require the protected backup. Snapshot includes public author display names where available, not user tables; missing dates are not fabricated. The compressed snapshot is unpacked by prepare-data; generated archive content is intentionally not checked in twice. Public pages may contain third-party contributions; review permission and attribution. Media is reviewed and recovered separately by recover-media. Original WP backup, taxonomy, comment privacy review, attachment and non-sitemap content verification remain open. No DNS or WordPress changes made.
