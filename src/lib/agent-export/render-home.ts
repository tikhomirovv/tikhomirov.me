import { SITE_ORIGIN } from "./site-origin";

export interface HomeAgentSummary {
  title: string;
  description: string;
  intro: string;
  doors: { title: string; body: string; path: string }[];
  proofs: { title: string; body: string }[];
}

const homeEn: HomeAgentSummary = {
  title: "Valerii Tikhomirov | Backend-Focused Senior Full-Stack Engineer",
  description:
    "Production care retainers, fixed-price checkups, and contract product engineering. Async-first, UTC+3.",
  intro:
    "16+ years building and running web applications, APIs, microservices, and production infrastructure. Since 2019 operating MindLog solo — 13,700+ registered users, paying subscribers, automated billing, and multi-layer security. AI-augmented workflow with human-owned architecture, diffs, CI gates, and production safety.",
  doors: [
    {
      title: "Keep your product running",
      body: "Fixed-price production checkup, cleanup, and predictable monthly care plans for live sites, APIs, SaaS apps, and bots.",
      path: "/care",
    },
    {
      title: "Build, improve, or fix",
      body: "Contract engineering: backend systems, APIs, billing, migrations, PostgreSQL optimization, bots — UI side when needed to ship end-to-end.",
      path: "/work-with-me",
    },
  ],
  proofs: [
    {
      title: "MindLog — independent SaaS since 2019",
      body: "13,700+ users, paying subscribers, automated billing, brute-force defense, Ansible migration.",
    },
    {
      title: "PHP 7 → 8.4 in two days",
      body: "783 PHPStan errors → 0, tests + CI, zero regressions.",
    },
    {
      title: "Go dashboard 20+ s → ~1 s",
      body: "Redis cache, parallel assembly, index review, DB pool tuning.",
    },
  ],
};

const homeRu: HomeAgentSummary = {
  title: "Валерий Тихомиров | Senior Full-Stack инженер",
  description:
    "Поддержка и надёжность продакшена по подписке, техосмотр и проектная разработка. Async-first, UTC+3.",
  intro:
    "16+ лет в веб-разработке и эксплуатации продакшена. С 2019 года веду MindLog solo — 13 700+ пользователей, платящие подписчики, автоматический биллинг и многослойная безопасность. AI ускоряет рутину; архитектура, диффы, CI и прод остаются под человеческим контролем.",
  doors: [
    {
      title: "Чтобы проект стабильно работал",
      body: "Техосмотр продакшена, наведение порядка и ежемесячная поддержка сайтов, API, SaaS и ботов.",
      path: "/ru/care",
    },
    {
      title: "Разработка, доработка, починка",
      body: "Контрактные задачи: бэкенд, API, биллинг, миграции, ускорение БД, боты; интерфейсная часть при необходимости.",
      path: "/ru/work-with-me",
    },
  ],
  proofs: homeEn.proofs.map((_p, i) =>
    i === 0
      ? {
          title: "MindLog — SaaS с 2019",
          body: "13 700+ пользователей, биллинг, защита от брутфорса, переезд через Ansible.",
        }
      : i === 1
        ? {
            title: "PHP 7 → 8.4 за 2 дня",
            body: "783 → 0 PHPStan, тесты и CI, ноль регрессий.",
          }
        : {
            title: "Go: 20+ с → ~1 с",
            body: "Redis, параллельная сборка, индексы, пул БД.",
          },
  ),
};

export function renderHomeMarkdown(lang: "en" | "ru"): string {
  const h = lang === "ru" ? homeRu : homeEn;
  const htmlPath = lang === "ru" ? "/ru" : "/";

  const lines: string[] = [
    `# ${h.title}`,
    "",
    `> ${h.description}`,
    "",
    `Canonical HTML: ${SITE_ORIGIN}${htmlPath}`,
    "",
    h.intro,
    "",
    "## Services",
    "",
    ...h.doors.flatMap((d) => [
      `### ${d.title}`,
      "",
      d.body,
      "",
      `More: ${SITE_ORIGIN}${d.path}`,
      "",
    ]),
    "## Proof points",
    "",
    ...h.proofs.flatMap((p) => [`### ${p.title}`, "", p.body, ""]),
    "## Links",
    "",
    `- Selected work: ${SITE_ORIGIN}${lang === "ru" ? "/ru/selected-work" : "/selected-work"}`,
    `- Resume: ${SITE_ORIGIN}${lang === "ru" ? "/ru/resume" : "/resume"}`,
    `- Telegram: https://t.me/ambivalerii`,
    `- Email: v.tikhomirov.dev+site@gmail.com`,
    "",
  ];

  return `${lines.join("\n")}\n`;
}