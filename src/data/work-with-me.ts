/**
 * Bilingual copy for the Contract & Project Development page (/work-with-me and /ru/work-with-me).
 */
import type { Lang } from "../i18n/config";

export interface WorkWithMeContent {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  helpTitle: string;
  helpItems: { title: string; body: string }[];
  bestFitTitle: string;
  bestFitItems: string[];
  howTitle: string;
  howItems: string[];
  engagementTitle: string;
  engagementItems: { title: string; body: string }[];
  notFitTitle: string;
  notFitItems: string[];
  ctaTitle: string;
  ctaLead: string;
  ctaTelegramLabel: string;
  ctaEmailLabel: string;
}

export const workWithMeContent: Record<Lang, WorkWithMeContent> = {
  en: {
    metaTitle: "Work With Me | Valerii Tikhomirov",
    metaDescription:
      "Contract and project-based full-stack engineering: backend systems, APIs, migrations, performance, and Vue/React/Astro frontend implementation.",
    eyebrow: "Development & contracts",
    h1: "Build, improve, or fix — backend-heavy product work and reliable full-stack delivery.",
    lead: "I work best when I can take ownership of an important product area, understand the real constraints, and ship cleanly without constant supervision.",
    helpTitle: "What I help with",
    helpItems: [
      {
        title: "Critical backend systems",
        body: "APIs, business logic, internal services, integrations, Telegram bots, and product-critical workflows.",
      },
      {
        title: "Money, risk, and correctness",
        body: "Billing, subscriptions, recalculation logic, production security, user data, and live systems that need care.",
      },
      {
        title: "Modernization and performance",
        body: "Legacy migrations (e.g., PHP 7 → 8.4), PostgreSQL optimization, caching, and safer architecture around fragile areas.",
      },
      {
        title: "Frontend implementation (Vue, React, Astro)",
        body: "Websites, SPAs, admin panels, and UI wiring from an existing design or component system — focused on working software, not from-scratch visual design.",
      },
    ],
    bestFitTitle: "Best-fit projects",
    bestFitItems: [
      "SaaS products, web apps, and internal tools with meaningful backend complexity.",
      "Existing systems that need stabilization, migration, or deeper senior ownership.",
      "Product areas involving payments, subscriptions, security, or long-running workflows.",
      "Teams that want pragmatic engineering judgment rather than heavy process overhead.",
    ],
    howTitle: "How I work",
    howItems: [
      "Understand the real problem first, not just the requested patch.",
      "Work independently in asynchronous remote collaboration (UTC+3).",
      "Deliberate operator of AI agents across research, architecture, and implementation — review, engineering judgment, and production responsibility stay human.",
      "Careful with live systems, user data, and money-related logic.",
    ],
    engagementTitle: "Preferred engagement model",
    engagementItems: [
      {
        title: "Remote & async-first",
        body: "Written communication in Slack, Linear, GitLab, GitHub, or Telegram with minimal meetings.",
      },
      {
        title: "Project-based or contract",
        body: "Focused scope with clear outcomes, ownership, and practical milestones.",
      },
      {
        title: "Part-time friendly",
        body: "Ongoing part-time product work fits well when built around trust and delivery.",
      },
    ],
    notFitTitle: "Probably not the best fit",
    notFitItems: [
      "Full-time office-style roles centered around availability rather than outcomes.",
      "Visual UI/UX design from scratch (I implement ready designs cleanly, I am not a designer).",
      "Task-factory coding with heavy micromanagement and no ownership.",
    ],
    ctaTitle: "Next step",
    ctaLead:
      "Send a short note in three lines: what the product is, what needs to be built or fixed, and your expected format.",
    ctaTelegramLabel: "Message on Telegram",
    ctaEmailLabel: "Send an email",
  },
  ru: {
    metaTitle: "Разработка и доработки | Валерий Тихомиров",
    metaDescription:
      "Проектная и контрактная full-stack разработка: бэкенд, API, биллинг, миграции, оптимизация и фронтенд на Vue, React, Astro по готовому дизайну.",
    eyebrow: "Разработка и контракты",
    h1: "Разработка, доработка, починка — бэкенд, инфраструктура и надёжный full-stack.",
    lead: "Лучше всего работаю там, где можно взять ответственность за важную часть продукта, разобраться в реальной задаче и спокойно довести её до продакшена без микроменеджмента.",
    helpTitle: "С чем помогаю",
    helpItems: [
      {
        title: "Критичный бэкенд и API",
        body: "Бизнес-логика, REST/GraphQL API, внутренние сервисы, интеграции, Telegram-боты и сложные рабочие процессы.",
      },
      {
        title: "Деньги, безопасность и надёжность",
        body: "Биллинг, подписки, пересчёты, защита продакшена, бережная работа с живыми данными пользователей.",
      },
      {
        title: "Модернизация и ускорение",
        body: "Миграции легаси (например, PHP 7 → 8.4), оптимизация PostgreSQL, кэширование и приведение хрупких модулей в порядок.",
      },
      {
        title: "Фронтенд (Vue, React, Astro)",
        body: "Сайты, SPA, админки и вёрстка по готовому дизайну или дизайн-системе — отвечаю за работоспособность, не придумываю визуал с нуля.",
      },
    ],
    bestFitTitle: "Какие задачи подходят лучше всего",
    bestFitItems: [
      "SaaS-продукты, веб-сервисы и внутренние инструменты со сложной бизнес-логикой.",
      "Работающие проекты, которым нужна стабилизация, миграция или сильный инженер в зону ответственности.",
      "Участки с платежами, подписками, правами доступа и высокой ценой ошибки.",
      "Команды и фаундеры, которым важен результат, а не количество созвонов.",
    ],
    howTitle: "Как я работаю",
    howItems: [
      "Сначала разбираюсь в корне проблемы, а не просто леплю быстрый костыль.",
      "Работаю удалённо и преимущественно асинхронно (МСК / UTC+3).",
      "Использую AI-агентов в Cursor на всём цикле (исследование, архитектура, реализация), но ревью, решения и ответственность за прод всегда остаются на мне.",
      "Аккуратен с живыми базами, релизами и деньгами пользователей.",
    ],
    engagementTitle: "Удобный формат сотрудничества",
    engagementItems: [
      {
        title: "Удалённо и асинхронно",
        body: "Переписка и задачи в Telegram, Slack, Jira, Linear или GitLab без лишних митингов.",
      },
      {
        title: "Проекты и контракты",
        body: "Понятный объём, внятные этапы и оплата за результат.",
      },
      {
        title: "Part-time участие",
        body: "Постоянное частичное участие в развитии продукта на базе доверия и зоны ответственности.",
      },
    ],
    notFitTitle: "Скорее всего, не сработаемся",
    notFitItems: [
      "Классический фулл-тайм «сидеть онлайн 5/2 ради присутствия».",
      "Дизайн интерфейсов с нуля (вёрстка и логика по готовому макету — да, придумывать визуал — нет).",
      "Конвейер мелких правок под жёстким микроменеджментом.",
    ],
    ctaTitle: "Следующий шаг",
    ctaLead:
      "Напишите в 3 строчках: что за продукт, что нужно сделать или починить и какой формат работы вы рассматриваете.",
    ctaTelegramLabel: "Написать в Telegram",
    ctaEmailLabel: "Написать на почту",
  },
};
