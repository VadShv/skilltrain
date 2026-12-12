# План клонирования SkillsTrainer

## Этап 0 — Захват интерфейса (выполнено)

- [x] Скачана полная сборка оригинала: 1648 ассетов, 36 МБ
- [x] JS/CSS-чанки, изображения, шрифты, иконки, манифест
- [x] index.html с переписанными путями (абсолютные → относительные)

## Этап 1 — Карта приложения (выполнено)

- [x] Извлечены 781 маршрут интерфейса (экраны)
- [x] Извлечены 188 API-эндпоинтов
- [x] Определён стек: Vue 3 + Vite, Laravel Sanctum (cookie-сессии)

## Этап 2 — Сервер (выполнено)

- [x] Fastify + TypeScript, раздача сборки
- [x] Аутентификация: CSRF, cookie-сессии, вход/выход, 2FA-заглушка
- [x] 21 секция API: auth, account, users, games, quizzes, analytics, statistics, competencies, scenarios, notifications, faq, admin, organization, ai, common, library, tours, subscription, recruiting, external, voice-agent
- [x] Демонстрационные данные: организации, пользователи, игры, сценарии, компетенции, тесты, уведомления, FAQ, тарифы, фича-флаги

## Этап 3 — Запуск и проверка (выполнено)

- [x] Сервер запускается на порту 3360
- [x] Страница входа отдаётся (HTTP 200)
- [x] JS/CSS-чанки отдаются (HTTP 200)
- [x] CSRF-cookie выдаётся
- [x] Вход работает, сессия устанавливается
- [x] API под защитой авторизации (401 без сессии)

## Этап 4 — Захват реальных данных (выполнено)

- [x] Вход в оригинал с реальной учётной записью
- [x] Захват 131 ответа API через Playwright + curl
- [x] Сервер отдаёт захваченные ответы напрямую (reference data layer)
- [x] Реальная структура ответа входа (userAbilityRules, userData, organizationSettings)
- [x] Проверка в браузере: логин → редирект на /dashboards/manager
- [x] 16 скриншотов экранов сохранены в docs/screenshots/

## Этап 5 — Развёртывание (выполнено)

- [x] Dockerfile, docker-compose.yml
- [x] start.sh
- [x] Публикация на GitHub: https://github.com/VadShv/skilltrain

## Этап 6 — Реальный прогон тренинга (выполнено)

- [x] Запись live-сессии: пользователь прошёл голосовой тренинг
- [x] 39 API-эндпоинтов захвачено (voice-agent, evaluations, game-results)
- [x] 67 скриншотов процесса прохождения
- [x] Голосовой агент: game-session, game-state, session-screen, agent-session
- [x] Видео аватара: listen.mp4, talk.mp4, transitions.json
- [x] Оценки и результаты: evaluations, video-comments, participant-protocol
