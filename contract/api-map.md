# Контракт API

Полный перечень эндпоинтов, извлечённых из сборки интерфейса оригинала.

## Аутентификация (Laravel Sanctum, cookie-сессии)

| Метод | Путь | Описание |
|---|---|---|
| GET | `/sanctum/csrf-cookie` | CSRF-токен (cookie `XSRF-TOKEN`) |
| GET | `/api/user` | Текущий пользователь |
| POST | `/api/auth/login` | Вход `{email, password, remember}` → пользователь или `{two_factor, method}` |
| POST | `/api/auth/logout` | Выход |
| POST | `/api/auth/register` | Регистрация (закрыта) |
| POST | `/api/auth/forgot-password` | Запрос сброса пароля |
| POST | `/api/auth/new-password` | Сброс пароля |
| POST | `/api/auth/two-factor/verify` | Подтверждение 2FA |
| POST | `/api/auth/two-factor/resend` | Повторная отправка кода |
| POST | `/api/auth/email/verification-notification` | Отправка ссылки подтверждения email |
| GET | `/api/auth/get-timezone-list` | Список часовых поясов |

## Аккаунт

| Метод | Путь |
|---|---|
| GET | `/api/account` |
| POST | `/api/account/change-password` |
| POST | `/api/account/avatar` |
| POST | `/api/account/language` |
| GET | `/api/account/two-factor` |
| GET | `/api/account/authenticators` |
| GET | `/api/account/authenticators/recovery-codes` |

## Пользователи

| Метод | Путь |
|---|---|
| GET | `/api/users` |
| GET | `/api/users/search-users/expert/all` |
| GET | `/api/users/my-subordinates` |
| GET | `/api/users/role-counts` |
| GET | `/api/users/activity` |
| GET | `/api/users/card/player-rating/:id` |
| GET | `/api/users/chat` |
| GET | `/api/users/login` |
| POST | `/api/users/import` |
| GET | `/api/users/export` |
| GET | `/api/users/import-template` |

## Игры

| Метод | Путь |
|---|---|
| GET | `/api/games` |
| GET | `/api/games/list` |
| GET | `/api/games/my` |
| GET | `/api/games/my/history` |
| GET | `/api/games/my/summary` |
| GET | `/api/games/statuses` |
| GET | `/api/games/staff` |
| GET | `/api/games/expert/*` |
| GET | `/api/games/observer/*` |
| GET | `/api/games/knowledge-base` |
| GET | `/api/games/library/*` |
| GET | `/api/games/scenarios/list` |
| GET | `/api/games/:id` |

## Тесты

| Метод | Путь |
|---|---|
| GET | `/api/quizzes` |
| GET | `/api/quizzes/my` |
| GET | `/api/quizzes/skills` |
| GET | `/api/quizzes/:id` |
| GET | `/api/quizzes/:id/edit` |
| GET | `/api/quizzes/:id/draft` |
| GET | `/api/quizzes/:id/attempts/:attemptId` |

## Аналитика и статистика

| Метод | Путь |
|---|---|
| GET | `/api/analytics/*` (16 эндпоинтов) |
| GET | `/api/statistics/*` (14 эндпоинтов) |

## Компетенции и навыки

| Метод | Путь |
|---|---|
| GET | `/api/competencies` |
| GET | `/api/competencies/all` |
| GET | `/api/competencies/:id` |
| GET | `/api/skills` |
| GET | `/api/skills/:id` |

## Сценарии

| Метод | Путь |
|---|---|
| GET | `/api/scenarios` |
| GET | `/api/scenarios/all` |
| GET | `/api/scenarios/library` |
| GET | `/api/scenarios/folders` |
| POST | `/api/scenarios/generate-ai` |
| GET | `/api/scenarios/:id` |

## Уведомления

| Метод | Путь |
|---|---|
| GET | `/api/notifications` |
| GET | `/api/notifications/unread` |
| POST | `/api/notifications/read` |
| POST | `/api/notifications/read-all` |

## FAQ

| Метод | Путь |
|---|---|
| GET | `/api/faq` |
| GET | `/api/faq/articles` |

## Администрирование

| Метод | Путь |
|---|---|
| GET | `/api/admin/feature-flags` |
| GET | `/api/admin/org-activity` |
| GET | `/api/audit-logs` |
| GET | `/api/email-stop-list` |
| GET | `/api/maintenance/status` |
| GET | `/api/loop-avatars` |
| GET | `/api/realtime-avatars/selectable` |
| GET | `/api/tts-voices` |
| GET | `/api/api-tokens` |

## Организация

| Метод | Путь |
|---|---|
| GET | `/api/organizations` |
| GET | `/api/organizations/get-meta` |
| GET | `/api/organizations/user-stats` |
| GET | `/api/departments/all` |

## AI

| Метод | Путь |
|---|---|
| GET | `/api/ai-chat/conversations` |
| GET | `/api/ai-chat/quota` |
| GET | `/api/ai-prompts/search` |
| GET | `/api/ai-reports/dictionary` |
| GET | `/api/ai-assistants` |
| GET | `/api/ai-connectors` |

## Прочее

| Метод | Путь |
|---|---|
| GET | `/api/programs/my` |
| GET | `/api/progress` |
| GET | `/api/timeline/v2` |
| GET | `/api/tours/all` |
| GET | `/api/tours/championship` |
| GET | `/api/subscription/plans` |
| GET | `/api/subscription/my-organization` |
| GET | `/api/recruiting/vacancies` |
| GET | `/api/external-launch/*` |
| GET | `/api/voice-agent/*` |
| GET | `/api/library/*` |
| GET | `/api/knowledge-base` |

## Маршруты интерфейса (781)

Основные экраны: `/login`, `/register`, `/forgot-password`, `/dashboards`, `/programs`, `/quizzes`, `/games`, `/recruiting`, `/reports`, `/analytics`, `/progress`, `/organization`, `/users`, `/account-settings`, `/administration`, `/faq`, `/front-pages`, `/external-launch`, `/external-review`, `/timeline/v2`.
