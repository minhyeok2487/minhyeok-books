import type { Metadata } from "next";
import { getAllBooks } from "@/lib/content";
import { BookGrid } from "@/components/bookshelf/BookGrid";

export const metadata: Metadata = {
  title: "Bookshelf | MyBooks",
  description: "Browse your book collection",
};

export default async function HomePage() {
  const books = await getAllBooks();

  return (
    <div className="min-h-screen pt-16">
      <section className="px-6 py-16 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          MyBooks
        </h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          A beautiful book reader and documentation viewer. Browse your collection below.
        </p>
      </section>
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <BookGrid books={books} />
      </section>
    </div>
  );
}
