import type { BookMeta } from "@/lib/types";
import { BookCard } from "@/components/bookshelf/BookCard";

export function BookGrid({ books }: { books: BookMeta[] }) {
  if (books.length === 0) {
    return (
      <p className="text-center text-gray-500 dark:text-gray-400 py-12">
        No books found. Add books to the content directory to get started.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {books.map((book) => (
        <BookCard key={book.slug} book={book} />
      ))}
    </div>
  );
}
