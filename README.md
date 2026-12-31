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

The Actions build also runs `npm run sync-projects`, which reads the 119-entry public Sanchaya catalogue at Classical Kannada, imports each public explanation and screenshot, and generates one static showcase page per entry. Domain-based ownership labels prevent external partner resources from being misrepresented as Sanchaya-owned.

The raw migration inputs must stay outside this repository.

## Milestone integration
Run `npm ci && npm test` for locally reproducible builds with the checked-in catalogue and compressed public historical snapshot. `npm run sync-projects` refreshes the full catalogue; inspect output/project-review.json and source preview attribution. `npm run recover-public` recovers the public sitemap and published HTML, and `npm run recover-media` downloads same-origin image files for archive review. Never commit raw SQL or private backup data. Run `gzip -n -9 -c src/data/legacy-posts.json > snapshots/legacy-posts.json.gz` only after reviewing recovered public content. Direct capture and browser/Lighthouse reports are produced by CI. See PROGRESS.md and QA_REPORT.md.

The timeline at `/story/` is built from two files. `src/data/timeline.json` holds hand-written events, each with a source. `src/data/project-starts.json` holds the date of each project; after adding a project, run `npm run sync-timeline` to date it from its public repository, then read the new dates before committing.
