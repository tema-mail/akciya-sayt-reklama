#!/bin/zsh
# Приёмник заявок лендингов акции на FirstVDS (повторный запуск безопасен): /opt/akciya, .env, контейнер akciya-leads.
# Токен бота – ~/.config/akciya/tg-token (600), чаты – ~/.config/akciya/tg-chats (id через пробел; пусто – заявки копятся
# в базе и уйдут, когда чаты появятся). Маршрут deford.ru/api/lead ставит блок deford-site из репо deford-studio (deploy/deford.caddy).
set -euo pipefail
HOST="firstvds-msk"
HERE="$(cd "$(dirname "$0")" && pwd)"
SSH=(ssh -o BatchMode=yes "$HOST")
TOKEN="$(cat ~/.config/akciya/tg-token)"
CHATS="$(cat ~/.config/akciya/tg-chats 2>/dev/null || true)"

"${SSH[@]}" "mkdir -p /opt/akciya/leads-data && chown 1000:1000 /opt/akciya/leads-data && chmod 700 /opt/akciya/leads-data"
scp -q "$HERE/compose.yml" "$HERE/leads.py" "$HOST:/opt/akciya/"
printf 'TELEGRAM_BOT_TOKEN=%s\nTELEGRAM_CHAT_IDS=%s\n' "$TOKEN" "$CHATS" | "${SSH[@]}" "umask 077; cat > /opt/akciya/.env"
"${SSH[@]}" "cd /opt/akciya && docker compose up -d --force-recreate >/dev/null && sleep 2 && docker ps --filter name=akciya-leads --format '{{.Names}} {{.Status}}'"
