/**
 * Maps HTML route paths to companion markdown URLs (llms.txt v2 convention).
 * Returns null when no markdown export exists for the route.
 */
export function markdownHrefForPathname(pathname: string): string | null {
  const p = pathname.replace(/\/+$/, "") || "/";

  const map: Record<string, string> = {
    "/": "/index.md",
    "/ru": "/ru/index.md",
    "/care": "/care.md",
    "/ru/care": "/ru/care.md",
    "/work-with-me": "/work-with-me.md",
    "/ru/work-with-me": "/ru/work-with-me.md",
    "/selected-work": "/selected-work.md",
    "/ru/selected-work": "/ru/selected-work.md",
    "/resume": "/resume.md",
    "/ru/resume": "/ru/resume.md",
  };

  return map[p] ?? null;
}