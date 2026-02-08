import fs from 'fs/promises';
import path from 'path';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import matter from 'gray-matter';
import type { List, ListItem, Paragraph, Link } from 'mdast';
import type { BookMeta, SidebarItem, PageData } from './types';
import { processMarkdown } from './markdown';

const contentDir = path.join(process.cwd(), 'content');

export async function getAllBooks(): Promise<BookMeta[]> {
  const booksFile = await fs.readFile(
    path.join(contentDir, 'books.json'),
    'utf-8'
  );
  const { books } = JSON.parse(booksFile) as {
    books: { slug: string; featured: boolean }[];
  };

  const results = await Promise.all(
    books.map(async (entry) => {
      const meta = await getBookMeta(entry.slug);
      return { ...meta, featured: entry.featured };
    })
  );

  return results;
}

export async function getBookMeta(bookSlug: string): Promise<BookMeta> {
  const bookJsonPath = path.join(contentDir, bookSlug, 'book.json');
  const raw = await fs.readFile(bookJsonPath, 'utf-8');
  const data = JSON.parse(raw) as Omit<BookMeta, 'slug'>;
  return { ...data, slug: bookSlug };
}

export async function getBookSidebar(
  bookSlug: string
): Promise<SidebarItem[]> {
  const summaryPath = path.join(contentDir, bookSlug, 'SUMMARY.md');
  const raw = await fs.readFile(summaryPath, 'utf-8');

  const tree = unified().use(remarkParse).parse(raw);

  // Find the top-level list in the AST
  const topList = tree.children.find(
    (node): node is List => node.type === 'list'
  );
  if (!topList) return [];

  return parseListItems(topList);
}

function parseListItems(list: List): SidebarItem[] {
  const items: SidebarItem[] = [];

  for (const listItem of list.children) {
    if (listItem.type !== 'listItem') continue;
    const li = listItem as ListItem;

    // Extract link from the first paragraph child
    const paragraph = li.children.find(
      (c): c is Paragraph => c.type === 'paragraph'
    );
    if (!paragraph) continue;

    const link = paragraph.children.find((c): c is Link => c.type === 'link');
    if (!link) continue;

    const title =
      link.children
        .filter((c) => c.type === 'text')
        .map((c) => (c as { value: string }).value)
        .join('') || '';

    // Convert file path to URL path: remove .md, handle index.md
    let urlPath = link.url;
    urlPath = urlPath.replace(/\.md$/, '');
    if (urlPath === 'index') {
      urlPath = '';
    }

    const item: SidebarItem = { title, path: urlPath };

    // Check for nested list (children)
    const nestedList = li.children.find(
      (c): c is List => c.type === 'list'
    );
    if (nestedList) {
      item.children = parseListItems(nestedList);
    }

    items.push(item);
  }

  return items;
}

export async function getPageContent(
  bookSlug: string,
  pagePath?: string
): Promise<PageData> {
  // Default to index.md if no pagePath
  const filePath = pagePath ? `${pagePath}.md` : 'index.md';
  const fullPath = path.join(contentDir, bookSlug, filePath);
  const raw = await fs.readFile(fullPath, 'utf-8');

  const { data: frontmatter } = matter(raw);
  const { content, headings } = await processMarkdown(raw);

  return {
    title: (frontmatter.title as string) || '',
    description: (frontmatter.description as string) || '',
    content,
    headings,
  };
}

export async function getAllPages(
  bookSlug: string
): Promise<{ slug: string[] }[]> {
  const sidebar = await getBookSidebar(bookSlug);
  const flat = flattenSidebar(sidebar);

  return flat.map((item) => {
    if (!item.path) {
      // index page maps to empty slug array
      return { slug: [] };
    }
    return { slug: item.path.split('/') };
  });
}

export function flattenSidebar(items: SidebarItem[]): SidebarItem[] {
  const result: SidebarItem[] = [];
  for (const item of items) {
    result.push(item);
    if (item.children) {
      result.push(...flattenSidebar(item.children));
    }
  }
  return result;
}
