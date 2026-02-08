import type { Metadata } from "next";
import { getAllBooks, getBookMeta, getPageContent } from "@/lib/content";
import { MarkdownRenderer } from "@/components/markdown/MarkdownRenderer";
import { TableOfContents } from "@/components/book/TableOfContents";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ bookSlug: string }>;
}): Promise<Metadata> {
  const { bookSlug } = await params;
  const meta = await getBookMeta(bookSlug);
  return {
    title: meta.title,
    description: meta.description,
  };
}

export async function generateStaticParams() {
  const books = await getAllBooks();
  return books.map((book) => ({ bookSlug: book.slug }));
}

export default async function BookIndexPage({
  params,
}: {
  params: Promise<{ bookSlug: string }>;
}) {
  const { bookSlug } = await params;
  const page = await getPageContent(bookSlug);

  return (
    <div className="relative">
      <TableOfContents headings={page.headings} />
      <MarkdownRenderer content={page.content} />
    </div>
  );
}
