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
      "Contract and project-based full-stack engineering: backend systems, APIs, migrations, performance, and end-to-end delivery including the UI side.",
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
        title: "End-to-end UI delivery when needed",
        body: "Backend and production come first, but I comfortably handle the interface side too — admin panels, sites, and API integration — so features ship end-to-end without waiting on a separate frontend handoff (no from-scratch visual design).",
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
      "AI-augmented workflow, zero vibe-coding: agents accelerate research and mechanical implementation, while architecture, every diff, tests/CI gates, and production safety stay strictly human-owned (e.g., migrating a legacy Yii2 app from PHP 7 to 8.4 with 783 → 0 PHPStan errors in two days).",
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
      "Проектная и контрактная full-stack разработка: бэкенд, API, биллинг, миграции, оптимизация и доведение задач до прода целиком, включая интерфейсную часть.",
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
        title: "Интерфейсная часть — чтобы довести задачу целиком",
        body: "Основной фокус — бэкенд и продакшен, но при необходимости спокойно закрываю и интерфейсную часть (админки, сайты, интеграция с API), чтобы довести задачу до прода без поиска отдельного фронтендера (без дизайна с нуля).",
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
      "Современный агентный workflow без вайб-кода: агенты ускоряют исследование и рутину, а архитектура, каждый дифф, тесты/CI и ответственность за прод остаются на мне (пример: миграция Yii2 PHP 7 → 8.4 с 783 → 0 ошибок PHPStan за 2 дня).",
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
