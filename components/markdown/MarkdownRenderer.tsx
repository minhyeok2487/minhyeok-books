export function MarkdownRenderer({ content }: { content: string }) {
  return (
    <div
      className="prose prose-gray dark:prose-invert max-w-none prose-headings:scroll-mt-20 prose-a:text-blue-600 dark:prose-a:text-blue-400 prose-code:before:content-none prose-code:after:content-none prose-pre:bg-gray-900"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}
