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
