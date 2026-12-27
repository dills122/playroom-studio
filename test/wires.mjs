import { choose } from './choose.mjs'
import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium, firefox, webkit } from 'playwright'
const engine = process.env.BROWSER || 'chromium'
const browser = await { chromium, firefox, webkit }[engine].launch()
const entry = process.env.STUDIO_URL || new URL('../index.html', import.meta.url).href
const errors = []
const dir = await mkdtemp(join(tmpdir(), 'wire-test-'))
async function open(width = 1310) {
  const page = await browser.newPage({
    viewport: { width, height: 884 },
    hasTouch: width < 600 && engine === 'chromium',
  })
  page.setDefaultTimeout(7500)
  page.on('pageerror', (e) => {
    errors.push(e.message)
    console.error(e.message)
  })
  if (entry.startsWith('file:')) await page.context().setOffline(true)
  return page
}
const grip = (key) => '.wireGrip[data-wire="' + key + '"] .knob'
const center = async (p, selector) => {
  const r = await p.locator(selector).first().boundingBox()
  assert(r, selector)
  return [r.x + r.width / 2, r.y + r.height / 2]
}
const dot = (k) => '#workBoard [data-layer="' + k + '"]'
const picture = '#workOverlay .piece'
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
const close = (a, b, reason) => assert.ok(dist(a, b) < 1.5, reason + ' ' + a + ' ' + b)
async function drag(p, selector, dx, dy, cancel = false) {
  const [x, y] = await center(p, selector)
  await p.mouse.move(x, y)
  await p.mouse.down()
  await p.mouse.move(x + dx, y + dy, { steps: 5 })
  if (cancel) await p.keyboard.press('Escape')
  await p.mouse.up()
}
async function check(p) {
  await p.click('#workCheck')
  assert.match(await p.innerText('#workResult'), /Button centers are clear on both screens/)
}
async function download(p, id) {
  const [file] = await Promise.all([p.waitForEvent('download'), p.click(id)])
  const path = join(dir, file.suggestedFilename())
  await file.saveAs(path)
  return path
}
async function site(p) {
  await p.locator('#picture [data-layer=globe]').waitFor()
  close(
    await center(p, '#picture [data-layer=globe]'),
    await center(p, '#pieces .piece'),
    'Carrier slipped'
  )
}
async function orbit() {
  const p = await open()
  await p.goto(new URL('#layout/orbit', entry).href)
  await p.click('#wiresMode')
  await p.locator(grip('solar')).waitFor()
  assert.equal(await p.inputValue('#wireParent'), 'ring')
  if (engine === 'chromium') {
    await p.addScriptTag({ path: createRequire(import.meta.url).resolve('axe-core/axe.min.js') })
    const issues = await p.evaluate(async () =>
      (
        await window.axe.run(document.querySelector('#workshop'))
      ).violations.map((i) => [i.id, i.nodes[0].target])
    )
    assert.deepEqual(issues, [])
  }
  for (const size of ['wide', 'tall']) {
    await choose(p, '#workSize', size)
    const origin = await center(p, picture)
    const before = await center(p, dot('planet0'))
    await drag(p, grip('solar'), -16, 0, true)
    close(await center(p, picture), origin, 'Escape changed a pin')
    await drag(p, grip('solar'), -16, 0)
    const after = await center(p, picture)
    assert.ok(dist(origin, after) > 4, 'orbit did not move ' + size)
    const planet = await center(p, dot('planet0'))
    close(
      [planet[0] - before[0], planet[1] - before[1]],
      [after[0] - origin[0], after[1] - origin[1]],
      'Planet drifted'
    )
    close(await center(p, dot('globe')), after, 'Center detached')
    await choose(p, '#wireParent', '')
    await drag(p, grip('solar'), 12, 0)
    close(await center(p, picture), after, 'Loose art moved')
    await p.click('#workUndo')
    await p.click('#workUndo')
    assert.equal(await p.inputValue('#wireParent'), 'ring')
    await p.click('#partsMode')
    close(await center(p, dot('globe')), await center(p, picture), 'Parts mismatch')
    await p.click('#wiresMode')
    const axis = size === 'wide' ? 'x' : 'y'
    const handle = grip('radius' + axis)
    const r = await center(p, handle)
    await drag(p, handle, axis === 'x' ? -26 : 0, axis === 'y' ? -25 : 0)
    assert.ok(dist(r, await center(p, handle)) > 2, 'Ring size unchanged ' + size)
    await p.locator('#workDial').press('End')
    close(await center(p, dot('globe')), await center(p, picture), 'Tilt lost the picture')
    await check(p)
  }
  await p.click('#useLayout')
  await site(p)
  await p.getByText('Saved here ✓').waitFor()
  await p.reload()
  await p.locator('#saved button').first().click()
  await site(p)
  await p.click('#preview')
  const preview = p.frameLocator('#visitor iframe')
  await site(preview)
  await preview.locator('#pieces .piece').press('Enter')
  await preview.locator('#pieces .piece').press('ArrowLeft')
  await p.keyboard.press('Escape')
  await site(preview)
  await preview.locator('#restart').click()
  await site(preview)
  await p.click('#edit')
  await p.click('#save')
  const backup = await download(p, '#backup')
  const data = JSON.parse(await readFile(backup))
  for (const size of ['wide', 'tall']) {
    assert.ok(data.layout[size].solar[0] < 0)
    assert.ok(data.layout[size].ringSize.some((n) => n < 0))
    assert.equal(data.pages[0].art[0].pin[size].group, 'ring')
  }
  const url = await download(p, '#export')
  const fresh = await open(390)
  await fresh.goto(entry)
  await fresh.setInputFiles('#import', backup)
  await site(fresh)
  await fresh.context().setOffline(true)
  await fresh.goto(pathToFileURL(url).href)
  await site(fresh)
  await fresh.locator('#pieces .piece').click()
  await fresh.locator('#picture [data-key=planet0]').click()
  await fresh.waitForFunction(() => document.querySelector('h1').textContent !== 'Moon Mail')
  await fresh.close()
  await p.close()
  console.log('Moon Mail moved, resized, unpinned, undone, reloaded, restored and played offline')
}
async function others() {
  const p = await open()
  for (const [key, group, child] of [
    ['garden', 'gardenRig', 'item2'],
    ['gears', 'gearRig', 'item0'],
    ['lift', 'liftRig', 'item2'],
    ['tree', 'tree', 'leaf1'],
    ['hive', 'cluster', 'item0'],
  ]) {
    await p.goto(new URL('#wireframe/' + key, entry).href)
    await p.locator(grip(group)).waitFor()
    const before = await center(p, dot(child)),
      loose = await center(p, picture)
    await drag(p, grip(group), 12, 9)
    assert.ok(dist(before, await center(p, dot(child))) > 3, key + ' child did not follow')
    close(loose, await center(p, picture), key + ' loose piece shifted')
    await check(p)
    await p.click('#workUndo')
    await choose(p, '#wirePicture', '0')
    await choose(p, '#wireParent', group)
    await drag(p, grip(group), 11, 7)
    assert.ok(dist(loose, await center(p, picture)) > 3, key + ' attached piece stayed put')
    await p.click('#workUndo')
    await p.click('#workUndo')
    assert.equal(await p.inputValue('#wireParent'), '')
    await p.goto('about:blank')
    console.log(key, 'loose and pinned movement passed')
  }
  await p.close()
}
async function snap() {
  for (const [key, route] of [
    ['orbit', 'orbit'],
    ['lift', 'cable'],
  ]) {
    const p = await open()
    await p.goto(entry)
    await p.click('[data-starter=' + key + ']')
    await p.click('[aria-label="Add Star"]')
    await p.click('#arrange')
    await p.click('#wiresMode')
    const badge = '.wirePin .knob'
    const path = '.wirePath[data-route=' + route + '] .wireLine'
    const pos = () =>
      p.locator(path).evaluate((el) => {
        const p = el.getPointAtLength(el.getTotalLength() * 0.34).matrixTransform(el.getScreenCTM())
        return [p.x, p.y]
      })
    const origin = await center(p, badge),
      dest = await pos()
    await drag(p, badge, dest[0] - origin[0], dest[1] - origin[1])
    assert.equal(await p.inputValue('#wireParent'), 'ride:' + route)
    close(await center(p, picture), dest, 'Snap on ' + route)
    await p.locator('#workDial').press('Home')
    close(await center(p, picture), await pos(), 'Slider detached a sticker from ' + route)
    await p.locator('#workDial').press('End')
    close(await center(p, picture), await pos(), 'Slider detached a sticker from ' + route)
    await p.click('#useLayout')
    await p.locator('#size').press('ArrowRight')
    await p.click('#save')
    const file = await download(p, '#backup')
    const data = JSON.parse(await readFile(file))
    assert.equal(data.pages[0].art[0].pin.wide.path, route)
    await p.close()
    console.log('Sticker stuck to moving ' + route)
  }
}
async function touch() {
  const p = await open(375)
  await p.goto(new URL('#wireframe/orbit', entry).href)
  const handle = grip('solar')
  await p.locator(handle).waitFor()
  const [x, y] = await center(p, handle)
  const cdp = await p.context().newCDPSession(p)
  for (let i = 0; i < 8; i++)
    await cdp.send('Input.dispatchTouchEvent', {
      type: i ? 'touchMove' : 'touchStart',
      touchPoints: [{ x: x - i, y: y + i * 2 }],
    })
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  assert.ok(dist([x, y], await center(p, handle)) > 6)
  close(await center(p, picture), await center(p, handle), 'touch')
  await p.tap('#workUndo')
  close([x, y], await center(p, handle), 'touch undo')
  await p.close()
  console.log('Touch drag on the tall orbit passed')
}
try {
  await snap()
  await orbit()
  await others()
  if (engine === 'chromium') await touch()
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  await rm(dir, { recursive: true, force: true })
}
