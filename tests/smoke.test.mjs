// Smoke test: Home -> play a Cub game to the win screen -> earn a sticker -> place it in the sticker book.
// Run with `npm test`. It starts its own Vite dev server on a spare port.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { chromium } from 'playwright'

const PORT = 5199
const URL = `http://localhost:${PORT}`
let server, browser, page

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(URL)).ok) return } catch { /* not up yet */ }
    await new Promise(r => setTimeout(r, 500))
  }
  throw new Error('Dev server did not start')
}

before(async () => {
  server = spawn('npx', ['vite', '--port', String(PORT), '--strictPort'], { stdio: 'ignore' })
  await waitForServer()
  // Set CHROMIUM_PATH to use an existing Chromium instead of Playwright's own download.
  browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
  page = await browser.newPage({ viewport: { width: 390, height: 800 } })
})

after(async () => {
  await browser?.close()
  server?.kill()
})

// Each card has a clickable back button and a front face that is aria-hidden until flipped.
const cards = () => page.locator('button[data-card-index]')

// Flips a card and returns its picture name. Cards animate in when a game starts and
// ignore early taps, so the tap is retried until the card actually turns over.
async function flipAndRead(i) {
  const front = page.locator(`[role="img"][aria-label^="Card ${i + 1}:"]:not([aria-hidden])`)
  for (let attempt = 0; attempt < 5; attempt++) {
    await page.locator(`button[data-card-index="${i}"]`).click({ force: true })
    try {
      await front.waitFor({ timeout: 1500 })
      return (await front.getAttribute('aria-label')).replace(/^Card \d+: /, '').replace(', matched', '')
    } catch { /* tap was ignored; try again */ }
  }
  throw new Error(`Card ${i + 1} would not flip`)
}

// Waits until no unmatched card is still face up (a wrong guess flips back after a moment).
const settle = () => page.waitForFunction(() =>
  !document.querySelector('[role="img"][aria-label^="Card "]:not([aria-hidden]):not([aria-label$="matched"])'), null, { timeout: 5000 })

// Plays like a child with a good memory: flip a card, flip its known partner if we have
// seen it, otherwise flip a card we have not seen yet. Stops with a failure if it stalls.
async function playToWin() {
  const total = await cards().count()
  const faces = new Map() // card index -> picture name, for cards seen so far
  const matched = new Set()
  const indexes = [...Array(total).keys()]
  for (let turn = 0; matched.size < total; turn++) {
    assert.ok(turn < 30, 'game did not finish within 30 turns')
    await settle()
    const first = indexes.find(i => !matched.has(i))
    faces.set(first, await flipAndRead(first))
    const partner = indexes.find(i => i !== first && !matched.has(i) && faces.get(i) === faces.get(first))
    const second = partner ?? indexes.find(i => i !== first && !matched.has(i) && !faces.has(i))
    faces.set(second, await flipAndRead(second))
    if (faces.get(first) === faces.get(second)) matched.add(first).add(second)
    else await settle()
  }
}

test('home screen offers four board sizes', async () => {
  await page.goto(URL)
  await page.getByRole('button', { name: 'Play!' }).waitFor({ timeout: 10000 })
  for (const size of ['Cub', 'Baby', 'Mama', 'Papa']) {
    assert.ok(await page.getByRole('button', { name: new RegExp(size) }).first().isVisible(), `${size} is shown`)
  }
})

test('a Cub game can be played to a win and earns a sticker', { timeout: 90000 }, async () => {
  await page.getByRole('button', { name: /Cub/ }).first().click({ force: true })
  await page.getByRole('button', { name: 'Play!' }).click({ force: true })
  await cards().first().waitFor()
  assert.equal(await cards().count(), 6, 'Cub has 3 pairs')

  await playToWin()

  await page.getByText(/play again/i).first().waitFor({ timeout: 15000 })
  await page.getByText('New sticker!').waitFor()

  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('twinzy-data')))
  assert.equal(saved.state.totalWins, 1, 'one win is counted')
  assert.equal(saved.state.stickers.length, 1, 'one sticker is earned')
  assert.equal(saved.state.stickers[0].scene, null, 'the new sticker waits in the tray')
})

test('the sticker can be dragged onto the page and stays there', async () => {
  await page.goto(URL) // reload: the sticker must survive from localStorage
  await page.getByRole('button', { name: /Sticker book/ }).click({ force: true })

  // Only the first scene is open; the others unlock with more wins
  await page.getByRole('button', { name: /Beach scene, locked/ }).waitFor()

  const sticker = page.getByRole('button', { name: /in your tray/ })
  assert.equal(await sticker.count(), 1)
  const from = await sticker.boundingBox()
  const to = await page.getByRole('group', { name: /Meadow scene/ }).boundingBox()
  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2)
  await page.mouse.down()
  await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 8 })
  await page.mouse.up()

  await page.getByRole('button', { name: /sticker on the page/ }).waitFor()
  assert.equal(await sticker.count(), 0, 'the tray is empty')
  assert.ok(await page.getByText('All your stickers are on the page!').isVisible())

  // A sticker that has just been placed shows its toolbar: bigger and turn
  await page.getByRole('toolbar').waitFor()
  await page.getByRole('button', { name: 'Make it bigger' }).click()
  await page.getByRole('button', { name: 'Turn it right' }).click()

  await page.goto(URL)
  await page.getByRole('button', { name: /Sticker book/ }).click({ force: true })
  await page.getByRole('button', { name: /sticker on the page/ }).waitFor()
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('twinzy-data')))
  assert.equal(saved.state.stickers[0].scene, 'meadow')
  assert.ok(Math.abs(saved.state.stickers[0].scale - 1.2) < 0.001, 'the bigger size is saved')
  assert.equal(typeof saved.state.stickers[0].rot, 'number', 'the turn is saved')
})

test('the Vehicles theme can be chosen and its cards are used', async () => {
  await page.goto(URL)
  await page.getByRole('button', { name: 'Play!' }).waitFor({ timeout: 10000 })
  await page.getByRole('button', { name: /Animals|Food|Vehicles/ }).first().click({ force: true })
  await page.getByRole('button', { name: /Vehicles/ }).click({ force: true })
  await page.getByRole('button', { name: 'Play!' }).waitFor({ timeout: 10000 })
  assert.ok(await page.getByText('Vehicles').first().isVisible(), 'Home shows the chosen theme')

  await page.getByRole('button', { name: 'Play!' }).click({ force: true })
  await cards().first().waitFor()
  const face = await flipAndRead(0)
  const vehicles = ['Car', 'Bus', 'Train', 'Plane', 'Boat', 'Bike', 'Truck', 'Helicopter', 'Rocket', 'Tractor', 'Balloon', 'Digger']
  assert.ok(vehicles.includes(face), `${face} is a vehicle`)
})
