export interface BookMeta {
  title: string;
  description: string;
  author: string;
  coverImage: string;
  tags: string[];
  slug: string;
  featured?: boolean;
}

export interface SidebarItem {
  title: string;
  path: string;
  children?: SidebarItem[];
}

export interface TocItem {
  id: string;
  text: string;
  level: number;
}

export interface PageData {
  title: string;
  description: string;
  content: string; // HTML string
  headings: TocItem[];
}

export interface SearchIndexEntry {
  bookSlug: string;
  bookTitle: string;
  pageTitle: string;
  pagePath: string;
  content: string; // plain text for search
}
