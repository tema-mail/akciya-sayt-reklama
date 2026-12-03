#!/bin/bash
# Лендинги акции → deford.ru/promo/: сборка с base /promo и копия в репо deford-studio (public/promo).
# Дальше в deford-studio: git add public/promo, коммит, пуш в main = выкладка на сервер.
set -euo pipefail
cd "$(dirname "$0")/.."
export PATH="$HOME/.local/node/bin:$PATH"
DEPLOY=deford npx astro build
DEST="$HOME/Sites/deford-studio/public/promo"
mkdir -p "$DEST"
# robots.txt лендингов на deford.ru не нужен: у сайта свой; страницы закрыты meta noindex
rsync -a --delete --exclude robots.txt dist-deford/ "$DEST/"
echo "Скопировано в $DEST"
