// Start on actual blank paper. Build a linked map without a stock illustration.
import { strict as assert } from 'node:assert'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { pathToFileURL } from 'node:url'
import { chromium, firefox, webkit } from 'playwright'
import { choose } from './choose.mjs'

const entry = process.env.STUDIO_URL || new URL('../index.html', import.meta.url).href
const engine = process.env.BROWSER || 'chromium'
const browser = await { chromium, firefox, webkit }[engine].launch()
const tmp = await mkdtemp(join(tmpdir(), 'studio-drawing-'))
const errors = []
const context = await browser.newContext({ hasTouch: true, viewport: { width: 1200, height: 900 } })
if (entry.startsWith('file:')) await context.setOffline(true)
context.on('page', (tab) => tab.on('pageerror', (e) => errors.push(e.message)))
context.setDefaultTimeout(5500)
const p = await context.newPage()
const tap = (s) => p.locator(s).tap()
const dot = '#picture [data-key=dot1]'
const padDot = '#sketchScene [data-key=dot1]'
const ink = '[data-layer=ink] path'
const preview = p.frameLocator('iframe')

async function at(x, y) {
  const r = await p.locator('#sketchScene').boundingBox()
  return [r.x + x * r.width, r.y + y * r.height]
}
async function stroke() {
  await p.mouse.move(...await at(0.2, 0.3))
  await p.mouse.down()
  await p.mouse.move(...await at(0.5, 0.1), { steps: 10 })
  await p.mouse.move(...await at(0.8, 0.3), { steps: 10 })
  await p.mouse.up()
}
async function download(selector) {
  const [file] = await Promise.all([p.waitForEvent('download'), tap(selector)])
  const path = join(tmp, file.suggestedFilename())
  await file.saveAs(path)
  return path
}
async function switcher() {
  await p.goto(entry)
  await tap('#blank')
  await p.fill('#writing', 'Keep the frog!')
  await tap('[aria-label="Add Frog"]')
  for (const key of ['orbit', 'lift', 'gears', 'garden', 'hive', 'tree']) {
    await tap('#pickDrawing')
    assert.equal(await p.locator('#drawingList .pick').count(), 6)
    await tap('[data-scene=' + key + ']')
    await p.locator('#picture .pr-hit').first().waitFor()
    assert.equal(await p.evaluate(() => project.starter), key)
    assert.equal(await p.inputValue('#writing'), 'Keep the frog!')
    assert.equal(await p.locator('#pieces .piece').count(), 1)
    await tap('#undo')
    assert.ok(await p.isHidden('#picture'))
  }
  await tap('#pickDrawing')
  await tap('#makeSketch')
  await stroke()
  await tap('#sketchCancel')
  await tap('#discardChanges')
  assert.ok(await p.isHidden('#picture'))
  await tap('#back')
  console.log(engine, 'all six drawings from blank, keeping words and pieces, cancel and undo')
}
async function journey() {
  await p.goto(entry + '#blank')
  await p.fill('#heading', 'Cloud map')
  await tap('#pickDrawing')
  await tap('#makeSketch')
  assert.ok(await p.isDisabled('#sketchUse'))
  await tap('[aria-label="Berry pen"]')
  await stroke()
  assert.equal(await p.locator('#sketchScene ' + ink).count(), 1)
  await tap('[data-mode=erase]')
  await p.touchscreen.tap(...await at(0.5, 0.1))
  assert.ok(await p.isDisabled('#sketchUse'))
  await tap('#sketchUndo')
  await tap('#sketchUse')
  await p.locator('#picture ' + ink).waitFor()
  assert.ok(await p.isHidden('#drive') && await p.isHidden('#linkTab'))
  await tap('#arrange')
  await tap('[data-mode=add]')
  for (const [x, label] of [[0.22, 'Forest'], [0.76, 'Fort']]) {
    await p.touchscreen.tap(...await at(x, 0.48))
    await p.fill('#sketchName', label)
  }
  await tap('[data-mode=join]')
  await tap(padDot)
  await tap('#sketchScene [data-key=dot2]')
  await p.locator('#sketchScene [data-layer=line0]').waitFor()
  await tap('#sketchFinish')
  await p.mouse.move(...await at(0.22, 0.48))
  await p.mouse.down()
  await p.mouse.move(...await at(0.4, 0.78), { steps: 8 })
  await p.mouse.up()
  const end = await p.locator(padDot).boundingBox()
  await p.locator('#sketchMotion').press('Home')
  assert.ok((await p.locator(padDot).boundingBox()).y < end.y - 35)
  await tap('#sketchShape')
  assert.equal(await p.locator('#sketchScene .pr-hit').count(), 2)
  if (engine === 'chromium' && entry.startsWith('file:')) {
    await p.addScriptTag({ path: createRequire(import.meta.url).resolve('axe-core/axe.min.js') })
    const issues = await p.evaluate(async () =>
      (await axe.run()).violations.map((v) => [v.id, v.nodes.map((n) => n.target)]))
    assert.deepEqual(issues, [])
  }
  await tap('#sketchUse')
  await tap(dot)
  await tap('#connect')
  await p.fill('#newName', 'Secret forest')
  await tap('#newForm .green')
  await tap('#quickStart [data-add=drawing]')
  await tap('#makeSketch')
  assert.ok(await p.isDisabled('#sketchUse'))
  await tap('[data-mode=add]')
  await p.locator('#sketchSurface').press('Enter')
  await p.locator(padDot).press('ArrowRight')
  await p.fill('#sketchName', 'Tree')
  await tap('#sketchUse')
  await p.locator('#pages button').first().tap()
  await tap('#pickDrawing')
  await tap('[data-scene=garden]')
  await tap('#swap')
  assert.equal(await p.locator(dot).count(), 0)
  await tap('#undo')
  await p.locator(dot).waitFor()
  await tap('[aria-label="Add Frog"]')
  await tap('#playRule')
  await p.check('input[name=mode][value=drop]')
  await choose(p, '#target', 'button:dot2')
  await p.fill('#ruleText', 'Guard the fort!')
  await tap('#applyPlay')
  await tap('#preview')
  await visit(preview)
  await tap('#edit')
  await tap('#save')
  const backup = await download('#backup')
  const html = await download('#export')
  const site = JSON.parse(await readFile(backup, 'utf8'))
  assert.deepEqual(site.sketch.joins, [['dot1', 'dot2']])
  assert.equal(site.pages[1].drawing.sketch.nodes[0].x, 22)
  assert.equal(site.buttons.dot1.page, site.pages[1].id)
  assert.doesNotMatch(await readFile(html, 'utf8'), /Playroom starter artwork/)
  await tap('#copies [data-close]')
  await tap('#back')
  await p.reload()
  await p.locator('#saved button').filter({ hasText: 'Cloud map' }).first().tap()
  await p.locator(dot).waitFor()
  await tap('#back')
  await p.setInputFiles('#import', backup)
  await p.locator(dot).waitFor()
  await tap('#arrange')
  await tap('#sketchDelete')
  await tap('#sketchUndo')
  await tap('#sketchUse')
  await tap('#preview')
  await visit(preview)
  const standalone = await context.newPage()
  await standalone.setViewportSize({ width: 360, height: 800 })
  await context.setOffline(true)
  await standalone.goto(pathToFileURL(html).href)
  await visit(standalone)
  console.log(engine, 'ink, eraser, buttons, connecting line, motion, linked page, swap, undo, preview, autosave, project file and offline website')
}
async function visit(doc) {
  await doc.locator(dot).waitFor()
  await doc.locator('#picture ' + ink).waitFor()
  const before = await doc.locator(dot).boundingBox()
  await doc.locator('#slider').press('End')
  assert.ok((await doc.locator(dot).boundingBox()).x > before.x + 20)
  await doc.locator('#pieces .piece').tap()
  await doc.locator('#picture [data-key=dot2]').tap()
  assert.match(await doc.locator('.playBar').innerText(), /Guard the fort!/)
  await doc.locator(dot).tap()
  assert.equal(await doc.locator('h1').innerText(), 'Secret forest')
  assert.equal(await doc.locator(dot).getAttribute('aria-label'), 'Tree')
}
async function narrow() {
  await p.setViewportSize({ width: 360, height: 780 })
  await p.goto(entry + '#blank')
  await tap('#pickDrawing')
  await tap('#makeSketch')
  await tap('[data-mode=add]')
  await p.touchscreen.tap(...await at(0.28, 0.32))
  assert.ok(await p.locator('#sketchPad').evaluate((el) => el.clientWidth >= el.scrollWidth))
  await tap('#sketchFinish')
  await p.locator('#sketchScene').scrollIntoViewIfNeeded()
  if (engine === 'chromium') {
    const cdp = await context.newCDPSession(p)
    for (let step = 0; step <= 5; step++) {
      const [x, y] = await at(0.28 + step * 0.075, 0.32 + step * 0.065)
      await cdp.send('Input.dispatchTouchEvent', {
        type: step ? 'touchMove' : 'touchStart', touchPoints: [{ x, y }],
      })
    }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    await cdp.detach()
  } else await p.touchscreen.tap(...await at(0.66, 0.65))
  await tap('#sketchUse')
  await p.locator('#drive').waitFor()
  assert.ok(await p.evaluate(() => project.sketch.nodes[0].endX > 60))
  await tap('#back')
}
try {
  await switcher()
  await narrow()
  await p.setViewportSize({ width: 1200, height: 900 })
  await journey()
  assert.deepEqual(errors, [])
} finally {
  if (errors.length) console.error(errors)
  await browser.close()
  await rm(tmp, { recursive: true, force: true })
}
