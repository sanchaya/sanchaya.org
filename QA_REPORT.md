# QA
- Local Astro check passed; 299-page pre-migration build passed; Pagefind indexed English and Kannada.
- Internal path validator: 299 HTML pages, 0 missing internal paths before archive recovery.
- Catalogue rules and migration sanitisation tests passed.
- Live project HEAD audit: 116 reached, one unconfirmed (transcribe); not equivalent to interactive browser validation.
- Local Chromium executable is incomplete and Playwright's browser download returned 403. CI has browser screenshot, Lighthouse and downloadable preview steps. Do not claim these browser audits have passed until artifacts reviewed.
- Detailed English translations, accessibility proof, historical media verification and ownership/licence review remain pending.
- Public migration: 149 entries; two empty-article failures; 107/108 same-origin images recovered locally. Source media and permissions require final review.
- Final integrated static build: 448 content pages indexed, 596 HTML files after legacy redirect generation, zero missing internal paths. 298 legacy mapping outcomes (static redirects or server redirect review). The complete archive/media backup and browser audit remain release gates.
- Browser workaround: used a temporary npm-distributed Chromium binary (not a project dependency). Desktop 1440×900 and mobile 390×844 smoke checks passed: Vachana filter 1 match; nonsense query 0; reset 117; English document lang=en; no horizontal overflow on tested homepage and English homepage; no page errors. Visually inspected project directory at both sizes. Fresh public-site captures attempted for seven featured portals; browser requests returned ERR_EMPTY_RESPONSE, although the HTTP HEAD audit succeeded. Source previews remain labelled as such.
