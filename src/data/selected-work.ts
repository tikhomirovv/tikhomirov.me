/**
 * Bilingual case studies for /selected-work (EN) and /ru/selected-work (RU).
 * Synchronized with verified 2026 metrics and proof points.
 */
import type { Lang } from "../i18n/config";

export interface CaseStudy {
  title: string;
  meta: string;
  bullets: string[];
}

export interface SelectedWorkContent {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  cases: CaseStudy[];
  moreTitle: string;
  moreBeforeCare: string;
  moreCareLabel: string;
  moreBetween: string;
  moreWorkLabel: string;
  moreAfter: string;
  moreResumeLabel: string;
}

export const selectedWorkContent: Record<Lang, SelectedWorkContent> = {
  en: {
    metaTitle: "Selected Work | Valerii Tikhomirov",
    metaDescription:
      "Production case studies: MindLog SaaS, PHP 7 to 8.4 migration, Go mobile backend optimization, CRM redesign, and supporting microservices.",
    eyebrow: "Selected work",
    h1: "Production systems, migrations, security, and performance work.",
    lead: "Public-safe examples of systems where reliability, ownership, and careful handling of live data and money mattered most.",
    cases: [
      {
        title: "MindLog",
        meta: "Solo Engineer · Independent SaaS Product · 13,700+ registered users, paying subscribers, multi-year retention",
        bullets: [
          "Operating the entire product solo since 2019: REST API, PostgreSQL, Redis, Vue SPA, Nuxt site, Telegram bot, CI/CD, and Docker/Ansible infrastructure.",
          "Migrated a large Yii2 PHP 7 codebase directly to PHP 8.4 in two days — major dependency upgrades, security advisories closed, all 783 PHPStan level-5 errors resolved to zero, automated test suite added, PHPStan wired into CI, zero post-deploy regressions.",
          "Rewrote the production Telegram bot from scratch on a new library in roughly four days with a clean cutover and improved UX.",
          "Neutralized a multi-week brute-force campaign (thousands of malicious requests/minute at peak) via layered defenses: Nginx edge rate limiting, IP/header heuristics, 2FA, session awareness, and proof-of-work captcha until the attacker stopped.",
          "Executed a controlled nighttime infrastructure and domain migration using Ansible as code, avoiding split writes and preserving live user data.",
          "Built fully automated billing and subscriptions: dedicated payment microservice, idempotent auto-renewal, proportional refunds, plan switching, and automated tax receipts.",
        ],
      },
      {
        title: "Go mobile backend",
        meta: "Primary backend engineer for a meditation / affirmations mobile product (Jupiter Soft)",
        bullets: [
          "Reduced a slow GraphQL-heavy dashboard from 20+ seconds to roughly 1 second using Prometheus/Grafana profiling, Redis caching of the aggregated query, asynchronous parallel content-block assembly, index review, and DB connection-pool tuning.",
          "Owned complex product logic end-to-end: streaks, missed-day recovery, tree-growth state transitions, timezone-aware push scheduling, and gRPC coordination with a separate payments backend.",
          "Resolved Apple payment API migration issues via an intermediary and shipped a reusable Go library for multilingual email templating.",
        ],
      },
      {
        title: "Call-center CRM",
        meta: "Core backend developer · Redesign and PostgreSQL performance work (Jupiter Soft)",
        bullets: [
          "Redesigned a fragile bonus-calculation subsystem around raw-data preservation and safe idempotent recalculation so failed runs could be recovered cleanly.",
          "Moved expensive real-time calculations to batch aggregation and improved slow PostgreSQL reporting pages through indexing, query cleanup, and window functions.",
        ],
      },
      {
        title: "Statistics and push microservices",
        meta: "Parallel ownership of supporting backend services (Jupiter Soft)",
        bullets: [
          "Maintained an event-collection pipeline, an aggregation API service, and a Go push-notification microservice in parallel with CRM responsibilities.",
          "Owned service contracts and maintained both PHP and Go SDKs used by downstream teams.",
        ],
      },
      {
        title: "Earlier ownership background",
        meta: "Poiskvill.ru and earlier backend roles",
        bullets: [
          "Built and evolved a custom booking platform from scratch across server setup, backend, frontend, admin tools, partner portal, and customer checkout.",
          "Worked on internal backend systems, auditing, AML checks, and optimization across earlier product teams.",
        ],
      },
    ],
    moreTitle: "Next step",
    moreBeforeCare: "Need steady support for a live project? See ",
    moreCareLabel: "production care",
    moreBetween: ". Need hands-on development? See ",
    moreWorkLabel: "work with me",
    moreAfter: " or the full ",
    moreResumeLabel: "resume",
  },
  ru: {
    metaTitle: "Кейсы | Валерий Тихомиров",
    metaDescription:
      "Примеры продакшен-работы: MindLog SaaS, миграция PHP 7 → 8.4 за 2 дня, ускорение Go-бэкенда с 20 с до 1 с, редизайн CRM и микросервисы.",
    eyebrow: "Кейсы",
    h1: "Живые продакшен-системы, миграции, безопасность и ускорение.",
    lead: "Реальные примеры проектов, где на первом месте были надёжность, зона ответственности и аккуратная работа с живыми данными и деньгами.",
    cases: [
      {
        title: "MindLog",
        meta: "Solo Engineer · Независимый SaaS-продукт · 13 700+ пользователей, платящие подписчики, многолетнее удержание",
        bullets: [
          "Веду весь продукт в одиночку с 2019 года: REST API, PostgreSQL, Redis, Vue SPA, сайт на Nuxt, Telegram-бот, CI/CD и инфраструктура на Docker/Ansible.",
          "Мигрировал крупную кодовую базу Yii2 с PHP 7 сразу на PHP 8.4 за 2 дня: мажорные обновления зависимостей, закрытие уязвимостей, 783 ошибки PHPStan (level 5) → 0, добавление автотестов, фиксация PHPStan в CI, ноль регрессий на проде.",
          "Переписал продакшен Telegram-бота с нуля на современной библиотеке примерно за 4 дня с чистым переключением без простоя и улучшением UX.",
          "Отбил многонедельный брутфорс (тысячи вредоносных запросов в минуту на пике) многослойной защитой: rate limiting на Nginx, эвристики по IP/заголовкам, 2FA, контроль сессий и proof-of-work капча — пока атака не стала невыгодной.",
          "Провёл контролируемый ночной переезд инфраструктуры и домена через Ansible как код — без потери живых данных и рассинхрона баз.",
          "Собрал полностью автоматический биллинг и подписки: отдельный платёжный микросервис, идемпотентные автопродления, пропорциональные возвраты, смена тарифов и автоматические чеки.",
        ],
      },
      {
        title: "Мобильный бэкенд на Go",
        meta: "Основной бэкенд-разработчик мобильного приложения (Jupiter Soft)",
        bullets: [
          "Ускорил тяжёлый GraphQL-дашборд с 20+ секунд до ~1 секунды: профилирование через Prometheus/Grafana, Redis-кэш агрегированного запроса, асинхронная параллельная сборка блоков, аудит индексов и тюнинг пула соединений БД.",
          "Вёл сложную бизнес-логику целиком: стрики, восстановление пропущенных дней, переходы состояний, пуши с учётом часовых поясов и интеграция с платёжным бэкендом по gRPC.",
          "Разобрал проблемы перехода на новый Apple API подписок через посредника и написал переиспользуемую Go-библиотеку для мультиязычных email-шаблонов.",
        ],
      },
      {
        title: "CRM колл-центра",
        meta: "Ключевой бэкенд-разработчик · Архитектура и PostgreSQL (Jupiter Soft)",
        bullets: [
          "Перепроектировал хрупкую подсистему расчёта бонусов: сырые данные остаются нетронутыми, расчёты идемпотентно пересобираются после любых сбоев.",
          "Перенёс тяжёлые расчёты в пакетную агрегацию и ускорил проблемные страницы отчётов через индексы, чистку запросов и оконные функции PostgreSQL.",
        ],
      },
      {
        title: "Микросервисы статистики и push",
        meta: "Параллельное владение несколькими сервисами (Jupiter Soft)",
        bullets: [
          "Параллельно с CRM поддерживал пайплайн сбора событий, сервис агрегации и Go-микросервис push-уведомлений.",
          "Отвечал за стабильность контрактов и поддерживал PHP- и Go-SDK для соседних сервисов.",
        ],
      },
      {
        title: "Ранний опыт полного цикла",
        meta: "ПоискВилл.Ру и предыдущие продуктовые команды",
        bullets: [
          "С нуля поднял и много лет развивал платформу бронирования: сервер, бэкенд, фронтенд, админка, личные кабинеты партнёров и клиентов с оплатой.",
          "Занимался внутренними сервисами, аудитом, AML-проверками и оптимизацией в продуктовых командах.",
        ],
      },
    ],
    moreTitle: "Куда дальше",
    moreBeforeCare: "Нужно, чтобы проект стабильно работал? Смотрите ",
    moreCareLabel: "поддержку и техосмотр",
    moreBetween: ". Нужна разработка или доработка? Смотрите ",
    moreWorkLabel: "формат разработки",
    moreAfter: " или полное ",
    moreResumeLabel: "резюме",
  },
};
