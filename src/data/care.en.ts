/**
 * English copy and pricing for the Production Care & Support landing page (/care).
 */
export interface CarePageContent {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  forWhomTitle: string;
  forWhomItems: string[];
  checkupTitle: string;
  checkupLead: string;
  checkupTiers: { name: string; price: string; desc: string }[];
  checkupIncludesTitle: string;
  checkupIncludes: string[];
  checkupCreditNote: string;
  retainerTitle: string;
  retainerLead: string;
  retainerTiers: {
    name: string;
    price: string;
    summary: string;
    bullets: string[];
  }[];
  retainerRules: string[];
  howTitle: string;
  howItems: { title: string; body: string }[];
  reportTitle: string;
  reportLead: string;
  reportMeta: string;
  reportLines: string[];
  stackTitle: string;
  stackBody: string;
  stackExcluded: string;
  ctaTitle: string;
  ctaLead: string;
  ctaPrompt: string;
  ctaTelegramLabel: string;
  ctaEmailLabel: string;
}

export const careEn: CarePageContent = {
  metaTitle: "Production Care & Support | Valerii Tikhomirov",
  metaDescription:
    "Fixed-price production checkup and ongoing monthly care plans for live websites, APIs, SaaS apps, and Telegram bots.",
  eyebrow: "Production care",
  h1: "Keep your product running — without scrambling every time something breaks.",
  lead: "I take ownership of the technical health of your live website, web app, API, or bot: backups, monitoring, security updates, bug fixes, and steady maintenance under a predictable monthly plan.",
  forWhomTitle: "Who this is for",
  forWhomItems: [
    "Small businesses with a live website, store, CRM, or bot where downtime directly costs money.",
    "Solo founders and small teams whose previous developer or agency disappeared.",
    "Working MVPs and AI-assisted prototypes that need to become safe and reliable in production.",
  ],
  checkupTitle: "Step 1: Production Checkup (fixed price, 1–2 days)",
  checkupLead:
    "Before any monthly retainer, I run a read-only diagnostic of your repository and server. No surprise hourly bills and no risky edits before we know what is actually broken.",
  checkupTiers: [
    {
      name: "Single service / site / bot",
      price: "$350 fixed",
      desc: "One application or website with its server, database, and deploy flow.",
    },
    {
      name: "Multi-service / complex setup",
      price: "$500 fixed",
      desc: "Multiple services, queues, billing/third-party integrations, or a large database.",
    },
  ],
  checkupIncludesTitle: "What you get",
  checkupIncludes: [
    "Backup and restore verification (checking whether backups actually exist and work).",
    "Server, SSL, disk, error logs, and outdated dependency / security review.",
    "Auth, secrets, cron jobs, and database bottleneck check.",
    "A plain-English written report (red / yellow / green risks) and a fixed quote for any needed cleanup.",
  ],
  checkupCreditNote:
    "100% of the checkup fee is credited toward follow-on cleanup or your first month of a Care Plan if we continue within 30 days. If I see upfront that the project is outside my profile or I can't bring real value, I'll say so immediately and won't charge you — and if the checkup report doesn't deliver a concrete risk list and an actionable plan, I refund 100% of the fee. Fixing broken legacy systems is always quoted and completed separately before a monthly plan starts.",
  retainerTitle: "Step 2: Monthly Care Plans",
  retainerLead:
    "Once your system is healthy, you pay for calm predictability: ongoing monitoring, preventive maintenance, a reserved block of engineering hours, and a clear monthly report.",
  retainerTiers: [
    {
      name: "Essential Care",
      price: "from $400 / month",
      summary: "For stable sites, bots, and apps that rarely change.",
      bullets: [
        "Uptime, error, SSL, disk, and backup verification",
        "Security patches and routine dependency updates",
        "Up to 3 hours/month for bug fixes and small tweaks",
        "Monthly written health report",
      ],
    },
    {
      name: "Active Care",
      price: "from $900 / month",
      summary: "For live products with paying users and regular small updates.",
      bullets: [
        "Everything in Essential Care",
        "Up to 8 hours/month for fixes, improvements, and small changes",
        "Priority response during business hours (UTC+3)",
        "Performance checks and ongoing tech-debt prevention",
      ],
    },
  ],
  retainerRules: [
    "Unused hours do not accumulate indefinitely — you are paying for reserved capacity and peace of mind.",
    "Major new features or redesigns are not bundled into the retainer; they are quoted separately and prioritized for Care Plan clients.",
    "Default response is asynchronous during business hours (Mon–Fri, UTC+3). 24/7 critical-outage coverage is available as a separate paid option.",
  ],
  howTitle: "How we work together",
  howItems: [
    {
      title: "Fits your existing setup",
      body: "I connect to your current infrastructure and tools (Slack, Linear, Jira, GitLab, Telegram). If monitoring, alerts, or verified backups are missing, I set up a clean baseline quickly.",
    },
    {
      title: "No lock-in (RUNBOOK.md + clean onboarding)",
      body: "Dedicated SSH keys, password-manager hygiene, a full backup before any change, and a living RUNBOOK.md inside your repo documenting servers, deploys, and recovery steps.",
    },
    {
      title: "Calm async communication",
      body: "Minimal meetings. Clear written updates, predictable boundaries, and direct access to a senior engineer with 16+ years of production experience.",
    },
  ],
  reportTitle: "What you see every month",
  reportLead:
    "Even when nothing breaks, you see exactly what was checked and maintained. Example format based on a real production SaaS:",
  reportMeta: "Sample monthly health note · Production SaaS",
  reportLines: [
    "Uptime: 99.98% (0 user-facing incidents).",
    "Backups: 30/30 daily DB + media backups completed; test restore verified on staging.",
    "Security & updates: 4 dependency security patches applied; SSL auto-renewal confirmed.",
    "Resources: rotated 14 GB of old logs — disk usage dropped to 38%, no server upgrade needed.",
    "Capacity used: 1.5 of 3 included hours (fixed webhook retry edge case + updated cron alert).",
  ],
  stackTitle: "Core stack I support",
  stackBody:
    "PHP, Go, Node.js, TypeScript, PostgreSQL, MySQL, Redis, Linux/VPS, Docker, Ansible, Nginx, GitLab CI, Telegram bots, and billing integrations — plus the UI side (admin panels, sites, API wiring) when a task needs to be shipped end-to-end.",
  stackExcluded:
    "Not a fit: 1C-Bitrix, projects without server/repo access, or gray-area niches.",
  ctaTitle: "Start with a short message",
  ctaLead:
    "No lengthy intake forms. Send a quick note with three lines: what the project does, what stack it runs on, and what currently worries you.",
  ctaPrompt: "Async-first · Remote (UTC+3) · Direct reply within one business day.",
  ctaTelegramLabel: "Message on Telegram",
  ctaEmailLabel: "Send an email",
};
