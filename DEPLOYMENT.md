# Deployment
1. Open the milestone integration pull request and review the Quality preview artifact.
2. Run the manual live-audit workflow to refresh the source catalogue and capture browser views.
3. Old articles come from `snapshots/legacy-posts.json.gz` and old images from `public/storage/`, both in Git, so a deployment never reads the old site. MIGRATION_SQL_URL stays optional.
4. Review audit artifacts, translated copy, project ownership, media and redirect mapping. Configure Cloudflare server-side 301s including query URLs and paths colliding with new content.
5. Only after explicit approval run the production workflow and perform DNS cutover. Preview mode creates an artifact and cannot overwrite GitHub Pages.
6. Retain the old WordPress origin, DNS rollback values and a complete secure backup until acceptance.

## Moving sanchaya.org (not yet approved)

Old site: WordPress at 15.235.229.31, reached through Cloudflare (SSL mode Full strict). Temporary address: `old.sanchaya.org`.
Mail (iCloud MX, SPF, DKIM) and the other subdomains use separate records and are not touched.

1. Cloudflare: add proxied A record `old` -> 15.235.229.31, and a response header rule `X-Robots-Tag: noindex` for that host.
2. Server: add `old.sanchaya.org` as an alias of the same document root, with a certificate. Full strict rejects a missing one.
3. GitHub: Settings > Pages, source "GitHub Actions", custom domain `sanchaya.org`. Run the deploy workflow with target production.
4. Cloudflare, for `sanchaya.org` and `www` only: configuration rule with SSL "Full" (GitHub cannot issue its certificate behind the proxy, so strict would give error 526), Rocket Loader off, email obfuscation off. Do this with step 6, not before.
5. WordPress: set both WordPress Address and Site Address to `https://old.sanchaya.org`, then clear the LiteSpeed cache. From here the old server sends `sanchaya.org` visitors to `old.sanchaya.org`, so go straight on to step 6.
6. Cloudflare: change the `sanchaya.org` record (id 4a9dfb999c1c17d626a69f05d840c92b) from A 15.235.229.31 to proxied CNAME `sanchaya.github.io`, add the redirect rules below, purge the cache.
7. Check the homepage, /en/, an archive article, an old address, an old image, /feed/, www and old.sanchaya.org.

Redirect rules, in this order:

| Match (host sanchaya.org unless said) | Send to | Code |
| --- | --- | --- |
| host is www.sanchaya.org | same path on sanchaya.org | 301 |
| path is /feed or ends in /feed/ | /rss.xml | 301 |
| path is /sitemap.xml or starts with /wp-sitemap | /sitemap-index.xml | 301 |
| path is /project/ | /projects/ | 301 |
| path starts with /category/, /tag/, /writer/, /project_category/ or /project_tag/, or contains /page/ | /archive/ | 301 |
| path is / and query starts with p= | same query on old.sanchaya.org | 302 |

Single article addresses are handled by the static pages from `prepare_legacy_redirects.mjs`.
Before old.sanchaya.org is retired, replace the last rule: `src/data/legacy-urls.json` holds the article for each `?p=` number.

Undo: set the `sanchaya.org` record back to A 15.235.229.31 (proxied), switch off the redirect and configuration rules, purge the cache, and set both WordPress addresses back to `https://sanchaya.org`.
