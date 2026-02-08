import { getBookMeta, getBookSidebar } from "@/lib/content";
import { BookLayoutClient } from "@/components/book/BookLayoutClient";

export default async function BookLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ bookSlug: string }>;
}) {
  const { bookSlug } = await params;
  const [meta, sidebarItems] = await Promise.all([
    getBookMeta(bookSlug),
    getBookSidebar(bookSlug),
  ]);

  return (
    <BookLayoutClient
      sidebarItems={sidebarItems}
      bookTitle={meta.title}
      bookSlug={bookSlug}
    >
      {children}
    </BookLayoutClient>
  );
}
