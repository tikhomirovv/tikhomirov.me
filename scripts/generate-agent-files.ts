/**
 * Writes llms.txt and markdown page snapshots into public/ before Astro build.
 * Sources: existing TypeScript data modules + resume MDX (stripped).
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { careEn } from "../src/data/care.en";
import { careRu } from "../src/data/care.ru";
import { selectedWorkContent } from "../src/data/selected-work";
import { workWithMeContent } from "../src/data/work-with-me";
import { mdxFileToAgentMarkdown } from "../src/lib/agent-export/mdx-to-markdown";
import { renderCareMarkdown } from "../src/lib/agent-export/render-care";
import { renderHomeMarkdown } from "../src/lib/agent-export/render-home";
import { renderLlmsTxt } from "../src/lib/agent-export/render-llms-txt";
import { renderSelectedWorkMarkdown } from "../src/lib/agent-export/render-selected-work";
import { renderWorkWithMeMarkdown } from "../src/lib/agent-export/render-work-with-me";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(root, "public");

function writePublic(relPath: string, body: string): void {
  const full = join(publicDir, relPath);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, body, "utf8");
  console.log(`wrote public/${relPath}`);
}

writePublic("llms.txt", renderLlmsTxt());
writePublic("index.md", renderHomeMarkdown("en"));
writePublic("ru/index.md", renderHomeMarkdown("ru"));
writePublic("care.md", renderCareMarkdown(careEn, "/care"));
writePublic("ru/care.md", renderCareMarkdown(careRu, "/ru/care"));
writePublic(
  "work-with-me.md",
  renderWorkWithMeMarkdown(workWithMeContent.en, "/work-with-me"),
);
writePublic(
  "ru/work-with-me.md",
  renderWorkWithMeMarkdown(workWithMeContent.ru, "/ru/work-with-me"),
);
writePublic(
  "selected-work.md",
  renderSelectedWorkMarkdown(selectedWorkContent.en, "/selected-work"),
);
writePublic(
  "ru/selected-work.md",
  renderSelectedWorkMarkdown(selectedWorkContent.ru, "/ru/selected-work"),
);

const resumeEnPath = join(root, "src/content/portfolio/en/resume.mdx");
const resumeRuPath = join(root, "src/content/portfolio/ru/resume.mdx");
writePublic(
  "resume.md",
  mdxFileToAgentMarkdown(resumeEnPath, "https://tikhomirov.dev/resume"),
);
writePublic(
  "ru/resume.md",
  mdxFileToAgentMarkdown(resumeRuPath, "https://tikhomirov.dev/ru/resume"),
);