// Uso: node render.js  (gera slide-01.png ... slide-05.png em ../)
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.resolve(__dirname, 'carrossel.html'));
  await p.evaluate(() => document.fonts.ready);
  for (let i = 1; i <= 5; i++) {
    await p.locator('#s' + i).screenshot({ path: path.resolve(__dirname, '..', `slide-0${i}.png`) });
  }
  await b.close();
})();
