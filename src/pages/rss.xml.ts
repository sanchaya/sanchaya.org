import importedPosts from '../data/legacy-posts.json';
import type { LegacyPost } from '../types';
const posts = importedPosts as LegacyPost[];
const esc=(s:string)=>s.replace(/[<>&'"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;',"'":'&apos;','"':'&quot;'}[c]!));
export function GET(){const items=posts.filter(p=>p.date && !Number.isNaN(Date.parse(p.date))).slice(0,30).map(p=>`<item><title>${esc(p.title)}</title><link>https://sanchaya.org/archive/${encodeURIComponent(p.slug)}/</link><guid>https://sanchaya.org/archive/${encodeURIComponent(p.slug)}/</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate><description>${esc(p.excerpt)}</description></item>`).join('');return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>ಸಂಚಯ</title><link>https://sanchaya.org/</link><description>ಕನ್ನಡ ಭಾಷೆ, ಸಾಹಿತ್ಯ ಮತ್ತು ತಂತ್ರಜ್ಞಾನ</description><language>kn</language>${items}</channel></rss>`,{headers:{'Content-Type':'application/rss+xml; charset=utf-8'}})}
