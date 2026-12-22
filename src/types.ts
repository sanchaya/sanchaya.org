export interface LegacyPost {
  id: number;
  type: 'post' | 'page' | 'project';
  title: string;
  slug: string;
  date: string;
  author: string;
  excerpt: string;
  content: string;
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
  sourceUrl?: string;
  ownership?: 'verified-sanchaya-domain' | 'verified-open-source-resource' | 'partner-resource';
  sourceLicense?: string;
  featured?: boolean;
}
