# Лендинги акции «Сайт + реклама» (Чёрная пятница + Новый год)

- Ход работ и решения Артёма – docs/sostoyanie.md (читать первым). План и тексты маркетолога – docs/marketing/, ч/б прототипы – prototip/.
- Сайт: Astro, страницы /flowers/ (стиль tf-flowers: #202020, лайм #cefe46, Inter Tight + Inter) и /sites-and-ads/ (стиль deford.ru: #1a1a1c, синий #0f68ff, Inter). Тест: noindex + robots Disallow.
- Картинки: исходники assets/img → `npm run webp` → public/img (только WebP).
- Сборка: `PATH=~/.local/node/bin:$PATH npm run build`. Пуш в main – выкладка на https://tema-mail.github.io/akciya-sayt-reklama/ (тест).
- Бой: https://deford.ru/promo/flowers/ и /promo/sites-and-ads/ – `scripts/v-deford.sh`, затем в ~/Sites/deford-studio `git add public/promo`, коммит, пуш в main. Правка лендинга = выкладка в оба места.
- Формы: src/scripts/forma.js, адрес приёма заявок – data-endpoint у формы (пока пусто – заявки никуда не уходят).
- Правила: на лендингах акций не хвастаться техникой («на коде», PageSpeed); тире только «–».
