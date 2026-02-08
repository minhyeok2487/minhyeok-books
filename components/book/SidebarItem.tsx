"use client";

import { useState } from "react";
import Link from "next/link";
import type { SidebarItem } from "@/lib/types";

function ChevronIcon({ expanded }: { expanded: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`transition-transform duration-150 ${expanded ? "rotate-90" : ""}`}
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

export function SidebarItemComponent({
  item,
  bookSlug,
  depth,
  currentPath,
  onNavigate,
}: {
  item: SidebarItem;
  bookSlug: string;
  depth: number;
  currentPath: string;
  onNavigate?: () => void;
}) {
  const hasChildren = item.children && item.children.length > 0;
  const href = item.path
    ? `/books/${bookSlug}/${item.path}`
    : `/books/${bookSlug}`;
  const isActive = currentPath === href;
  const isParentOfActive = currentPath.startsWith(href + "/");
  const [expanded, setExpanded] = useState(isActive || isParentOfActive);

  return (
    <li>
      <div
        className="flex items-center"
        style={{ paddingLeft: `${depth * 12}px` }}
      >
        {hasChildren && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-400 dark:text-gray-500 flex-shrink-0"
            aria-label={expanded ? "Collapse" : "Expand"}
          >
            <ChevronIcon expanded={expanded} />
          </button>
        )}
        <Link
          href={href}
          onClick={onNavigate}
          className={`flex-1 block px-2 py-1.5 text-sm rounded transition-colors ${
            !hasChildren ? "ml-6" : ""
          } ${
            isActive
              ? "bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-medium"
              : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
          }`}
        >
          {item.title}
        </Link>
      </div>
      {hasChildren && expanded && (
        <ul className="mt-0.5 space-y-0.5">
          {item.children!.map((child) => (
            <SidebarItemComponent
              key={child.path || child.title}
              item={child}
              bookSlug={bookSlug}
              depth={depth + 1}
              currentPath={currentPath}
              onNavigate={onNavigate}
            />
          ))}
        </ul>
      )}
    </li>
  );
}
