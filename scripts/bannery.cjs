// Снимок баннеров рассылки: assets/bannery/bannery.html → assets/bannery/banner-<id>.png (1080×1080).
// Запуск: node scripts/bannery.cjs  (Playwright берётся из ~/Sites/alex-krown)
const path = require('node:path');
const { chromium } = require(process.env.HOME + '/Sites/alex-krown/node_modules/playwright');
const dir = path.join(__dirname, '..', 'assets', 'bannery');
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage({ viewport: { width: 1200, height: 1200 }, deviceScaleFactor: 1 });
    await p.goto('file://' + path.join(dir, 'bannery.html'), { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    for (const id of ['cvety', 'obshchiy']) {
      const el = await p.$('#' + id);
      const out = path.join(dir, `banner-${id}.png`);
      await el.screenshot({ path: out });
      console.log(out);
    }
  } finally {
    await b.close();
  }
})();
