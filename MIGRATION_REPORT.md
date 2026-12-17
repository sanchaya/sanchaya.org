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
