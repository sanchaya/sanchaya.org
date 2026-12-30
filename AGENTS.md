# Repository guidance

- Never commit WordPress SQL, uploads archives, credentials, private posts, comments, user emails, logs, or unfiltered backups.
- Kannada is the primary editorial language. English navigation and metadata must remain complete.
- Only list verified Sanchaya projects on `sanchaya.org`, `sanchaya.net`, or their subdomains, or at an address reviewed by name in `scripts/catalog_rules.mjs`. Put ambiguous projects in the review queue.
- Preserve the supplied Sanchaya logo; do not redraw it.
- Run migration, build, indexing, Lighthouse, link checking, and browser validation in GitHub Actions.
- Do not change DNS or remove WordPress without explicit approval.
