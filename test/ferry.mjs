// Play, change and extend the custom example. Only the geometry and import
// assertions look inside the model. The edits all go through the visible UI.
import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium, firefox, webkit } from 'playwright'

const entry = process.env.STUDIO_URL || new URL('../index.html', import.meta.url).href
const engine = process.env.BROWSER || 'chromium'
const browser = await { chromium, firefox, webkit }[engine].launch()
const tmp = await mkdtemp(join(tmpdir(), 'ferry-'))
const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, hasTouch: true })
if (entry.startsWith('file:')) await context.setOffline(true)
context.setDefaultTimeout(7000)
const errors = []
context.on('page', (page) => page.on('pageerror', (e) => errors.push(e.message)))
const p = await context.newPage()
const tap = (selector) => p.locator(selector).tap()
const frog = '#picture [data-key=dot1]'
const padFrog = '#sketchScene [data-key=dot1]'
const read = (el) => p.locator(el).innerText()
const play = p.frameLocator('iframe')
const getFile = async (selector) => {
  const [dl] = await Promise.all([p.waitForEvent('download'), tap(selector)])
  const path = join(tmp, dl.suggestedFilename())
  await dl.saveAs(path)
  return path
}
async function ride(doc, name) {
  await doc.locator(frog).waitFor()
  assert.equal(await doc.locator('.drive label').innerText(), name)
  await doc.locator('#picture [data-key=dot2]').tap()
  await doc.locator('.flipCard').nth(1).tap()
  assert.match(await doc.locator('.turned').innerText(), /green hat/)
  await doc.locator('nav button').first().tap()
  await doc.locator('#picture [data-key=dot3]').tap()
  assert.match(await doc.locator('#sections').innerText(), /falling crowns/)
  await doc.locator('nav button').first().tap()
  await doc.locator('#slider').press('Home')
  const from = await doc.locator(frog).boundingBox()
  await doc.locator('#slider').press('End')
  const to = await doc.locator(frog).boundingBox()
  assert.ok(to.x > from.x + 80)
  await doc.locator('.piece[data-index="1"]').tap()
  await doc.locator(frog).tap()
  await doc.locator('.playBar.retry').waitFor()
  await doc.locator('.piece[data-index="0"]').tap()
  await doc.locator(frog).tap()
  await doc.locator('.answers button').nth(1).tap()
  await doc.locator('.quiz .green').tap()
  assert.equal(await doc.locator('h1').innerText(), 'The royal parade')
  assert.equal(await doc.locator('.drive label').innerText(), 'Parade')
  await doc.locator('#slider').press('End')
  await doc.locator('.piece[data-index="0"]').tap()
  await doc.locator(frog).tap()
  await doc.locator('.piece.landed').waitFor()
  await doc.locator('nav button').first().tap()
}
async function fit() {
  // Force an extreme nudge, then check both screen layouts at all 101 positions.
  await p.locator('#dial').press('Home')
  for (let i = 0; i < 12; i++) await p.locator(frog).press('ArrowRight')
  const clips = await p.evaluate(() => {
    const spec = scene(context(), starter())
    return ['wide', 'tall'].flatMap((size) => {
      const frame = spec[size]
      return Array.from({ length: 101 }, (_, i) => Playroom.resolveConnected(frame, i))
        .filter((r) => r.controls.some(({ box: b }) =>
          b.left < 0 || b.top < 0 || b.right > r.width || b.bottom > r.height))
        .map(() => size)
    })
  })
  assert.deepEqual(clips, [])
  await p.locator('#dial').press('End')
  const finish = await p.locator(frog).boundingBox()
  await tap('#arrange')
  await tap('#sketchStart')
  await p.locator(padFrog).press('ArrowDown')
  await tap('#sketchUse')
  await p.locator('#dial').press('End')
  const after = await p.locator(frog).boundingBox()
  assert.ok(Math.abs(finish.x - after.x) < 1 && Math.abs(finish.y - after.y) < 1)
}
async function edit() {
  await tap(frog)
  await tap('#arrange')
  await tap('#sketchIcon')
  await tap('#iconList button[aria-label="Cat"]')
  await tap('#sketchIcon')
  await tap('#clearIcon')
  assert.equal(await read('#sketchIcon'), '＋ Sticker')
  await p.keyboard.press('Control+z')
  assert.equal(await read('#sketchIcon'), 'Change sticker')
  await tap('#sketchStill')
  assert.ok(await p.isHidden('#motionName'))
  await tap('#sketchUndo')
  await tap('#sketchRedo')
  assert.ok(await p.isHidden('#motionName'))
  await tap('#sketchUndo')
  await p.fill('#motionName', 'Paddle')
  await tap('[data-mode=join]')
  await tap('#trails [value=Curve]')
  await tap('[data-mode=pen]')
  await tap('[aria-label="Marker stroke"]')
  const paper = p.locator('#sketchScene')
  await paper.scrollIntoViewIfNeeded()
  const rect = await paper.boundingBox()
  await p.mouse.move(rect.x + rect.width * .45, rect.y + 20)
  await p.mouse.down()
  await p.mouse.move(rect.x + rect.width * .55, rect.y + 18, { steps: 5 })
  await p.mouse.up()
  await p.keyboard.press('Escape')
  await p.locator('#discardSketch').getByText('Keep drawing').click()
  await tap('#sketchUse')
  assert.equal(await read('#drive label'), 'Paddle')
  await tap('#preview')
  await ride(play, 'Paddle')
  await tap('#edit')
  await tap('#save')
  const backup = await getFile('#backup')
  const html = await getFile('#export')
  const saved = JSON.parse(await readFile(backup, 'utf8'))
  assert.equal(saved.sketch.nodes[0].icon, 'Cat')
  assert.equal(saved.sketch.paths.at(-1).pen, 'Marker')
  assert.equal(saved.sketch.trail, 'Curve')
  await tap('#copies [data-close]')
  await tap('#back')
  await p.setInputFiles('#import', backup)
  await p.locator(frog).waitFor()
  assert.equal(await read('#drive label'), 'Paddle')
  const site = await context.newPage()
  await context.setOffline(true)
  await site.setViewportSize({ width: 375, height: 812 })
  await site.goto(pathToFileURL(html).href)
  await ride(site, 'Paddle')
  await site.locator('#picture [data-key=dot4]').tap()
  assert.equal(await site.locator('h1').innerText(), 'Comet Cove')
}
async function extend() {
  await tap('#arrange')
  await tap('[data-mode=add]')
  const surface = p.locator('#sketchScene')
  const box = await surface.boundingBox()
  await surface.tap({ position: { x: box.width / 2, y: box.height * .82 } })
  await p.fill('#sketchName', 'Cove')
  await tap('#sketchUse')
  const cove = '#picture [data-key=dot4]'
  await tap(cove)
  await tap('#connect')
  await p.fill('#newName', 'Comet Cove')
  await tap('#newForm .green')
  await p.fill('#writing', 'Two meteors, please!')
  await p.locator('#pages button').first().tap()
  await tap(cove)
  await tap('#arrange')
  assert.equal(await p.inputValue('#sketchName'), 'Cove')
  await tap('#sketchCancel')
  await tap('#preview')
  await play.locator(cove).tap()
  assert.equal(await play.locator('h1').innerText(), 'Comet Cove')
  await play.locator('nav button').first().tap()
  await tap('#edit')
}
async function legacy() {
  // Drawings saved by the first board have none of the optional styles.
  const old = await p.evaluate(() => JSON.parse(document.querySelector('#ferryExample').textContent))
  delete old.sketch.trail
  delete old.sketch.motion
  for (const node of old.sketch.nodes) delete node.icon
  for (const path of old.sketch.paths) delete path.pen
  const importProject = (data) => p.setInputFiles('#import', {
    name: 'map.playroom', mimeType: 'application/octet-stream', buffer: Buffer.from(JSON.stringify(data)),
  })
  for (const [target, key, value] of [
    [old.sketch, 'trail', 'unknown'], [old.sketch.nodes[0], 'icon', 'unknown'],
    [old.sketch.paths[0], 'pen', 'unknown'], [old.sketch, 'motion', 'Too many letters in this slider'],
  ]) {
    target[key] = value
    await importProject(old)
    await tap('#notice [data-close]')
    delete target[key]
  }
  await importProject(old)
  await p.locator(frog).waitFor()
  assert.equal(await read('#drive label'), 'Move')
  await tap('#arrange')
  assert.equal(await read('#sketchIcon'), '＋ Sticker')
  await tap('#sketchCancel')
  await tap('#back')
}
async function small() {
  await p.setViewportSize({ width: 320, height: 568 })
  await tap('#arrange')
  await tap('[data-mode=pen]')
  await p.locator('#sketchPad').evaluate((pad) => { pad.scrollTop = 0 })
  const box = await p.locator('#sketchSurface').boundingBox()
  assert.ok(box.y + box.height <= 550, JSON.stringify(box))
  assert.ok(await p.locator('#sketchPad').evaluate((d) => d.clientWidth === d.scrollWidth))
  await tap('#sketchCancel')
  await tap('#preview')
  await ride(play, 'Ferry ride')
  await tap('#edit')
  await p.setViewportSize({ width: 1280, height: 900 })
}
try {
  const example = await context.newPage()
  await example.goto(new URL('examples/Frog-Ferry.html', entry).href)
  await ride(example, 'Ferry ride')
  await example.close()
  await p.goto(entry)
  await legacy()
  console.log(engine, 'legacy drawing defaults and unsupported style rejection')
  await tap('a[href="#remix-ferry"]')
  await p.locator(frog).waitFor()
  await small()
  console.log(engine, 'small-screen paper, clues, retry, moving target, quiz and parade')
  await fit()
  console.log(engine, '101 positions in both frames and independent endpoints')
  await extend()
  console.log(engine, 'new stop, new linked page and return to the selected button')
  await edit()
  console.log(engine, 'sticker edit, motion, marker, curve, redo, safe cancel, project and offline ferry')
  assert.deepEqual(errors, [])
} finally {
  if (errors.length) console.error(errors)
  await browser.close()
  await rm(tmp, { recursive: true, force: true })
}
