import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { SearchIndexEntry, BookMeta } from "../lib/types";

const contentDir = path.join(process.cwd(), "content");
const publicDir = path.join(process.cwd(), "public");

function stripMarkdown(md: string): string {
  return md
    // Remove frontmatter (already stripped by gray-matter, but just in case)
    .replace(/^---[\s\S]*?---\n*/m, "")
    // Remove code blocks
    .replace(/```[\s\S]*?```/g, "")
    // Remove inline code
    .replace(/`[^`]+`/g, "")
    // Remove images
    .replace(/!\[.*?\]\(.*?\)/g, "")
    // Remove links but keep text
    .replace(/\[([^\]]+)\]\(.*?\)/g, "$1")
    // Remove headings markers
    .replace(/^#+\s+/gm, "")
    // Remove bold/italic
    .replace(/(\*{1,3}|_{1,3})(.*?)\1/g, "$2")
    // Remove blockquotes
    .replace(/^>\s+/gm, "")
    // Remove horizontal rules
    .replace(/^[-*]{3,}\s*$/gm, "")
    // Remove HTML tags
    .replace(/<[^>]+>/g, "")
    // Collapse whitespace
    .replace(/\n{2,}/g, "\n")
    .trim();
}

function parseSummaryPaths(summaryContent: string): string[] {
  const paths: string[] = [];
  const linkRegex = /\[.*?\]\((.+?)\)/g;
  let match;
  while ((match = linkRegex.exec(summaryContent)) !== null) {
    let p = match[1].trim();
    if (p.startsWith("./")) p = p.slice(2);
    paths.push(p);
  }
  return paths;
}

async function main() {
  const booksJsonPath = path.join(contentDir, "books.json");
  if (!fs.existsSync(booksJsonPath)) {
    console.error("content/books.json not found");
    process.exit(1);
  }

  const booksRegistry = JSON.parse(fs.readFileSync(booksJsonPath, "utf-8"));
  const entries: SearchIndexEntry[] = [];

  for (const bookEntry of booksRegistry.books) {
    const bookDir = path.join(contentDir, bookEntry.slug);
    if (!fs.existsSync(bookDir)) continue;

    // Read book metadata
    const bookJsonPath = path.join(bookDir, "book.json");
    if (!fs.existsSync(bookJsonPath)) continue;
    const book: BookMeta = {
      ...JSON.parse(fs.readFileSync(bookJsonPath, "utf-8")),
      slug: bookEntry.slug,
    };
    // Try to read SUMMARY.md
    const summaryPath = path.join(bookDir, "SUMMARY.md");
    let mdFiles: string[] = [];

    if (fs.existsSync(summaryPath)) {
      const summaryContent = fs.readFileSync(summaryPath, "utf-8");
      mdFiles = parseSummaryPaths(summaryContent);
    }

    // Always include index.md
    if (!mdFiles.includes("index.md")) {
      mdFiles.unshift("index.md");
    }

    for (const mdFile of mdFiles) {
      const filePath = path.join(bookDir, mdFile);
      if (!fs.existsSync(filePath)) continue;

      const raw = fs.readFileSync(filePath, "utf-8");
      const { data, content } = matter(raw);
      const plainText = stripMarkdown(content);
      const pageTitle = data.title || mdFile.replace(/\.md$/, "").replace(/[-_]/g, " ");

      // Derive the page path from the file path (strip .md extension)
      let pagePath = mdFile.replace(/\.md$/, "");
      if (pagePath === "index") pagePath = "";

      entries.push({
        bookSlug: book.slug,
        bookTitle: book.title,
        pageTitle,
        pagePath,
        content: plainText,
      });
    }
  }

  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const outputPath = path.join(publicDir, "search-index.json");
  fs.writeFileSync(outputPath, JSON.stringify(entries, null, 2));
  console.log(`Search index built: ${entries.length} entries -> ${outputPath}`);
}

main().catch((err) => {
  console.error("Error building search index:", err);
  process.exit(1);
});
