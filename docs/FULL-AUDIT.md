# Полномасштабный аудит клона SkillsTrainer

Дата: 2026-12-13
ВМ: https://176.108.250.112:3360
GitHub: https://github.com/VadShv/skilltrain

## 1. ПОКРЫТИЕ ЭКРАНОВ

| Метрика | Значение |
|---------|----------|
| Бизнес-маршрутов в SPA | 158 |
| Покрыто скриншотами | 27 (17%) |
| НЕ покрыто | 131 (83%) |
| Скриншотов всего | 110 |

### Покрытые экраны (27)
login, dashboard-manager, dashboard-player, games, games-my, games-detail (×2), games-play (voice), quizzes, scenarios, competencies, analytics, progress, users, organization, account-settings, administration, faq, library, tours

### НЕ покрытые экраны (131) — по категориям

#### Критично — Auth-флоу (11 экранов)
register, forgot-password, password-reset, verify-email, verify-done, two-factor-challenge, not-authorized, under-maintenance, login-v1, login-v2, verify-login

#### Критично — Administration подэкраны (15)
administration-ai-assistants, -ai-connectors, -ai-prompts, -api-tokens, -audit-logs, -email-stop-list, -feature-flags, -games, -loop-avatars, -maintenance, -org-activity, -organizations, -organization-subscriptions, -realtime-avatars, -tts-voices

#### Важно — Games подэкраны (18)
games-championship, -competencies, -competencies-rubrics, -competencies-skills, -courses, -expert, -observer, -knowledge-base, -library, -library-id, -library-manage, -scenarios-list, -scenarios-id, -session-id, -tours, -ai-reports, -ai-study-chat, game-result-swap

#### Важно — Quiz подэкраны (6)
quiz-id, quizzes-id-edit, quizzes-id-draft, quizzes-id-attempts, quiz-id-review, quiz-offline

#### Важно — Programs (4)
programs, programs-id, programs-id-edit, program-id-steps

#### Важно — AI-фичи (5)
ai-assistants, ai-connectors, ai-prompts, ai-reports, ai-study-chat

#### Средне — Reports (3)
reports-analytics-competencies, reports-analytics-tours, reports-ranking

#### Средне — User management (6)
users-list, users-view-id, users-chat, users-departments, users-positions, users-custom-fields

#### Низко — Front-pages (8)
front-pages-landing, -pricing, -checkout, -payment, -help-center, -help-article, -coming-soon, -under-maintenance

#### Низко — External-launch (4)
external-launch-connections, -publications, -journal, external-review

#### Низко — Прочее (8)
access-control, recruiting, recruiting-id, organization-settings, organization-subscriptions, subscription-plans, knowledge-base, departments

#### Низко — Expert/Observer (3)
games-expert, games-observer, dashboards-expert

## 2. API-ЭНДПОИНТЫ

| Метрика | Значение |
|---------|----------|
| Эндпоинтов в сервере | 244 |
| Reference data (реальные ответы) | 111 (45%) |
| Stub-ответы (пустые/дефолтные) | 133 (55%) |
| Эндпоинтов 403 (нужен admin) | 15+ |

### API-секции (22)
auth, account, users, games, quizzes, analytics, statistics, competencies, scenarios, notifications, faq, admin, organization, ai, common, library, tours, subscription, recruiting, external, voice-agent, shared

### Эндпоинты БЕЗ реальных данных (stubs) — топ-категории
- **account**: avatar, change-password, language, authenticators (5 stubs)
- **admin**: feature-flags, org-activity, api-tokens (6 stubs)
- **ai**: assistants, connectors, prompts, reports (8 stubs)
- **analytics**: 14 endpoints, 8 с реальными данными, 6 stubs
- **games**: 30+ endpoints, 10 с реальными данными, 20+ stubs
- **users**: 15+ endpoints, 2 с реальными данными, 13+ stubs
- **voice-agent**: 16 endpoints, 5 с реальными данными, 11 stubs

## 3. ФУНКЦИОНАЛЬНЫЕ ОТКЛОНЕНИЯ ОТ ОРИГИНАЛА

### Критичные отклонения

| # | Отклонение | Оригинал | Клон | Влияние |
|---|-----------|----------|------|---------|
| 1 | STT/TTS (распознавание/синтез речи) | ai-agent сервер | Stub-ответы | Голосовая тренировка не работает: ИИ не слышит и не говорит |
| 2 | WebRTC медиа (TURN) | TURN сервер (UDP 3478, 50000-60000) | STUN только | Медиа не пройдёт через NAT |
| 3 | Real-time голосовая сессия | WebSocket ai-agent:443 | Нет | Голосовая тренировка не запускается |
| 4 | Видеовстречи (player vs player) | video.skillstrainer.ru:443 | Нет | Видеотренировки не работают |
| 5 | File uploads (avatar, documents) | chunk-storage:443 | Stub | Загрузка файлов не работает |
| 6 | Admin-аккаунт | Полный admin | manager (403 на admin endpoints) | 15+ admin экранов недоступны |

### Некритичные отклонения

| # | Отклонение | Оригинал | Клон | Влияние |
|---|-----------|----------|------|---------|
| 7 | TLS сертификат | Валидный (Let's Encrypt) | Self-signed | Браузер показывает предупреждение |
| 8 | Pusher/Reverb | Внешний Pusher сервис | Локальный WS-сервер | Real-time работает, но протокол упрощён |
| 9 | Loop-avatar видео | Полное видео + transitions | talk.mp4 = 0 bytes | Аватар ИИ не анимируется |
| 10 | SCORM packages | Полная поддержка | Stub | SCORM-пакеты не загружаются |
| 11 | Chunk-storage | S3-совместимое хранилище | Нет | Файлы (аудио, видео, документы) не сохраняются |
| 12 | Meeting (video calls) | video.skillstrainer.ru | Stub (url: null) | Видеовстречи не работают |
| 13 | Programs | Полная поддержка | Stub (data: []) | Программы обучения не работают |
| 14 | Email отправка | SMTP сервер | Stub | Письма не отправляются (восстановление пароля и т.д.) |

## 4. СЕТЕВЫЕ ОТКЛОНЕНИЯ

| Контур | Оригинал | Клон | Статус |
|--------|----------|------|--------|
| HTTPS | TCP 443 (валидный TLS) | TCP 3360 (self-signed TLS) | ✅ работает |
| WebSocket (Pusher) | ws.skillstrainer.ru:443 | Локальный WS:3360 | ✅ работает |
| STUN | — | UDP 3478 | ✅ работает |
| TURN | UDP 3478, 50000-60000 | Нет | ❌ |
| Голосовая сессия (WS) | ai-agent:443 | Нет | ❌ |
| Видеовстречи | video:443 | Нет | ❌ |
| Chunk-storage | chunk-storage:443 | Нет | ❌ |
| Status page | status:443 | /status endpoint | ✅ работает |

## 5. ЛОКАЛИЗАЦИЯ

| Проверка | Статус |
|----------|--------|
| defaultLocale | ✅ "ru" |
| RU locale файл (896K) | ✅ все переводы |
| API-ответы | ✅ на русском |
| Voice agent диалоги | ✅ на русском (27 сообщений) |
| HTML lang | ✅ "ru" |
| availableLanguages | ✅ ['ru'] |

## 6. ЧТО НУЖНО ДЛЯ 1:1 КЛОНА

### Этап 1 — Покрытие экранов (зайти на каждый экран)
- [ ] 11 auth-страниц (register, forgot-password, etc.) — можно без аккаунта
- [ ] 18 games подэкранов — под текущим аккаунтом
- [ ] 6 quiz подэкранов — нужны ID тестов
- [ ] 15 admin подэкранов — нужен admin-аккаунт
- [ ] 5 AI экранов — навигация
- [ ] 3 reports экранов — навигация
- [ ] 6 user management экранов — навигация
- [ ] 8 front-pages — без авторизации
- [ ] 4 external-launch — admin-аккаунт
- [ ] Остальные ~40 экранов

### Этап 2 — Реальные API-данные
- [ ] Захватить 133 stub-эндпоинта с оригинала
- [ ] Добавить reference data для каждого
- [ ] Протестировать каждый эндпоинт

### Этап 3 — Функциональность
- [ ] STT/TTS сервер (распознавание/синтез речи)
- [ ] WebRTC media server (TURN + media relay)
- [ ] WebSocket для голосовой сессии (ai-agent протокол)
- [ ] File upload (chunk-storage)
- [ ] Video server (player vs player)
- [ ] SCORM package support
- [ ] Email sending (SMTP)
- [ ] Programs feature

### Этап 4 — Инфраструктура
- [ ] Валидный TLS сертификат (Let's Encrypt или купить)
- [ ] TURN сервер (coturn) для NAT traversal
- [ ] Chunk-storage (MinIO или S3-совместимое)
- [ ] Loop-avatar видео (скачать talk.mp4 с оригинала)

## 7. ПРИОРИТЕТЫ

| Приоритет | Что | Усилие |
|-----------|-----|--------|
| P0 | Admin-аккаунт для захвата 15+ экранов | Зависит от пользователя |
| P0 | Захват 131 экрана + API данных | Playwright, ~2 часа |
| P1 | STT/TTS сервер | Высокое (AI-интеграция) |
| P1 | WebRTC/TURN server | Среднее (coturn) |
| P1 | File upload + chunk-storage | Среднее (MinIO) |
| P2 | Валидный TLS сертификат | Низкое (Let's Encrypt) |
| P2 | Loop-avatar видео | Низкое (скачать) |
| P2 | Video server (player vs player) | Высокое |
| P3 | SCORM, Programs, Email | Среднее |
