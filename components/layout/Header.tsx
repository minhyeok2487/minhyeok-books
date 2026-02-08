"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

function SearchIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

export function Header() {
  const openSearch = () => {
    window.dispatchEvent(new Event("open-search"));
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto h-full flex items-center justify-between px-4 sm:px-6">
        <Link href="/" className="text-lg font-bold tracking-tight hover:opacity-80 transition-opacity">
          MyBooks
        </Link>
        <div className="flex items-center gap-2">
          <button
            onClick={openSearch}
            className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-gray-300 dark:hover:border-gray-600 transition-colors"
          >
            <SearchIcon />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden sm:inline-flex items-center text-xs px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800 font-mono">
              &#8984;K
            </kbd>
          </button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
