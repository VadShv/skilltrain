# План покрытия 1:1 — спринты

## Sprint 1: Auth & Public pages (19 экранов)
**Приоритет:** P0 | **Усилие:** 2 часа | **Без авторизации**

| # | Экран | Путь | API | Действие |
|---|-------|------|-----|----------|
| 1 | register | /register | auth/register | Скриншот + stub API |
| 2 | register-multi-steps | /register | auth/register | Скриншот (вариант) |
| 3 | forgot-password | /forgot-password | auth/forgot-password | Скриншот + API |
| 4 | password-reset | /password-reset/:token | auth/new-password | Скриншот + API |
| 5 | verify-email | /verify-email | — | Скриншот |
| 6 | verify-done | /verify-done | — | Скриншот |
| 7 | two-factor-challenge | /two-factor-challenge | auth/two-factor/verify | Скриншот + API |
| 8 | not-authorized | /not-authorized | — | Скриншот |
| 9 | front-pages-landing | /front-pages/landing-page | — | Скриншот |
| 10 | front-pages-pricing | /front-pages/pricing | — | Скриншот |
| 11 | front-pages-checkout | /front-pages/checkout | — | Скриншот |
| 12 | front-pages-payment | /front-pages/payment | — | Скриншот |
| 13 | front-pages-help-center | /front-pages/help-center | pages/help-center | Скриншот + API |
| 14 | front-pages-help-article | /front-pages/help-center/:title | pages/faq | Скриншот + API |
| 15 | front-pages-coming-soon | /front-pages/coming-soon | — | Скриншот |
| 16 | front-pages-under-maintenance | /front-pages/under-maintenance | maintenance/status | Скриншот + API |
| 17 | external-launch | /x | — | Скриншот (public launch) |
| 18 | error-404 | /:error(404) | — | Скриншот |
| 19 | error-500 | /:error(500) | — | Скриншот |

**Результат:** 19 скриншотов, 5 API-ответов, reference data для auth-флоу

---

## Sprint 2: Manager sub-screens (30 экранов)
**Приоритет:** P0 | **Усилие:** 3 часа | **Под аккаунтом manager**

### Games (12)
| # | Экран | Путь | API |
|---|-------|------|-----|
| 1 | games-championship | /games/championship | tours/championship |
| 2 | games-competencies | /games/competencies | competencies/all |
| 3 | games-competencies-rubrics | /games/competencies/rubrics | competencies/rubrics |
| 4 | games-competencies-skills | /games/competencies/skills | skills/all |
| 5 | games-knowledge-base | /games/knowledge-base | games/knowledge-base |
| 6 | games-library | /games/library | games/library |
| 7 | games-library-documents | /games/library/documents | games/library/documents |
| 8 | games-library-scorm | /games/library/scorm | games/library/scorm |
| 9 | games-library-video | /games/library/video | games/library/video |
| 10 | games-scenarios | /games/scenarios | scenarios/all |
| 11 | games-scenarios-id | /games/scenarios/:id | scenarios/:id |
| 12 | games-tours | /games/tours | tours/all |

### Quiz (6)
| # | Экран | Путь | API |
|---|-------|------|-----|
| 13 | quiz-id | /quizzes/:id | quizzes/:id |
| 14 | quizzes-id-edit | /quizzes/:id/edit | quizzes/:id |
| 15 | quizzes-id-draft | /quizzes/:id/draft | quizzes/:id/draft |
| 16 | quizzes-id-attempts | /quizzes/:id/attempts/:aid | quiz-results/:aid |
| 17 | quiz-id-review | /quiz/:id/review/:aid | quiz-results/:aid/review |
| 18 | quiz-offline | /quiz/offline | — |

### Programs (3)
| # | Экран | Путь | API |
|---|-------|------|-----|
| 19 | programs | /programs | programs/my |
| 20 | programs-id | /programs/:id | programs/:id |
| 21 | program-id-steps | /program/:id/steps/:sid | programs/:id/steps |

### Reports (3)
| # | Экран | Путь | API |
|---|-------|------|-----|
| 22 | reports-competencies | /reports/analytics/competencies | analytics/competence/* |
| 23 | reports-tours | /reports/analytics/tours | analytics/tours |
| 24 | reports-ranking | /reports/ranking | statistics/users-ranking |

### Users (5)
| # | Экран | Путь | API |
|---|-------|------|-----|
| 25 | users-list | /users/list | users |
| 26 | users-view-id | /users/:id | users/:id |
| 27 | users-chat | /users/chat | chat/contacts |
| 28 | users-departments | /users/departments | departments/all |
| 29 | users-positions | /users/positions | positions |

### AI (1)
| # | Экран | Путь | API |
|---|-------|------|-----|
| 30 | ai-study-chat | /games/ai-study-chat | ai-chat/* |

**Результат:** 30 скриншотов, 30+ API-ответов

---

## Sprint 3: Admin screens (15 экранов)
**Приоритет:** P0 | **Усилие:** 2 часа | **UI capture + stub data**

| # | Экран | Путь | API | Действие |
|---|-------|------|-----|----------|
| 1 | admin-ai-assistants | /administration/ai-assistants | ai-assistants | Скриншот + stub |
| 2 | admin-ai-connectors | /administration/ai-connectors | ai-connectors | Скриншот + stub |
| 3 | admin-ai-prompts | /administration/ai-prompts | ai-prompts/search | Скриншот + stub |
| 4 | admin-api-tokens | /administration/api-tokens | api-tokens | Скриншот + data |
| 5 | admin-audit-logs | /administration/audit-logs | audit-logs | Скриншот + data |
| 6 | admin-email-stop-list | /administration/email-stop-list | email-stop-list | Скриншот + stub |
| 7 | admin-feature-flags | /administration/feature-flags | admin/feature-flags | Скриншот + data |
| 8 | admin-games | /administration/games | games (admin) | Скриншот + data |
| 9 | admin-loop-avatars | /administration/loop-avatars | loop-avatars | Скриншот + stub |
| 10 | admin-maintenance | /administration/maintenance | maintenance/status | Скриншот + data |
| 11 | admin-org-activity | /administration/org-activity | admin/org-activity | Скриншот + stub |
| 12 | admin-organizations | /administration/organizations | organizations | Скриншот + data |
| 13 | admin-org-subscriptions | /administration/organization-subscriptions | subscription/plans | Скриншот + data |
| 14 | admin-realtime-avatars | /administration/realtime-avatars | realtime-avatars | Скриншот + stub |
| 15 | admin-tts-voices | /administration/tts-voices | tts-voices | Скриншот + data |

**Результат:** 15 скриншотов, 15 API-ответов (stub/seed data)

---

## Sprint 4: API data capture (133 stub → real)
**Приоритет:** P1 | **Усилие:** 4 часа | **Захват с оригинала**

### Категории захвата
| Категория | Эндпоинтов | Метод |
|-----------|-----------|-------|
| account (avatar, password, language, 2FA) | 8 | Playwright + curl |
| admin (feature-flags, org-activity, tokens) | 10 | curl под manager |
| ai (assistants, connectors, prompts, reports) | 12 | curl под manager |
| analytics (competence, reports, tours) | 14 | curl под manager |
| games (library, scenarios, knowledge-base) | 25 | curl под manager |
| users (list, view, departments, positions) | 15 | curl под manager |
| voice-agent (все stub-эндпоинты) | 11 | curl под player |
| quizzes (detail, attempts, results) | 10 | curl под manager |
| statistics (ranking, reports, radar) | 8 | curl под manager |
| organization (settings, meta) | 5 | curl под manager |
| common (dashboard, timeline, search) | 8 | curl под manager |
| external (launch, review) | 7 | curl под manager |

**Результат:** 133 reference JSON файла с реальными данными

---

## Sprint 5: Voice training infrastructure
**Приоритет:** P1 | **Усилие:** 8 часов

### 5a: STT/TTS server
- [ ] Установить Whisper (STT) или использовать Web Speech API
- [ ] Установить TTS (Silero или Azure TTS)
- [ ] Создать ai-agent WebSocket сервер (порт 7881)
- [ ] Протокол: offer/answer SDP, ICE candidates
- [ ] Интеграция с voice-agent API эндпоинтами

### 5b: WebRTC/TURN
- [ ] Установить coturn на ВМ (Docker или apt)
- [ ] Настроить TURN: realm=skillstrainer.ru, credentials
- [ ] Открыть UDP 3478, 50000-50100
- [ ] Обновить ICE servers в API ответах

### 5c: Loop-avatar видео
- [ ] Скачать talk.mp4 с chunk-storage.skillstrainer.ru
- [ ] Скачать transitions.json
- [ ] Разместить в data/files/loop-avatars/

**Результат:** Голосовая тренировка запускается (STT + TTS + WebRTC)

---

## Sprint 6: File storage & uploads
**Приоритет:** P1 | **Усилие:** 4 часа

### 6a: Chunk-storage (MinIO)
- [ ] Установить MinIO на ВМ (Docker)
- [ ] Настроить S3-совместимое API
- [ ] Создать buckets: avatars, documents, recordings, loop-avatars
- [ ] Интегрировать с server (upload endpoints)

### 6b: Upload endpoints
- [ ] POST /api/account/avatar — загрузка аватара
- [ ] POST /api/uploaded-recordings — загрузка записей
- [ ] POST /api/library-documents — загрузка документов
- [ ] POST /api/scenarios/image — загрузка изображений
- [ ] GET /api/library-documents/proxy/:id — прокси файлов

**Результат:** Загрузка файлов работает

---

## Sprint 7: Remaining features
**Приоритет:** P2 | **Усилие:** 6 часов

### 7a: Programs
- [ ] Захватить API: programs/my, programs/:id, programs/:id/steps
- [ ] Добавить reference data
- [ ] Протестировать навигацию

### 7b: SCORM packages
- [ ] Реализовать SCORM player endpoint
- [ ] GET /api/games/library/scorm — список пакетов
- [ ] GET /api/games/library/scorm-tiles — плитки

### 7c: External launch
- [ ] Захватить API: external-launch/connections, publications, journal
- [ ] Реализовать /x/:code — public launch page
- [ ] POST /x/:code — start session

### 7d: Recruiting
- [ ] Захватить API: recruiting/candidates, recruiting/links
- [ ] Реализовать recruiting pages

### 7e: Video server (player vs player)
- [ ] Установить Janus или mediasoup
- [ ] Настроить WebRTC video rooms
- [ ] Интегрировать с games API

### 7f: Email
- [ ] Настроить SMTP (postfix или external)
- [ ] Реализовать отправку: forgot-password, notifications

**Результат:** Все функции работают

---

## Sprint 8: Final verification & polish
**Приоритет:** P2 | **Усилие:** 2 часа

- [ ] Валидный TLS сертификат (Let's Encrypt или self-signed с CA)
- [ ] Пройти по всем 158 экранам — скриншот каждого
- [ ] Протестировать login под manager и player
- [ ] Протестировать voice training end-to-end
- [ ] Протестировать WebSocket real-time
- [ ] Проверить локализацию (все на русском)
- [ ] Сравнить скриншоты клон vs оригинал
- [ ] Обновить COVERAGE-ANALYSIS.md
- [ ] Финальный коммит и push

**Результат:** 1:1 клон

---

## Сводка

| Спринт | Экраны | API | Усилие | Блокер |
|--------|--------|-----|--------|--------|
| 1: Auth & Public | 19 | 5 | 2ч | Нет |
| 2: Manager sub-screens | 30 | 30 | 3ч | Нет |
| 3: Admin screens | 15 | 15 | 2ч | Нет (stubs) |
| 4: API data capture | — | 133 | 4ч | Доступ к оригиналу |
| 5: Voice infra | — | — | 8ч | Нет |
| 6: File storage | — | 5 | 4ч | Нет |
| 7: Features | 10 | 20 | 6ч | Нет |
| 8: Verification | 158 | — | 2ч | Нет |
| **Итого** | **158** | **208** | **31ч** | |

## Порядок выполнения
1. Sprint 1 (auth + public) — сразу
2. Sprint 2 (manager sub-screens) — сразу
3. Sprint 3 (admin screens) — сразу
4. Sprint 4 (API data) — нужен доступ к оригиналу
5. Sprint 5 (voice infra) — после 1-3
6. Sprint 6 (file storage) — после 5
7. Sprint 7 (features) — после 6
8. Sprint 8 (verification) — последним
