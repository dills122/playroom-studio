// Follow the visible controls, including the flower picker inside the drawing dialog.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { chromium, firefox, webkit } from 'playwright'
import { choose } from './choose.mjs'

const engine = process.env.BROWSER || 'chromium'
const browser = await { chromium, firefox, webkit }[engine].launch()
const entry = process.env.STUDIO_URL || new URL('../index.html', import.meta.url).href
const errors = []
const axe = createRequire(import.meta.url).resolve('axe-core/axe.min.js')

async function open(hash, width) {
  const p = await browser.newPage({
    viewport: { width, height: width === 320 ? 568 : 790 },
    hasTouch: true,
    reducedMotion: 'reduce',
  })
  p.setDefaultTimeout(6500)
  p.on('pageerror', (e) => errors.push(e.message))
  await p.goto(new URL(hash, entry).href)
  await p.evaluate(() => document.fonts.ready)
  return p
}
async function audit(p) {
  if (engine !== 'chromium') return
  if (!(await p.evaluate(() => !!window.axe))) await p.addScriptTag({ path: axe })
  const issues = await p.evaluate(async () =>
    (await window.axe.run()).violations.map((v) => [v.id, v.nodes.map((n) => n.target)])
  )
  assert.deepEqual(issues, [])
}
async function fits(p) {
  assert.equal(await p.locator('select:visible').count(), 0)
  const overflow = await p
    .locator('dialog[open],dialog[open] #choiceList,.choiceItem:visible')
    .evaluateAll((nodes) =>
      nodes
        .filter(
          (n) =>
            n.scrollWidth > n.clientWidth + 1 ||
            n.getBoundingClientRect().right > innerWidth + 1 ||
            n.getBoundingClientRect().left < -1
        )
        .map((n) => n.id || n.innerText)
    )
  assert.deepEqual(overflow, [])
  assert.ok(
    await p
      .locator('#choiceList button')
      .evaluateAll(
        (nodes) =>
          nodes.length > 0 &&
          nodes.every((b) => b.offsetHeight >= 44 && b.innerText.trim() && b.querySelector('.choiceIcon'))
      )
  )
}
async function flower(width) {
  const p = await open('#layout/garden', width)
  await p.tap('#workPartChoice')
  const list = p.locator('#choiceList')
  assert.equal(await list.locator('[data-flower]').count(), 7)
  await fits(p)
  const first = await p.inputValue('#workPart')
  await p.tap('[data-flower=item1]')
  assert.equal(await list.locator('[data-pick]').count(), 8)
  await fits(p)
  if (width === 375) await audit(p)
  await p.tap('#choiceBack')
  await p.tap('#choiceClose')
  assert.equal(await p.inputValue('#workPart'), first)
  assert.ok(await p.isVisible('#workshop'))
  await p.focus('#workPartChoice')
  await p.keyboard.press('Enter')
  await p.keyboard.press('Home')
  await p.keyboard.press('Enter')
  await p.locator('#choiceBack').waitFor()
  await p.keyboard.press('Escape')
  await list.locator('[data-flower=item0]').waitFor()
  await p.keyboard.press('Escape')
  await p.locator('#choicesDialog').waitFor({ state: 'hidden' })
  assert.ok(await p.isVisible('#workshop'))
  assert.ok(await p.locator('#workPartChoice').evaluate((el) => el === document.activeElement))
  await p.keyboard.press('Enter')
  await p.keyboard.press('Home')
  await p.keyboard.press('Enter')
  await p.keyboard.press('Home')
  await p.keyboard.press('ArrowRight')
  await p.keyboard.press('Enter')
  assert.equal(await p.inputValue('#workPart'), 'item0petal0')
  assert.match(await p.innerText('#workPartChoice'), /Right petal/)
  assert.ok(
    await p.locator('#workPartChoice .choiceName').evaluate(
      (label) => label.scrollWidth <= label.clientWidth + 1 && label.scrollHeight <= label.clientHeight + 1
    ),
    'The selected petal name should fit beside its picture'
  )
  await p.tap('#workArrows [aria-label="Move right"]')
  await p.tap('#workUndo')
  assert.ok(await p.isEnabled('#workRedo'))
  await p.close()
  console.log('Bloom Box flower, petal, back, cancel, keyboard and touch', width)
}
async function orbit() {
  const p = await open('#wireframe/orbit', 1280)
  await p.waitForSelector('#workshop[open]')
  await audit(p)
  assert.equal(await p.locator('#wirePictureChoice img').count(), 1)
  await p.click('#wireParentChoice')
  await fits(p)
  assert.notEqual(
    await p.innerHTML('[data-pick=solar] .choiceIcon'),
    await p.innerHTML('[data-pick=ring] .choiceIcon')
  )
  await p.click('[data-pick=""]')
  assert.equal(await p.innerText('#wireParentChoice'), 'Stay here')
  await p.click('#workUndo')
  assert.equal(await p.inputValue('#wireParent'), 'ring')
  assert.equal(await p.innerText('#wireParentChoice'), 'Orbit')
  await choose(p, '#workPart', 'radiusx')
  assert.deepEqual(await p.locator('#workArrows button:visible').allTextContents(), ['Narrower', 'Wider'])
  await p.click('#workArrows button:has-text("Narrower")')
  assert.ok(await p.isEnabled('#workUndo'))
  await choose(p, '#workPart', 'radiusy')
  assert.deepEqual(await p.locator('#workArrows button:visible').allTextContents(), ['Shorter', 'Taller'])
  await choose(p, '#workSize', 'tall')
  assert.equal(await p.getAttribute('[data-screen=tall]', 'aria-pressed'), 'true')
  await p.click('#partsMode')
  assert.equal(await p.locator('#workArrows button:visible').count(), 4)
  await p.click('#useLayout')
  await p.click('#duplicate')
  await choose(p, '#piece', '0')
  assert.match(await p.innerText('#pieceChoice'), /^1 · /)
  await p.click('#arrange')
  await p.click('#wiresMode')
  await choose(p, '#wirePicture', '1')
  assert.equal(await p.inputValue('#wireParent'), '')
  await choose(p, '#wirePicture', '0')
  assert.equal(await p.inputValue('#wireParent'), 'ring')
  await p.click('#cancelLayout')
  await p.click('#linkTab')
  await choose(p, '#which', 'planet1')
  assert.match(await p.innerText('#whichChoice'), /Dax/)
  await p.click('#pages button:last-child')
  await choose(p, '#newLink', 'planet2')
  assert.equal(await p.inputValue('#linkWords'), 'Lil')
  await p.keyboard.press('Escape')
  await p.click('#artTab')
  await p.click('#stickers button:first-child')
  await choose(p, '#artLink', 'pip')
  assert.equal(await p.innerText('#artLinkChoice'), 'Pip')
  await p.close()
  console.log('Moon Mail picture, detaching, undo, width, height, screen and button choices')
}
async function game() {
  const p = await open('#blank', 414)
  for (const i of [1, 2, 3]) await p.tap('#stickers button:nth-child(' + i + ')')
  await p.click('#playRule')
  await choose(p, '#actor', '0')
  await p.check('[name=mode][value=drop]')
  await p.tap('#targetChoice')
  await fits(p)
  await audit(p)
  await p.tap('[data-pick="index:2"]')
  assert.equal(await p.inputValue('#target'), 'index:2')
  assert.equal(await p.getAttribute('#targetPics button:nth-child(2)', 'aria-pressed'), 'true')
  await p.tap('#targetPics button:first-child')
  assert.equal(await p.inputValue('#target'), 'index:1')
  assert.equal(
    await p.innerText('#targetChoice'),
    await p
      .locator('#target option:checked')
      .innerText()
      .then((t) => t.replace(/^\d+ · /, ''))
  )
  await p.tap('#applyPlay')
  await p.close()
  console.log('Play rules picture choices and quick targets agree')
}
try {
  for (const width of [320, 375, 414, 768, 1280]) await flower(width)
  await orbit()
  await game()
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
