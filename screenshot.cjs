const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();

  async function shot(viewport, filename, diff) {
    const page = await browser.newPage();
    await page.setViewportSize(viewport);
    await page.goto('http://localhost:5179');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(300);
    const tiles = await page.$$('button');
    for (const tile of tiles) {
      const text = await tile.textContent();
      if (text && text.includes(diff)) { await tile.click({ force: true }); break; }
    }
    await page.waitForTimeout(300);
    const playBtn = await page.$('button[aria-label="Play"]');
    if (playBtn) await playBtn.click({ force: true });
    await page.waitForTimeout(700);

    const dims = await page.evaluate(() => {
      const grid = document.querySelector('main div[class*="grid"]');
      const r = grid?.getBoundingClientRect();
      return { w: r?.width|0, h: r?.height|0, top: r?.top|0, bottom: r?.bottom|0, vpH: window.innerHeight };
    });
    console.log(`${viewport.width}×${viewport.height} [${diff}]: grid=${dims.w}×${dims.h} top=${dims.top} bottom=${dims.bottom} vpH=${dims.vpH} overflow=${dims.bottom > dims.vpH ? 'YES' : 'no'}`);

    await page.screenshot({ path: filename });
    await page.close();
  }

  // Easy (3×4)
  await shot({ width: 390, height: 844 }, '/tmp/E1-easy-portrait.png', 'Baby');
  await shot({ width: 800, height: 500 }, '/tmp/E2-easy-landscape.png', 'Baby');

  // Hard (4×4)
  await shot({ width: 390, height: 844 }, '/tmp/H1-hard-portrait.png', 'Mama');
  await shot({ width: 800, height: 500 }, '/tmp/H2-hard-landscape.png', 'Mama');

  // Hardest (4×6)
  await shot({ width: 390, height: 844 }, '/tmp/X1-hardest-portrait.png', 'Papa');
  await shot({ width: 700, height: 450 }, '/tmp/X2-hardest-short.png', 'Papa');

  // Desktop wide
  await shot({ width: 1200, height: 700 }, '/tmp/D1-desktop-hard.png', 'Mama');

  await browser.close();
  console.log('done');
})().catch(e => { console.error(e.stack); process.exit(1); });
