import type { CarePageContent } from "../../data/care.en";
import { SITE_ORIGIN } from "./site-origin";

function canonical(path: string): string {
  return `${SITE_ORIGIN}${path}`;
}

/** Plain markdown snapshot of the Production Care landing page. */
export function renderCareMarkdown(content: CarePageContent, htmlPath: string): string {
  const lines: string[] = [
    `# ${content.h1}`,
    "",
    `> ${content.metaDescription}`,
    "",
    `Canonical HTML: ${canonical(htmlPath)}`,
    "",
    content.lead,
    "",
    `## ${content.forWhomTitle}`,
    "",
    ...content.forWhomItems.map((item) => `- ${item}`),
    "",
    `## ${content.checkupTitle}`,
    "",
    content.checkupLead,
    "",
    ...content.checkupTiers.flatMap((tier) => [
      `### ${tier.name} — ${tier.price}`,
      "",
      tier.desc,
      "",
    ]),
    `### ${content.checkupIncludesTitle}`,
    "",
    ...content.checkupIncludes.map((item) => `- ${item}`),
    "",
    content.checkupCreditNote,
    "",
    `## ${content.retainerTitle}`,
    "",
    content.retainerLead,
    "",
    ...content.retainerTiers.flatMap((tier) => [
      `### ${tier.name} — ${tier.price}`,
      "",
      tier.summary,
      "",
      ...tier.bullets.map((b) => `- ${b}`),
      "",
    ]),
    ...content.retainerRules.map((rule) => `- ${rule}`),
    "",
    `## ${content.howTitle}`,
    "",
    ...content.howItems.flatMap((item) => [`### ${item.title}`, "", item.body, ""]),
    `## ${content.reportTitle}`,
    "",
    content.reportLead,
    "",
    `*${content.reportMeta}*`,
    "",
    ...content.reportLines.map((line) => `- ${line}`),
    "",
    `## ${content.stackTitle}`,
    "",
    content.stackBody,
    "",
    content.stackExcluded,
    "",
    `## Contact`,
    "",
    content.ctaLead,
    "",
    `- Telegram: https://t.me/ambivalerii`,
    `- Email: v.tikhomirov.dev+site@gmail.com`,
    "",
    content.ctaPrompt,
    "",
  ];

  return `${lines.join("\n")}\n`;
}