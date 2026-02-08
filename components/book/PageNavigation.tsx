import Link from "next/link";

function ArrowLeftIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export function PageNavigation({
  prev,
  next,
  bookSlug,
}: {
  prev: { title: string; path: string } | null;
  next: { title: string; path: string } | null;
  bookSlug: string;
}) {
  if (!prev && !next) return null;

  return (
    <nav className="flex justify-between items-center mt-16 pt-8 border-t border-gray-200 dark:border-gray-800">
      {prev ? (
        <Link
          href={prev.path ? `/books/${bookSlug}/${prev.path}` : `/books/${bookSlug}`}
          className="group flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
        >
          <ArrowLeftIcon />
          <div>
            <div className="text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500">Previous</div>
            <div className="font-medium group-hover:underline">{prev.title}</div>
          </div>
        </Link>
      ) : (
        <div />
      )}
      {next ? (
        <Link
          href={next.path ? `/books/${bookSlug}/${next.path}` : `/books/${bookSlug}`}
          className="group flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors text-right"
        >
          <div>
            <div className="text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500">Next</div>
            <div className="font-medium group-hover:underline">{next.title}</div>
          </div>
          <ArrowRightIcon />
        </Link>
      ) : (
        <div />
      )}
    </nav>
  );
}
