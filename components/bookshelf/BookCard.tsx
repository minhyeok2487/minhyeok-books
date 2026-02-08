"use client";

import Link from "next/link";
import { useState } from "react";
import type { BookMeta } from "@/lib/types";

export function BookCard({ book }: { book: BookMeta }) {
  const [imgError, setImgError] = useState(false);

  return (
    <Link
      href={`/books/${book.slug}`}
      className="group block rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden transition-all duration-200 hover:scale-[1.02] hover:shadow-lg dark:hover:shadow-gray-900/50"
    >
      <div className="relative h-48 bg-gradient-to-br from-blue-500 to-purple-600">
        {book.coverImage && !imgError && (
          <img
            src={book.coverImage}
            alt={book.title}
            className="absolute inset-0 w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        )}
        {(!book.coverImage || imgError) && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white/80 text-5xl font-bold">
              {book.title.charAt(0)}
            </span>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
          {book.title}
        </h3>
        {book.author && (
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            by {book.author}
          </p>
        )}
        {book.description && (
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 line-clamp-2">
            {book.description}
          </p>
        )}
        {book.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {book.tags.map((tag) => (
              <span
                key={tag}
                className="inline-block text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
