import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypePrettyCode from 'rehype-pretty-code';
import rehypeStringify from 'rehype-stringify';
import matter from 'gray-matter';
import type { Root, Element, Text } from 'hast';
import type { Plugin } from 'unified';
import type { TocItem } from './types';

function extractText(node: Element): string {
  let text = '';
  for (const child of node.children) {
    if (child.type === 'text') {
      text += (child as Text).value;
    } else if (child.type === 'element') {
      text += extractText(child as Element);
    }
  }
  return text;
}

const rehypeExtractHeadings: Plugin<[{ headings: TocItem[] }], Root> = (
  options
) => {
  return (tree: Root) => {
    for (const node of tree.children) {
      if (node.type === 'element') {
        const el = node as Element;
        if (el.tagName === 'h2' || el.tagName === 'h3') {
          const id = (el.properties?.id as string) || '';
          const text = extractText(el);
          const level = el.tagName === 'h2' ? 2 : 3;
          if (id && text) {
            options.headings.push({ id, text, level });
          }
        }
      }
    }
  };
};

export async function processMarkdown(
  raw: string
): Promise<{ content: string; headings: TocItem[] }> {
  const { content: markdownContent } = matter(raw);
  const headings: TocItem[] = [];

  const result = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeAutolinkHeadings, { behavior: 'wrap' })
    .use(rehypeExtractHeadings, { headings })
    .use(rehypePrettyCode, { theme: 'github-dark' })
    .use(rehypeStringify)
    .process(markdownContent);

  return {
    content: String(result),
    headings,
  };
}
