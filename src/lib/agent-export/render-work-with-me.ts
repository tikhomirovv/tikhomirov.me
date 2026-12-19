import type { WorkWithMeContent } from "../../data/work-with-me";
import { SITE_ORIGIN } from "./site-origin";

function canonical(path: string): string {
  return `${SITE_ORIGIN}${path}`;
}

export function renderWorkWithMeMarkdown(content: WorkWithMeContent, htmlPath: string): string {
  const lines: string[] = [
    `# ${content.h1}`,
    "",
    `> ${content.metaDescription}`,
    "",
    `Canonical HTML: ${canonical(htmlPath)}`,
    "",
    content.lead,
    "",
    `## ${content.helpTitle}`,
    "",
    ...content.helpItems.flatMap((item) => [`### ${item.title}`, "", item.body, ""]),
    `## ${content.bestFitTitle}`,
    "",
    ...content.bestFitItems.map((item) => `- ${item}`),
    "",
    `## ${content.howTitle}`,
    "",
    ...content.howItems.map((item) => `- ${item}`),
    "",
    `## ${content.engagementTitle}`,
    "",
    ...content.engagementItems.flatMap((item) => [`### ${item.title}`, "", item.body, ""]),
    `## ${content.notFitTitle}`,
    "",
    ...content.notFitItems.map((item) => `- ${item}`),
    "",
    `## Contact`,
    "",
    content.ctaLead,
    "",
    `- Telegram: https://t.me/ambivalerii`,
    `- Email: v.tikhomirov.dev+site@gmail.com`,
    "",
  ];

  return `${lines.join("\n")}\n`;
}