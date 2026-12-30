export const key = (value) => {
  const url = new URL(value);
  if (url.protocol !== 'https:' && url.protocol !== 'http:') throw new Error('Non-web URL');
  return url.hostname.toLowerCase() + url.pathname.replace(/\/+$/, '');
};
// Sanchaya projects whose address is not on sanchaya.org or sanchaya.net, each opened and confirmed as finished and Sanchaya's own.
const reviewed = ['classicalkannada.org', 'sanchaya.github.io/kannada-line-ocr', 'sanchaya.github.io/moju-sanchaya', 'sanchaya.github.io/karnata-keyboard', 'sanchaya.github.io/font-quality-inspector'];
export function classify(value) {
  const url = new URL(value);
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.port) return 'review-required';
  if (/(^|\.)sanchaya\.(org|net)$/.test(url.hostname) || reviewed.includes(key(value))) return 'verified-sanchaya-domain';
  return 'review-required';
}
// May a page on https://sanchaya.org show this site in a frame? frame-ancestors, when sent, overrides X-Frame-Options.
export function canEmbed(headers) {
  const ancestors = (headers.get('content-security-policy') || '').split(/[;,]/).map(d => d.trim().toLowerCase()).filter(d => d.startsWith('frame-ancestors'));
  if (ancestors.length) return ancestors.every(d => d.split(/\s+/).slice(1).some(s => ['*', 'https:', 'sanchaya.org', 'https://sanchaya.org'].includes(s)));
  return !/\b(deny|sameorigin)\b/i.test(headers.get('x-frame-options') || '');
}
export function mergeCatalog(curated, discovered) {
  const merged = new Map();
  const review = [];
  for (const project of [...curated, ...discovered]) {
    if (classify(project.url) !== 'verified-sanchaya-domain' || project.ownership === 'review-required') {
      review.push(project);
      continue;
    }
    const id = key(project.url);
    const old = merged.get(id);
    const aliases = [...new Set([...(old?.aliases || []), ...(project.aliases || []), ...(old && old.slug !== project.slug ? [project.slug] : [])])];
    // Preserve the established slug and reviewed English title while enriching from the source catalogue.
    merged.set(id, {...old, ...project, slug: old?.slug || project.slug, aliases,
      nameEn: old?.nameEn || project.nameEn, summaryEn: old?.summaryEn || project.summaryEn,
      featured: Boolean(old?.featured || project.featured), ownership: 'verified-sanchaya-domain'});
  }
  const projects = [...merged.values()];
  const slugs = new Set();
  for (const p of projects) {
    for (const slug of [p.slug, ...p.aliases]) {
      if (!/^[a-z0-9][a-z0-9-]*$/.test(slug) || slugs.has(slug)) throw new Error('Invalid or duplicate project slug: ' + slug);
      slugs.add(slug);
    }
  }
  return {projects, review};
}
