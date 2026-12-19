import { readFileSync } from "node:fs";

/**
 * Strips Astro/MDX frontmatter and HTML wrappers from resume MDX for agent-facing exports.
 * Not a full MDX compiler — enough for faithful text extraction.
 */
export function mdxFileToAgentMarkdown(filePath: string, canonicalHtmlPath: string): string {
  let raw = readFileSync(filePath, "utf8");
  raw = raw.replace(/^---[\s\S]*?---\n?/, "");
  raw = raw.replace(/<header[^>]*>[\s\S]*?<\/header>/gi, "");
  raw = raw.replace(/<div[^>]*>/gi, "\n");
  raw = raw.replace(/<\/div>/gi, "\n");
  raw = raw.replace(/<[^>]+>/g, "");
  raw = raw.replace(/\n{3,}/g, "\n\n");
  const body = raw.trim();

  return `Canonical HTML: ${canonicalHtmlPath}\n\n${body}\n`;
}