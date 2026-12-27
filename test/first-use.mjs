// Reproduce the first-use walkthroughs against the actual Studio controls.
import assert from 'node:assert/strict'
import { chromium, firefox, webkit } from 'playwright'
import { choose } from './choose.mjs'
const engine = process.env.BROWSER || 'chromium'
const b = await { chromium, firefox, webkit }[engine].launch()
const entry = process.env.STUDIO_URL || new URL('../index.html', import.meta.url).href
const p = await b.newPage({ hasTouch: true, reducedMotion: 'reduce' })
p.setDefaultTimeout(6000)
const errors = []
p.on('pageerror', (e) => errors.push(e.message))
async function open(key, width = 1280, height = 800) {
  await p.goto('about:blank')
  await p.setViewportSize({ width, height })
  await p.goto(entry)
  await p.click('[data-starter=' + key + ']')
  await p.evaluate(() => document.fonts.ready)
}
async function center(s) {
  const r = await p.locator(s).first().boundingBox()
  return [r.x + r.width / 2, r.y + r.height / 2]
}
async function visible(s) {
  const r = await p.locator(s).boundingBox()
  assert.ok(r && r.y >= 0 && r.y + r.height <= p.viewportSize().height, s + ' is reachable')
}
const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
async function pull(s, dx, dy, offset = 0) {
  const start = await center(s)
  await p.mouse.move(start[0], start[1] + offset)
  await p.mouse.down()
  await p.mouse.move(start[0] + dx, start[1] + offset + dy, { steps: 8 })
  await p.mouse.up()
  assert.ok(distance(start, await center(s)) > 8, s + ' moved')
}
async function makeSurprise() {
  await choose(p, '#afterDrop', '+')
  const row = await p.locator('#applyPlay').boundingBox()
  for (const s of ['#resultName', '#resultSecret']) {
    await visible(s)
    const rect = await p.locator(s).boundingBox()
    assert.ok(rect.y + rect.height < row.y, s + ' sits above Save')
  }
  await p.fill('#resultName', 'My treasure')
  await p.check('#resultSecret')
}
async function recover() {
  const warnings = new Set()
  while (await p.isVisible('#findSpot')) {
    const message = await p.innerText('#workResult')
    assert.ok(!warnings.has(message), 'Repeated suggestion: ' + message)
    warnings.add(message)
    await p.click('#findSpot')
  }
  assert.ok(warnings.size)
  assert.ok(await p.isVisible('#workResult[data-good]'), await p.innerText('#workResult'))
}
const pins = {
  orbit: ['solar', 'ring'],
  garden: ['item1', 'bloom1'],
  lift: ['liftRig', 'liftRig'],
  gears: ['wheel1', 'wheel1'],
  hive: ['cluster', 'swarm'],
  tree: ['branch2', 'branch2'],
}
try {
  for (const [key, [target, parent]] of Object.entries(pins)) {
    await open(key, 870, 1024)
    await p.click('#arrange')
    assert.equal(
      await p.inputValue('#workSize'),
      'tall',
      key + ' must start on the screen shown in the editor'
    )
    await p.click('#cancelLayout')
    await open(key, 600, 1024)
    await p.click('[aria-label="Add Heart"]')
    await p.click('#pinPiece')
    assert.equal(await p.inputValue('#workSize'), 'wide', key)
    await p.tap('.wirePin .knob')
    assert.ok(await p.isVisible('#pinHint'))
    await p.tap('.wireGrip[data-wire="' + target + '"] .knob')
    assert.equal(await p.inputValue('#wireParent'), parent, key)
    await p.click('#pinOther')
    assert.equal(await p.inputValue('#workSize'), 'tall')
    assert.equal(await p.inputValue('#wireParent'), parent, key + ' copied')
    await p.click('#workUndo')
    assert.equal(await p.inputValue('#wireParent'), '')
    await p.click('#workRedo')
    assert.equal(await p.inputValue('#wireParent'), parent)
    await p.click('#useLayout')
    console.log(key, 'opens the matching layout, tap pin, copy, undo and redo')
  }
  await open('garden', 375, 667)
  await p.click('[aria-label="Add Star"]')
  await p.click('#pinPiece')
  const flower = '.wireGrip[data-wire=item2] .knob'
  const touch = await center(flower)
  await p.tap('.wirePin .knob')
  assert.ok(distance(touch, await center(flower)) < 1)
  await p.touchscreen.tap(...touch)
  assert.equal(await p.inputValue('#wireParent'), 'bloom2')
  console.log('Bloom Box stays still between taps')
  await open('lift')
  await pull('#picture [data-layer=tower0]', 28, 22, 95)
  const dot = '#picture [data-layer=item2] svg > circle'
  const mount = await center(dot)
  await pull('#picture [data-layer=item2]', -30, 38)
  assert.ok(distance(mount, await center(dot)) < 2, 'Cable mount stays in place')
  await open('lift')
  await p.click('[aria-label="Add Star"]')
  await p.click('#pinPiece')
  await choose(p, '#wireParent', 'ride:cable')
  const star = '#workOverlay .piece'
  await p.locator('#workDial').press('Home')
  const a = await center(star)
  await p.locator('#workDial').press('End')
  assert.ok(Math.abs(a[1] - (await center(star))[1]) > 12)
  await choose(p, '#wireParent', 'liftRig')
  const c = await center(star)
  await p.locator('#workDial').press('Home')
  assert.ok(Math.abs(c[1] - (await center(star))[1]) < 2)
  console.log('Cable ride and whole lift behave differently')
  await open('orbit')
  await p.click('[aria-label="Add Heart"]')
  await p.locator('#pieces .piece').dragTo(p.locator('#picture [data-key=planet6]'))
  await p.click('#arrange')
  await p.click('#workCheck')
  assert.match(await p.innerText('#workResult'), /Heart/)
  await p.click('#findSpot')
  assert.ok(await p.isEnabled('#workUndo'))
  await p.click('#workUndo')
  await p.click('#workCheck')
  assert.match(await p.innerText('#workResult'), /Heart/)
  console.log('Decoration warning, safer spot and undo')
  await open('hive', 390, 844)
  await p.click('#picture [data-key=item16]')
  assert.match(await p.innerText('#selectedName'), /Tall only/)
  await p.setViewportSize({ width: 1360, height: 910 })
  await p.locator('#picture [data-key=item16]').waitFor({ state: 'detached' })
  await p.locator('#arrows button:disabled').first().waitFor()
  assert.equal(await p.locator('#picture [aria-pressed=true]').count(), 0)
  await p.setViewportSize({ width: 390, height: 844 })
  await p.locator('#picture [data-key=item16][aria-pressed=true]').waitFor()
  assert.equal(await p.inputValue('#which'), 'item16')
  assert.equal(await p.locator('#arrows button:disabled').count(), 0)
  await p.click('#connect')
  assert.match(await p.innerText('#newScreenNote'), /Tall/)
  await p.fill('#newName', 'Secret room')
  await p.check('#newSecret')
  await p.click('#newForm .green')
  await visible('#heading')
  await visible('#writing')
  await p.fill('#writing', 'Hello!')
  await p.click('#pages button:first-child')
  await p.click('#preview')
  const f = p.frameLocator('iframe')
  assert.doesNotMatch(await f.locator('#choices').textContent(), /Secret room/)
  assert.doesNotMatch(
    await f.locator('#picture [data-key=item16]').getAttribute('aria-label'),
    /Secret room/
  )
  await f.locator('#picture [data-key=item16]').click()
  assert.equal(await f.locator('h1').innerText(), 'Secret room')
  assert.equal(await f.locator('nav button').count(), 1)
  await f.locator('nav button').click()
  await f.locator('#picture [data-key=item16]').waitFor()
  console.log('Tall-only clue, visible writing area, unlisted page, working link and Home')
  await open('gears', 375, 667)
  await p.click('[aria-label="Add Bolt"]')
  await p.click('[aria-label="Add Cat"]')
  await p.click('#playRule')
  await p.check('[name=mode][value=drop]')
  await visible('#applyPlay')
  await makeSurprise()
  await p.click('#rules [data-close]')
  await p.click('#pinPiece')
  await p.tap('.wirePin .knob >> nth=0')
  await visible('#pinHint')
  await p.locator('#workCheck').scrollIntoViewIfNeeded()
  await visible('#useLayout')
  await open('gears', 1366, 768)
  await pull('#picture [data-layer=cog0]', 14, 14)
  await p.click('[aria-label="Add Bolt"]')
  await p.locator('#pieces .piece').dragTo(p.locator('#picture [data-key=item0]'))
  await p.click('#playRule')
  await p.check('[name=mode][value=drop]')
  await choose(p, '#target', 'button:item9')
  await makeSurprise()
  await p.click('#applyPlay')
  await p.click('#pages button:first-child')
  await p.click('#arrange')
  await p.click('[data-screen=tall]')
  const board = await center('#workBoard')
  await p.click('#wiresMode')
  assert.ok(distance(board, await center('#workBoard')) < 2, 'Mode switch preserves wheel position')
  await p.click('#workCheck')
  await recover()
  console.log('Clockwork page controls, stable modes and collision recovery')
  await p.goto('about:blank')
  await p.goto(entry + '#remix/orbit')
  await p.click('[aria-label="Add Cat"]')
  await p.locator('#pieces .piece').last().dragTo(p.locator('#picture [data-key=planet0]'))
  await p.click('#fixCover')
  await recover()
  await p.click('#useLayout')
  assert.ok(await p.isHidden('#fixCover'))
  await p.click('#undo')
  assert.ok(await p.isVisible('#fixCover'))
  console.log('Covered Moon Mail clue, explicit shrink and undo')
  assert.deepEqual(errors, [])
  console.log('Short screen actions and instructions')
} finally {
  await b.close()
}
