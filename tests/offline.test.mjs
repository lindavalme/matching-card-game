// Offline test: build the app, open it once, switch the network off, and check it still plays.
// Run with `npm test`. Builds into node_modules/.cache so your dist/ folder is left alone.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { spawn, spawnSync } from 'node:child_process'
import { chromium } from 'playwright'

const PORT = 5198
const URL = `http://localhost:${PORT}`
const OUT_DIR = 'node_modules/.cache/twinzy-offline-test'
let server, browser, context, page

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(URL)).ok) return } catch { /* not up yet */ }
    await new Promise(r => setTimeout(r, 500))
  }
  throw new Error('Preview server did not start')
}

before(async () => {
  const build = spawnSync('npx', ['vite', 'build', '--outDir', OUT_DIR, '--emptyOutDir'], { encoding: 'utf8' })
  assert.equal(build.status, 0, `build failed:\n${build.stdout}\n${build.stderr}`)
  server = spawn('npx', ['vite', 'preview', '--outDir', OUT_DIR, '--port', String(PORT), '--strictPort'], { stdio: 'ignore' })
  await waitForServer()
  // Set CHROMIUM_PATH to use an existing Chromium instead of Playwright's own download.
  browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
  context = await browser.newContext({ viewport: { width: 390, height: 800 } })
  page = await context.newPage()
})

after(async () => {
  await browser?.close()
  server?.kill()
})

test('the app can be installed: manifest and icons', async () => {
  await page.goto(URL)
  const href = await page.locator('link[rel="manifest"]').getAttribute('href')
  const manifest = await (await fetch(new globalThis.URL(href, URL))).json()
  assert.equal(manifest.short_name, 'Twinzy')
  assert.equal(manifest.display, 'standalone')
  for (const icon of manifest.icons) {
    const res = await fetch(new globalThis.URL(icon.src, URL))
    assert.ok(res.ok, `${icon.src} loads`)
  }
  assert.ok(manifest.icons.some(i => i.purpose === 'maskable'), 'has a maskable icon')
})

test('the game opens and plays with the network off', async () => {
  await page.goto(URL)
  await page.evaluate(() => navigator.serviceWorker.ready)
  // The worker takes over on the next load, once everything is saved
  await page.reload()
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null, null, { timeout: 15000 })

  const saved = await page.evaluate(async () => (await caches.keys()).filter(k => k.startsWith('twinzy-shell-')))
  assert.equal(saved.length, 1, 'one saved copy of the app')
  assert.ok(await page.evaluate(() => caches.match('/voice/dog.mp3').then(Boolean)), 'voice clips are saved')

  await context.setOffline(true)
  await page.reload()

  await page.getByRole('button', { name: 'Play!' }).waitFor({ timeout: 15000 })
  await page.getByRole('button', { name: 'Play!' }).click({ force: true })
  const cards = page.locator('button[data-card-index]')
  await cards.first().waitFor()
  assert.equal(await cards.count(), 6, 'a Cub game starts offline')

  // A voice clip is still there offline
  const clip = await page.evaluate(() => fetch('/voice/cat.mp3').then(r => r.ok))
  assert.equal(clip, true, 'voice clips load offline')
})
