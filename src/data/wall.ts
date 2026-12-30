import { projects } from './registry';

// Wall order. Kannada names come from the catalogue; records with no categoryKey fall into 'other'.
const groups = [
  ['lit', 'Literature'], ['tools', 'Tools, dictionaries and maps'], ['writers', 'Collected works of writers'],
  ['mags', 'Magazines'], ['inst', 'Institutions and libraries'], ['media', 'Radio, TV, cinema and news'],
  ['langs', 'Other languages'], ['other', 'More collections'],
];
const known = new Set(groups.map(([key]) => key));
export const wall = groups.map(([key, en]) => {
  const items = projects.filter(p => (known.has(p.categoryKey || '') ? p.categoryKey : 'other') === key)
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  return { key, en, kn: key === 'other' ? 'ಇತರ ಸಂಗ್ರಹಗಳು' : items[0]?.category, items };
}).filter(group => group.items.length);
