# Анализ сетевых требований vs клон

Сравнение сетевой архитектуры оригинала SkillsTrainer (из требований) с развёрнутым клоном на `http://176.108.250.112:3360`.

## Сводка отклонений

| Контур | Оригинал | Клон | Статус |
|---|---|---|---|
| Веб-интерфейс, API, вход | TCP 443 (HTTPS) | TCP 3360 (HTTP) | ⚠️ работает, но без HTTPS |
| WebSocket (real-time) | ws.skillstrainer.ru:443 | — | ❌ нет |
| Изображения ИИ-собеседников | chunk-storage.skillstrainer.ru:443 | локальные ассеты | ⚠️ частично |
| Страница статуса | status.skillstrainer.ru:443 | — | ❌ нет |
| Голосовая сессия (WebSocket) | ai-agent.skillstrainer.ru:443 | — | ❌ нет |
| TURN/TLS (резерв звука) | ai-agent-turn.skillstrainer.ru:443 | — | ❌ нет |
| UDP 50000–60000 (звук) | ai-agent.skillstrainer.ru | — | ❌ нет |
| UDP 3478 (TURN) | ai-agent-turn.skillstrainer.ru | — | ❌ нет |
| TCP 7881 (звук по TCP) | ai-agent.skillstrainer.ru | — | ❌ нет |
| Видеовстречи | video.skillstrainer.ru:443 | — | ❌ нет |
| UDP 16384–32768 (видео) | video.skillstrainer.ru | — | ❌ нет |

## Детальный анализ по контурам

### 1. Платформа — TCP 443

#### ✅ Что работает
- Веб-интерфейс отдаётся (index.html + 1650 ассетов)
- API отвечает (212 эндпоинтов, 111 с реальными данными)
- Вход пользователей (cookie-сессии, CSRF)
- Все экраны рендерятся в браузере

#### ❌ Что не работает
- **HTTPS/TLS отсутствует** — клон на HTTP (порт 3360), оригинал требует TCP 443 (HTTPS). Браузер помечает как "небезопасное". `getUserMedia` (микрофон) в Chrome требует HTTPS или localhost — на HTTP голос не заработает.
- **WebSocket / real-time нет** — оригинал использует Pusher (`ws.skillstrainer.ru`) для обновлений в реальном времени: результаты игр, оценки, чат, статусы документов. Клон не имеет WebSocket-сервера. Эндпоинт `/broadcasting/auth` есть, но возвращает пустой auth — Pusher не подключается.
- **Страница статуса нет** — `status.skillstrainer.ru` не реализована.

#### ⚠️ Частично
- **Изображения ИИ-собеседников** — в оригинале с `chunk-storage.skillstrainer.ru` (178.130.48.78). Клон отдаёт loop-avatar видео из локальных ассетов (`/api/voice-agent/loop-avatars/:id/v1/`), но `transitions.json` и `talk.mp4` не полностью скачаны.

### 2. Голосовые тренировки с ИИ

#### ⚠️ Что есть
- 16 API-эндпоинтов voice-agent (game-session, game-state, session-screen, agent-session, end-session, dialog-entry, connection-events)
- Захваченные реальные ответы (session-screen с данными тренинга, game-session со статусом)
- SPA-код для `getUserMedia` (микрофон) присутствует

#### ❌ Что не работает
- **WebSocket для голосовой сессии** — оригинал: `ai-agent.skillstrainer.ru:443` (WebSocket). Клон не имеет WebSocket-сервера. Голосовая тренировка не запустится.
- **WebRTC / медиа** — нет TURN/STUN сервера, нет ICE-серверов, нет WebRTC-пира. Оригинал: UDP 50000–60000, UDP 3478, TCP 7881.
- **STT/TTS/LLM** — нет распознавания речи, синтеза речи, AI-модели. Оригинал использует AI-агента для голосового общения.
- **HTTPS** — `getUserMedia` требует secure context (HTTPS или localhost). На HTTP клон не получит доступ к микрофону.

### 3. Видеовстречи «игрок против игрока»

#### ❌ Полностью отсутствует
- Нет video-сервера (`video.skillstrainer.ru`)
- Нет WebRTC для видео/аудио
- Нет TURN для медиа
- SPA имеет код для `getUserMedia({video: true})`, но без серверной инфраструктуры не работает

## Сравнение портов

| Правило | Оригинал | Клон | Действие |
|---|---|---|---|
| TCP 443 → платформа | 176.114.69.160 | 176.108.250.112:3360 (HTTP) | Настроить HTTPS |
| TCP 443 → WebSocket | ws.skillstrainer.ru | — | Добавить WS-сервер |
| TCP 443 → голос | ai-agent.skillstrainer.ru | — | Добавить WS + WebRTC |
| TCP 443 → видео | video.skillstrainer.ru | — | Добавить WebRTC |
| UDP 50000–60000 | ai-agent | — | Настроить TURN |
| UDP 3478 | ai-agent-turn | — | Настроить TURN |
| TCP 7881 | ai-agent | — | Настроить медиа |
| UDP 16384–32768 | video | — | Настроить видеомедиа |

## Приоритеты исправления

### Критично (платформа не полностью функциональна)
1. **HTTPS** — настроить TLS (Caddy/nginx + Let's Encrypt) на порту 443. Без этого `getUserMedia` не работает.
2. **WebSocket / Pusher** — поднять WS-сервер для real-time обновлений. Варианты: встроенный WS в Fastify, или отдельный Pusher-совместимый сервер.

### Важно (голосовые тренировки)
3. **WebSocket для6 голосовой сессии** — WS-эндпоинт для ai-agent (подключение, обмен аудио).
4. **WebRTC / TURN** — STUN/TURN-сервер (coturn) для медиа. Порты UDP 3478, 50000–60000.
5. **STT/TTS** — сервер распознавания/синтеза речи (Whisper/Piper/Silero) для голосового общения с AI.

### Желательно (полнота)
6. **Видеовстречи** — WebRTC-сервер (mediasoup/Janus) для player-vs-player.
7. **Страница статуса** — простой status page.
8. **chunk-storage** — отдельный статический сервер для изображений ИИ-собеседников.

## Текущий статус деплоя

```
http://176.108.250.112:3360/     ← работает (HTTP)
https://176.108.250.112:3360/    ← не работает (нет TLS)
```

| Проверка | Результат |
|---|---|
| Страница входа | ✅ |
| API (login, user, games, scenarios…) | ✅ |
| Real-time (WebSocket) | ❌ |
| Микрофон (getUserMedia) | ❌ (нужен HTTPS) |
| Голосовая тренировка | ❌ (нужен WS + WebRTC + STT/TTS) |
| Видеовстреча | ❌ |
