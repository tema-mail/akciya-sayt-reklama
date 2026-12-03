import { defineConfig } from 'astro/config';
// Две выкладки из одного кода: Pages (по умолчанию) и deford.ru/promo/ (DEPLOY=deford, скрипт scripts/v-deford.sh).
const deford = process.env.DEPLOY === 'deford';
export default defineConfig({
  site: deford ? 'https://deford.ru' : 'https://tema-mail.github.io',
  base: deford ? '/promo' : '/akciya-sayt-reklama',
  outDir: deford ? 'dist-deford' : 'dist',
  trailingSlash: 'always',
});
