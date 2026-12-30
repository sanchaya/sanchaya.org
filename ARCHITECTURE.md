# Architecture

The site is a zero-runtime Astro build. `src/data/projects.json` is the curated project catalogue. `scripts/migrate_wordpress.py` generates the public legacy post and URL registries during the deployment job. Astro creates one static route per entry; Pagefind indexes the finished HTML.

Security boundary: the SQL dump enters only an ephemeral Actions runner from a protected, expiring URL. The extractor allowlists `publish` status and `post`, `page`, and `project` types. It reads only the public display name from `wp_users`; comments, hashes, emails, logs, plugin tables, drafts and private posts are ignored.

GitHub Pages serves the static output. Cloudflare remains responsible for query-string and changed-path 301 redirects because Pages cannot express HTTP redirects.

Link previews are committed 1200×630 JPEGs in `public/share`: `kn.jpg` and `en.jpg` for the site and one per project slug, drawn by `node scripts/share_images.mjs [slug ...]`. Run it after a project's name, summary, address or screenshot changes; a project without one falls back to the site image. Sharing uses plain links and the browser's own share sheet, with no third-party script. A project is always shared by its `/projects/<slug>/` address, because social sites never receive the `#w=` part of a wall address.
