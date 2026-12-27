import { choose } from './choose.mjs'
import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium, firefox, webkit } from 'playwright'

const engine = process.env.BROWSER || 'chromium'
const entry = process.env.STUDIO_URL || new URL('../index.html', import.meta.url).href
const browser = await { chromium, firefox, webkit }[engine].launch()
const dir = await mkdtemp(join(tmpdir(), 'studio-parts-'))
const errors = []
const cases = {
  garden: ['item3', 'item3petal0', 0, -26, 'item3petal0', 10, 8],
  lift: ['tower0', 'item0', 0, 26, 'item2', 0, 21],
  gears: ['hub0', 'item0', 0, -18, 'item1', 8, 6],
  tree: ['fork0', 'leaf0', 0, 18, 'leaf1', 0, 12],
  hive: ['hiveTitle', 'item0', 0, 14, 'item0', -14, -14],
  orbit: ['globe', 'planet0', -18, 0, 'planet2', 12, 0],
}
async function open(width = 1320, touch = false) {
  const p = await browser.newPage({ viewport: { width, height: 858 }, hasTouch: touch })
  p.setDefaultTimeout(6500)
  p.on('pageerror', (e) => errors.push(e.message))
  if (entry.startsWith('file:')) await p.context().setOffline(true)
  return p
}
const part = (p, key) => p.locator('#workBoard [data-layer="' + key + '"]')
async function at(p, key) {
  const b = await part(p, key).boundingBox()
  assert(b, key)
  return [b.x + b.width / 2, b.y + b.height / 2]
}
async function drag(p, key, dx, dy, cancel = false) {
  const [x, y] = await at(p, key)
  const width = (await p.inputValue('#workSize')) === 'wide' ? 1000 : 520
  const ratio = (await p.locator('#workBoard').boundingBox()).width / width
  await p.mouse.move(x, y)
  await p.mouse.down()
  await p.mouse.move(x + dx * ratio, y + dy * ratio, { steps: 4 })
  if (cancel) await p.keyboard.press('Escape')
  await p.mouse.up()
  assert.equal(await p.inputValue('#workPart'), key)
}
const delta = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
async function check(p) {
  await p.click('#workCheck')
  const result = await p.innerText('#workResult')
  assert.match(result, /Button centers are clear on both screens/)
}
async function download(p, id) {
  const [file] = await Promise.all([p.waitForEvent('download'), p.click(id)])
  const path = join(dir, file.suggestedFilename())
  await file.saveAs(path)
  return path
}
async function signature(root) {
  return root
    .locator('#picture .pr-drawing-layer')
    .evaluateAll((nodes) =>
      nodes.map((l) => [
        l.dataset.layer,
        l.style.transform,
        l.querySelector('.pr-thread')?.getAttribute('d'),
      ])
    )
}
async function audit(p, key) {
  if (engine !== 'chromium') return
  await p.addScriptTag({ path: createRequire(import.meta.url).resolve('axe-core/axe.min.js') })
  const issues = await p.evaluate(async () =>
    (
      await window.axe.run(document.querySelector('#workshop'))
    ).violations.map((i) => [i.id, i.nodes[0].target])
  )
  assert.deepEqual(issues, [], key + ' ' + JSON.stringify(issues))
}
async function journey(key, [handle, follower, dx, dy, detail, mx, my]) {
  const p = await open()
  await p.goto(new URL('gallery/index.html', entry).href)
  await p.click('#card-' + key + ' .layout')
  await part(p, handle).waitFor()
  const original = await signature(p)
  await audit(p, key)
  await check(p)
  for (const size of ['wide', 'tall']) {
    await choose(p, '#workSize', size)
    const first = await at(p, handle),
      other = await at(p, follower)
    await drag(p, handle, dx, dy, true)
    assert.ok(delta(first, await at(p, handle)) < 0.1)
    await drag(p, handle, dx, dy)
    assert.ok(delta(first, await at(p, handle)) > 2, key + ' ' + size + ' ' + handle + ' blocked')
    assert.ok(delta(other, await at(p, follower)) > 2, key + ' ' + size + ' ' + follower + ' left behind')
    await p.click('#workUndo')
    assert.ok(delta(other, await at(p, follower)) < 0.1)
    await p.click('#workRedo')
    const before = await at(p, detail)
    await drag(p, detail, mx, my)
    assert.ok(delta(before, await at(p, detail)) > 1, key + ' ' + size + ' ' + detail + ' blocked')
    await check(p)
    const placed = await at(p, detail)
    await p.click('#workReset')
    await p.click('#workUndo')
    assert.ok(delta(placed, await at(p, detail)) < 0.1)
    await p.locator('#workDial').press('End')
    assert.equal(await p.inputValue('#workDial'), '100')
    await p.locator('#workDial').press('Home')
    assert.equal(await p.inputValue('#workDial'), '0')
    await p.click('#workUndo')
    assert.equal(await p.inputValue('#workDial'), '100')
    await p.click('#workRedo')
    assert.equal(await p.inputValue('#workDial'), '0')
    await choose(p, '#workPart', handle)
    await p.locator('#workBoard').press('ArrowDown')
    assert.equal(await p.isEnabled('#workUndo'), true)
    await check(p)
  }
  await p.click('#useLayout')
  const final = await signature(p)
  assert.notDeepEqual(original, final)
  await p.click('#undo')
  assert.deepEqual(await signature(p), original)
  await p.click('#redo')
  assert.deepEqual(await signature(p), final)
  await p.getByText('Saved here ✓').waitFor()
  await p.reload()
  await p.locator('#saved button').first().click()
  assert.deepEqual(await signature(p), final)
  await p.click('#preview')
  const frame = p.frameLocator('#visitor iframe')
  await frame.locator('#picture .pr-hit').first().waitFor()
  assert.deepEqual(await signature(frame), final)
  const link = key === 'tree' ? 'fork0' : key === 'orbit' ? 'planet0' : 'item0'
  const home = await frame.locator('h1').textContent()
  await frame.locator('#picture [data-key="' + link + '"]').press('Enter')
  assert.notEqual(await frame.locator('h1').textContent(), home)
  await p.click('#edit')
  await p.click('#save')
  const backup = await download(p, '#backup')
  const data = JSON.parse(await readFile(backup))
  for (const v of ['wide', 'tall']) assert.ok(Object.keys(data.layout[v]).length)
  const site = await download(p, '#export')
  const visitor = await open()
  await visitor.context().setOffline(true)
  await visitor.goto(pathToFileURL(site).href)
  assert.deepEqual(await signature(visitor), final)
  assert.equal(await visitor.locator('#workshop').count(), 0)
  await visitor.setViewportSize({ width: 375, height: 812 })
  await visitor.waitForFunction(
    () => document.querySelector('#picture .pr-drawing')?.style.width === '520px'
  )
  const tall = await signature(visitor)
  await visitor.locator('#picture [data-key="' + link + '"]').press('Enter')
  assert.notEqual(await visitor.locator('h1').textContent(), home)
  await visitor.close()
  const fresh = await open(375)
  await fresh.goto(entry)
  await fresh.setInputFiles('#import', backup)
  await fresh.locator('#picture .pr-hit').first().waitFor()
  assert.deepEqual(await signature(fresh), tall)
  await fresh.click('#arrange')
  assert.equal(await fresh.inputValue('#workSize'), 'tall')
  await check(fresh)
  await fresh.click('#cancelLayout')
  await fresh.close()
  await p.close()
  console.log(
    engine,
    key,
    'groups, detail, cancel, undo, both frames, preview, reload, import and offline site passed'
  )
}
async function touch() {
  const p = await open(375, true)
  await p.goto(new URL('#parts/garden', entry).href)
  const cdp = await p.context().newCDPSession(p)
  const key = 'item3petal0'
  await part(p, key).waitFor()
  async function gesture(miss, end) {
    const r = await part(p, key).boundingBox()
    const x = r.x + r.width + miss,
      y = r.y + r.height / 2
    for (let i = 0; i <= 6; i++)
      await cdp.send('Input.dispatchTouchEvent', {
        type: i ? 'touchMove' : 'touchStart',
        touchPoints: [{ x: x + i * 3, y: y + i }],
      })
    await cdp.send('Input.dispatchTouchEvent', { type: end, touchPoints: [] })
    assert.equal(await p.inputValue('#workPart'), key)
  }
  const initial = await at(p, key)
  await drag(p, key, 1, 1)
  assert.ok(await p.isDisabled('#workUndo'))
  await gesture(4, 'touchCancel')
  assert.deepEqual(initial, await at(p, key))
  await gesture(4, 'touchEnd')
  assert.notDeepEqual(initial, await at(p, key))
  await p.tap('#workUndo')
  assert.deepEqual(initial, await at(p, key))
  await p.tap('#zoom')
  await p.tap('#workGrid')
  await gesture(-10, 'touchEnd')
  assert.ok(await p.isEnabled('#workUndo'))
  await check(p)
  await p.tap('#cancelLayout')
  await p.tap('#arrange')
  assert.deepEqual(initial, await at(p, key))
  await p.close()
  console.log('Touch halo, cancellation, tap tolerance, zoom, snapping and discard passed')
}
try {
  if (engine === 'chromium') await touch()
  for (const [key, trial] of Object.entries(cases)) await journey(key, trial)
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  await rm(dir, { recursive: true, force: true })
}
