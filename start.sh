#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

PORT="${ST_PORT:-3360}"
export ST_PORT="$PORT"

if [ ! -d server/node_modules ]; then
  echo "→ установка зависимостей сервера"
  (cd server && npm install --no-audit --no-fund)
fi

case "${1:-up}" in
  up|"")
    echo "→ запуск SkillTrainer на порту $PORT"
    (cd server && node src/main.ts)
    ;;
  down) echo "остановка не требуется (процесс завершается по Ctrl+C)" ;;
  *) echo "использование: ./start.sh [up|down]"; exit 1 ;;
esac
