# Анализ покрытия экранов SkillsTrainer

## Сводка

| Метрика | Значение |
|---|---|
| Бизнес-маршрутов в SPA | 158 |
| Посещено с скриншотами | 27 |
| API-эндпоинтов всего | 188+ |
| Захвачено реальных ответов | 90 |
| Скриншотов | 96 |
| Эндпоинты 403 (нужен admin) | 13+ |

## ✅ ПОКРЫТЫ (27 экранов)

| Экран | API | Скриншот |
|---|---|---|
| login | ✅ auth/login | ✅ |
| dashboard-manager | ✅ | ✅ |
| dashboard-player | ✅ | ✅ |
| games (список) | ✅ games/my | ✅ |
| games-my | ✅ | ✅ |
| games-detail (2 игры) | ✅ games/:id | ✅ |
| games-play (голосовой агент) | ✅ voice-agent/* | ✅ 67 скриншотов |
| quizzes (список) | ✅ | ✅ |
| scenarios (список) | ✅ scenarios/all | ✅ |
| competencies | ✅ competencies/all | ✅ |
| analytics | ✅ analytics/* | ✅ |
| progress | ✅ statistics/* | ✅ |
| users (список) | ✅ users | ✅ |
| organization | ✅ organizations/get-meta | ✅ |
| account-settings | ✅ account/ | ✅ |
| administration (главная) | ⚠️ только главная | ✅ |
| faq | ✅ faq/ | ✅ |
| library | ✅ library/* | ✅ |
| tours | ✅ tours/all | ✅ |

## ❌ НЕ ПОКРЫТЫ — по категориям

### 1. Auth-флоу (11 экранов) — ПРИОРИТЕТ ВЫСОКИЙ
*Доступны без авторизации, можно захватить сразу.*

| Экран | Путь | Что нужно |
|---|---|---|
| register | /register | Скриншот + API auth/register |
| register-multi-steps | /register | Вариант регистрации |
| forgot-password | /forgot-password | Скриншот + API auth/forgot-password |
| password-reset | /password-reset/:token | Скриншот + API auth/new-password |
| verify-email | /verify-email | Скриншот |
| verify-done | /verify-done | Скриншот |
| two-factor-challenge | /two-factor-challenge | Скриншот + API auth/two-factor/verify |
| verify-login | /verify-login | Скриншот |
| login-v1 / login-v2 | варианты | Скриншот (разные layout) |
| not-authorized | /not-authorized | Скриншот |
| under-maintenance | /under-maintenance | Скриншот |

### 2. Administration — подэкраны (15) — ПРИОРИТЕТ ВЫСОКИЙ
*Нужен аккаунт с ролью admin (текущий — manager+player, получает 403).*

| Экран | API (403) | Что нужно |
|---|---|---|
| administration-ai-assistants | /api/ai-assistants | admin-аккаунт |
| administration-ai-connectors | /api/ai-connectors | admin-аккаунт |
| administration-ai-prompts | /api/ai-prompts/search | admin-аккаунт |
| administration-api-tokens | /api/api-tokens | admin-аккаунт |
| administration-audit-logs | /api/audit-logs | admin-акканет |
| administration-email-stop-list | /api/email-stop-list | admin-аккаунт |
| administration-feature-flags | /api/admin/feature-flags | admin-аккаунт |
| administration-games | /api/games (управление) | admin-аккаунт |
| administration-loop-avatars | /api/loop-avatars | admin-аккаунт |
| administration-maintenance | /api/maintenance/status | admin-аккаунт |
| administration-org-activity | /api/admin/org-activity | admin-аккаунт |
| administration-organizations | /api/organizations/ | admin-аккаунт |
| administration-organization-subscriptions | /api/subscription/plans | admin-аккаунт |
| administration-realtime-avatars | /api/realtime-avatars | admin-аккаунт |
| administration-tts-voices | /api/tts-voices | admin-аккаунт |

### 3. Games — подэкраны (14) — ПРИОРИТЕТ СРЕДНИЙ
*Нужны конкретные ID игр/сценариев и навигация по подстраницам.*

| Экран | Путь | Что нужно |
|---|---|---|
| games-championship | /games/championship | Навигация + API tours/championship |
| games-competencies-list | /games/competencies | Навигация |
| games-competencies-rubrics | /games/competencies/rubrics | Навигация |
| games-competencies-skills | /games/competencies/skills | Навигация |
| games-courses | /games/courses | Навигация |
| games-expert | /games/expert | Навигация (роль expert) |
| games-observer | /games/observer | Навигация (роль observer) |
| games-knowledge-base | /games/knowledge-base | Навигация + API |
| games-library | /games/library | Навигация + API games/library |
| games-library-id | /games/library/:id | ID материала |
| games-library-manage | /games/library/manage | Навигация |
| games-scenarios-list | /games/scenarios | Навигация + API |
| games-scenarios-id | /games/scenarios/:id | ID сценария |
| games-session-id | /games/session/:id | ID сессии |
| games-tours | /games/tours | Навигация + API tours |
| games-ai-reports | /games/ai-reports | Навигация + API |
| games-ai-study-chat | /games/ai-study-chat | Навигация + API |
| game-result-swap | /games/:id/result-swap | ID игры |

### 4. Quiz — подэкраны (6) — ПРИОРИТЕТ СРЕДНИЙ
*Нужны ID тестов и попыток.*

| Экран | Путь | Что нужно |
|---|---|---|
| quiz-id / quizzes-id | /quizzes/:id | ID теста |
| quizzes-id-edit | /quizzes/:id/edit | ID теста |
| quizzes-id-draft | /quizzes/:id/draft | ID теста |
| quizzes-id-attempts | /quizzes/:id/attempts/:aid | ID теста + ID попытки |
| quiz-id-review-attempt | /quiz/:id/review/:aid | ID теста + ID попытки |
| quiz-offline | /quiz/offline | Навигация |

### 5. Programs (4) — ПРИОРИТЕТ СРЕДНИЙ
*Нужны ID программ.*

| Экран | Путь | Что нужно |
|---|---|---|
| programs | /programs | Навигация + API programs/my |
| programs-id | /programs/:id | ID программы |
| programs-id-edit | /programs/:id/edit | ID программы |
| program-id-steps | /program/:id/steps/:sid | ID программы + ID шага |

### 6. AI-фичи (5) — ПРИОРИТЕТ СРЕДНИЙ
| Экран | API | Что нужно |
|---|---|---|
| ai-assistants | /api/ai-assistants | Навигация |
| ai-connectors | /api/ai-connectors | admin-аккаунт (403) |
| ai-prompts | /api/ai-prompts/search | admin-аккаунт (403) |
| ai-reports | /api/ai-reports/dictionary | Навигация |
| ai-study-chat | /api/ai-chat/* | Навигация |

### 7. Front-pages (8) — ПРИОРИТЕТ НИЗКИЙ
*Публичные страницы, доступны без авторизации.*

| Экран | Путь | Что нужно |
|---|---|---|
| front-pages-landing | /front-pages/landing-page | Скриншот |
| front-pages-pricing | /front-pages/pricing | Скриншот |
| front-pages-checkout | /front-pages/checkout | Скриншот |
| front-pages-payment | /front-pages/payment | Скриншот |
| front-pages-help-center | /front-pages/help-center | Скриншот |
| front-pages-help-article | /front-pages/help-center/:title | Скриншот |

### 8. External-launch (4) — ПРИОРИТЕТ НИЗКИЙ
*Нужен admin-аккаунт (403).*

| Экран | API | Что нужно |
|---|---|---|
| external-launch-connections | /api/external-launch/connections | admin-аккаунт |
| external-launch-publications | /api/external-launch/publications | admin-аккаунт |
| external-launch-journal | /api/external-launch/journal/events | admin-аккаунт |
| external-review-launch | /external-review | Навигация |

### 9. Reports (3) — ПРИОРИТЕТ СРЕДНИЙ
| Экран | Путь | Что нужно |
|---|---|---|
| reports-analytics-competencies | /reports/analytics/competencies | Навигация |
| reports-analytics-tours | /reports/analytics/tours | Навигация |
| reports-ranking | /reports/ranking | Навигация |

### 10. User management (5) — ПРИОРИТЕТ СРЕДНИЙ
| Экран | Путь | Что нужно |
|---|---|---|
| users-list | /users/list | Навигация |
| users-view-id | /users/:id | ID пользователя |
| users-chat | /users/chat | Навигация |
| users-departments | /users/departments | Навигация |
| users-positions | /users/positions | Навигация |
| users-custom-fields | /users/custom-fields | Навигация |

### 11. Прочее (8) — ПРИОРИТЕТ НИЗКИЙ
| Экран | Что нужно |
|---|---|
| access-control | Навигация |
| recruiting, recruiting-id | admin-аккаунт (403) |
| organization-settings | Навигация |
| organization-subscriptions | admin-аккаунт (403) |
| subscription, subscription-plans | admin-аккаунт (403) |
| knowledge-base | Навигация |
| departments | Навигация |

## ПЛАН ПОКРЫТИЯ

### Фаза 1 — Auth + Public (можно сейчас, без аккаунтов) — ~15 экранов
1. Playwright: посетить /register, /forgot-password, /verify-email, /verify-done, /not-authorized, /under-maintenance
2. Скриншоты + захват API
3. Front-pages: /front-pages/landing-page, /pricing, /checkout, /payment, /help-center

### Фаза 2 — Подэкраны manager (под текущим аккаунтом) — ~30 экранов
1. Games: /games/championship, /games/competencies, /games/knowledge-base, /games/library, /games/scenarios, /games/tours
2. Quiz: /quizzes/:id (по реальным ID), /quizzes/:id/edit, /quizzes/:id/draft
3. Programs: /programs, /programs/:id
4. Reports: /reports/analytics/competencies, /reports/ranking
5. Users: /users/:id, /users/departments, /users/positions
6. AI: /ai-assistants, /ai-reports, /ai-study-chat
7. Scenarios: /scenarios/:id (детали)

### Фаза 3 — Admin-экраны (нужен admin-аккаунт) — ~20 экранов
1. Запросить у пользователя аккаунт с ролью admin
2. Administration: все 15 подэкранов
3. External-launch: 4 экрана
4. Recruiting, subscription-plans, organizations

### Фаза 4 — Expert/Observer (нужны аккаунты этих ролей) — ~3 экрана
1. games-expert — нужен аккаунт эксперта
2. games-observer — нужен аккаунт наблюдателя
3. dashboards-expert, dashboards-head

## ИТОГО НЕ ПОКРЫТО: ~95 экранов из 158
- 15 можно покрыть сейчас (public/auth)
- 30 под текущим аккаунтом manager
- 20 требуют admin-аккаунт
- 3 требуют expert/observer аккаунты
- ~27 уже покрыты
