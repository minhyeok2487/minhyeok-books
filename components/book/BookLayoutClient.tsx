"use client";

import { useState } from "react";
import { Sidebar } from "@/components/book/Sidebar";
import type { SidebarItem } from "@/lib/types";

function HamburgerIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export function BookLayoutClient({
  sidebarItems,
  bookTitle,
  bookSlug,
  children,
}: {
  sidebarItems: SidebarItem[];
  bookTitle: string;
  bookSlug: string;
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="pt-16 flex min-h-screen">
      {/* Mobile sidebar toggle */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="fixed top-[4.5rem] left-4 z-40 p-2 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 shadow-sm md:hidden"
        aria-label="Open sidebar"
      >
        <HamburgerIcon />
      </button>

      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-16 bottom-0 left-0 z-50 w-64 md:w-72 transform transition-transform duration-200 md:translate-x-0 md:sticky md:z-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="relative h-full">
          <button
            onClick={() => setSidebarOpen(false)}
            className="absolute top-3 right-3 p-1 rounded md:hidden hover:bg-gray-200 dark:hover:bg-gray-700"
            aria-label="Close sidebar"
          >
            <CloseIcon />
          </button>
          <Sidebar
            items={sidebarItems}
            bookTitle={bookTitle}
            bookSlug={bookSlug}
            onNavigate={() => setSidebarOpen(false)}
          />
        </div>
      </aside>

      {/* Content */}
      <div className="flex-1 min-w-0 px-6 py-8 md:px-12 lg:px-16 max-w-4xl mx-auto">
        {children}
      </div>
    </div>
  );
}
