# Sanchaya.org

Kannada-first flagship portal for Sanchaya, rebuilt as a static Astro site for GitHub Pages.

## Architecture

- Astro 5 static output, TypeScript and structured JSON
- Pagefind client-side search with Kannada content indexing
- GitHub Pages deployment through Actions
- Allowlist-based WordPress migration; private tables are never exported
- Canonical, Open Graph, Schema.org, sitemap, RSS and `hreflang` metadata

## Development

```sh
npm install
npm run dev
```

Heavy processing is intentionally assigned to GitHub Actions. Configure the protected `MIGRATION_SQL_URL` Actions secret with a short-lived URL to the SQL dump. The deployment runner downloads it to `$RUNNER_TEMP`, extracts only published posts/pages/projects, builds the static site, then discards the runner.

The raw migration inputs must stay outside this repository.
