import type { Metadata } from "next";
import { getAllBooks, getAllPages, getBookMeta, getPageContent, getBookSidebar, flattenSidebar } from "@/lib/content";
import { MarkdownRenderer } from "@/components/markdown/MarkdownRenderer";
import { TableOfContents } from "@/components/book/TableOfContents";
import { PageNavigation } from "@/components/book/PageNavigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ bookSlug: string; slug: string[] }>;
}): Promise<Metadata> {
  const { bookSlug, slug } = await params;
  const pagePath = slug.join("/");
  const page = await getPageContent(bookSlug, pagePath);
  return {
    title: page.title,
    description: page.description,
  };
}

export async function generateStaticParams() {
  const books = await getAllBooks();
  const params: { bookSlug: string; slug: string[] }[] = [];
  for (const book of books) {
    const pages = await getAllPages(book.slug);
    for (const page of pages) {
      if (page.slug.length > 0) {
        params.push({ bookSlug: book.slug, slug: page.slug });
      }
    }
  }
  return params;
}

export default async function BookPage({
  params,
}: {
  params: Promise<{ bookSlug: string; slug: string[] }>;
}) {
  const { bookSlug, slug } = await params;
  const pagePath = slug.join("/");
  const page = await getPageContent(bookSlug, pagePath);

  // Get sidebar to determine prev/next navigation
  const sidebarItems = await getBookSidebar(bookSlug);
  const flatItems = flattenSidebar(sidebarItems);
  const currentIndex = flatItems.findIndex((item) => item.path === pagePath);

  const prev = currentIndex > 0
    ? { title: flatItems[currentIndex - 1].title, path: flatItems[currentIndex - 1].path }
    : null;
  const next = currentIndex < flatItems.length - 1
    ? { title: flatItems[currentIndex + 1].title, path: flatItems[currentIndex + 1].path }
    : null;

  return (
    <div className="relative">
      <TableOfContents headings={page.headings} />
      <MarkdownRenderer content={page.content} />
      <PageNavigation prev={prev} next={next} bookSlug={bookSlug} />
    </div>
  );
}
