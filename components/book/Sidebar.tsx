"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { SidebarItem as SidebarItemType } from "@/lib/types";
import { SidebarItemComponent } from "@/components/book/SidebarItem";

export function Sidebar({
  items,
  bookTitle,
  bookSlug,
  onNavigate,
}: {
  items: SidebarItemType[];
  bookTitle: string;
  bookSlug: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <nav className="h-full overflow-y-auto sidebar-scroll bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 py-6 px-4">
      <Link
        href={`/books/${bookSlug}`}
        className="block text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors mb-4 px-2"
        onClick={onNavigate}
      >
        {bookTitle}
      </Link>
      <ul className="space-y-0.5">
        {items.map((item) => (
          <SidebarItemComponent
            key={item.path || item.title}
            item={item}
            bookSlug={bookSlug}
            depth={0}
            currentPath={pathname}
            onNavigate={onNavigate}
          />
        ))}
      </ul>
    </nav>
  );
}
