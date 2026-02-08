"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import type { SearchIndexEntry } from "@/lib/types";

function SearchIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

interface SearchResult {
  bookSlug: string;
  bookTitle: string;
  pageTitle: string;
  pagePath: string;
  snippet: string;
}

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [index, setIndex] = useState<SearchIndexEntry[] | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Load search index on first open
  const loadIndex = useCallback(async () => {
    if (index) return;
    try {
      const res = await fetch("/search-index.json");
      if (res.ok) {
        const data: SearchIndexEntry[] = await res.json();
        setIndex(data);
      }
    } catch {
      // Index not available
    }
  }, [index]);

  // Listen for open-search event and Cmd+K
  useEffect(() => {
    const handleOpen = () => setOpen(true);
    window.addEventListener("open-search", handleOpen);

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("open-search", handleOpen);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Load index when dialog opens
  useEffect(() => {
    if (open) {
      loadIndex();
      setTimeout(() => inputRef.current?.focus(), 0);
    } else {
      setQuery("");
      setResults([]);
      setSelectedIndex(0);
    }
  }, [open, loadIndex]);

  // Search
  useEffect(() => {
    if (!query.trim() || !index) {
      setResults([]);
      setSelectedIndex(0);
      return;
    }

    const q = query.toLowerCase();
    const matched: SearchResult[] = [];

    for (const entry of index) {
      const contentLower = entry.content.toLowerCase();
      const titleMatch = entry.pageTitle.toLowerCase().includes(q);
      const contentMatch = contentLower.includes(q);

      if (titleMatch || contentMatch) {
        let snippet = "";
        if (contentMatch) {
          const idx = contentLower.indexOf(q);
          const start = Math.max(0, idx - 40);
          const end = Math.min(entry.content.length, idx + q.length + 60);
          snippet = (start > 0 ? "..." : "") + entry.content.slice(start, end) + (end < entry.content.length ? "..." : "");
        }

        matched.push({
          bookSlug: entry.bookSlug,
          bookTitle: entry.bookTitle,
          pageTitle: entry.pageTitle,
          pagePath: entry.pagePath,
          snippet,
        });
      }

      if (matched.length >= 20) break;
    }

    setResults(matched);
    setSelectedIndex(0);
  }, [query, index]);

  const navigate = (result: SearchResult) => {
    const path = result.pagePath
      ? `/books/${result.bookSlug}/${result.pagePath}`
      : `/books/${result.bookSlug}`;
    router.push(path);
    setOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setOpen(false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[selectedIndex]) {
      navigate(results[selectedIndex]);
    }
  };

  if (!open) return null;

  // Group results by book
  const grouped = results.reduce<Record<string, SearchResult[]>>((acc, r) => {
    (acc[r.bookTitle] ??= []).push(r);
    return acc;
  }, {});

  let globalIndex = 0;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] bg-black/50 animate-in fade-in duration-150"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl bg-white dark:bg-gray-900 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search input */}
        <div className="flex items-center gap-3 px-4 border-b border-gray-200 dark:border-gray-700">
          <SearchIcon />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search pages..."
            className="flex-1 py-4 text-base bg-transparent outline-none placeholder:text-gray-400"
          />
          <button
            onClick={() => setOpen(false)}
            className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[50vh] overflow-y-auto">
          {query && results.length === 0 && (
            <p className="px-4 py-8 text-center text-sm text-gray-500 dark:text-gray-400">
              No results found for &ldquo;{query}&rdquo;
            </p>
          )}
          {Object.entries(grouped).map(([bookTitle, items]) => (
            <div key={bookTitle}>
              <div className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-800/50">
                {bookTitle}
              </div>
              {items.map((result) => {
                const idx = globalIndex++;
                return (
                  <button
                    key={`${result.bookSlug}-${result.pagePath}`}
                    onClick={() => navigate(result)}
                    className={`w-full text-left px-4 py-3 transition-colors ${
                      idx === selectedIndex
                        ? "bg-blue-50 dark:bg-blue-950/50"
                        : "hover:bg-gray-50 dark:hover:bg-gray-800/50"
                    }`}
                  >
                    <div className="text-sm font-medium">{result.pageTitle}</div>
                    {result.snippet && (
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-1">
                        {result.snippet}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 border-t border-gray-200 dark:border-gray-700 text-xs text-gray-400 dark:text-gray-500 flex items-center gap-4">
          <span>
            <kbd className="px-1 py-0.5 rounded bg-gray-100 dark:bg-gray-800 font-mono">&#8593;&#8595;</kbd> navigate
          </span>
          <span>
            <kbd className="px-1 py-0.5 rounded bg-gray-100 dark:bg-gray-800 font-mono">&#9166;</kbd> select
          </span>
          <span>
            <kbd className="px-1 py-0.5 rounded bg-gray-100 dark:bg-gray-800 font-mono">esc</kbd> close
          </span>
        </div>
      </div>
    </div>
  );
}
