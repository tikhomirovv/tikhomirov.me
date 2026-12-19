import type { SelectedWorkContent } from "../../data/selected-work";
import { SITE_ORIGIN } from "./site-origin";

function canonical(path: string): string {
  return `${SITE_ORIGIN}${path}`;
}

export function renderSelectedWorkMarkdown(content: SelectedWorkContent, htmlPath: string): string {
  const lines: string[] = [
    `# ${content.h1}`,
    "",
    `> ${content.metaDescription}`,
    "",
    `Canonical HTML: ${canonical(htmlPath)}`,
    "",
    content.lead,
    "",
    ...content.cases.flatMap((c) => [
      `## ${c.title}`,
      "",
      `*${c.meta}*`,
      "",
      ...c.bullets.map((b) => `- ${b}`),
      "",
    ]),
    `## ${content.moreTitle}`,
    "",
    `${content.moreBeforeCare} [Production Care](${canonical(htmlPath.startsWith("/ru") ? "/ru/care" : "/care")}), ${content.moreBetween} [contract work](${canonical(htmlPath.startsWith("/ru") ? "/ru/work-with-me" : "/work-with-me")}), ${content.moreAfter} [resume](${canonical(htmlPath.startsWith("/ru") ? "/ru/resume" : "/resume")}).`,
    "",
  ];

  return `${lines.join("\n")}\n`;
}