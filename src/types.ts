export interface LegacyPost {
  id: number;
  type: 'post' | 'page' | 'project';
  title: string;
  slug: string;
  date: string;
  author: string;
  excerpt: string;
  content: string;
  sourceUrl?: string;
  wpId?: number | null;
  lang?: string;
}

export interface Project {
  slug: string;
  nameKn: string;
  nameEn: string;
  category: string;
  categoryKey?: string;
  url: string;
  year?: number | null;
  summaryKn: string;
  summaryEn?: string;
  detailKn?: string;
  image?: string;
  desktopImage?: string;
  mobileImage?: string;
  capturedAt?: string;
  captureSource?: string;
  sourceUrl?: string;
  ownership?: 'verified-sanchaya-domain' | 'verified-open-source-resource' | 'partner-resource' | 'review-required';
  sourceLicense?: string;
  featured?: boolean;
  aliases?: string[];
  repository?: string | null;
  status?: string;
  liveStatus?: string;
  lastChecked?: string;
  /** Whether the site's headers let sanchaya.org open it in a frame; set by scripts/check_live.mjs. */
  embeddable?: boolean;
  imageSource?: string;
  imageKind?: string;
}

